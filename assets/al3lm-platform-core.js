/* ==========================================================================
   النواة المشتركة المحصّنة لمنصة «مدرسة العلم» (al3lm-platform-core.js)
   ١. تشفير قياسي SHA-256 عبر Web Crypto مع حماية ضد تخمين كلمات المرور (Rate Limit)
   ٢. خزان IndexedDB غير محدود السعة يتجاوز سقف 5MB في localStorage مع توافق خلفي ١٠٠٪
   ٣. طابور مزامنة ذكي يحفظ العمليات أثناء انقطاع الإنترنت ويرسلها تلقائياً فور عودة الاتصال
   ٤. محرك الضبط الصوتي العربي (Orthoepy TTS) لإزالة الفتحة الوهمية وضبط الوقف والسكون وكتم الصوت افتراضياً
   ========================================================================== */
(function () {
    'use strict';

    var CLOUD_SYNC_URL = 'https://al-3lm-tutor.noorsaade-1841989.workers.dev';
    var VAULT_DB_NAME = 'al3lm_platform_vault_v1';
    var VAULT_STORE_KV = 'kv_mirror';
    var VAULT_STORE_QUEUE = 'sync_queue';
    var LOCKOUT_KEY = 'al3lm_auth_lockout_v1';

    // ١. كتم الصوت التلقائي عند الدخول عبر البوابات أو وضع الاستكشاف (قاعدة المنصة المعتمدة)
    function enforceDefaultSilentTTS() {
        try {
            var p = window.location ? (window.location.pathname || '') : '';
            var s = window.location ? (window.location.search || '') : '';
            var isPortalOrExplore = /index\.html|library\.html|student\.html|teachers\.html/i.test(p) ||
                p === '/' || p === '' || /[?&]explore=1/.test(s) ||
                localStorage.getItem('al3lm_explore_guest_mode') === 'true';
            if (isPortalOrExplore) {
                localStorage.setItem('tts_enabled_state', 'false');
                if (typeof window.speechSynthesis !== 'undefined' && window.speechSynthesis) {
                    window.speechSynthesis.cancel();
                }
            }
        } catch (e) {}
    }
    enforceDefaultSilentTTS();

    // ٢. التجزئة الكلاسيكية (للتوافق ١٠٠٪ مع حسابات الطلاب والمعلمين المسجلة مسبقاً) + التشفير القياسي SHA-256 للإدارة
    function computeLegacyHash(rawStr, salt) {
        var str = String(salt || '') + '::' + String(rawStr || '').trim();
        var h1 = 0xdeadbeef ^ str.length;
        var h2 = 0x41c6ce57 ^ str.length;
        for (var i = 0; i < str.length; i++) {
            var ch = str.charCodeAt(i);
            h1 = Math.imul(h1 ^ ch, 2654435761);
            h2 = Math.imul(h2 ^ ch, 1597334677);
        }
        h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
        h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
        var p1 = (h2 >>> 0).toString(16);
        while (p1.length < 8) p1 = '0' + p1;
        var p2 = (h1 >>> 0).toString(16);
        while (p2.length < 8) p2 = '0' + p2;
        return 'h2_' + p1 + p2;
    }

    function computeSha256Hex(rawStr, salt) {
        var payload = 'al3lm_v2::' + String(salt || '') + '::' + String(rawStr || '').trim();
        if (typeof crypto !== 'undefined' && crypto && crypto.subtle && typeof TextEncoder !== 'undefined') {
            var bytes = new TextEncoder().encode(payload);
            return crypto.subtle.digest('SHA-256', bytes).then(function (buf) {
                var arr = Array.from(new Uint8Array(buf));
                return 'sha256_' + arr.map(function (b) { return ('00' + b.toString(16)).slice(-2); }).join('');
            }).catch(function () {
                return 'sha256_fb_' + computeLegacyHash(payload, 'sha_fb');
            });
        }
        return Promise.resolve('sha256_fb_' + computeLegacyHash(payload, 'sha_fb'));
    }

    // ٣. حماية الحسابات من محاولات التخمين المتكررة (Rate Limiting)
    function checkAuthLockout() {
        try {
            var st = JSON.parse(localStorage.getItem(LOCKOUT_KEY) || '{}');
            var now = Date.now();
            if (st.lockedUntil && st.lockedUntil > now) {
                return {
                    locked: true,
                    remainingSec: Math.ceil((st.lockedUntil - now) / 1000)
                };
            }
            if (st.lockedUntil && st.lockedUntil <= now) {
                localStorage.removeItem(LOCKOUT_KEY);
            }
        } catch (e) {}
        return { locked: false, remainingSec: 0 };
    }

    function recordAuthFailure() {
        try {
            var st = JSON.parse(localStorage.getItem(LOCKOUT_KEY) || '{}');
            var now = Date.now();
            if (st.lastFail && (now - st.lastFail > 10 * 60 * 1000)) {
                st.fails = 0;
            }
            st.fails = (st.fails || 0) + 1;
            st.lastFail = now;
            if (st.fails >= 5) {
                st.lockedUntil = now + 60 * 1000; // إيقاف مؤقت ٦٠ ثانية بعد ٥ محاولات خاطئة
                st.fails = 0;
            }
            localStorage.setItem(LOCKOUT_KEY, JSON.stringify(st));
            return checkAuthLockout();
        } catch (e) {
            return { locked: false, remainingSec: 0 };
        }
    }

    function clearAuthFailures() {
        try { localStorage.removeItem(LOCKOUT_KEY); } catch (e) {}
    }

    // ٤. خزان IndexedDB غير المحدود + الحماية التلقائية من امتلاء localStorage (سقف 5MB)
    var _vaultMemCache = {};

    function openVaultDB() {
        return new Promise(function (resolve, reject) {
            if (typeof indexedDB === 'undefined' || !indexedDB) {
                reject(new Error('IndexedDB unavailable'));
                return;
            }
            try {
                var req = indexedDB.open(VAULT_DB_NAME, 1);
                req.onupgradeneeded = function (ev) {
                    var db = ev.target.result;
                    if (!db.objectStoreNames.contains(VAULT_STORE_KV)) {
                        db.createObjectStore(VAULT_STORE_KV, { keyPath: 'key' });
                    }
                    if (!db.objectStoreNames.contains(VAULT_STORE_QUEUE)) {
                        db.createObjectStore(VAULT_STORE_QUEUE, { keyPath: 'id', autoIncrement: true });
                    }
                };
                req.onsuccess = function (ev) { resolve(ev.target.result); };
                req.onerror = function () { reject(req.error || new Error('Vault open failed')); };
            } catch (err) {
                reject(err);
            }
        });
    }

    function vaultPut(key, value) {
        _vaultMemCache[key] = value;
        return openVaultDB().then(function (db) {
            return new Promise(function (resolve) {
                var tx = db.transaction([VAULT_STORE_KV], 'readwrite');
                tx.objectStore(VAULT_STORE_KV).put({ key: key, value: value, updatedAt: Date.now() });
                tx.oncomplete = function () { db.close(); resolve(true); };
                tx.onerror = function () { db.close(); resolve(false); };
            });
        }).catch(function () { return false; });
    }

    function vaultGet(key) {
        if (_vaultMemCache[key] !== undefined) {
            return Promise.resolve(_vaultMemCache[key]);
        }
        return openVaultDB().then(function (db) {
            return new Promise(function (resolve) {
                var tx = db.transaction([VAULT_STORE_KV], 'readonly');
                var req = tx.objectStore(VAULT_STORE_KV).get(key);
                req.onsuccess = function () {
                    db.close();
                    var val = req.result ? req.result.value : undefined;
                    if (val !== undefined) _vaultMemCache[key] = val;
                    resolve(val);
                };
                req.onerror = function () { db.close(); resolve(undefined); };
            });
        }).catch(function () { return undefined; });
    }

    function safeSetLocalString(key, strVal) {
        try {
            localStorage.setItem(key, strVal);
            return true;
        } catch (quotaErr) {
            // في حال امتلاء localStorage نُخفّف لقطات الطلاب غير النشطين مع بقاء بياناتهم الكاملة في IndexedDB
            try {
                var activeStu = localStorage.getItem('al3lm_active_student_user') || '';
                var rawMap = localStorage.getItem('al3lm_student_accounts_v1');
                if (rawMap && key !== 'al3lm_student_accounts_v1') {
                    var parsed = JSON.parse(rawMap);
                    vaultPut('al3lm_student_accounts_v1', parsed);
                    var slim = {};
                    Object.keys(parsed).forEach(function (u) {
                        if (u === activeStu) {
                            slim[u] = parsed[u];
                        } else {
                            var copy = Object.assign({}, parsed[u]);
                            delete copy.progress;
                            copy._progressInVault = true;
                            slim[u] = copy;
                        }
                    });
                    localStorage.setItem('al3lm_student_accounts_v1', JSON.stringify(slim));
                    localStorage.setItem(key, strVal);
                    return true;
                }
            } catch (e2) {}
            return false;
        }
    }

    function saveStudentAccountsSafe(stuMap, activeUsername) {
        if (!stuMap || typeof stuMap !== 'object') return Promise.resolve(false);
        // حفظ النسخة الكاملة دائماً في خزان IndexedDB غير المحدود
        var p = vaultPut('al3lm_student_accounts_v1', stuMap);
        var serialized = JSON.stringify(stuMap);
        // إذا اقترب حجم الحسابات من ٢.٥ ميغابايت، نخزّن اللقطات الثقيلة في الخزان ونبقي الطالب النشط كاملاً في localStorage
        if (serialized.length < 2500000) {
            if (safeSetLocalString('al3lm_student_accounts_v1', serialized)) {
                return p;
            }
        }
        var activeU = activeUsername || localStorage.getItem('al3lm_active_student_user') || '';
        var slimMap = {};
        Object.keys(stuMap).forEach(function (u) {
            if (u === activeU) {
                slimMap[u] = stuMap[u];
            } else {
                var c = Object.assign({}, stuMap[u]);
                delete c.progress;
                c._progressInVault = true;
                slimMap[u] = c;
            }
        });
        safeSetLocalString('al3lm_student_accounts_v1', JSON.stringify(slimMap));
        return p;
    }

    function loadFullStudentAccounts() {
        var localMap = {};
        try {
            localMap = JSON.parse(localStorage.getItem('al3lm_student_accounts_v1') || '{}');
        } catch (e) { localMap = {}; }

        return vaultGet('al3lm_student_accounts_v1').then(function (vaultMap) {
            if (vaultMap && typeof vaultMap === 'object') {
                var merged = Object.assign({}, vaultMap);
                Object.keys(localMap).forEach(function (u) {
                    if (!merged[u]) {
                        merged[u] = localMap[u];
                    } else if (localMap[u] && !localMap[u]._progressInVault) {
                        merged[u] = Object.assign({}, merged[u], localMap[u]);
                    }
                });
                _vaultMemCache['al3lm_student_accounts_v1'] = merged;
                return merged;
            }
            return localMap;
        });
    }

    function restoreStudentToLocalSession(stuObj) {
        if (!stuObj) return;
        if (stuObj.progress && typeof stuObj.progress === 'object') {
            Object.keys(stuObj.progress).forEach(function (k) {
                if (typeof stuObj.progress[k] === 'string') {
                    safeSetLocalString(k, stuObj.progress[k]);
                }
            });
        }
        var yr = parseInt(stuObj.assignedYear, 10) || 1;
        safeSetLocalString('selected_school_year', String(yr));
        safeSetLocalString('selected_stage_group', String(Math.ceil(yr / 7)));
        safeSetLocalString('selected_school_branch', stuObj.schoolBranch || 'main');
    }

    function hydrateCoreMirrors() {
        return Promise.all([
            loadFullStudentAccounts(),
            vaultGet('al3lm_teacher_accounts_v1'),
            vaultGet('private_schools_directory')
        ]).then(function (res) {
            var tchVault = res[1];
            var schVault = res[2];
            try {
                if (!localStorage.getItem('al3lm_teacher_accounts_v1') && tchVault) {
                    safeSetLocalString('al3lm_teacher_accounts_v1', JSON.stringify(tchVault));
                } else if (localStorage.getItem('al3lm_teacher_accounts_v1')) {
                    vaultPut('al3lm_teacher_accounts_v1', JSON.parse(localStorage.getItem('al3lm_teacher_accounts_v1')));
                }
                if (!localStorage.getItem('private_schools_directory') && schVault) {
                    safeSetLocalString('private_schools_directory', JSON.stringify(schVault));
                } else if (localStorage.getItem('private_schools_directory')) {
                    vaultPut('private_schools_directory', JSON.parse(localStorage.getItem('private_schools_directory')));
                }
            } catch (e) {}
            return res[0];
        });
    }

    // ٥. طابور المزامنة المؤجلة التلقائي عند انقطاع الإنترنت
    function enqueueCloudSync(payload) {
        if (!payload || !payload.action) return Promise.resolve(false);
        return openVaultDB().then(function (db) {
            return new Promise(function (resolve) {
                var tx = db.transaction([VAULT_STORE_QUEUE], 'readwrite');
                tx.objectStore(VAULT_STORE_QUEUE).add({ payload: payload, queuedAt: Date.now() });
                tx.oncomplete = function () { db.close(); resolve(true); };
                tx.onerror = function () { db.close(); resolve(false); };
            });
        }).catch(function () { return false; });
    }

    function flushCloudSyncQueue() {
        if (typeof navigator !== 'undefined' && !navigator.onLine) return Promise.resolve(0);
        return openVaultDB().then(function (db) {
            return new Promise(function (resolve) {
                var tx = db.transaction([VAULT_STORE_QUEUE], 'readonly');
                var req = tx.objectStore(VAULT_STORE_QUEUE).getAll();
                req.onsuccess = function () {
                    var items = req.result || [];
                    db.close();
                    if (!items.length) { resolve(0); return; }
                    var chain = Promise.resolve(0);
                    items.forEach(function (item) {
                        chain = chain.then(function (sentCount) {
                            return fetch(CLOUD_SYNC_URL, {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify(item.payload)
                            }).then(function (r) {
                                if (!r.ok) return sentCount;
                                return openVaultDB().then(function (db2) {
                                    return new Promise(function (resDel) {
                                        var tx2 = db2.transaction([VAULT_STORE_QUEUE], 'readwrite');
                                        tx2.objectStore(VAULT_STORE_QUEUE).delete(item.id);
                                        tx2.oncomplete = function () { db2.close(); resDel(sentCount + 1); };
                                        tx2.onerror = function () { db2.close(); resDel(sentCount); };
                                    });
                                });
                            }).catch(function () { return sentCount; });
                        });
                    });
                    chain.then(resolve);
                };
                req.onerror = function () { db.close(); resolve(0); };
            });
        }).catch(function () { return 0; });
    }

    if (typeof window !== 'undefined' && window.addEventListener) {
        window.addEventListener('online', function () {
            flushCloudSyncQueue();
        });
    }

    // ٦. محرك معالجة النطق العربي الفصيح (Arabic Orthoepy Preprocessor)
    // يعالج الفتحة الوهمية، التاء المربوطة عند الوقف، تنوين النصب، وكتم أرقام الآيات دون المساس بالنص المرئي
    var _selectedArabicVoice = null;

    function pickBestArabicVoice() {
        if (typeof window === 'undefined' || !window.speechSynthesis) return null;
        var voices = window.speechSynthesis.getVoices() || [];
        var arVoices = voices.filter(function (v) {
            return /^ar([-_]|$)/i.test(v.lang || '') || /arabic|عرب/i.test(v.name || '');
        });
        if (!arVoices.length) return null;

        // أولوية للأصوات العصبية الطبيعية (Natural / Online Neural) ثم الأصوات العربية الواضحة
        var priorityPatterns = [
            /Salma.*Natural|Shakir.*Natural|Hamed.*Natural|Zariyah.*Natural|Fatima.*Natural/i,
            /Natural|Online|Neural/i,
            /Maged|Tarik|Laila|Mariam|Google.*العربية|Google.*Arabic/i
        ];
        for (var p = 0; p < priorityPatterns.length; p++) {
            for (var i = 0; i < arVoices.length; i++) {
                if (priorityPatterns[p].test(arVoices[i].name || '')) {
                    _selectedArabicVoice = arVoices[i];
                    return _selectedArabicVoice;
                }
            }
        }
        _selectedArabicVoice = arVoices[0];
        return _selectedArabicVoice;
    }

    if (typeof window !== 'undefined' && window.speechSynthesis) {
        try {
            pickBestArabicVoice();
            if (window.speechSynthesis.onvoiceschanged !== undefined) {
                window.speechSynthesis.addEventListener('voiceschanged', pickBestArabicVoice);
            }
        } catch (e) {}
    }

    function prepareArabicTextForTTS(rawText) {
        var s = String(rawText || '');
        if (!s.trim()) return '';

        // ١. حذف شارات أرقام الآيات مثل ﴿١٢﴾ أو (١٢) والرموز التعبيرية دون توسيع الاختصارات مثل (ع) أو (ص)
        s = s.replace(/﴿[٠-٩0-9]+﴾/g, ' ، ');
        s = s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ');
        s = s.replace(/\((ع|ص|رض|رح)\)/g, ' ');

        // ٢. معالجة الوقف العربي السليم قبل الفواصل والنقاط ونهاية السطر لمنع «الفتحة الوهمية»:
        // - تنوين الفتح (ـًا / ـً) عند الوقف يُنطق ألف مدّ (مد العوض: ـَا)
        s = s.replace(/\u064B\u0627(?=\s*([.،؛:!؟\n]|$))/g, '\u064E\u0627');
        s = s.replace(/\u0627\u064B(?=\s*([.،؛:!؟\n]|$))/g, '\u064E\u0627');
        // - التاء المربوطة (ة) مع أي حركة عند الوقف تُنطق هاءً ساكنة (هْ) لا تاءً مفتوحة
        s = s.replace(/\u0629[\u064B-\u0652]*(?=\s*([.،؛:!؟\n]|$))/g, '\u0647\u0652');
        // - تسكين أواخر الكلمات الموقوف عليها (استبدال الضمة/الفتحة/الكسرة/التنوين بالسكون ْ قبل علامات الوقف)
        s = s.replace(/([\u0621-\u063A\u0641-\u064A])[\u064B-\u0650](?=\s*([.،؛:!؟\n]|$))/g, '$1\u0652');

        return s.replace(/\s+/g, ' ').trim();
    }

    var _activeUtterance = null;
    var _onSpeakStateChange = null;

    function stopSpeaking() {
        _activeUtterance = null;
        try {
            if (typeof window !== 'undefined' && window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        } catch (e) {}
        if (typeof _onSpeakStateChange === 'function') {
            _onSpeakStateChange(false);
        }
    }

    function speakArabicSegment(rawText, hasQuranVerses, onStateChange) {
        if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
            return false;
        }
        stopSpeaking();
        _onSpeakStateChange = onStateChange || null;

        var cleanBody = prepareArabicTextForTTS(rawText);
        if (!cleanBody) return false;

        // إضافة البسملة مع وقفة وجيزة إذا تضمن المقطع آيات قرآنية ولم يكن يبدأ بها أصلاً (دون تكرار في الفاتحة)
        var startsWithBasmala = /^بِ?سْمِ\s+اللَّ?هِ/.test(cleanBody.trim());
        var fullSpeech = (hasQuranVerses && !startsWithBasmala)
            ? ('بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمْ . ، ' + cleanBody)
            : cleanBody;

        var utt = new SpeechSynthesisUtterance(fullSpeech);
        var voice = _selectedArabicVoice || pickBestArabicVoice();
        if (voice) utt.voice = voice;
        utt.lang = (voice && voice.lang) ? voice.lang : 'ar-SA';
        utt.rate = 0.94;
        utt.pitch = 1.0;

        utt.onstart = function () {
            if (typeof _onSpeakStateChange === 'function') _onSpeakStateChange(true);
        };
        utt.onend = function () {
            _activeUtterance = null;
            if (typeof _onSpeakStateChange === 'function') _onSpeakStateChange(false);
        };
        utt.onerror = function () {
            _activeUtterance = null;
            if (typeof _onSpeakStateChange === 'function') _onSpeakStateChange(false);
        };

        _activeUtterance = utt;
        window.speechSynthesis.speak(utt);
        return true;
    }

    function isSpeakingNow() {
        return !!(typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.speaking && _activeUtterance);
    }

    // تصدير النواة الموحدة لجميع صفحات المنصة
    var CoreAPI = {
        CLOUD_SYNC_URL: CLOUD_SYNC_URL,
        enforceDefaultSilentTTS: enforceDefaultSilentTTS,
        computeLegacyHash: computeLegacyHash,
        computeSha256Hex: computeSha256Hex,
        checkAuthLockout: checkAuthLockout,
        recordAuthFailure: recordAuthFailure,
        clearAuthFailures: clearAuthFailures,
        vaultPut: vaultPut,
        vaultGet: vaultGet,
        safeSetLocalString: safeSetLocalString,
        saveStudentAccountsSafe: saveStudentAccountsSafe,
        loadFullStudentAccounts: loadFullStudentAccounts,
        restoreStudentToLocalSession: restoreStudentToLocalSession,
        hydrateCoreMirrors: hydrateCoreMirrors,
        enqueueCloudSync: enqueueCloudSync,
        flushCloudSyncQueue: flushCloudSyncQueue,
        prepareArabicTextForTTS: prepareArabicTextForTTS,
        speakArabicSegment: speakArabicSegment,
        stopSpeaking: stopSpeaking,
        isSpeakingNow: isSpeakingNow
    };

    if (typeof window !== 'undefined') {
        window.Al3lmPlatformCore = CoreAPI;
        hydrateCoreMirrors().then(function () {
            flushCloudSyncQueue();
        });
    }
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = CoreAPI;
    }
})();
