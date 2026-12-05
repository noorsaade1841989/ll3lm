/* ==========================================================================
   محرك «مكتبة مدرسة العلم» الشاملة وقالب الكتاب التفاعلي مقلّب الصفحات (الإصدار المستقر الشامل)
   - مستقل تماماً بتصميمه وتنسيقاته (يعمل فوراً عبر file:// وعبر الويب دون أي تعارض كاش)
   - كل باب حرف (أ، ب، ج... غ) يبدأ دائماً في مطلع صفحة جديدة مستقلة
   - نصوص وفقرات كل باب تتتالى طبيعياً وتملأ الصفحة بالكامل بالقياس الفعلي لارتفاع الورقة على الشاشة
   - وضع القراءة الصافي كامل الشاشة مع ٤ أزرار فقط في الزوايا (المكتبة، التحكم، السابقة، التالية)
   ========================================================================== */
(function () {
    'use strict';

    var ABJAD_28 = ['أ','ب','ج','د','هـ','و','ز','ح','ط','ي','ك','ل','م','ن','س','ع','ف','ص','ق','ر','ش','ت','ث','خ','ذ','ض','ظ','غ'];
    var ALPHA_28 = ['أ','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش','ص','ض','ط','ظ','ع','غ','ف','ق','ك','ل','م','ن','هـ','و','ي'];

    var SURAH_NAMES = [
        '', 'الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس',
        'هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه',
        'الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم',
        'لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر',
        'فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق',
        'الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة',
        'الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج',
        'نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس',
        'التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد',
        'الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات',
        'القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر',
        'المسد','الإخلاص','الفلق','الناس'
    ];

    var LIBRARY_SERIES = [
        {
            seriesId: 'quran',
            category: 'foundation',
            theme: 'book-theme-quran',
            emblem: '🕋',
            badge: 'الكتاب الجامع',
            title: 'القرآن الكريم',
            subtitle: 'المصحف الشريف كاملاً — ١١٤ سورة مرتّبة مع التلاوة البصرية والبحث والتظليل',
            meta: '١١٤ سورة • ٦٢٣٦ آية',
            parserType: 'quran',
            volumes: [
                { slug: '01_quran', label: 'المصحف الكامل (١١٤ سورة)', shortLabel: 'المصحف' }
            ]
        },
        {
            seriesId: 'prophets',
            category: 'foundation',
            theme: 'book-theme-prophet',
            emblem: '🌟',
            badge: 'الأساس القصصي والكوني',
            title: 'كتاب قصص الأنبياء',
            subtitle: '٢٨ وحدة مرجعية على حروف أبجد هوز عبر السماوات السبع والطبائع الأربع والجوارح السبع',
            meta: '٢٨ وحدة أبجدية كاملة',
            parserType: 'prophets',
            volumes: [
                { slug: '02_prophets', label: 'الكتاب الكامل (أ – غ)', shortLabel: 'كامل' }
            ]
        },
        {
            seriesId: 'sirr_hoor',
            category: 'foundation',
            theme: 'book-theme-hoor',
            emblem: '🌷',
            badge: 'رسالة الحقوق وقصصها',
            title: 'كتاب سر حور',
            subtitle: 'الحقوق الخمسون من رسالة الحقوق للإمام زين العابدين (ع) مع قصص حور ونور التربوية',
            meta: '٥٠ حقاً وقصة تربوية',
            parserType: 'sirr_hoor',
            volumes: [
                { slug: '03_sirr_hoor', label: 'الحقوق الخمسون وقصصها', shortLabel: 'كامل' }
            ]
        },
        {
            seriesId: 'logic',
            category: 'general',
            theme: 'book-theme-logic',
            emblem: '🧭',
            badge: 'جارحة البصر والعقل',
            title: 'كتاب المنطق وتدبّر القرآن',
            subtitle: 'البناء الهرمي الكامل لتدبر سور وآيات القرآن الكريم عبر الشعاعات السبعة للفاتحة',
            meta: '٧ طبقات • ٢٨ دورة • ٧٨٤ درساً',
            parserType: 'logic',
            volumes: [
                { slug: '04_logic', label: 'الطبقات السبع الكاملة (٢٨ دورة)', shortLabel: 'كامل' }
            ]
        },
        {
            seriesId: 'tajweed',
            category: 'general',
            theme: 'book-theme-tajweed',
            emblem: '🎙️',
            badge: 'جارحة السمع والصوت',
            title: 'كتاب التجويد والصوت والنغم',
            subtitle: 'تشريح الصوت ومخارج الحروف وأحكام التجويد والمقامات والعروض في ٧ مستويات تدريبية',
            meta: '٢٨ وحدة أبجدية × ٧ مستويات',
            parserType: 'tajweed_sports',
            volumes: [
                { slug: '05_tajweed', label: 'المرجع الكامل (أ – غ)', shortLabel: 'كامل' }
            ]
        },
        {
            seriesId: 'sports',
            category: 'general',
            theme: 'book-theme-sports',
            emblem: '🏃',
            badge: 'جارحة الرجلين والبدن',
            title: 'كتاب الرياضة وبناء البدن',
            subtitle: 'الوعي الجسدي واستقامة القوام والقوة العضلية والتوازن واللياقة عبر ٧ مستويات متدرجة',
            meta: '٢٨ وحدة أبجدية × ٧ مستويات',
            parserType: 'tajweed_sports',
            volumes: [
                { slug: '06_sports', label: 'المرجع الكامل (أ – غ)', shortLabel: 'كامل' }
            ]
        },
        {
            seriesId: 'bayan',
            category: 'bayan',
            theme: 'book-theme-bayan',
            emblem: '🖋️',
            badge: 'جارحة اللسان والبيان',
            title: 'موسوعة كتاب البيان',
            subtitle: 'بناء العقل واللغة والنحو والصرف والبلاغة والخط عبر السماوات السبع وحروف أبجد',
            meta: '٧ مجلدات • ٢٨ دورة أبجدية',
            parserType: 'bayan',
            volumes: [
                { slug: '07_bayan_v1', label: 'المجلد ١ (الدورة ١)', shortLabel: 'ج١' },
                { slug: '08_bayan_v2', label: 'المجلد ٢ (الدورتان ٢–٣)', shortLabel: 'ج٢' },
                { slug: '09_bayan_v3', label: 'المجلد ٣ (الدورات ٤–٦)', shortLabel: 'ج٣' },
                { slug: '10_bayan_v4', label: 'المجلد ٤ (الدورات ٧–١٠)', shortLabel: 'ج٤' },
                { slug: '11_bayan_v5', label: 'المجلد ٥ (الدورات ١١–١٥)', shortLabel: 'ج٥' },
                { slug: '12_bayan_v6', label: 'المجلد ٦ (الدورات ١٦–٢١)', shortLabel: 'ج٦' },
                { slug: '13_bayan_v7', label: 'المجلد ٧ (الدورات ٢٢–٢٨)', shortLabel: 'ج٧' }
            ]
        },
        {
            seriesId: 'adab',
            category: 'adab',
            theme: 'book-theme-adab',
            emblem: '🌿',
            badge: 'تهذيب النفس وموازين الأخلاق',
            title: 'موسوعة الآداب وقصص سرور وحور',
            subtitle: 'قصص الآداب وموازين جنود العقل وعلاج الإفراط والتفريط وحوكمة النفس والمجتمع',
            meta: '٧ مجلدات • ٢٨ دورة كاملة',
            parserType: 'adab',
            volumes: [
                { slug: '14_adab_v1', label: 'المجلد ١ — قصص سرور وحور (الدورة ١)', shortLabel: 'ج١' },
                { slug: '15_adab_v2', label: 'المجلد ٢ — قصص سرور وحور (الدورتان ٢–٣)', shortLabel: 'ج٢' },
                { slug: '16_adab_v3', label: 'المجلد ٣ — جنود العقل والهمة (الدورات ٤–٦)', shortLabel: 'ج٣' },
                { slug: '17_adab_v4', label: 'المجلد ٤ — العدل والموازين (الدورات ٧–١٠)', shortLabel: 'ج٤' },
                { slug: '18_adab_v5', label: 'المجلد ٥ — طبائع الحروف والتزكية (الدورات ١١–١٥)', shortLabel: 'ج٥' },
                { slug: '19_adab_v6', label: 'المجلد ٦ — مناهج البرهان وسفينة النجاة (الدورات ١٦–٢١)', shortLabel: 'ج٦' },
                { slug: '20_adab_v7', label: 'المجلد ٧ — المعادلات الجامعة الكبرى (الدورات ٢٢–٢٨)', shortLabel: 'ج٧' }
            ]
        },
        {
            seriesId: 'science',
            category: 'science',
            theme: 'book-theme-science',
            emblem: '🔬',
            badge: 'جارحة البطن والعلوم الكونية',
            title: 'موسوعة العلوم الكونية والطبيعية',
            subtitle: 'علوم الخلية والوراثة وجسم الإنسان والبيئة والأرض والفلك والكيمياء والفيزياء',
            meta: '٧ مجلدات • ٢٨ دورة علمية',
            parserType: 'science',
            volumes: [
                { slug: '21_science_v1', label: 'المجلد ١ — التعريفات التأسيسية (الدورة ١)', shortLabel: 'ج١' },
                { slug: '22_science_v2', label: 'المجلد ٢ — مبادئ العلوم (الدورتان ٢–٣)', shortLabel: 'ج٢' },
                { slug: '23_science_v3', label: 'المجلد ٣ — علوم الحياة والإنسان والبيئة (الدورات ٤–٦)', shortLabel: 'ج٣' },
                { slug: '24_science_v4', label: 'المجلد ٤ — علوم الأرض والكيمياء والفيزياء (الدورات ٧–١٠)', shortLabel: 'ج٤' },
                { slug: '25_science_v5', label: 'المجلد ٥ — الغوص الحيوي والوراثي (الدورات ١١–١٥)', shortLabel: 'ج٥' },
                { slug: '26_science_v6', label: 'المجلد ٦ — الفيزياء والكيمياء المعمّقة (الدورات ١٦–٢١)', shortLabel: 'ج٦' },
                { slug: '27_science_v7', label: 'المجلد ٧ — القوانين والمعادلات والحسابات (الدورات ٢٢–٢٨)', shortLabel: 'ج٧' }
            ]
        },
        {
            seriesId: 'math',
            category: 'math',
            theme: 'book-theme-math',
            emblem: '📐',
            badge: 'جارحة اليدين والهندسة',
            title: 'موسوعة الرياضيات والهندسة التطبيقية',
            subtitle: 'مختبر اليدين والحساب الذهني والهندسة والجبر والمصفوفات والتحليل الرياضي والمعادلات التفاضلية',
            meta: '٧ مجلدات كاملة • ٢٨ دورة أبجدية',
            parserType: 'math',
            volumes: [
                { slug: '28_math_v1', label: 'المجلد ١ — التأسيس والحساب الذهني (الدورة ١)', shortLabel: 'ج١' },
                { slug: '29_math_v2', label: 'المجلد ٢ — الكسور والقياس والهندسة (الدورتان ٢ – ٣)', shortLabel: 'ج٢' },
                { slug: '30_math_v3', label: 'المجلد ٣ — النسب والمعاملات والمساحات (الدورات ٤ – ٦)', shortLabel: 'ج٣' },
                { slug: '31_math_v4', label: 'المجلد ٤ — الجبر والاحتمالات والهندسة الفضائية (الدورات ٧ – ١٠)', shortLabel: 'ج٤' },
                { slug: '32_math_v5', label: 'المجلد ٥ — الجبر المتقدم وحساب المثلثات واللوغاريتمات (الدورات ١١ – ١٥)', shortLabel: 'ج٥' },
                { slug: '33_math_v6', label: 'المجلد ٦ — المصفوفات والتفاضل والتكامل والأعداد المركبة (الدورات ١٦ – ٢١)', shortLabel: 'ج٦' },
                { slug: '41_math_v7', label: 'المجلد ٧ — التحليل المتقدم والهندسة الفراغية والتتويج الشامل (الدورات ٢٢ – ٢٨)', shortLabel: 'ج٧' }
            ]
        },
        {
            seriesId: 'university_organs',
            category: 'university',
            theme: 'book-theme-university',
            emblem: '🏛️',
            badge: 'التخصصات الجامعية العليا',
            title: 'موسوعة التخصصات الجامعية للجوارح السبع',
            subtitle: '١٩٦ تخصصاً جامعياً متكاملاً موزعة على كتب الجوارح السبع (٢٨ تخصصاً أبجدياً × ٩ محاور علمية لكل كتاب)',
            meta: '٧ مجلدات جامعية • ١٩٦ تخصصاً',
            parserType: 'y18_organs',
            volumes: [
                { slug: '34_y18_b1', label: 'المجلد ١ — جارحة اللسان (علوم الإدارة والحكم والمال والمنطق)', shortLabel: 'ج١ اللسان' },
                { slug: '35_y18_b2', label: 'المجلد ٢ — جارحة العينين (علوم البيان البصري والتصميمي والفني)', shortLabel: 'ج٢ العينان' },
                { slug: '36_y18_b3', label: 'المجلد ٣ — جارحة الأذنين (علوم البيان السمعي واللغوي والقصصي)', shortLabel: 'ج٣ الأذنان' },
                { slug: '37_y18_b4', label: 'المجلد ٤ — جارحة اليدين (علوم الهندسة والبناء والصناعة والإنتاج)', shortLabel: 'ج٤ اليدان' },
                { slug: '38_y18_b5', label: 'المجلد ٥ — جارحة الرجلين (علوم الهندسة والحركة والانتقال والطاقة)', shortLabel: 'ج٥ الرجلان' },
                { slug: '39_y18_b6', label: 'المجلد ٦ — جارحة البطن (الطب والصحة والدواء والغذاء وعلوم الحياة)', shortLabel: 'ج٦ البطن' },
                { slug: '40_y18_b7', label: 'المجلد ٧ — جارحة الفرج (علوم إدارة النفس والآداب والأسرة والأمان)', shortLabel: 'ج٧ الفرج' }
            ]
        }
    ];

    var DIVISION_META = {
        verse: { label: 'الآيات والنصوص التأسيسية', color: '#eab308' },
        rule:  { label: 'القاعدة والشرح والبيان', color: '#10b981' },
        lab:   { label: 'المختبر والتطبيق والجوارح', color: '#38bdf8' },
        story: { label: 'القصة والأمثلة التربوية', color: '#fb7185' },
        qa:    { label: 'الأسئلة والأجوبة', color: '#a78bfa' },
        words: { label: 'الكلمات الصوتية', color: '#2dd4bf' },
        scene: { label: 'المشاهد والصور العلمية', color: '#2dd4bf' },
        lvl1:  { label: 'المستوى ١', color: '#f59e0b' },
        lvl2:  { label: 'المستوى ٢', color: '#f59e0b' },
        lvl3:  { label: 'المستوى ٣', color: '#f59e0b' },
        lvl4:  { label: 'المستوى ٤', color: '#f59e0b' },
        lvl5:  { label: 'المستوى ٥', color: '#f59e0b' },
        lvl6:  { label: 'المستوى ٦', color: '#f59e0b' },
        lvl7:  { label: 'المستوى ٧', color: '#f59e0b' }
    };

    function toAsciiDigits(str) {
        return String(str || '').replace(/[٠-٩]/g, function (d) {
            return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d));
        });
    }
    function toArabicDigits(num) {
        return String(num).replace(/\d/g, function (d) {
            return '٠١٢٣٤٥٦٧٨٩'[Number(d)];
        });
    }
    function normLetter(raw) {
        var s = String(raw || '').replace(/[\u064B-\u065F\u0670\u0640\s]/g, '').trim();
        if (!s) return '';
        s = s.split(/[-–—]/)[0].trim();
        if (s === 'ا' || s === 'أ' || s === 'إ' || s === 'آ') return 'أ';
        if (s === 'ه' || s === 'هـ' || s === 'ة') return 'هـ';
        return s;
    }
    function stripTashkeel(str) {
        return String(str || '').replace(/[\u064B-\u0652\u0670]/g, '');
    }
    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }
    function formatRichLine(rawText, stripHaraka, searchQuery) {
        var txt = String(rawText || '');
        if (stripHaraka) {
            var parts = txt.split(/(﴿[^﴾]+﴾)/g);
            txt = parts.map(function (seg) {
                return seg.charAt(0) === '﴿' ? seg : stripTashkeel(seg);
            }).join('');
        }
        var html = escapeHtml(txt);
        html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/(﴿[^﴾]+﴾)/g, '<span class="inline-quran-quote">$1</span>');
        if (searchQuery && searchQuery.length >= 2) {
            try {
                var qEsc = searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                var rx = new RegExp('(' + qEsc + ')', 'gi');
                html = html.replace(rx, '<mark class="lib-search-hit">$1</mark>');
            } catch (e) {}
        }
        return html;
    }

    // ================= تحميل ملفات الكتب (يدعم HTTP/HTTPS و file:// معاً) =================
    var _rawBookCache = {};
    var _parsedBookCache = {};
    var _quranLookup = null;

    function getBaseAssetsPath() {
        return 'assets/library_books';
    }

    function loadBookRawText(slug) {
        if (_rawBookCache[slug]) return Promise.resolve(_rawBookCache[slug]);
        if (typeof window !== 'undefined' && window.__AL3LM_LIBRARY_RAW__ && window.__AL3LM_LIBRARY_RAW__[slug]) {
            _rawBookCache[slug] = window.__AL3LM_LIBRARY_RAW__[slug];
            return Promise.resolve(_rawBookCache[slug]);
        }

        var base = getBaseAssetsPath();
        var txtUrl = base + '/txt/' + slug + '.txt';
        var isFileProto = (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:');

        function loadViaScriptFallback() {
            return new Promise(function (resolve, reject) {
                if (window.__AL3LM_LIBRARY_RAW__ && window.__AL3LM_LIBRARY_RAW__[slug]) {
                    _rawBookCache[slug] = window.__AL3LM_LIBRARY_RAW__[slug];
                    resolve(_rawBookCache[slug]);
                    return;
                }
                var scr = document.createElement('script');
                scr.src = base + '/js/' + slug + '.js';
                scr.async = true;
                scr.onload = function () {
                    var loaded = window.__AL3LM_LIBRARY_RAW__ && window.__AL3LM_LIBRARY_RAW__[slug];
                    if (loaded) {
                        _rawBookCache[slug] = loaded;
                        resolve(loaded);
                    } else {
                        reject(new Error('Book payload missing for ' + slug));
                    }
                };
                scr.onerror = function () {
                    reject(new Error('Failed to load book ' + slug));
                };
                document.head.appendChild(scr);
            });
        }

        if (isFileProto) {
            return loadViaScriptFallback();
        }

        return fetch(txtUrl)
            .then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.text();
            })
            .then(function (txt) {
                _rawBookCache[slug] = txt;
                return txt;
            })
            .catch(function () {
                return loadViaScriptFallback();
            });
    }

    function ensureQuranLookup() {
        if (_quranLookup) return Promise.resolve(_quranLookup);
        return loadBookRawText('01_quran').then(function (raw) {
            var map = {};
            var lines = raw.split('\n');
            for (var i = 0; i < lines.length; i++) {
                var ln = lines[i].trim();
                if (!ln || ln.charAt(0) === '#') continue;
                var p = ln.split('|');
                if (p.length < 3) continue;
                var sNum = parseInt(p[0], 10);
                var aNum = parseInt(p[1], 10);
                var vTxt = p.slice(2).join('|').trim();
                if (!sNum || !aNum) continue;
                if (sNum !== 1 && sNum !== 9 && aNum === 1) {
                    vTxt = vTxt.replace(/^بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ\s*/, '');
                }
                if (!map[sNum]) map[sNum] = {};
                map[sNum][aNum] = vTxt;
            }
            _quranLookup = map;
            return map;
        }).catch(function () {
            return null;
        });
    }

    // ================= المحللات البنيوية الدقيقة لكل نوع كتاب =================

    function parseQuranBook(raw) {
        var surahs = {};
        var lines = raw.split('\n');
        for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln || ln.charAt(0) === '#') continue;
            var p = ln.split('|');
            if (p.length < 3) continue;
            var sNum = parseInt(p[0], 10);
            var aNum = parseInt(p[1], 10);
            var vTxt = p.slice(2).join('|').trim();
            if (!sNum || !aNum) continue;
            if (sNum !== 1 && sNum !== 9 && aNum === 1) {
                vTxt = vTxt.replace(/^بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ\s*/, '');
            }
            if (!surahs[sNum]) surahs[sNum] = [];
            surahs[sNum].push({ ayah: aNum, text: vTxt });
        }

        var units = [];
        for (var s = 1; s <= 114; s++) {
            var ayahs = surahs[s] || [];
            var blocks = [];
            if (s !== 1 && s !== 9) {
                blocks.push({ div: 'verse', kind: 'basmala', text: 'بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ' });
            }
            if (ayahs.length) {
                blocks.push({
                    div: 'verse',
                    kind: 'ayah_stream',
                    ayahs: ayahs,
                    text: ayahs.map(function (x) { return x.text + ' ﴿' + toArabicDigits(x.ayah) + '﴾'; }).join(' ')
                });
            }
            units.push({
                key: String(s),
                letter: toArabicDigits(s),
                title: 'سورة ' + (SURAH_NAMES[s] || s),
                kicker: 'السورة ' + toArabicDigits(s) + ' • عدد آياتها ' + toArabicDigits(ayahs.length),
                blocks: blocks
            });
        }

        return {
            navMode: 'surah',
            lettersOrder: [],
            divisions: ['verse'],
            cycles: [{ id: 'mushaf', title: 'المصحف الشريف (١١٤ سورة)', units: units }]
        };
    }

    function parseProphetsBook(raw) {
        var lines = raw.split('\n');
        var units = [];
        var currentUnit = null;
        var currentDiv = 'rule';
        var introBlocks = [];

        for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln) continue;

            if (/^[٠-٩0-9]+\s*#{3,}/.test(ln)) {
                if (currentUnit) units.push(currentUnit);
                var num = parseInt(toAsciiDigits(ln.match(/^[٠-٩0-9]+/)[0]), 10);
                var letter = ABJAD_28[num - 1] || String(num);
                currentUnit = {
                    key: letter,
                    letter: letter,
                    title: 'الوحدة ' + toArabicDigits(num),
                    kicker: 'باب الحرف (' + letter + ') • المنزلة ' + toArabicDigits(num) + ' من ٢٨',
                    blocks: []
                };
                currentDiv = 'rule';
                continue;
            }

            if (!currentUnit) {
                introBlocks.push({ div: 'rule', text: ln });
                continue;
            }

            if (/^الوَحْدَةُ|^الوحدة/.test(ln)) {
                currentUnit.title = ln;
                continue;
            }
            if (/^أَوَّلًا|^أولاً/.test(ln)) {
                currentDiv = 'rule';
                currentUnit.blocks.push({ div: currentDiv, isSubhead: true, text: ln });
                continue;
            }
            if (/^ثَانِيًا|^ثانياً/.test(ln)) {
                currentDiv = 'lab';
                currentUnit.blocks.push({ div: currentDiv, isSubhead: true, text: ln });
                continue;
            }
            if (/^ثَالِثًا|^ثالثاً/.test(ln)) {
                currentDiv = 'story';
                currentUnit.blocks.push({ div: currentDiv, isSubhead: true, text: ln });
                continue;
            }
            if (/^رَابِعًا|^رابعاً/.test(ln)) {
                currentDiv = 'words';
                currentUnit.blocks.push({ div: currentDiv, isSubhead: true, text: ln });
                continue;
            }

            currentUnit.blocks.push({ div: currentDiv, text: ln });
        }
        if (currentUnit) units.push(currentUnit);

        units.forEach(function (u) {
            var compacted = [];
            var wordBuffer = [];
            u.blocks.forEach(function (b) {
                if (b.div === 'words' && !b.isSubhead && /^[0-9٠-٩]+[\.\-]/.test(b.text)) {
                    wordBuffer.push(b.text);
                    if (wordBuffer.length >= 10) {
                        compacted.push({ div: 'words', text: wordBuffer.join('   •   ') });
                        wordBuffer = [];
                    }
                } else {
                    if (wordBuffer.length) {
                        compacted.push({ div: 'words', text: wordBuffer.join('   •   ') });
                        wordBuffer = [];
                    }
                    compacted.push(b);
                }
            });
            if (wordBuffer.length) {
                compacted.push({ div: 'words', text: wordBuffer.join('   •   ') });
            }
            u.blocks = compacted;
        });

        if (introBlocks.length && units.length) {
            units[0].blocks = [{ div: 'rule', isSubhead: true, text: 'مدخل الكتاب: خريطة السماوات السبع وحروف أبجد هوز' }]
                .concat([{ div: 'rule', text: introBlocks.slice(0, 28).map(function (x) { return x.text; }).join(' — ') }])
                .concat([{ div: 'rule', isSubhead: true, text: units[0].title }])
                .concat(units[0].blocks);
        }

        return {
            navMode: 'abjad',
            lettersOrder: ABJAD_28,
            divisions: ['rule', 'lab', 'story', 'words'],
            cycles: [{ id: 'c1', title: 'الوحدات الثماني والعشرون (أ – غ)', units: units }]
        };
    }

    function parseSirrHoorBook(raw) {
        var lines = raw.split('\n');
        var units = [];
        var currentCat = 'رسالة الحقوق';
        var currentUnit = null;
        var currentDiv = 'verse';

        for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln || /^#{4,}\.?$/.test(ln) || /^-{3,}$/.test(ln)) continue;

            if (/^حقوق\s+/.test(ln) && ln.length < 45) {
                currentCat = ln;
                continue;
            }
            var mRight = ln.match(/^([0-9٠-٩]+)\.\s*(حق[^\n]+)$/);
            if (mRight) {
                if (currentUnit) units.push(currentUnit);
                var rNum = parseInt(toAsciiDigits(mRight[1]), 10);
                currentUnit = {
                    key: String(rNum),
                    letter: toArabicDigits(rNum),
                    title: toArabicDigits(rNum) + '. ' + mRight[2].trim(),
                    kicker: currentCat + ' • الحق ' + toArabicDigits(rNum) + ' من ٥٠',
                    blocks: []
                };
                currentDiv = 'verse';
                continue;
            }
            if (!currentUnit) continue;

            if (/^🌷|^قصة\s+|حور\s+و/.test(ln) && ln.length < 85) {
                currentDiv = 'story';
                currentUnit.blocks.push({ div: 'story', isSubhead: true, text: ln });
                continue;
            }
            currentUnit.blocks.push({ div: currentDiv, text: ln.replace(/^>\s*/, '') });
        }
        if (currentUnit) units.push(currentUnit);

        units.forEach(function (u) {
            var merged = [];
            var storyBuf = [];
            var storyLen = 0;
            function flushStory() {
                if (!storyBuf.length) return;
                merged.push({ div: 'story', text: storyBuf.join(' ') });
                storyBuf = [];
                storyLen = 0;
            }
            u.blocks.forEach(function (b) {
                if (b.div === 'story' && !b.isSubhead) {
                    storyBuf.push(b.text);
                    storyLen += b.text.length;
                    if (storyLen >= 380) {
                        flushStory();
                    }
                } else {
                    flushStory();
                    merged.push(b);
                }
            });
            flushStory();
            u.blocks = merged;
        });

        return {
            navMode: 'rights',
            lettersOrder: units.map(function (u) { return u.letter; }),
            divisions: ['verse', 'story'],
            cycles: [{ id: 'rights50', title: 'الحقوق الخمسون وقصصها التربوية (١ – ٥٠)', units: units }]
        };
    }

    function parseLogicBook(raw) {
        var lines = raw.split('\n');
        var cycles = [];
        var currentLayerTitle = 'الطبقة الأولى';
        var currentCycle = null;
        var currentRay = '';

        for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln) continue;

            if (/^(?:أولاً|ثانياً|ثالثاً|رابعاً|خامساً|سادساً|سابعاً|تنتظم الطبقة)/.test(ln) || /^الطبقة\s+/.test(ln)) {
                currentLayerTitle = ln.replace(/^[^:]+:\s*/, '').trim();
                continue;
            }
            if (/^الدورة\s+\S+\s+من\s+حروف\s+أبجد/.test(ln) || /^الدورة\s+(?:الأولى|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة)/.test(ln)) {
                currentCycle = {
                    id: 'cyc_' + (cycles.length + 1),
                    title: 'الدورة ' + toArabicDigits(cycles.length + 1) + ' — ' + currentLayerTitle.split('(')[0].trim(),
                    units: []
                };
                cycles.push(currentCycle);
                continue;
            }
            if (/^الشعاع\s+/.test(ln)) {
                currentRay = ln;
                continue;
            }

            var mLesson = ln.match(/^•?\s*درس\s*([0-9٠-٩]+)\s*[—\-–]\s*حرف\s*\(([^)]+)\)\s*[،,]\s*([^:]+):\s*(.+)$/);
            if (mLesson) {
                if (!currentCycle) {
                    currentCycle = { id: 'cyc_1', title: 'الدورة ١ — ' + currentLayerTitle, units: [] };
                    cycles.push(currentCycle);
                }
                var rawLet = normLetter(mLesson[2]);
                var surahSpec = mLesson[3].trim();
                var explanation = mLesson[4].trim();

                var refs = [];
                var rxRef = /\(([0-9٠-٩]+)\s*:\s*([0-9٠-٩]+)(?:\s*[–\-]\s*([0-9٠-٩]+))?[^)]*\)/g;
                var mR;
                while ((mR = rxRef.exec(surahSpec)) !== null) {
                    refs.push({
                        surah: parseInt(toAsciiDigits(mR[1]), 10),
                        from: parseInt(toAsciiDigits(mR[2]), 10),
                        to: mR[3] ? parseInt(toAsciiDigits(mR[3]), 10) : parseInt(toAsciiDigits(mR[2]), 10)
                    });
                }

                var blocks = [];
                if (currentRay) {
                    blocks.push({ div: 'rule', isSubhead: true, text: currentRay });
                }
                blocks.push({
                    div: 'verse',
                    kind: 'logic_quran_ref',
                    refs: refs,
                    surahSpec: surahSpec,
                    text: 'المقطع القرآني المقرّر: ' + surahSpec
                });
                blocks.push({
                    div: 'rule',
                    label: 'ميزان التدبّر والمنطق:',
                    text: explanation
                });

                currentCycle.units.push({
                    key: rawLet,
                    letter: rawLet,
                    title: 'باب الحرف (' + rawLet + ') — ' + surahSpec,
                    kicker: currentCycle.title + ' • الدرس ' + toArabicDigits(toAsciiDigits(mLesson[1])),
                    blocks: blocks
                });
            } else if (currentCycle && currentCycle.units.length) {
                currentCycle.units[currentCycle.units.length - 1].blocks.push({ div: 'rule', text: ln });
            }
        }

        var normalizedCycles = [];
        cycles.forEach(function (c) {
            if (c.units.length <= 28) {
                normalizedCycles.push(c);
            } else {
                for (var idx = 0; idx < c.units.length; idx += 28) {
                    var slice = c.units.slice(idx, idx + 28);
                    normalizedCycles.push({
                        id: 'cyc_n_' + (normalizedCycles.length + 1),
                        title: 'الدورة الأبجدية ' + toArabicDigits(normalizedCycles.length + 1) + ' من ٢٨',
                        units: slice
                    });
                }
            }
        });
        normalizedCycles.forEach(function (c, idx) {
            c.title = 'الدورة الأبجدية ' + toArabicDigits(idx + 1) + ' من ٢٨ (' + toArabicDigits(c.units.length) + ' درساً)';
        });

        return {
            navMode: 'abjad',
            lettersOrder: ABJAD_28,
            divisions: ['verse', 'rule'],
            cycles: normalizedCycles
        };
    }

    function parseTajweedOrSports(raw) {
        var lines = raw.split('\n');
        var units = [];
        var unitMap = {};
        var currentWing = '';
        var currentUnit = null;
        var inQaBank = false;

        for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln) continue;

            if (/^الجناح\s+/.test(ln)) {
                currentWing = ln;
                inQaBank = false;
                continue;
            }
            if (/^بنك الأسئلة/.test(ln)) {
                inQaBank = true;
                continue;
            }

            if (inQaBank) {
                var mQa = ln.match(/^[0-9٠-٩]+\.\s*\(([^)]+)\)\s*:\s*(.+)$/);
                if (mQa) {
                    var qLet = normLetter(mQa[1]);
                    if (unitMap[qLet]) {
                        unitMap[qLet].blocks.push({
                            div: 'qa',
                            label: 'سؤال المراجعة (' + qLet + '):',
                            text: mQa[2].trim()
                        });
                    }
                    continue;
                }
            }

            var mUnit = ln.match(/^([0-9٠-٩]+)\.\s*الحرف\s*\(([^)]+)\)\s*[—\-–]\s*(.+)$/);
            if (mUnit) {
                inQaBank = false;
                var uNum = parseInt(toAsciiDigits(mUnit[1]), 10);
                var letKey = normLetter(mUnit[2]);
                var rest = mUnit[3].trim();
                currentUnit = {
                    key: letKey,
                    letter: letKey,
                    title: 'باب الحرف (' + letKey + ') — ' + rest.split(/\s+/).slice(0, 8).join(' '),
                    kicker: (currentWing || ('الوحدة ' + toArabicDigits(uNum) + ' من ٢٨')),
                    blocks: []
                };
                if (rest.length > 55) {
                    currentUnit.title = 'باب الحرف (' + letKey + ') — ' + rest.slice(0, 52).split(' ').slice(0, -1).join(' ');
                    currentUnit.blocks.push({ div: 'rule', label: 'التأصيل العلمي:', text: rest });
                } else {
                    currentUnit.title = 'باب الحرف (' + letKey + ') — ' + rest;
                }
                units.push(currentUnit);
                unitMap[letKey] = currentUnit;
                continue;
            }

            if (!currentUnit) continue;

            var mLvl = ln.match(/^•?\s*المستوى\s*([0-9٠-٩]+)\s*:\s*(.+)$/);
            if (mLvl) {
                var lvlN = parseInt(toAsciiDigits(mLvl[1]), 10);
                currentUnit.blocks.push({
                    div: 'lvl' + lvlN,
                    label: 'المستوى ' + toArabicDigits(lvlN) + ':',
                    text: mLvl[2].trim()
                });
                continue;
            }
            if (/^•?\s*الهدف والفائدة/.test(ln)) {
                currentUnit.blocks.push({
                    div: 'lab',
                    text: ln.replace(/^•\s*/, '')
                });
                continue;
            }

            currentUnit.blocks.push({ div: 'rule', text: ln });
        }

        return {
            navMode: 'abjad',
            lettersOrder: ABJAD_28,
            divisions: ['rule', 'lab', 'lvl1', 'lvl2', 'lvl3', 'lvl4', 'lvl5', 'lvl6', 'lvl7', 'qa'],
            cycles: [{ id: 'c1', title: 'الوحدات الأبجدية الكاملة (أ – غ)', units: units }]
        };
    }

    function parseBayanBook(raw) {
        var lines = raw.split('\n');
        var cycles = [];
        var currentCycle = null;
        var currentHeaven = '';
        var currentUnit = null;

        for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln) continue;

            if (/^الدورة\s+(?:الأولى|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة)/.test(ln)) {
                currentCycle = {
                    id: 'cyc_' + (cycles.length + 1),
                    title: ln,
                    units: []
                };
                cycles.push(currentCycle);
                currentUnit = null;
                continue;
            }
            if (/^السماء\s+(?:الأولى|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة)/.test(ln)) {
                currentHeaven = ln;
                continue;
            }

            var mLes = ln.match(/^الدرس\s*([0-9٠-٩]+)\s*[—\-–]\s*حرف\s*\(([^)]+)\)(.*)$/);
            if (mLes) {
                if (!currentCycle) {
                    currentCycle = { id: 'cyc_1', title: 'الدورة الأولى الكاملة', units: [] };
                    cycles.push(currentCycle);
                }
                var letKey = normLetter(mLes[2]);
                var tail = mLes[3].replace(/^\s*\|\s*/, '').replace(/^\s*[—\-–:]\s*/, '').trim();
                currentUnit = {
                    key: letKey,
                    letter: letKey,
                    title: tail ? ('باب الحرف (' + letKey + ') — ' + tail) : ('باب الحرف (' + letKey + ') — الدرس ' + toArabicDigits(toAsciiDigits(mLes[1]))),
                    kicker: currentHeaven || currentCycle.title,
                    blocks: []
                };
                currentCycle.units.push(currentUnit);
                continue;
            }

            if (!currentUnit) continue;

            var divType = 'rule';
            if (/^•?\s*(?:في صفحتك التفاعلية|توقيعك الخطي|مختبر|مرسم)/.test(ln)) {
                divType = 'lab';
            } else if (/^[«﴿]/.test(ln) || (ln.indexOf('﴿') !== -1 && ln.length < 240)) {
                divType = 'verse';
            }
            currentUnit.blocks.push({ div: divType, text: ln.replace(/^•\s*/, '') });
        }

        return {
            navMode: 'abjad',
            lettersOrder: ABJAD_28,
            divisions: ['verse', 'rule', 'lab'],
            cycles: cycles.length ? cycles : [{ id: 'c1', title: 'الدورة الأولى', units: [] }]
        };
    }

    function parseAdabBook(raw, slug) {
        var lines = raw.split('\n');
        var isAlphaOrder = (slug === '14_adab_v1' || slug === '15_adab_v2');
        var lettersList = isAlphaOrder ? ALPHA_28 : ABJAD_28;
        var cycles = [];
        var currentCycle = null;
        var currentUnit = null;

        for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln) continue;

            if (/^(?:الدورة|الدّورة)\s+(?:الأولى|الاولى|الثانية|الثّانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة)/.test(ln)) {
                currentCycle = {
                    id: 'cyc_' + (cycles.length + 1),
                    title: ln,
                    units: []
                };
                cycles.push(currentCycle);
                currentUnit = null;
                continue;
            }

            var mBracket = ln.match(/^([0-9٠-٩]+)\.\s*\[([^\]]+)\]\s*(.+)$/);
            if (mBracket) {
                if (!currentCycle) {
                    currentCycle = { id: 'cyc_1', title: 'الدورة الأولى', units: [] };
                    cycles.push(currentCycle);
                }
                var bTag = mBracket[2].trim();
                var letKey1 = normLetter(bTag.split(/[\s–\-]/)[0]);
                var body1 = mBracket[3].trim();
                var title1 = 'باب الحرف (' + letKey1 + ') — ' + bTag;
                var mTitleSplit = body1.match(/^([^)×]{3,55}×[^()]{2,55}(?:\([^)]+\))?)\s+(.+)$/);
                if (mTitleSplit) {
                    title1 = 'باب الحرف (' + letKey1 + ') — ' + mTitleSplit[1].trim();
                    body1 = mTitleSplit[2].trim();
                }
                currentUnit = {
                    key: letKey1,
                    letter: letKey1,
                    title: title1,
                    kicker: currentCycle.title + ' • [' + bTag + ']',
                    blocks: [{ div: 'rule', text: body1 }]
                };
                currentCycle.units.push(currentUnit);
                continue;
            }

            var mAlpha = ln.match(/^([0-9٠-٩]+)\.\s*([^\n(]{2,55})\(([أ-ي]|هـ)\)\s*(.*)$/);
            if (mAlpha) {
                if (!currentCycle) {
                    currentCycle = { id: 'cyc_1', title: 'الدورة الأولى الكاملة (٢٨ قصة)', units: [] };
                    cycles.push(currentCycle);
                }
                var letKey2 = normLetter(mAlpha[3]);
                var stTitle = mAlpha[2].trim();
                var after = mAlpha[4].replace(/^•\s*/, '').trim();
                currentUnit = {
                    key: letKey2,
                    letter: letKey2,
                    title: 'باب الحرف (' + letKey2 + ') — ' + stTitle,
                    kicker: currentCycle.title,
                    blocks: []
                };
                if (after) {
                    currentUnit.blocks.push({ div: 'rule', text: after });
                }
                currentCycle.units.push(currentUnit);
                continue;
            }

            var mNumStory = ln.match(/^([0-9٠-٩]+)\.\s*(.+)$/);
            if (mNumStory && !isAlphaOrder) {
                if (!currentCycle) {
                    currentCycle = { id: 'cyc_1', title: 'الدورة الأولى', units: [] };
                    cycles.push(currentCycle);
                }
                var sIdx = parseInt(toAsciiDigits(mNumStory[1]), 10);
                var mappedLet = ABJAD_28[(sIdx - 1) % 28] || String(sIdx);
                var fullRest = mNumStory[2].trim();
                var stHead = 'باب الحرف (' + mappedLet + ') — الوحدة ' + toArabicDigits(sIdx);
                var stContent = fullRest;
                var mParen = fullRest.match(/^([^(]{3,65}\([^)]+\))\s*(.+)$/);
                if (mParen) {
                    stHead = 'باب الحرف (' + mappedLet + ') — ' + mParen[1].trim();
                    stContent = mParen[2].trim();
                }
                currentUnit = {
                    key: mappedLet,
                    letter: mappedLet,
                    title: stHead,
                    kicker: currentCycle.title,
                    blocks: [{ div: 'story', text: stContent }]
                };
                currentCycle.units.push(currentUnit);
                continue;
            }

            if (currentUnit) {
                var dType = /^•?\s*مرآةُ الدّرس/.test(ln) ? 'rule' : 'story';
                currentUnit.blocks.push({ div: dType, text: ln.replace(/^•\s*/, '') });
            }
        }

        return {
            navMode: 'abjad',
            lettersOrder: lettersList,
            divisions: ['rule', 'story'],
            cycles: cycles
        };
    }

    function parseScienceBook(raw) {
        var lines = raw.split('\n');
        var cycles = [];
        var currentCycle = null;
        var currentUnit = null;
        var sectionMode = 'lessons';
        var targetCycleIdx = 0;

        function getOrCreateCycle(idx, titleHint) {
            while (cycles.length <= idx) {
                var n = cycles.length + 1;
                cycles.push({
                    id: 'cyc_' + n,
                    title: titleHint || ('الدورة الأبجدية ' + toArabicDigits(n)),
                    units: [],
                    unitByLetter: {}
                });
            }
            return cycles[idx];
        }

        for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln) continue;

            if (/^القسمُ الثّاني|^أوّلاً:\s*(?:أسئلة|ومضات)/.test(ln)) {
                sectionMode = 'qa'; targetCycleIdx = 0; currentUnit = null; continue;
            }
            if (/^ثانياً:\s*أسئلة/.test(ln)) {
                sectionMode = 'qa'; targetCycleIdx = 1; currentUnit = null; continue;
            }
            if (/^ثالثاً:\s*أسئلة/.test(ln)) {
                sectionMode = 'qa'; targetCycleIdx = 2; currentUnit = null; continue;
            }
            if (/^رابعاً:\s*أسئلة/.test(ln)) {
                sectionMode = 'qa'; targetCycleIdx = 3; currentUnit = null; continue;
            }
            if (/^خامساً:\s*أسئلة/.test(ln)) {
                sectionMode = 'qa'; targetCycleIdx = 4; currentUnit = null; continue;
            }
            if (/^سادساً:\s*أسئلة/.test(ln)) {
                sectionMode = 'qa'; targetCycleIdx = 5; currentUnit = null; continue;
            }
            if (/^القسمُ الثّالث|^(?:ثالثاً:\s*)?أوصافُ (?:الصّور|المشاهد)|^(?:أوّلاً:\s*)?مشاهدُ (?:القسمِ الأوّل|الدّورةِ الأولى)/.test(ln)) {
                sectionMode = 'scene'; targetCycleIdx = 0; currentUnit = null; continue;
            }
            if (/^(?:ثانياً:\s*)?مشاهدُ (?:القسمِ الثّاني|الدّورةِ الثّانية)/.test(ln)) {
                sectionMode = 'scene'; targetCycleIdx = 1; currentUnit = null; continue;
            }
            if (/^(?:ثالثاً:\s*)?مشاهدُ الدّورةِ الثّالثة/.test(ln)) {
                sectionMode = 'scene'; targetCycleIdx = 2; currentUnit = null; continue;
            }

            if (sectionMode === 'lessons' && /^(?:كتابُ العلوم[^\n]*القسمُ (?:الأوّل|الثّاني)|الدّورةُ\s+(?:الأولى|الثّانية|الثّالثة|الرّابعة|الخامسة|السّادسة|السّابعة))/.test(ln)) {
                currentCycle = getOrCreateCycle(cycles.length, ln);
                currentCycle.title = ln;
                currentUnit = null;
                continue;
            }

            if (sectionMode === 'lessons') {
                var mSciUnit = ln.match(/^(?:[0-9٠-٩]+\.|•)\s*الحرف\s*\(([^)]+)\)\s*[\-—–]\s*(.+)$/);
                if (mSciUnit) {
                    var letKey = normLetter(mSciUnit[1]);
                    if (!currentCycle || (letKey === 'أ' && currentCycle.units.length >= 20)) {
                        currentCycle = getOrCreateCycle(cycles.length, 'الدورة الأبجدية ' + toArabicDigits(cycles.length + 1));
                    }
                    var rest = mSciUnit[2].trim();
                    var uTitle = rest;
                    var firstBlock = null;
                    var colonIdx = rest.indexOf(':');
                    if (colonIdx > 0 && colonIdx < rest.length - 2) {
                        uTitle = rest.slice(0, colonIdx).trim();
                        firstBlock = rest.slice(colonIdx + 1).trim();
                    }
                    currentUnit = {
                        key: letKey,
                        letter: letKey,
                        title: 'باب الحرف (' + letKey + ') — ' + uTitle.replace(/:$/, ''),
                        kicker: currentCycle.title,
                        blocks: []
                    };
                    if (firstBlock) {
                        currentUnit.blocks.push({ div: 'rule', text: firstBlock });
                    }
                    currentCycle.units.push(currentUnit);
                    currentCycle.unitByLetter[letKey] = currentUnit;
                    continue;
                }
                if (currentUnit) {
                    currentUnit.blocks.push({ div: 'rule', text: ln.replace(/^[•◦]\s*/, '') });
                }
            } else if (sectionMode === 'qa') {
                var mQaHeader = ln.match(/^(?:[0-9٠-٩]+\.|•)?\s*أسئلةُ الحرف\s*\(([^)]+)\)(.*)$/);
                var mQaInline = ln.match(/^([0-9٠-٩]+)\.\s*(?:سؤالُ الحرف\s*)?\(([^)]+)\)\s*[\-—–:]\s*(.+)$/);
                if (mQaHeader) {
                    var qLet = normLetter(mQaHeader[1]);
                    if (qLet === 'أ' && currentUnit && currentUnit.key === 'غ' && targetCycleIdx + 1 < cycles.length) {
                        targetCycleIdx++;
                    }
                    var cyc = cycles[targetCycleIdx] || cycles[cycles.length - 1];
                    currentUnit = (cyc && cyc.unitByLetter[qLet]) || null;
                    if (currentUnit) {
                        currentUnit.blocks.push({ div: 'qa', isSubhead: true, text: 'الأسئلة التفاعلية — الحرف (' + qLet + ')' + mQaHeader[2] });
                    }
                } else if (mQaInline) {
                    var qLet2 = normLetter(mQaInline[2]);
                    var cyc2 = cycles[targetCycleIdx] || cycles[cycles.length - 1];
                    var uTarget = (cyc2 && cyc2.unitByLetter[qLet2]) || (cyc2 && cyc2.units[cyc2.units.length - 1]);
                    if (uTarget) {
                        uTarget.blocks.push({ div: 'qa', label: 'سؤال (' + qLet2 + '):', text: mQaInline[3].trim() });
                    }
                } else {
                    var cycFallback = cycles[targetCycleIdx] || cycles[cycles.length - 1];
                    var mAnyLet = ln.match(/\(([أ-ي]|هـ)(?:-[0-9]+)?\)/);
                    var uDest = currentUnit;
                    if (!uDest && mAnyLet && cycFallback) {
                        uDest = cycFallback.unitByLetter[normLetter(mAnyLet[1])];
                    }
                    if (!uDest && cycFallback && cycFallback.units.length) {
                        uDest = cycFallback.units[cycFallback.units.length - 1];
                    }
                    if (uDest) {
                        uDest.blocks.push({ div: 'qa', text: ln.replace(/^[•◦]\s*/, '') });
                    }
                }
            } else if (sectionMode === 'scene') {
                var mSc = ln.match(/\(([أ-ي]|هـ)(?:-[0-9٠-٩]+)?\)/);
                var cycSc = cycles[targetCycleIdx] || cycles[cycles.length - 1];
                var uSc = (mSc && cycSc && cycSc.unitByLetter[normLetter(mSc[1])])
                    || (cycSc && cycSc.units[cycSc.units.length - 1]);
                if (uSc) {
                    uSc.blocks.push({ div: 'scene', label: 'المشهد المصوّر:', text: ln.replace(/^[•◦0-9٠-٩\.\s]+/, '') });
                }
            }
        }

        return {
            navMode: 'abjad',
            lettersOrder: ABJAD_28,
            divisions: ['rule', 'qa', 'scene'],
            cycles: cycles
        };
    }

    function parseMathBook(raw) {
        var lines = raw.split('\n');
        var cycles = [];
        var currentCycle = null;
        var currentWing = '';
        var currentUnit = null;
        var inReview = false;

        for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln || /^={5,}$/.test(ln)) continue;
            var plain = stripTashkeel(ln);

            if (/^\*{0,2}المرجع (?:التأسيسي|التخصصي) لمسار اليدين/.test(plain) ||
                /^=*\s*الدورة\s+(?:الأولى|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة)/.test(plain)) {
                var cleanHdr = ln.replace(/^=+|=+$/g, '').replace(/\*\*/g, '').trim();
                if (!currentCycle || currentCycle.units.length >= 20) {
                    currentCycle = {
                        id: 'cyc_' + (cycles.length + 1),
                        title: 'الدورة ' + toArabicDigits(cycles.length + 1) + ' في المجلد',
                        subtitle: cleanHdr,
                        units: []
                    };
                    cycles.push(currentCycle);
                    currentWing = '';
                }
                inReview = false;
                continue;
            }

            if (/^(?:##\s*)?الجناح\s+/.test(plain)) {
                currentWing = ln.replace(/^#+\s*/, '').trim();
                inReview = false;
                continue;
            }
            if (/^(?:###\s*)?مراجعة الجناح/.test(plain) || /^={3,}\s*اختبار نهاية/.test(plain)) {
                inReview = true;
                if (currentUnit) {
                    currentUnit.blocks.push({ div: 'qa', isSubhead: true, text: ln.replace(/^#+\s*/, '').replace(/^=+|=+$/g, '').trim() });
                }
                continue;
            }

            var mU1 = plain.match(/^([0-9٠-٩]+)\.\s*الحرف\s*\(([^)]+)\)\s*[—\-–]\s*(.+)$/);
            var mU2 = plain.match(/^###\s*الوحدة\s*\(?([0-9٠-٩]+)\)?\s*(?:[—\-–]\s*حرف\s*)?\(([^)]+)\)\s*:\s*(.+)$/);
            var mU = mU2 || mU1;
            if (mU) {
                if (!currentCycle || (normLetter(mU[2]) === 'أ' && currentCycle.units.length >= 20)) {
                    currentCycle = {
                        id: 'cyc_' + (cycles.length + 1),
                        title: 'الدورة ' + toArabicDigits(cycles.length + 1) + ' في المجلد',
                        units: []
                    };
                    cycles.push(currentCycle);
                }
                var letKey = normLetter(mU[2]);
                var origTitle = mU[3];
                if (mU2) {
                    var cIdx = ln.indexOf(':');
                    if (cIdx !== -1) origTitle = ln.slice(cIdx + 1);
                } else if (mU1) {
                    var mOrig1 = ln.match(/\([^)]+\)\s*[—\-–]\s*(.+)$/);
                    if (mOrig1) origTitle = mOrig1[1];
                }
                currentUnit = {
                    key: letKey,
                    letter: letKey,
                    title: 'باب الحرف (' + letKey + ') — ' + origTitle.replace(/\*\*/g, '').trim(),
                    kicker: currentWing || currentCycle.title,
                    blocks: []
                };
                currentCycle.units.push(currentUnit);
                inReview = false;
                continue;
            }

            if (!currentUnit) continue;

            var cleanLn = ln.replace(/^[\-•]\s*/, '');
            var plainClean = stripTashkeel(cleanLn);
            var divType = inReview ? 'qa' : 'rule';
            if (/^\*{0,2}(?:مختبر اليدين|التطبيق الهندسي العملي|التطبيق العملي)/.test(plainClean)) {
                divType = 'lab';
            } else if (/^\*{0,2}القاعدة والشرح/.test(plainClean)) {
                divType = 'rule';
            } else if (/^\*{0,2}(?:المثال المحلول|الحل\s*:)/.test(plainClean)) {
                divType = 'story';
            } else if (/^\*{0,2}(?:الأسئلة والأجوبة|أسئلة التقويم)|^[0-9٠-٩]+\./.test(plainClean)) {
                divType = 'qa';
            }
            currentUnit.blocks.push({ div: divType, text: cleanLn });
        }

        cycles.forEach(function (c, idx) {
            c.title = 'الدورة ' + toArabicDigits(idx + 1) + ' (' + toArabicDigits(c.units.length) + ' وحدة أبجدية)';
        });

        return {
            navMode: 'abjad',
            lettersOrder: ABJAD_28,
            divisions: ['lab', 'rule', 'story', 'qa'],
            cycles: cycles
        };
    }

    function parseY18OrganBook(raw) {
        var lines = raw.split('\n');
        var cycle = {
            id: 'cyc_1',
            title: 'التخصصات الجامعية الثمانية والعشرون (أ – غ)',
            units: []
        };
        var currentUnit = null;

        for (var i = 0; i < lines.length; i++) {
            var ln = lines[i].trim();
            if (!ln || /^={5,}$/.test(ln)) continue;
            var plain = stripTashkeel(ln);
            var mSpec = plain.match(/^###\s*التخصص\s*\(?([0-9٠-٩]+)\)?\s*[—\-–]\s*حرف\s*\(([^)]+)\)\s*:\s*(.+)$/);
            if (mSpec) {
                var letKey = normLetter(mSpec[2]);
                var cIdx = ln.indexOf(':');
                var specTitle = cIdx !== -1 ? ln.slice(cIdx + 1).trim() : mSpec[3].trim();
                currentUnit = {
                    key: letKey,
                    letter: letKey,
                    title: 'باب الحرف (' + letKey + ') — ' + specTitle,
                    kicker: 'التخصص الجامعي (' + toArabicDigits(toAsciiDigits(mSpec[1])) + ' من ٢٨)',
                    blocks: []
                };
                cycle.units.push(currentUnit);
                continue;
            }
            if (!currentUnit) continue;

            var cleanLn = ln.replace(/^•\s*/, '');
            var pClean = stripTashkeel(cleanLn);
            var divType = 'rule';
            var isSub = false;
            if (/^الباب العلمي\s*:/.test(pClean)) {
                divType = 'verse';
                isSub = true;
            } else if (/^التعريف والماهية/.test(pClean)) {
                divType = 'verse';
            } else if (/^المحور\s*\(/.test(pClean)) {
                divType = 'rule';
            } else if (/^المخرجات المهنية/.test(pClean)) {
                divType = 'lab';
            }
            currentUnit.blocks.push({ div: divType, isSubhead: isSub, text: cleanLn });
        }

        return {
            navMode: 'abjad',
            lettersOrder: ABJAD_28,
            divisions: ['verse', 'rule', 'lab'],
            cycles: [cycle]
        };
    }


    // ================= محلل الكتب المرن الشامل (يدعم الحروف أ-غ، أو الفصول العامة، أو النص المتصل الحر بلا تقسيم) =================
    var LETTER_NAME_MAP = {
        'الألف': 'أ', 'الالف': 'أ', 'الهمزة': 'أ', 'ألف': 'أ', 'الف': 'أ', 'أ': 'أ', 'ا': 'أ', 'إ': 'أ', 'آ': 'أ',
        'الباء': 'ب', 'باء': 'ب', 'ب': 'ب',
        'التاء': 'ت', 'تاء': 'ت', 'ت': 'ت',
        'الثاء': 'ث', 'ثاء': 'ث', 'ث': 'ث',
        'الجيم': 'ج', 'جيم': 'ج', 'ج': 'ج',
        'الحاء': 'ح', 'حاء': 'ح', 'ح': 'ح',
        'الخاء': 'خ', 'خاء': 'خ', 'خ': 'خ',
        'الدال': 'د', 'دال': 'د', 'د': 'د',
        'الذال': 'ذ', 'ذال': 'ذ', 'ذ': 'ذ',
        'الراء': 'ر', 'راء': 'ر', 'ر': 'ر',
        'الزاي': 'ز', 'الزاء': 'ز', 'زاي': 'ز', 'ز': 'ز',
        'السين': 'س', 'سين': 'س', 'س': 'س',
        'الشين': 'ش', 'شين': 'ش', 'ش': 'ش',
        'الصاد': 'ص', 'صاد': 'ص', 'ص': 'ص',
        'الضاد': 'ض', 'ضاد': 'ض', 'ض': 'ض',
        'الطاء': 'ط', 'طاء': 'ط', 'ط': 'ط',
        'الظاء': 'ظ', 'ظاء': 'ظ', 'ظ': 'ظ',
        'العين': 'ع', 'عين': 'ع', 'ع': 'ع',
        'الغين': 'غ', 'غين': 'غ', 'غ': 'غ',
        'الفاء': 'ف', 'فاء': 'ف', 'ف': 'ف',
        'القاف': 'ق', 'قاف': 'ق', 'ق': 'ق',
        'الكاف': 'ك', 'كاف': 'ك', 'ك': 'ك',
        'اللام': 'ل', 'لام': 'ل', 'ل': 'ل',
        'الميم': 'م', 'ميم': 'م', 'م': 'م',
        'النون': 'ن', 'نون': 'ن', 'ن': 'ن',
        'الهاء': 'هـ', 'هاء': 'هـ', 'ه': 'هـ', 'هـ': 'هـ',
        'الواو': 'و', 'واو': 'و', 'و': 'و',
        'الياء': 'ي', 'ياء': 'ي', 'ي': 'ي'
    };

    function matchCustomLetterHeading(line) {
        var s = line.trim();
        if (!s || s.length > 135) return null;

        // النمط ١: باب الحرف أ / باب الألف / حرف الباء / [حرف أ]
        var m1 = s.match(/^(?:[#=*ـ\-]+\s*)?(?:باب\s+الحرف|باب\s+حرف|حرف|باب)\s*[\(\[\{«"']?\s*(الألف|الالف|الهمزة|الباء|التاء|الثاء|الجيم|الحاء|الخاء|الدال|الذال|الراء|الزاي|الزاء|السين|الشين|الصاد|الضاد|الطاء|الظاء|العين|الغين|الفاء|القاف|الكاف|اللام|الميم|النون|الهاء|الواو|الياء|هـ|[أإآابتثجحخدذرزسشصضطظعغفقكلمنهوي])\s*[\)\]\}"'»]?(?:(?:\s*[:：\-–—|]\s*(.*))|(?:\s*$))/);
        if (m1 && LETTER_NAME_MAP[m1[1]]) {
            var let1 = LETTER_NAME_MAP[m1[1]];
            var rest1 = (m1[2] || '').replace(/^[#=*ـ\-\s]+|[#=*ـ\-\s]+$/g, '').trim();
            return {
                letter: let1,
                title: rest1 ? ('باب الحرف (' + let1 + ') — ' + rest1) : ('باب الحرف (' + let1 + ')')
            };
        }

        // النمط ٢: الوحدة ١ (أ): ... / القسم ٢ - حرف ب: ...
        var m2 = s.match(/^(?:[#=*]+\s*)?(?:الوحدة|القسم|الباب|المحور|الدرس)\s+[٠-٩0-9]+\s*[\(\[\-–—:]\s*(?:حرف\s*)?(هـ|[أإآابتثجحخدذرزسشصضطظعغفقكلمنهوي])\s*[\)\]]?\s*[:：\-–—]?\s*(.*)$/);
        if (m2 && LETTER_NAME_MAP[m2[1]]) {
            var let2 = LETTER_NAME_MAP[m2[1]];
            var rest2 = (m2[2] || '').trim();
            return {
                letter: let2,
                title: rest2 ? ('باب الحرف (' + let2 + ') — ' + rest2) : s.replace(/^[#=*]+\s*/, '')
            };
        }

        // النمط ٣: # أ : عنوان / # (ب) عنوان
        var m3 = s.match(/^#{1,3}\s*[\(\[]?(هـ|[أإآابتثجحخدذرزسشصضطظعغفقكلمنهوي])[\)\]]?\s*[:：\-–—]\s*(.+)$/);
        if (m3 && LETTER_NAME_MAP[m3[1]]) {
            var let3 = LETTER_NAME_MAP[m3[1]];
            return {
                letter: let3,
                title: 'باب الحرف (' + let3 + ') — ' + m3[2].trim()
            };
        }

        return null;
    }

    function matchCustomChapterHeading(line) {
        var s = line.trim();
        if (!s || s.length > 135) return null;

        var mMd = s.match(/^#\s+(.+)$/) || s.match(/^={3,}\s*(.+?)\s*={3,}$/) || s.match(/^\*{3,}\s*(.+?)\s*\*{3,}$/);
        if (mMd) {
            return { title: mMd[1].trim() };
        }

        var mIntro = s.match(/^(?:[#=*]+\s*)?(مقدمة(?:\s+الكتاب|\s+عامة|\s+المؤلف)?|تمهيد|مدخل(?:\s+عام)?|خاتمة(?:\s+الكتاب)?)(?:\s*[:：\-–—]\s*(.*))?$/);
        if (mIntro) {
            var extra = (mIntro[2] || '').trim();
            return { title: extra ? (mIntro[1] + ' — ' + extra) : mIntro[1] };
        }

        var mChap = s.match(/^(?:[#=*]+\s*)?((?:الفصل|الباب|القسم|المبحث|المحور|المقالة|الرسالة|الجزء|الكتاب|الوحدة|الدرس|المجلس)\s+(?:الأول|الاول|الثاني|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع|العاشر|الحادي\s+عشر|الثاني\s+عشر|الثالث\s+عشر|الرابع\s+عشر|الخامس\s+عشر|[٠-٩0-9]+))(?:\s*[:：\-–—]\s*(.*)|\s+(.*))?$/);
        if (mChap) {
            var tail = ((mChap[2] || mChap[3]) || '').trim();
            // تجنّب التقاط الجمل العادية الطويلة غير المعنونة
            if (tail && tail.split(/\s+/).length > 14 && s.indexOf(':') === -1 && s.indexOf('—') === -1 && s.indexOf('-') === -1) {
                return null;
            }
            return { title: tail ? (mChap[1] + ': ' + tail) : mChap[1] };
        }

        return null;
    }

    function classifyCustomParagraph(line, foundDivs) {
        var s = line.trim();
        if (/^#{2,4}\s+/.test(s)) {
            return { div: 'prose', isSubhead: true, text: s.replace(/^#{2,4}\s+/, '').trim() };
        }
        var clean = s.replace(/^[•●▪❖\-–]\s*/, '').trim();

        var mVerse = clean.match(/^(?:الآية|آية|الشاهد القرآني|الشاهد|قال تعالى|آيات)\s*[:：\-–—]\s*(.+)$/);
        if (mVerse) { foundDivs.verse = true; return { div: 'verse', label: 'الآية:', text: mVerse[1].trim() }; }

        var mRule = clean.match(/^(?:القاعدة|قاعدة|الخلاصة|خلاصة|الحكمة|الضابط|الفائدة)\s*[:：\-–—]\s*(.+)$/);
        if (mRule) { foundDivs.rule = true; return { div: 'rule', label: 'القاعدة:', text: mRule[1].trim() }; }

        var mStory = clean.match(/^(?:القصة|قصة|الحكاية|المشهد|السرد)\s*[:：\-–—]\s*(.+)$/);
        if (mStory) { foundDivs.story = true; return { div: 'story', label: 'القصة:', text: mStory[1].trim() }; }

        var mLab = clean.match(/^(?:التجربة|تجربة|المثال|مثال|التطبيق|تطبيق|نشاط)\s*[:：\-–—]\s*(.+)$/);
        if (mLab) { foundDivs.lab = true; return { div: 'lab', label: 'التطبيق:', text: mLab[1].trim() }; }

        var mQa = clean.match(/^(?:السؤال|سؤال|التدريب|تدريب|التمرين|تمرين|فكّر|تأمل)\s*[:：\-–—]\s*(.+)$/);
        if (mQa) { foundDivs.qa = true; return { div: 'qa', label: 'السؤال:', text: mQa[1].trim() }; }

        if (clean.length <= 75 && /[:：]$/.test(clean) && clean.split(/\s+/).length <= 9) {
            return { div: 'prose', isSubhead: true, text: clean };
        }

        return { div: 'prose', text: s };
    }

    function parseFlexibleCustomBook(raw, parserMode, bookTitle) {
        var cleanRaw = String(raw || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
        var rawLines = cleanRaw.split('\n');
        var lines = [];
        for (var i = 0; i < rawLines.length; i++) {
            var t = rawLines[i].trim();
            if (!t) continue;
            if (/^[-=_*ـ]{4,}$/.test(t)) continue;
            lines.push(t);
        }

        var letterMatches = [];
        var chapterMatches = [];
        for (var j = 0; j < lines.length; j++) {
            var lm = matchCustomLetterHeading(lines[j]);
            if (lm) letterMatches.push({ idx: j, info: lm });
            else {
                var cm = matchCustomChapterHeading(lines[j]);
                if (cm) chapterMatches.push({ idx: j, info: cm });
            }
        }

        var resolvedMode = 'continuous';
        if (parserMode === 'custom_continuous') {
            resolvedMode = 'continuous';
        } else if (parserMode === 'custom_abjad') {
            resolvedMode = letterMatches.length >= 1 ? 'abjad' : (chapterMatches.length >= 1 ? 'chapters' : 'continuous');
        } else if (parserMode === 'custom_chapters') {
            resolvedMode = chapterMatches.length >= 1 ? 'chapters' : (letterMatches.length >= 2 ? 'abjad' : 'continuous');
        } else {
            // custom_auto: اكتشاف ذكي تلقائي
            if (letterMatches.length >= 2) resolvedMode = 'abjad';
            else if (chapterMatches.length >= 1) resolvedMode = 'chapters';
            else resolvedMode = 'continuous';
        }

        var foundDivs = {};
        var units = [];

        if (resolvedMode === 'abjad') {
            var currentUnit = null;
            var introBlocks = [];
            var seenLetters = [];

            for (var a = 0; a < lines.length; a++) {
                var lHit = matchCustomLetterHeading(lines[a]);
                if (lHit) {
                    if (currentUnit && currentUnit.blocks.length) {
                        units.push(currentUnit);
                    }
                    var uKey = lHit.letter;
                    // في حال تكرر الحرف نفسه في دورة ثانية داخل نفس الملف ندمجه أو نميزه
                    var existingSame = null;
                    for (var eu = 0; eu < units.length; eu++) {
                        if (units[eu].key === uKey) { existingSame = units[eu]; break; }
                    }
                    if (existingSame) {
                        currentUnit = existingSame;
                        currentUnit.blocks.push({ div: 'prose', isSubhead: true, text: '❖ ' + lHit.title });
                        currentUnit._reused = true;
                    } else {
                        seenLetters.push(uKey);
                        currentUnit = {
                            key: uKey,
                            letter: uKey,
                            title: lHit.title,
                            kicker: 'باب الحرف (' + uKey + ')',
                            blocks: []
                        };
                    }
                    continue;
                }
                var blkA = classifyCustomParagraph(lines[a], foundDivs);
                if (currentUnit) {
                    currentUnit.blocks.push(blkA);
                } else {
                    introBlocks.push(blkA);
                }
            }
            if (currentUnit && !currentUnit._reused && currentUnit.blocks.length) {
                units.push(currentUnit);
            }
            if (introBlocks.length) {
                units.unshift({
                    key: 'مقدمة',
                    letter: 'مقدمة',
                    title: (bookTitle ? ('مقدمة ' + bookTitle) : 'مقدمة الكتاب'),
                    kicker: 'فاتحة الكتاب ومقدمته',
                    blocks: introBlocks
                });
            }

            // تحديد ترتيب الحروف (أبجد هوز أو أ ب ت ث)
            var orderRef = ABJAD_28;
            var idxTa = seenLetters.indexOf('ت');
            var idxJim = seenLetters.indexOf('ج');
            if (idxTa !== -1 && idxJim !== -1 && idxTa < idxJim) {
                orderRef = ALPHA_28;
            }
            var finalLettersOrder = units.some(function (u) { return u.key === 'مقدمة'; })
                ? ['مقدمة'].concat(orderRef)
                : orderRef;

            var divListA = ['verse', 'rule', 'lab', 'story', 'qa'].filter(function (k) { return !!foundDivs[k]; });
            return {
                navMode: 'abjad',
                lettersOrder: finalLettersOrder,
                divisions: divListA,
                cycles: [{
                    id: 'custom_abjad_0',
                    title: bookTitle || 'أبواب الكتاب الكاملة',
                    units: units
                }]
            };
        }

        if (resolvedMode === 'chapters') {
            var curChap = null;
            var preBlocks = [];
            var chapCounter = 0;

            for (var c = 0; c < lines.length; c++) {
                var cHit = matchCustomChapterHeading(lines[c]) || matchCustomLetterHeading(lines[c]);
                if (cHit) {
                    if (curChap && curChap.blocks.length) {
                        units.push(curChap);
                    }
                    chapCounter++;
                    var cNumAr = toArabicDigits(chapCounter);
                    curChap = {
                        key: 'ch_' + chapCounter,
                        letter: cNumAr,
                        title: cHit.title,
                        kicker: 'القسم ' + cNumAr + ' من الكتاب',
                        blocks: []
                    };
                    continue;
                }
                var blkC = classifyCustomParagraph(lines[c], foundDivs);
                if (curChap) curChap.blocks.push(blkC);
                else preBlocks.push(blkC);
            }
            if (curChap && curChap.blocks.length) {
                units.push(curChap);
            }
            if (preBlocks.length) {
                units.unshift({
                    key: 'ch_0',
                    letter: 'مقدمة',
                    title: (bookTitle ? ('فاتحة ' + bookTitle) : 'مقدمة الكتاب'),
                    kicker: 'مدخل الكتاب',
                    blocks: preBlocks
                });
            }
            if (!units.length && lines.length) {
                units.push({
                    key: 'ch_1',
                    letter: '١',
                    title: bookTitle || 'محتوى الكتاب',
                    kicker: 'النص الكامل',
                    blocks: lines.map(function (ln) { return classifyCustomParagraph(ln, foundDivs); })
                });
            }

            var divListC = ['verse', 'rule', 'lab', 'story', 'qa'].filter(function (k) { return !!foundDivs[k]; });
            return {
                navMode: 'chapters',
                divisions: divListC,
                cycles: [{
                    id: 'custom_chap_0',
                    title: bookTitle || 'فصول الكتاب',
                    units: units
                }]
            };
        }

        // النمط الثالث: نص متصل حرّ غير مقسّم (يتتالى طبيعياً من أول صفحة إلى آخر صفحة)
        var allBlocks = lines.map(function (ln) {
            return classifyCustomParagraph(ln, foundDivs);
        });
        if (!allBlocks.length) {
            allBlocks.push({ div: 'prose', text: 'هذا الكتاب لا يحتوي على نصوص بعد.' });
        }
        var divListP = ['verse', 'rule', 'lab', 'story', 'qa'].filter(function (k) { return !!foundDivs[k]; });
        return {
            navMode: 'continuous',
            divisions: divListP,
            cycles: [{
                id: 'custom_cont_0',
                title: 'النص الكامل المتصل',
                units: [{
                    key: 'full_book',
                    letter: '📖',
                    title: bookTitle || 'نص الكتاب الكامل',
                    kicker: 'قراءة متتالية متصلة',
                    blocks: allBlocks
                }]
            }]
        };
    }

    function diagnoseCustomBookText(rawText, preferredMode) {
        var cleanRaw = String(rawText || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
        var nonEmpty = cleanRaw.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
        var wordCount = cleanRaw.trim() ? cleanRaw.trim().split(/\s+/).length : 0;
        var parsed = parseFlexibleCustomBook(cleanRaw, preferredMode || 'custom_auto', '');
        var uCount = (parsed.cycles[0] && parsed.cycles[0].units) ? parsed.cycles[0].units.length : 0;
        return {
            charCount: cleanRaw.length,
            wordCount: wordCount,
            lineCount: nonEmpty.length,
            navMode: parsed.navMode,
            unitCount: uCount,
            divisions: parsed.divisions || []
        };
    }

    function parseBookByType(parserType, slug, raw, bookTitle) {
        if (_parsedBookCache[slug]) return _parsedBookCache[slug];
        var parsed;
        if (parserType === 'quran') parsed = parseQuranBook(raw);
        else if (parserType === 'prophets') parsed = parseProphetsBook(raw);
        else if (parserType === 'sirr_hoor') parsed = parseSirrHoorBook(raw);
        else if (parserType === 'logic') parsed = parseLogicBook(raw);
        else if (parserType === 'tajweed_sports') parsed = parseTajweedOrSports(raw);
        else if (parserType === 'bayan') parsed = parseBayanBook(raw);
        else if (parserType === 'adab') parsed = parseAdabBook(raw, slug);
        else if (parserType === 'science') parsed = parseScienceBook(raw);
        else if (parserType === 'math') parsed = parseMathBook(raw);
        else if (parserType === 'y18_organs') parsed = parseY18OrganBook(raw);
        else if (parserType && parserType.indexOf('custom_') === 0) parsed = parseFlexibleCustomBook(raw, parserType, bookTitle || '');
        else parsed = parseFlexibleCustomBook(raw, 'custom_auto', bookTitle || '');


        if (parsed && parsed.navMode === 'abjad' && parsed.cycles && parsed.cycles.length > 1) {
            var avgCharsPerUnit = 0;
            var sampleUnits = parsed.cycles[0].units || [];
            if (sampleUnits.length) {
                var sumChars = 0;
                sampleUnits.forEach(function (u) {
                    u.blocks.forEach(function (b) { sumChars += String(b.text || '').length; });
                });
                avgCharsPerUnit = sumChars / sampleUnits.length;
            }
            if (avgCharsPerUnit > 0 && avgCharsPerUnit < 260 && parserType !== 'logic') {
                var letters = parsed.lettersOrder && parsed.lettersOrder.length ? parsed.lettersOrder : ABJAD_28;
                var unifiedUnits = [];
                letters.forEach(function (letChar) {
                    var combinedBlocks = [];
                    parsed.cycles.forEach(function (cyc) {
                        var matchU = null;
                        for (var k = 0; k < cyc.units.length; k++) {
                            if (cyc.units[k].key === letChar) { matchU = cyc.units[k]; break; }
                        }
                        if (matchU && matchU.blocks.length) {
                            combinedBlocks.push({
                                div: 'rule',
                                isSubhead: true,
                                text: '❖ ' + cyc.title.split('(')[0].trim() + ' — ' + matchU.title.replace(/^باب الحرف\s*\([^)]+\)\s*[—\-–]\s*/, '')
                            });
                            matchU.blocks.forEach(function (b) { combinedBlocks.push(b); });
                        }
                    });
                    if (combinedBlocks.length) {
                        unifiedUnits.push({
                            key: letChar,
                            letter: letChar,
                            title: 'باب الحرف (' + letChar + ') — جميع دورات المجلد متتالية',
                            kicker: 'الباب الجامع لحرف (' + letChar + ') عبر ' + toArabicDigits(parsed.cycles.length) + ' دورات',
                            blocks: combinedBlocks
                        });
                    }
                });
                if (unifiedUnits.length === letters.length) {
                    parsed.cycles.unshift({
                        id: 'cyc_unified_all',
                        title: 'جميع الدورات مجموعةً حسب الحرف (أ – غ)',
                        units: unifiedUnits
                    });
                }
            }
        }

        _parsedBookCache[slug] = parsed;
        return parsed;
    }

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            LIBRARY_SERIES: LIBRARY_SERIES,
            parseBookByType: parseBookByType,
            parseFlexibleCustomBook: parseFlexibleCustomBook,
            diagnoseCustomBookText: diagnoseCustomBookText,
            ABJAD_28: ABJAD_28
        };
        return;
    }

    // ================= حالة التطبيق والتفضيلات الشخصية =================
    var PREFS_KEY = 'al3lm_library_prefs_v1';
    var HL_KEY = 'al3lm_library_user_hl_v1';
    var BM_KEY = 'al3lm_library_bookmarks_v1';

    function loadJsonStore(key, fallback) {
        try {
            var raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }
    function saveJsonStore(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    var savedPrefs = loadJsonStore(PREFS_KEY, {});
    var state = {
        shelfCategory: 'all',
        shelfViewMode: savedPrefs.shelfViewMode || 'series',
        shelfQuery: '',
        activeSeries: null,
        activeVolIdx: 0,
        activeCycleIdx: 0,
        parsedBook: null,
        pages: [],
        unitStartPage: {},
        pageIndex: 0,
        controlsOpen: false,
        fontSize: savedPrefs.fontSize || 21,
        fontFamily: savedPrefs.fontFamily || 'gemini',
        paperTheme: savedPrefs.paperTheme || 'paper-warm',
        twoPageSpread: savedPrefs.twoPageSpread !== undefined ? savedPrefs.twoPageSpread : true,
        lightTashkeel: savedPrefs.lightTashkeel || false,
        divMode: 'highlight',
        highlightedDivs: { verse: true, rule: false, lab: false, story: false, qa: false },
        filterDiv: 'all',
        activePen: null,
        inBookQuery: '',
        drawerMode: null,
        userHighlights: loadJsonStore(HL_KEY, {}),
        bookmarks: loadJsonStore(BM_KEY, [])
    };

    function persistPrefs() {
        saveJsonStore(PREFS_KEY, {
            shelfViewMode: state.shelfViewMode,
            fontSize: state.fontSize,
            fontFamily: state.fontFamily,
            paperTheme: state.paperTheme,
            twoPageSpread: state.twoPageSpread,
            lightTashkeel: state.lightTashkeel
        });
    }

    function getFontStack(code) {
        if (code === 'amiri') return "'Amiri', 'Noto Sans Arabic', serif";
        if (code === 'cairo') return "'Cairo', 'IBM Plex Sans Arabic', sans-serif";
        return "'IBM Plex Sans Arabic', 'Noto Sans Arabic', system-ui, -apple-system, sans-serif";
    }

    // ================= تنسيق الكتلة الواحدة (مشترك بين القياس الفعلي والعرض النهائي) =================
    function buildBannerHTML(unitKicker, unitTitle) {
        return '<div class="unit-ornate-banner">' +
            '  <div class="unit-banner-kicker">' + escapeHtml(unitKicker || '') + '</div>' +
            '  <div class="unit-banner-title">' + formatRichLine(unitTitle || '', state.lightTashkeel, state.inBookQuery) + '</div>' +
            '</div>';
    }

    function buildSingleBlockHTML(blk, fullBlockKey) {
        if (blk.kind === 'basmala') {
            return '<div class="quran-basmala-banner">' + escapeHtml(blk.text) + '</div>';
        }

        var userColor = fullBlockKey ? (state.userHighlights[fullBlockKey] || '') : '';
        var classes = ['book-block'];
        if (state.divMode === 'highlight' && state.highlightedDivs[blk.div]) {
            classes.push('div-hl-active');
        }
        if (userColor) {
            classes.push('user-hl-' + userColor);
        }
        if (state.activePen) {
            classes.push('clickable-hl');
        }

        var inner = '';
        if ((blk.kind === 'ayah_stream' || blk.kind === 'ayah_group') && blk.ayahs) {
            inner = '<div class="quran-ayah-flow">' + blk.ayahs.map(function (a) {
                return formatRichLine(a.text, false, state.inBookQuery) + ' <span class="ayah-num-badge">﴿' + toArabicDigits(a.ayah) + '﴾</span>';
            }).join(' ') + '</div>';
        } else if (blk.kind === 'logic_quran_ref') {
            inner = '<div class="book-block-subhead">📖 ' + formatRichLine(blk.surahSpec, state.lightTashkeel, state.inBookQuery) + '</div>';
            if (_quranLookup && blk.refs && blk.refs.length) {
                var versesHtml = [];
                blk.refs.forEach(function (r) {
                    var sMap = _quranLookup[r.surah];
                    if (!sMap) return;
                    var vList = [];
                    var maxTo = Math.min(r.to, r.from + 22);
                    for (var a = r.from; a <= maxTo; a++) {
                        if (sMap[a]) vList.push(escapeHtml(sMap[a]) + ' <span class="ayah-num-badge">﴿' + toArabicDigits(a) + '﴾</span>');
                    }
                    if (r.to > maxTo) {
                        vList.push('<span style="font-size:0.82em;opacity:0.8;">... إلى الآية ﴿' + toArabicDigits(r.to) + '﴾</span>');
                    }
                    if (vList.length) {
                        versesHtml.push('<div><strong>سورة ' + escapeHtml(SURAH_NAMES[r.surah] || '') + ':</strong> ' + vList.join(' ') + '</div>');
                    }
                });
                if (versesHtml.length) {
                    inner += '<div class="logic-quran-card">' + versesHtml.join('') + '</div>';
                }
            }
        } else if (blk.isSubhead) {
            inner = '<div class="book-block-subhead">' + formatRichLine(blk.text, state.lightTashkeel, state.inBookQuery) + '</div>';
        } else {
            var lbl = blk.label ? '<span class="book-block-label">' + escapeHtml(blk.label) + '</span> ' : '';
            inner = '<p class="book-prose-p">' + lbl + formatRichLine(blk.text, state.lightTashkeel, state.inBookQuery) + '</p>';
        }

        return '<div class="' + classes.join(' ') + '" data-div="' + escapeHtml(blk.div) + '"' +
            (fullBlockKey ? (' data-hl-key="' + escapeHtml(fullBlockKey) + '"') : '') + '>' +
            inner +
            '</div>';
    }

    // ================= القياس الفعلي بالبيكسل على الشاشة لملء كل صفحة بالكامل =================
    var _measurerEl = null;

    function getDOMMeasurer(bodyWidthPx, paperThemeClass) {
        if (!_measurerEl) {
            _measurerEl = document.createElement('div');
            _measurerEl.id = 'al3lm-leaf-measurer';
            _measurerEl.setAttribute('dir', 'rtl');
            _measurerEl.style.cssText = 'position:fixed !important;top:-9999px !important;left:-9999px !important;visibility:hidden !important;pointer-events:none !important;z-index:-1 !important;flex:none !important;height:auto !important;min-height:0 !important;max-height:none !important;overflow:visible !important;direction:rtl !important;box-sizing:border-box !important;';
            (overlayEl || document.body).appendChild(_measurerEl);
        } else if (overlayEl && _measurerEl.parentNode !== overlayEl) {
            overlayEl.appendChild(_measurerEl);
        }
        _measurerEl.className = 'book-leaf-body ' + (paperThemeClass || 'paper-warm');
        _measurerEl.style.width = Math.max(240, bodyWidthPx) + 'px';
        _measurerEl.style.setProperty('--reader-font-size', state.fontSize + 'px');
        _measurerEl.style.setProperty('--reader-font-family', getFontStack(state.fontFamily));
        _measurerEl.innerHTML = '';
        return _measurerEl;
    }

    function measureLeafGeometry() {
        var rightLeaf = document.getElementById('book-leaf-right');
        var winW = window.innerWidth || 1200;
        var winH = window.innerHeight || 800;
        var twoUp = isDesktopTwoPageActive();

        var leafClientW = (rightLeaf && rightLeaf.clientWidth > 140)
            ? rightLeaf.clientWidth
            : (twoUp ? Math.floor((winW - 36) / 2) : Math.min(1020, winW - 28));
        var leafClientH = (rightLeaf && rightLeaf.clientHeight > 180)
            ? rightLeaf.clientHeight
            : (winH - 32);

        var padX = winW <= 640 ? 28 : 52;
        var padY = winW <= 640 ? 22 : 26;
        var headerAndFooterH = 92;

        return {
            bodyWidth: Math.max(230, leafClientW - padX),
            availableBodyHeight: Math.max(220, leafClientH - padY - headerAndFooterH)
        };
    }

    function splitAyahStreamToFit(measurer, baseHTML, blk, startIdx, maxHeight) {
        var ayahs = blk.ayahs;
        var lo = startIdx + 1;
        var hi = ayahs.length;
        var bestEnd = -1;

        while (lo <= hi) {
            var mid = Math.floor((lo + hi) / 2);
            var candidateBlk = {
                div: blk.div,
                kind: 'ayah_stream',
                ayahs: ayahs.slice(startIdx, mid)
            };
            measurer.innerHTML = baseHTML + buildSingleBlockHTML(candidateBlk, '');
            if (measurer.offsetHeight <= maxHeight) {
                bestEnd = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return bestEnd;
    }

    // تقسيم آمن ١٠٠٪ بالكلمات دون إضاعة أي حرف أو علامة ترقيم
    function splitProseBlockToFit(measurer, baseHTML, blk, maxHeight) {
        var raw = String(blk.text || '').trim();
        var words = raw.split(/\s+/);
        if (words.length < 8) return null;

        var lo = 4;
        var hi = words.length - 3;
        var bestCount = -1;

        while (lo <= hi) {
            var mid = Math.floor((lo + hi) / 2);
            var part1Text = words.slice(0, mid).join(' ');
            var testBlk = { div: blk.div, label: blk.label, text: part1Text };
            measurer.innerHTML = baseHTML + buildSingleBlockHTML(testBlk, '');
            if (measurer.offsetHeight <= maxHeight) {
                bestCount = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }

        if (bestCount < 4) return null;

        // محاولة التراجع لكلمة أو اثنتين إن وجدت علامة ترقيم قريبة ليكون القطع عند نهاية جملة ما أمكن
        var minBack = Math.max(4, bestCount - 10);
        for (var k = bestCount; k >= minBack; k--) {
            var w = words[k - 1];
            if (/[.،؛!؟»)]$/.test(w)) {
                bestCount = k;
                break;
            }
        }

        var headText = words.slice(0, bestCount).join(' ').trim();
        var tailText = words.slice(bestCount).join(' ').trim();
        if (!headText || !tailText) return null;

        return {
            fitBlock: { div: blk.div, label: blk.label, text: headText },
            remBlock: { div: blk.div, text: tailText }
        };
    }

    function paginateCycleUnitsByPixels(units, filterDiv) {
        var geom = measureLeafGeometry();
        var measurer = getDOMMeasurer(geom.bodyWidth, state.paperTheme);
        var maxH = geom.availableBodyHeight;
        var pages = [];
        var unitStartPage = {};

        // إذا لم تكن بيئة المتصفح تقيس ارتفاعات حقيقية (مثلاً أثناء الفحص الآلي بدون شاشة)، نستخدم تقديراً رحباً
        measurer.innerHTML = '<div style="height:40px;">اختبار</div>';
        var hasRealLayout = measurer.offsetHeight > 0;
        measurer.innerHTML = '';

        units.forEach(function (unit, uIdx) {
            var filtered = unit.blocks.filter(function (b) {
                if (!filterDiv || filterDiv === 'all') return true;
                return b.div === filterDiv;
            });
            if (!filtered.length) return;

            // شرط جوهري: كل باب حرف يبدأ دائماً في مطلع صفحة جديدة مستقلة
            if (unitStartPage[unit.key] === undefined) {
                unitStartPage[unit.key] = pages.length;
            }

            if (!hasRealLayout) {
                pages.push({
                    unitIndex: uIdx,
                    unitKey: unit.key,
                    unitLetter: unit.letter,
                    unitTitle: unit.title,
                    unitKicker: unit.kicker,
                    showBanner: true,
                    blocks: filtered.map(function (b, idx) {
                        return { blockId: unit.key + '_' + uIdx + '_' + idx, data: b };
                    })
                });
                return;
            }

            var isFirstPageOfUnit = true;
            var currentBlocks = [];
            var currentHTML = buildBannerHTML(unit.kicker, unit.title);
            measurer.innerHTML = currentHTML;

            var queue = filtered.map(function (b, idx) {
                return { idSuffix: String(idx), blk: b };
            });

            var safetyCounter = 0;
            while (queue.length > 0 && safetyCounter < 4000) {
                safetyCounter++;
                var item = queue.shift();
                var blk = item.blk;
                var candidateHTML = buildSingleBlockHTML(blk, '');

                measurer.innerHTML = currentHTML + candidateHTML;
                if (measurer.offsetHeight <= maxH) {
                    currentBlocks.push({
                        blockId: unit.key + '_' + uIdx + '_' + item.idSuffix,
                        data: blk
                    });
                    currentHTML += candidateHTML;
                    continue;
                }

                measurer.innerHTML = currentHTML;
                var usedHeightSoFar = measurer.offsetHeight;
                var remainingPx = maxH - usedHeightSoFar;

                if (blk.kind === 'ayah_stream' && blk.ayahs && blk.ayahs.length > 1) {
                    var fitEnd = splitAyahStreamToFit(measurer, currentHTML, blk, 0, maxH);
                    if (fitEnd > 0 && fitEnd < blk.ayahs.length) {
                        var partAyahs = blk.ayahs.slice(0, fitEnd);
                        var restAyahs = blk.ayahs.slice(fitEnd);
                        currentBlocks.push({
                            blockId: unit.key + '_' + uIdx + '_' + item.idSuffix + '_a',
                            data: {
                                div: blk.div,
                                kind: 'ayah_stream',
                                ayahs: partAyahs,
                                text: partAyahs.map(function (x) { return x.text; }).join(' ')
                            }
                        });
                        pages.push({
                            unitIndex: uIdx,
                            unitKey: unit.key,
                            unitLetter: unit.letter,
                            unitTitle: unit.title,
                            unitKicker: unit.kicker,
                            showBanner: isFirstPageOfUnit,
                            blocks: currentBlocks
                        });
                        currentBlocks = [];
                        isFirstPageOfUnit = false;
                        currentHTML = '';
                        queue.unshift({
                            idSuffix: item.idSuffix + '_b',
                            blk: {
                                div: blk.div,
                                kind: 'ayah_stream',
                                ayahs: restAyahs,
                                text: restAyahs.map(function (x) { return x.text; }).join(' ')
                            }
                        });
                        continue;
                    }
                }

                if (!blk.kind && !blk.isSubhead && (remainingPx >= 75 || currentBlocks.length === 0)) {
                    var splitRes = splitProseBlockToFit(measurer, currentHTML, blk, maxH);
                    if (splitRes) {
                        currentBlocks.push({
                            blockId: unit.key + '_' + uIdx + '_' + item.idSuffix + '_p1',
                            data: splitRes.fitBlock
                        });
                        pages.push({
                            unitIndex: uIdx,
                            unitKey: unit.key,
                            unitLetter: unit.letter,
                            unitTitle: unit.title,
                            unitKicker: unit.kicker,
                            showBanner: isFirstPageOfUnit,
                            blocks: currentBlocks
                        });
                        currentBlocks = [];
                        isFirstPageOfUnit = false;
                        currentHTML = '';
                        queue.unshift({
                            idSuffix: item.idSuffix + '_p2',
                            blk: splitRes.remBlock
                        });
                        continue;
                    }
                }

                if (currentBlocks.length > 0) {
                    pages.push({
                        unitIndex: uIdx,
                        unitKey: unit.key,
                        unitLetter: unit.letter,
                        unitTitle: unit.title,
                        unitKicker: unit.kicker,
                        showBanner: isFirstPageOfUnit,
                        blocks: currentBlocks
                    });
                    currentBlocks = [];
                    isFirstPageOfUnit = false;
                    currentHTML = '';
                    queue.unshift(item);
                } else {
                    currentBlocks.push({
                        blockId: unit.key + '_' + uIdx + '_' + item.idSuffix,
                        data: blk
                    });
                    pages.push({
                        unitIndex: uIdx,
                        unitKey: unit.key,
                        unitLetter: unit.letter,
                        unitTitle: unit.title,
                        unitKicker: unit.kicker,
                        showBanner: isFirstPageOfUnit,
                        blocks: currentBlocks
                    });
                    currentBlocks = [];
                    isFirstPageOfUnit = false;
                    currentHTML = '';
                }
            }

            if (currentBlocks.length > 0) {
                pages.push({
                    unitIndex: uIdx,
                    unitKey: unit.key,
                    unitLetter: unit.letter,
                    unitTitle: unit.title,
                    unitKicker: unit.kicker,
                    showBanner: isFirstPageOfUnit,
                    blocks: currentBlocks
                });
            }
        });

        measurer.innerHTML = '';
        return { pages: pages, unitStartPage: unitStartPage };
    }

    // ================= حقن جميع تنسيقات المكتبة والكتاب ذاتياً (بدون اعتماد خارجي قد يفشل بالكاش) =================

    // ================= نظام وضع الإدارة وإضافة الكتب المخصصة بدون برمجة =================
    var CUSTOM_DB_NAME = 'al3lm_library_custom_books_db';
    var CUSTOM_STORE_NAME = 'custom_series';
    var CUSTOM_FALLBACK_LS = 'al3lm_library_custom_books_ls_v1';
    var CUSTOM_DELETED_IDS_LS = 'al3lm_library_deleted_custom_ids_v1';
    var _customSeriesList = [];
    var _customBooksInitialized = false;
    var _editingCustomSeriesId = null;
    var _pendingUploadedFiles = [];

    function isLibraryAdminMode() {
        try {
            if (localStorage.getItem('al3lm_owner_gate1_passed') === '1') return true;
            if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('al3lm_owner_gate1_passed') === '1') return true;
            var editOn = localStorage.getItem('school_edit_mode') === 'true';
            var editOwner = localStorage.getItem('edit_mode_owner') || '';
            if (editOn && (!editOwner || editOwner === 'main' || editOwner === 'owner' || editOwner === 'admin')) {
                return true;
            }
        } catch (e) {}
        return false;
    }

    function getTotalVolumeCount() {
        var sum = 0;
        for (var i = 0; i < LIBRARY_SERIES.length; i++) {
            sum += (LIBRARY_SERIES[i].volumes ? LIBRARY_SERIES[i].volumes.length : 1);
        }
        return sum;
    }

    function registerCustomSeriesInMemory(srObj) {
        if (!srObj || !srObj.seriesId || !srObj.volumes || !srObj.volumes.length) return;
        srObj.isCustom = true;
        if (!window.__AL3LM_LIBRARY_RAW__) window.__AL3LM_LIBRARY_RAW__ = {};

        srObj.volumes.forEach(function (v) {
            if (v.rawText !== undefined) {
                window.__AL3LM_LIBRARY_RAW__[v.slug] = v.rawText;
                _rawBookCache[v.slug] = v.rawText;
                delete _parsedBookCache[v.slug];
            }
        });

        var foundIdx = -1;
        for (var i = 0; i < LIBRARY_SERIES.length; i++) {
            if (LIBRARY_SERIES[i].seriesId === srObj.seriesId) { foundIdx = i; break; }
        }
        if (foundIdx >= 0) LIBRARY_SERIES[foundIdx] = srObj;
        else LIBRARY_SERIES.push(srObj);

        var cIdx = -1;
        for (var j = 0; j < _customSeriesList.length; j++) {
            if (_customSeriesList[j].seriesId === srObj.seriesId) { cIdx = j; break; }
        }
        if (cIdx >= 0) _customSeriesList[cIdx] = srObj;
        else _customSeriesList.push(srObj);
    }

    function unregisterCustomSeriesFromMemory(seriesId) {
        for (var i = LIBRARY_SERIES.length - 1; i >= 0; i--) {
            if (LIBRARY_SERIES[i].seriesId === seriesId && LIBRARY_SERIES[i].isCustom) {
                LIBRARY_SERIES[i].volumes.forEach(function (v) {
                    delete _rawBookCache[v.slug];
                    delete _parsedBookCache[v.slug];
                    if (window.__AL3LM_LIBRARY_RAW__) delete window.__AL3LM_LIBRARY_RAW__[v.slug];
                });
                LIBRARY_SERIES.splice(i, 1);
            }
        }
        for (var j = _customSeriesList.length - 1; j >= 0; j--) {
            if (_customSeriesList[j].seriesId === seriesId) {
                _customSeriesList.splice(j, 1);
            }
        }
    }

    function openCustomBooksIDB() {
        return new Promise(function (resolve, reject) {
            if (typeof indexedDB === 'undefined' || !indexedDB) {
                reject(new Error('No IndexedDB'));
                return;
            }
            try {
                var req = indexedDB.open(CUSTOM_DB_NAME, 1);
                req.onupgradeneeded = function (ev) {
                    var db = ev.target.result;
                    if (!db.objectStoreNames.contains(CUSTOM_STORE_NAME)) {
                        db.createObjectStore(CUSTOM_STORE_NAME, { keyPath: 'seriesId' });
                    }
                };
                req.onsuccess = function (ev) { resolve(ev.target.result); };
                req.onerror = function () { reject(req.error || new Error('IDB error')); };
            } catch (err) {
                reject(err);
            }
        });
    }

    function saveCustomSeriesToStore(srObj) {
        return openCustomBooksIDB().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction([CUSTOM_STORE_NAME], 'readwrite');
                tx.objectStore(CUSTOM_STORE_NAME).put(srObj);
                tx.oncomplete = function () { db.close(); resolve(true); };
                tx.onerror = function () { db.close(); reject(tx.error); };
            });
        }).catch(function () {
            var arr = loadJsonStore(CUSTOM_FALLBACK_LS, []);
            var idx = -1;
            for (var i = 0; i < arr.length; i++) {
                if (arr[i].seriesId === srObj.seriesId) { idx = i; break; }
            }
            if (idx >= 0) arr[idx] = srObj; else arr.push(srObj);
            saveJsonStore(CUSTOM_FALLBACK_LS, arr);
            return true;
        });
    }

    function deleteCustomSeriesFromStore(seriesId) {
        var deletedIds = loadJsonStore(CUSTOM_DELETED_IDS_LS, []);
        if (deletedIds.indexOf(seriesId) === -1) {
            deletedIds.push(seriesId);
            saveJsonStore(CUSTOM_DELETED_IDS_LS, deletedIds);
        }
        return openCustomBooksIDB().then(function (db) {
            return new Promise(function (resolve) {
                var tx = db.transaction([CUSTOM_STORE_NAME], 'readwrite');
                tx.objectStore(CUSTOM_STORE_NAME).delete(seriesId);
                tx.oncomplete = function () { db.close(); resolve(true); };
                tx.onerror = function () { db.close(); resolve(false); };
            });
        }).catch(function () {
            var arr = loadJsonStore(CUSTOM_FALLBACK_LS, []).filter(function (x) { return x.seriesId !== seriesId; });
            saveJsonStore(CUSTOM_FALLBACK_LS, arr);
            return true;
        });
    }

    function readAllCustomSeriesFromStore() {
        return openCustomBooksIDB().then(function (db) {
            return new Promise(function (resolve) {
                var tx = db.transaction([CUSTOM_STORE_NAME], 'readonly');
                var req = tx.objectStore(CUSTOM_STORE_NAME).getAll();
                req.onsuccess = function () { db.close(); resolve(req.result || []); };
                req.onerror = function () { db.close(); resolve([]); };
            });
        }).catch(function () {
            return loadJsonStore(CUSTOM_FALLBACK_LS, []);
        });
    }

    function loadExternalCustomBooksBundle() {
        return new Promise(function (resolve) {
            if (window.__AL3LM_CUSTOM_BOOKS_BUNDLE__ && Array.isArray(window.__AL3LM_CUSTOM_BOOKS_BUNDLE__)) {
                resolve(window.__AL3LM_CUSTOM_BOOKS_BUNDLE__);
                return;
            }
            if (!document || !document.head) { resolve([]); return; }
            var scr = document.createElement('script');
            scr.src = getBaseAssetsPath() + '/custom-books.js';
            scr.async = true;
            scr.onload = function () {
                resolve(Array.isArray(window.__AL3LM_CUSTOM_BOOKS_BUNDLE__) ? window.__AL3LM_CUSTOM_BOOKS_BUNDLE__ : []);
            };
            scr.onerror = function () {
                resolve([]);
            };
            document.head.appendChild(scr);
        });
    }

    var CLOUD_LIB_ENDPOINT = 'https://al-3lm-tutor.noorsaade-1841989.workers.dev';

    function fetchCloudCustomBooks() {
        if (typeof navigator !== 'undefined' && !navigator.onLine) return Promise.resolve([]);
        if (typeof fetch !== 'function') return Promise.resolve([]);
        return fetch(CLOUD_LIB_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'list_library_custom_books' })
        }).then(function (r) {
            if (!r.ok) return [];
            return r.json();
        }).then(function (d) {
            return (d && d.ok && Array.isArray(d.books)) ? d.books : [];
        }).catch(function () { return []; });
    }

    function pushCustomBookToCloud(bookObj) {
        if (typeof navigator !== 'undefined' && !navigator.onLine) return Promise.resolve(false);
        if (typeof fetch !== 'function') return Promise.resolve(false);
        return fetch(CLOUD_LIB_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'save_library_custom_book', book: bookObj })
        }).then(function (r) { return r.ok; }).catch(function () { return false; });
    }

    function deleteCustomBookFromCloud(seriesId) {
        if (typeof navigator !== 'undefined' && !navigator.onLine) return Promise.resolve(false);
        if (typeof fetch !== 'function') return Promise.resolve(false);
        return fetch(CLOUD_LIB_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'delete_library_custom_book', seriesId: seriesId })
        }).then(function (r) { return r.ok; }).catch(function () { return false; });
    }

    function initCustomBooksRegistry() {
        if (_customBooksInitialized) return Promise.resolve(_customSeriesList);
        _customBooksInitialized = true;
        var deletedIds = loadJsonStore(CUSTOM_DELETED_IDS_LS, []);

        return Promise.all([
            loadExternalCustomBooksBundle(),
            readAllCustomSeriesFromStore(),
            fetchCloudCustomBooks()
        ]).then(function (results) {
            var bundleList = results[0] || [];
            var dbList = results[1] || [];
            var cloudList = results[2] || [];
            cloudList.forEach(function (item) {
                if (item && deletedIds.indexOf(item.seriesId) === -1) {
                    registerCustomSeriesInMemory(item);
                }
            });
            bundleList.forEach(function (item) {
                if (item && deletedIds.indexOf(item.seriesId) === -1) {
                    registerCustomSeriesInMemory(item);
                }
            });
            dbList.forEach(function (item) {
                if (item && item.seriesId) {
                    registerCustomSeriesInMemory(item);
                }
            });
            if (overlayEl) {
                syncAdminHeaderUI();
                syncControlsVisualState();
                renderShelves();
            }
            return _customSeriesList;
        });
    }

    function buildPermanentCustomBooksJSContent() {
        var payloadJson = JSON.stringify(_customSeriesList, null, 2);
        return [
            '/* ملف الكتب الإضافية الدائمة لمكتبة مدرسة العلم — يوضع داخل مجلد assets/library_books/custom-books.js */',
            'window.__AL3LM_CUSTOM_BOOKS_BUNDLE__ = ' + payloadJson + ';',
            '(function(){',
            '  window.__AL3LM_LIBRARY_RAW__ = window.__AL3LM_LIBRARY_RAW__ || {};',
            '  var list = window.__AL3LM_CUSTOM_BOOKS_BUNDLE__ || [];',
            '  for (var i = 0; i < list.length; i++) {',
            '    var vols = (list[i] && list[i].volumes) || [];',
            '    for (var j = 0; j < vols.length; j++) {',
            '      if (vols[j].slug && vols[j].rawText !== undefined) {',
            '        window.__AL3LM_LIBRARY_RAW__[vols[j].slug] = vols[j].rawText;',
            '      }',
            '    }',
            '  }',
            '})();',
            ''
        ].join('\n');
    }

    function triggerDownloadTextFile(filename, content, mime) {
        var blob = new Blob([content], { type: mime || 'application/javascript;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
            if (a.parentNode) a.parentNode.removeChild(a);
            URL.revokeObjectURL(url);
        }, 400);
    }

    function ensureAllLibraryStyles() {
        if (document.getElementById('al3lm-lib-complete-styles')) return;
        var st = document.createElement('style');
        st.id = 'al3lm-lib-complete-styles';
        st.textContent = [
            '@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&family=Amiri:wght@400;700&display=swap");',
            '.circle-menu-item.library-highlight { background: linear-gradient(135deg, rgba(6,95,70,0.95), rgba(4,47,46,0.96)); border-color: #fbbf24; color: #fef08a; box-shadow: 0 4px 14px rgba(234,179,8,0.22); }',
            '.circle-menu-item.library-highlight:hover { background: linear-gradient(135deg, #059669, #065f46); border-color: #fef08a; color: #fff; }',
            '.auth-open-library-btn { width: 100%; margin-top: 6px; padding: 10px 14px; border-radius: 14px; border: 1.5px solid #d97706; background: linear-gradient(135deg, #fffbeb, #fef3c7); color: #064e3b; font-family: inherit; font-size: 0.88rem; font-weight: 900; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; }',
            '#al3lm-library-overlay { position: fixed; inset: 0; z-index: 4500; display: none; flex-direction: column; background: radial-gradient(circle at 50% 0%, #064e3b 0%, #041f18 55%, #02100d 100%); color: #f8fafc; font-family: "IBM Plex Sans Arabic", "Noto Sans Arabic", "Cairo", system-ui, sans-serif; overflow: hidden; direction: rtl; }',
            '#al3lm-library-overlay.open { display: flex; animation: libFadeIn 0.2s ease forwards; }',
            '@keyframes libFadeIn { from { opacity: 0; } to { opacity: 1; } }',
            '.lib-top-header { flex-shrink: 0; background: rgba(3,22,17,0.95); border-bottom: 2px solid rgba(234,179,8,0.55); padding: 10px 18px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; box-shadow: 0 8px 26px rgba(0,0,0,0.45); }',
            '.lib-brand-title { display: flex; align-items: center; gap: 12px; }',
            '.lib-brand-icon { width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(135deg, #fde047, #ca8a04); color: #052e16; font-size: 1.35rem; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }',
            '.lib-brand-text h2 { font-family: "Aref Ruqaa", "Cairo", serif; font-size: clamp(1.2rem, 2.6vw, 1.6rem); color: #fef08a; line-height: 1.15; margin: 0; }',
            '.lib-brand-text p { font-size: 0.78rem; color: #a7f3d0; margin: 2px 0 0 0; }',
            '.lib-header-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }',
            '.lib-search-box { position: relative; display: flex; align-items: center; }',
            '.lib-search-input { width: clamp(180px, 24vw, 270px); padding: 7px 34px 7px 12px; border-radius: 999px; border: 1.5px solid rgba(234,179,8,0.45); background: rgba(15,23,42,0.75); color: #f8fafc; font-family: inherit; font-size: 0.85rem; outline: none; }',
            '.lib-search-icon { position: absolute; right: 11px; font-size: 0.88rem; pointer-events: none; opacity: 0.8; }',
            '.lib-pill-btn { padding: 7px 14px; border-radius: 999px; border: 1.5px solid rgba(254,240,138,0.38); background: rgba(6,78,59,0.65); color: #fef08a; font-family: inherit; font-size: 0.82rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }',
            '.lib-pill-btn.active { background: linear-gradient(135deg, #eab308, #ca8a04); color: #052e16; border-color: #fef08a; }',
            '.lib-admin-badge { padding: 5px 11px; border-radius: 999px; background: rgba(234,179,8,0.18); border: 1px solid rgba(250,204,21,0.65); color: #fef08a; font-size: 0.76rem; font-weight: 700; display: inline-flex; align-items: center; gap: 5px; }',
            '.lib-admin-add-btn { padding: 7px 15px; border-radius: 999px; border: 1.5px solid #fef08a; background: linear-gradient(135deg, #eab308, #ca8a04); color: #052e16; font-family: inherit; font-size: 0.83rem; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 4px 14px rgba(234,179,8,0.35); }',
            '.lib-admin-add-btn:hover { filter: brightness(1.08); }',
            '.lib-admin-export-btn { padding: 7px 13px; border-radius: 999px; border: 1.5px solid #6ee7b7; background: rgba(6,95,70,0.9); color: #ecfdf5; font-family: inherit; font-size: 0.8rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }',
            '.lib-card-admin-bar { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 2px; }',
            '.lib-card-adm-btn { padding: 3px 10px; border-radius: 8px; border: 1px solid rgba(250,204,21,0.45); background: rgba(15,23,42,0.85); color: #fde68a; font-family: inherit; font-size: 0.72rem; font-weight: 700; cursor: pointer; }',
            '.lib-card-adm-btn.danger { border-color: rgba(251,113,133,0.55); color: #fecdd3; background: rgba(136,19,55,0.65); }',
            '#lib-admin-modal-backdrop { position: fixed; inset: 0; z-index: 4800; background: rgba(2,12,9,0.84); backdrop-filter: blur(8px); display: none; align-items: center; justify-content: center; padding: 14px; overflow-y: auto; direction: rtl; }',
            '#lib-admin-modal-backdrop.open { display: flex; }',
            '.lib-admin-modal-card { width: 100%; max-width: 780px; max-height: 92dvh; overflow-y: auto; background: linear-gradient(165deg, #052e23 0%, #031913 100%); border: 2px solid #eab308; border-radius: 22px; padding: 18px 20px; color: #f8fafc; box-shadow: 0 25px 70px rgba(0,0,0,0.8); display: flex; flex-direction: column; gap: 14px; }',
            '.lib-adm-rules-box { background: rgba(15,23,42,0.72); border: 1.5px solid rgba(250,204,21,0.42); border-radius: 16px; padding: 12px 15px; display: flex; flex-direction: column; gap: 8px; font-size: 0.82rem; line-height: 1.72; color: #e2e8f0; }',
            '.lib-adm-rules-box h4 { margin: 0; color: #fef08a; font-size: 0.92rem; display: flex; align-items: center; gap: 6px; }',
            '.lib-adm-rules-list { margin: 0; padding-right: 18px; display: flex; flex-direction: column; gap: 5px; }',
            '.lib-adm-rules-list strong { color: #fde68a; }',
            '.lib-adm-code-pill { display: inline-block; padding: 1px 7px; border-radius: 6px; background: rgba(6,95,70,0.65); border: 1px solid rgba(110,231,183,0.35); color: #a7f3d0; font-size: 0.78rem; font-weight: 700; margin: 0 2px; }',
            '.lib-adm-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 12px; }',
            '.lib-adm-field { display: flex; flex-direction: column; gap: 4px; }',
            '.lib-adm-field.full { grid-column: 1 / -1; }',
            '.lib-adm-field label { font-size: 0.8rem; font-weight: 700; color: #fde68a; }',
            '.lib-adm-input, .lib-adm-select { width: 100%; box-sizing: border-box; padding: 8px 12px; border-radius: 11px; border: 1.5px solid rgba(234,179,8,0.4); background: rgba(15,23,42,0.82); color: #f8fafc; font-family: inherit; font-size: 0.85rem; outline: none; }',
            '.lib-adm-file-drop { border: 2px dashed rgba(250,204,21,0.55); border-radius: 14px; padding: 12px; background: rgba(6,78,59,0.28); text-align: center; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 5px; }',
            '.lib-adm-diagnosis { padding: 9px 12px; border-radius: 11px; background: rgba(6,95,70,0.45); border: 1px solid rgba(110,231,183,0.45); color: #ecfdf5; font-size: 0.81rem; line-height: 1.6; display: none; }',
            '.lib-adm-diagnosis.visible { display: block; }',
            '.lib-adm-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; padding-top: 8px; border-top: 1px solid rgba(234,179,8,0.25); }',
            '@media (max-width: 640px) { .lib-adm-form-grid { grid-template-columns: 1fr; } }',
            '.lib-close-btn { padding: 7px 15px; border-radius: 999px; border: 1.5px solid #fda4af; background: rgba(190,18,60,0.88); color: #fff; font-family: inherit; font-size: 0.83rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }',
            '.lib-shelves-view { flex: 1 1 auto; overflow-y: auto; padding: 16px 20px 44px 20px; display: flex; flex-direction: column; gap: 18px; }',
            '.lib-shelves-container { width: 100%; max-width: 1220px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }',
            '.lib-filter-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; background: rgba(6,38,29,0.78); border: 1px solid rgba(234,179,8,0.3); border-radius: 18px; padding: 10px 14px; }',
            '.lib-cat-tabs { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }',
            '.lib-cat-tab { padding: 6px 13px; border-radius: 999px; border: 1px solid rgba(167,243,208,0.25); background: rgba(15,23,42,0.55); color: #e2e8f0; font-family: inherit; font-size: 0.8rem; font-weight: 600; cursor: pointer; }',
            '.lib-cat-tab.active { background: linear-gradient(135deg, #eab308, #ca8a04); color: #052e16; border-color: #fef08a; font-weight: 700; }',
            '.lib-books-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(215px, 1fr)); gap: 24px 20px; padding: 8px 4px 16px 4px; }',
            '.lib-book-card-wrap { display: flex; flex-direction: column; align-items: center; gap: 8px; perspective: 1000px; }',
            '.lib-book-3d { position: relative; width: 100%; max-width: 235px; min-height: 292px; border-radius: 8px 16px 16px 8px; cursor: pointer; padding: 18px 24px 16px 18px; display: flex; flex-direction: column; justify-content: space-between; color: #fefce8; box-shadow: -7px 6px 0 #f1ece1, -8px 7px 0 rgba(0,0,0,0.22), -12px 11px 0 #e5dec9, -14px 16px 28px rgba(0,0,0,0.58), inset -16px 0 22px rgba(0,0,0,0.35), inset 0 0 0 2px rgba(250,204,21,0.42); transition: transform 0.24s ease, box-shadow 0.24s ease; transform-origin: right center; overflow: hidden; text-align: center; border: none; font-family: inherit; }',
            '.lib-book-3d:hover { transform: rotateY(8deg) translateY(-6px); }',
            '.lib-book-spine { position: absolute; top: 0; bottom: 0; right: 0; width: 16px; background: linear-gradient(to left, rgba(0,0,0,0.45), rgba(255,255,255,0.14) 55%, rgba(0,0,0,0.38)); border-left: 1.5px solid rgba(250,204,21,0.45); pointer-events: none; }',
            '.lib-book-ribbon { position: absolute; top: 0; left: 22px; width: 14px; height: 34px; background: linear-gradient(180deg, #f59e0b, #b45309); clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%); pointer-events: none; }',
            '.lib-book-inner-frame { border: 1.5px solid rgba(254,240,138,0.48); border-radius: 10px; padding: 14px 10px 12px 10px; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 8px; }',
            '.lib-book-top-tag { font-size: 0.7rem; font-weight: 700; padding: 2px 9px; border-radius: 999px; background: rgba(0,0,0,0.34); border: 1px solid rgba(254,240,138,0.38); color: #fde68a; }',
            '.lib-book-emblem { width: 52px; height: 52px; border-radius: 50%; background: radial-gradient(circle, rgba(254,240,138,0.22), rgba(0,0,0,0.28)); border: 1.5px solid rgba(254,240,138,0.65); display: flex; align-items: center; justify-content: center; font-size: 1.55rem; }',
            '.lib-book-title { font-family: "Aref Ruqaa", "IBM Plex Sans Arabic", serif; font-size: 1.25rem; font-weight: 700; color: #fef9c3; line-height: 1.35; }',
            '.lib-book-subtitle { font-size: 0.76rem; color: rgba(248,250,252,0.88); line-height: 1.5; }',
            '.lib-book-footer-meta { width: 100%; padding-top: 7px; border-top: 1px dashed rgba(254,240,138,0.35); font-size: 0.72rem; font-weight: 700; color: #fde047; display: flex; align-items: center; justify-content: center; gap: 6px; }',
            '.lib-book-vol-pills { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; max-width: 235px; }',
            '.lib-vol-mini-btn { padding: 3px 8px; border-radius: 8px; border: 1px solid rgba(234,179,8,0.38); background: rgba(6,46,35,0.85); color: #fef08a; font-family: inherit; font-size: 0.71rem; font-weight: 700; cursor: pointer; }',
            '.lib-vol-mini-btn:hover { background: #eab308; color: #052e16; }',
            '.book-theme-quran   { background: linear-gradient(145deg, #065f46 0%, #022c22 100%); }',
            '.book-theme-prophet { background: linear-gradient(145deg, #1e3a8a 0%, #0f172a 100%); }',
            '.book-theme-hoor    { background: linear-gradient(145deg, #831843 0%, #3b0764 100%); }',
            '.book-theme-logic   { background: linear-gradient(145deg, #4c1d95 0%, #1e1b4b 100%); }',
            '.book-theme-tajweed { background: linear-gradient(145deg, #0f766e 0%, #042f2e 100%); }',
            '.book-theme-sports  { background: linear-gradient(145deg, #9a3412 0%, #431407 100%); }',
            '.book-theme-bayan   { background: linear-gradient(145deg, #92400e 0%, #451a03 100%); }',
            '.book-theme-adab    { background: linear-gradient(145deg, #065f46 0%, #14532d 50%, #052e16 100%); }',
            '.book-theme-science { background: linear-gradient(145deg, #155e75 0%, #082f49 100%); }',
            '.book-theme-math    { background: linear-gradient(145deg, #3730a3 0%, #1e1b4b 100%); }',
            '.book-theme-university { background: linear-gradient(145deg, #0f172a 0%, #1e3a5f 52%, #064e3b 100%); }',

            /* واجهة قارئ الكتاب المفتوح كامل الشاشة والأزرار الأربعة في الزوايا */
            '.lib-reader-view { flex: 1 1 auto; position: relative; width: 100%; height: 100dvh; display: none; flex-direction: column; overflow: hidden; background: radial-gradient(circle at 50% 20%, #08382b 0%, #031712 100%); }',
            '.lib-reader-view.active { display: flex; }',
            '.reader-stage-area { flex: 1 1 auto; min-height: 0; width: 100%; height: 100%; display: flex; align-items: stretch; justify-content: center; padding: 8px 10px; position: relative; overflow: hidden; }',
            '.open-book-frame { width: 100%; max-width: 100%; height: 100%; border-radius: 16px; padding: 7px; background: linear-gradient(135deg, #5c3a1e, #3b2310 50%, #5c3a1e); box-shadow: 0 20px 50px rgba(0,0,0,0.68), inset 0 0 0 2px rgba(234,179,8,0.55); display: flex; position: relative; perspective: 1800px; }',
            '.open-book-frame.single-page-mode { max-width: 1040px; margin: 0 auto; }',
            '.book-spread-pages { flex: 1; height: 100%; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: minmax(0, 1fr); background: var(--book-paper-bg, #fbf7ee); color: var(--book-ink-color, #161e2e); border-radius: 12px; overflow: hidden; position: relative; box-shadow: inset 0 0 24px rgba(0,0,0,0.08); }',
            '.open-book-frame.single-page-mode .book-spread-pages { grid-template-columns: 1fr; }',
            '.book-spread-pages::after { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; width: 28px; transform: translateX(-50%); background: linear-gradient(to right, transparent, rgba(0,0,0,0.07) 42%, rgba(0,0,0,0.18) 50%, rgba(0,0,0,0.07) 58%, transparent); pointer-events: none; }',
            '.open-book-frame.single-page-mode .book-spread-pages::after { display: none; }',
            '@keyframes flipTurnNext { 0% { opacity: 0.55; transform: rotateY(-8deg) scale(0.994); } 100% { opacity: 1; transform: rotateY(0deg) scale(1); } }',
            '@keyframes flipTurnPrev { 0% { opacity: 0.55; transform: rotateY(8deg) scale(0.994); } 100% { opacity: 1; transform: rotateY(0deg) scale(1); } }',
            '.book-spread-pages.anim-next { animation: flipTurnNext 0.25s ease; }',
            '.book-spread-pages.anim-prev { animation: flipTurnPrev 0.25s ease; }',

            '.paper-warm  { --book-paper-bg: #fbf7ee; --book-ink-color: #161e2e; --book-muted-color: #57534e; --book-border-soft: rgba(180,140,70,0.26); --book-heading-color: #064e3b; --book-accent-color: #92400e; }',
            '.paper-white { --book-paper-bg: #ffffff; --book-ink-color: #0f172a; --book-muted-color: #475569; --book-border-soft: #e2e8f0; --book-heading-color: #065f46; --book-accent-color: #b45309; }',
            '.paper-night { --book-paper-bg: #0f172a; --book-ink-color: #f1f5f9; --book-muted-color: #94a3b8; --book-border-soft: rgba(148,163,184,0.22); --book-heading-color: #6ee7b7; --book-accent-color: #fde047; }',

            '.book-leaf { height: 100%; min-height: 0; box-sizing: border-box; overflow-y: auto; padding: 13px 26px 11px 26px; display: flex; flex-direction: column; justify-content: flex-start; gap: 8px; scrollbar-width: thin; }',
            '.book-leaf-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 7px; border-bottom: 1.5px solid var(--book-border-soft); font-size: 0.8rem; font-weight: 600; color: var(--book-muted-color); flex-shrink: 0; }',
            '#book-leaf-right .book-leaf-header { padding-right: 112px; }',
            '#book-leaf-left .book-leaf-header  { padding-left: 118px; }',
            '.single-page-mode #book-leaf-right .book-leaf-header { padding-right: 112px; padding-left: 118px; }',
            '.book-leaf-footer { margin-top: auto; display: flex; align-items: center; justify-content: space-between; padding-top: 7px; border-top: 1px solid var(--book-border-soft); font-size: 0.78rem; font-weight: 700; color: var(--book-muted-color); flex-shrink: 0; }',
            '#book-leaf-right .book-leaf-footer { padding-right: 116px; }',
            '#book-leaf-left .book-leaf-footer  { padding-left: 116px; }',
            '.single-page-mode #book-leaf-right .book-leaf-footer { padding-right: 116px; padding-left: 116px; }',

            '.leaf-unit-pill { display: inline-flex; align-items: center; gap: 6px; color: var(--book-heading-color); font-weight: 700; }',
            '.leaf-letter-seal { display: inline-flex; align-items: center; justify-content: center; min-width: 26px; height: 26px; padding: 0 6px; border-radius: 7px; background: linear-gradient(135deg, #065f46, #047857); color: #fef08a; font-weight: 700; font-size: 0.84rem; }',
            '.bookmark-leaf-btn { background: transparent; border: none; color: var(--book-muted-color); font-family: inherit; font-size: 0.78rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }',
            '.bookmark-leaf-btn.saved { color: #d97706; }',

            '.book-leaf-body { flex: 1 1 auto; font-family: var(--reader-font-family, "IBM Plex Sans Arabic", "Noto Sans Arabic", system-ui, sans-serif); font-size: var(--reader-font-size, 21px); line-height: 1.92; color: var(--book-ink-color); display: flex; flex-direction: column; justify-content: flex-start; gap: 6px; text-align: justify; }',
            '.unit-ornate-banner { background: linear-gradient(135deg, rgba(6,95,70,0.1), rgba(234,179,8,0.12)); border: 1.5px solid var(--book-border-soft); border-right: 5px solid #059669; border-radius: 12px; padding: 9px 14px; margin-bottom: 4px; }',
            '.paper-night .unit-ornate-banner { background: linear-gradient(135deg, rgba(6,95,70,0.28), rgba(234,179,8,0.12)); border-right-color: #34d399; }',
            '.unit-banner-kicker { font-size: 0.76em; font-weight: 700; color: var(--book-accent-color); margin-bottom: 2px; }',
            '.unit-banner-title { font-size: 1.12em; font-weight: 700; color: var(--book-heading-color); line-height: 1.5; }',
            '.quran-basmala-banner { text-align: center; font-family: "Amiri", "Noto Sans Arabic", serif; font-size: 1.24em; font-weight: 700; color: var(--book-heading-color); padding: 6px 12px; border-radius: 10px; background: rgba(234,179,8,0.09); border: 1px dashed var(--book-border-soft); }',
            '.book-block { position: relative; padding: 4px 10px; margin: 0; border-radius: 8px; border-right: 3.5px solid transparent; transition: background 0.15s ease; }',
            '.book-prose-p { margin: 0; }',
            '.book-block.clickable-hl { cursor: pointer; }',
            '.book-block.clickable-hl:hover { background: rgba(234,179,8,0.1); }',
            '.book-block-subhead { font-size: 1.03em; font-weight: 700; color: var(--book-heading-color); margin-top: 4px; margin-bottom: 1px; }',
            '.book-block-label { display: inline-block; font-weight: 700; color: var(--book-accent-color); margin-left: 6px; }',
            '.book-block.div-hl-active[data-div="verse"] { background: rgba(234,179,8,0.15); border-right-color: #d97706; }',
            '.book-block.div-hl-active[data-div="rule"]  { background: rgba(16,185,129,0.13); border-right-color: #059669; }',
            '.book-block.div-hl-active[data-div="lab"]   { background: rgba(14,165,233,0.13); border-right-color: #0284c7; }',
            '.book-block.div-hl-active[data-div="story"] { background: rgba(244,63,94,0.11); border-right-color: #e11d48; }',
            '.book-block.div-hl-active[data-div="qa"]    { background: rgba(139,92,246,0.13); border-right-color: #7c3aed; }',
            '.book-block.div-hl-active[data-div="words"], .book-block.div-hl-active[data-div="scene"] { background: rgba(20,184,166,0.13); border-right-color: #0d9488; }',
            '.book-block.div-hl-active[data-div^="lvl"]  { background: rgba(245,158,11,0.15); border-right-color: #d97706; }',
            '.book-block.user-hl-yellow { background: rgba(250,204,21,0.34) !important; border-right-color: #ca8a04 !important; }',
            '.book-block.user-hl-green  { background: rgba(52,211,153,0.28) !important; border-right-color: #059669 !important; }',
            '.book-block.user-hl-blue   { background: rgba(56,189,248,0.28) !important; border-right-color: #0284c7 !important; }',
            '.book-block.user-hl-rose   { background: rgba(251,113,133,0.28) !important; border-right-color: #e11d48 !important; }',
            '.quran-ayah-flow { font-family: "Amiri", "IBM Plex Sans Arabic", serif; font-size: 1.16em; line-height: 2.2; text-align: justify; }',
            '.ayah-num-badge { display: inline-flex; align-items: center; justify-content: center; font-family: "IBM Plex Sans Arabic", sans-serif; font-size: 0.72em; font-weight: 700; color: var(--book-accent-color); margin: 0 3px; padding: 0 5px; border-radius: 999px; background: rgba(234,179,8,0.15); }',
            '.inline-quran-quote { font-family: "Amiri", serif; font-size: 1.08em; font-weight: 700; color: var(--book-heading-color); }',
            '.logic-quran-card { margin-top: 6px; padding: 9px 13px; border-radius: 10px; background: rgba(6,95,70,0.08); border: 1px solid var(--book-border-soft); font-family: "Amiri", serif; font-size: 1.1em; line-height: 2.1; color: var(--book-heading-color); }',
            'mark.lib-search-hit { background: #fde047; color: #052e16; padding: 0 3px; border-radius: 4px; font-weight: 700; }',

            /* الأزرار الأربعة في الزوايا ولوحة التحكم الاختيارية */
            '.reader-corner-btn { position: fixed; z-index: 75; height: 38px; padding: 0 14px; border-radius: 999px; border: 1.5px solid rgba(250,204,21,0.7); background: rgba(6,40,30,0.92); backdrop-filter: blur(10px); color: #fef08a; font-family: "IBM Plex Sans Arabic", "Noto Sans Arabic", "Cairo", sans-serif; font-size: 0.82rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-shadow: 0 6px 18px rgba(0,0,0,0.42); user-select: none; }',
            '.reader-corner-btn:hover:not(:disabled) { background: linear-gradient(135deg, #eab308, #ca8a04); color: #052e16; border-color: #fef9c3; }',
            '.reader-corner-btn.active-toggle { background: linear-gradient(135deg, #eab308, #ca8a04); color: #052e16; border-color: #fff; }',
            '.reader-corner-btn:disabled { opacity: 0.28; cursor: not-allowed; }',
            '.corner-top-right    { top: 14px; right: 16px; }',
            '.corner-top-left     { top: 14px; left: 16px; }',
            '.corner-bottom-right { bottom: 14px; right: 16px; }',
            '.corner-bottom-left  { bottom: 14px; left: 16px; }',

            '#reader-control-deck { display: none; position: absolute; top: 56px; right: 14px; left: 14px; z-index: 65; max-width: 1180px; margin: 0 auto; max-height: calc(100dvh - 120px); overflow-y: auto; background: rgba(4,24,19,0.98); backdrop-filter: blur(16px); border: 2px solid #eab308; border-radius: 18px; padding: 12px 16px; flex-direction: column; gap: 8px; box-shadow: 0 24px 60px rgba(0,0,0,0.78); }',
            '#reader-control-deck.controls-open { display: flex; }',
            '.reader-row-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }',
            '.reader-nav-group, .reader-tools-group { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }',
            '.reader-active-book-title { font-size: 0.96rem; font-weight: 700; color: #fef08a; max-width: 280px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
            '.reader-select { padding: 5px 10px; border-radius: 10px; border: 1.5px solid rgba(250,204,21,0.45); background: #0b2920; color: #f8fafc; font-family: inherit; font-size: 0.8rem; font-weight: 600; cursor: pointer; max-width: 240px; }',
            '.r-tool-btn { padding: 5px 10px; border-radius: 10px; border: 1px solid rgba(254,240,138,0.3); background: rgba(15,23,42,0.72); color: #e2e8f0; font-family: inherit; font-size: 0.78rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }',
            '.r-tool-btn.active { background: rgba(234,179,8,0.24); border-color: #fde047; color: #fef08a; }',
            '.r-font-readout { font-size: 0.76rem; font-weight: 700; color: #fde68a; min-width: 34px; text-align: center; }',
            '.reader-abjad-strip-wrap { display: flex; align-items: center; gap: 5px; overflow-x: auto; padding: 4px 2px; }',
            '.abjad-strip-label { font-size: 0.74rem; font-weight: 700; color: #a7f3d0; white-space: nowrap; margin-left: 4px; }',
            '.abjad-letter-btn { min-width: 33px; height: 31px; padding: 0 7px; border-radius: 9px; border: 1.5px solid rgba(234,179,8,0.32); background: rgba(11,41,32,0.88); color: #f8fafc; font-family: inherit; font-size: 0.88rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }',
            '.abjad-letter-btn.active { background: linear-gradient(135deg, #fde047, #ca8a04); color: #052e16; border-color: #fff; }',
            '.abjad-seal-sep { width: 2px; height: 18px; background: rgba(234,179,8,0.35); flex-shrink: 0; }',
            '.reader-divisions-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; padding-top: 4px; border-top: 1px dashed rgba(234,179,8,0.24); }',
            '.div-chips-scroll { display: flex; align-items: center; gap: 5px; overflow-x: auto; flex: 1; }',
            '.div-mode-switch { display: inline-flex; align-items: center; background: rgba(15,23,42,0.8); border: 1px solid rgba(234,179,8,0.35); border-radius: 999px; padding: 2px; }',
            '.div-mode-opt { padding: 3px 9px; border-radius: 999px; border: none; background: transparent; color: #cbd5e1; font-family: inherit; font-size: 0.72rem; font-weight: 700; cursor: pointer; }',
            '.div-mode-opt.active { background: #eab308; color: #052e16; }',
            '.div-chip-btn { padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.22); background: rgba(15,23,42,0.65); color: #e2e8f0; font-family: inherit; font-size: 0.74rem; font-weight: 600; cursor: pointer; white-space: nowrap; display: inline-flex; align-items: center; gap: 5px; }',
            '.div-chip-btn .dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }',
            '.div-chip-btn.highlighted { border-color: #fde047; background: rgba(234,179,8,0.22); color: #fef9c3; font-weight: 700; }',
            '.personal-hl-palette { display: inline-flex; align-items: center; gap: 4px; background: rgba(15,23,42,0.78); padding: 3px 8px; border-radius: 999px; border: 1px solid rgba(254,240,138,0.28); }',
            '.hl-swatch { width: 18px; height: 18px; border-radius: 50%; border: 2px solid transparent; cursor: pointer; }',
            '.hl-swatch.active { border-color: #fff; transform: scale(1.16); }',
            '.hl-swatch.c-yellow { background: #fde047; } .hl-swatch.c-green { background: #6ee7b7; } .hl-swatch.c-blue { background: #7dd3fc; } .hl-swatch.c-rose { background: #fda4af; }',
            '.hl-swatch.c-erase { background: #334155; color: #fff; font-size: 0.65rem; display: inline-flex; align-items: center; justify-content: center; }',
            '.ctrl-slider-row { display: flex; align-items: center; gap: 10px; padding-top: 6px; border-top: 1px dashed rgba(234,179,8,0.25); }',
            '.reader-page-slider { flex: 1; accent-color: #eab308; cursor: pointer; }',
            '.reader-page-counter { font-size: 0.82rem; font-weight: 700; color: #fef08a; white-space: nowrap; }',
            '.reader-side-drawer { position: absolute; top: 0; bottom: 0; left: 0; width: min(370px, 92vw); background: rgba(5,29,22,0.98); border-right: 2px solid #eab308; box-shadow: 14px 0 40px rgba(0,0,0,0.65); z-index: 70; display: none; flex-direction: column; padding: 14px; gap: 10px; }',
            '.reader-side-drawer.open { display: flex; }',
            '.drawer-results-list { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; }',
            '.drawer-result-item { padding: 10px 12px; border-radius: 12px; background: rgba(15,23,42,0.72); border: 1px solid rgba(234,179,8,0.28); color: #f1f5f9; cursor: pointer; text-align: right; font-family: inherit; font-size: 0.83rem; line-height: 1.6; }',

            '@media (max-width: 980px) {',
            '  .book-spread-pages { grid-template-columns: 1fr !important; }',
            '  .book-spread-pages::after, .leaf-secondary-desktop { display: none !important; }',
            '  #book-leaf-right .book-leaf-header { padding-right: 104px; padding-left: 108px; }',
            '  #book-leaf-right .book-leaf-footer { padding-right: 104px; padding-left: 104px; }',
            '}',
            '@media (max-width: 640px) {',
            '  .lib-books-grid { grid-template-columns: repeat(auto-fill, minmax(162px, 1fr)); gap: 16px 12px; }',
            '  .lib-book-3d { min-height: 248px; padding: 14px 18px 12px 12px; }',
            '  .reader-corner-btn { height: 34px; padding: 0 11px; font-size: 0.76rem; }',
            '  .corner-top-right { top: 10px; right: 10px; } .corner-top-left { top: 10px; left: 10px; }',
            '  .corner-bottom-right { bottom: 10px; right: 10px; } .corner-bottom-left { bottom: 10px; left: 10px; }',
            '  .book-leaf { padding: 11px 14px 9px 14px; }',
            '  #book-leaf-right .book-leaf-header { padding-right: 90px !important; padding-left: 94px !important; }',
            '  #book-leaf-right .book-leaf-footer { padding-right: 92px !important; padding-left: 92px !important; }',
            '}'
        ].join('\n');
        document.head.appendChild(st);
    }

    // ================= حقن هيكل واجهة المكتبة داخل الصفحة =================
    var overlayEl = null;

    function ensureLibraryDOM() {
        ensureAllLibraryStyles();
        if (overlayEl) return overlayEl;
        overlayEl = document.getElementById('al3lm-library-overlay');
        if (overlayEl) return overlayEl;

        overlayEl = document.createElement('div');
        overlayEl.id = 'al3lm-library-overlay';
        overlayEl.setAttribute('role', 'dialog');
        overlayEl.setAttribute('aria-label', 'مكتبة مدرسة العلم');

        overlayEl.innerHTML = [
            '<header class="lib-top-header" id="lib-main-header">',
            '  <div class="lib-brand-title">',
            '    <div class="lib-brand-icon">📚</div>',
            '    <div class="lib-brand-text">',
            '      <h2>مكتبة مدرسة العلم</h2>',
            '      <p>الكتب والموسوعات المرجعية الكاملة للمنصة — تصفّحٌ حرّ وتقليب صفحات بخط واضح ومقسّم</p>',
            '    </div>',
            '  </div>',
            '  <div class="lib-header-actions">',
            '    <div class="lib-search-box" id="lib-shelf-search-wrap">',
            '      <span class="lib-search-icon">🔍</span>',
            '      <input type="text" class="lib-search-input" id="lib-shelf-search" placeholder="ابحث عن كتاب أو موضوع...">',
            '    </div>',
            '    <span class="lib-admin-badge" id="lib-admin-badge" style="display:none;">🛡️ وضع الإدارة</span>',
            '    <button type="button" class="lib-admin-add-btn" id="lib-open-add-book-btn" style="display:none;">➕ إضافة كتاب جديد</button>',
            '    <button type="button" class="lib-admin-export-btn" id="lib-export-custom-js-btn" style="display:none;" title="تنزيل ملف الكتب المضافة لوضعه في assets/library_books ليظهر لجميع الزوار دائماً">💾 تثبيت للجميع (custom-books.js)</button>',
            '    <button type="button" class="lib-pill-btn" id="lib-toggle-view-mode" title="تبديل طريقة عرض الرفوف">🗂️ عرض كل المجلدات (٤١)</button>',
            '    <button type="button" class="lib-close-btn" id="lib-close-overlay-btn">✖ العودة للمنصة</button>',
            '  </div>',
            '</header>',

            '<section class="lib-shelves-view" id="lib-shelves-view">',
            '  <div class="lib-shelves-container">',
            '    <div class="lib-filter-bar">',
            '      <div class="lib-cat-tabs" id="lib-cat-tabs">',
            '        <button type="button" class="lib-cat-tab active" data-cat="all">🌟 جميع الكتب</button>',
            '        <button type="button" class="lib-cat-tab" data-cat="foundation">🕋 القرآن والتأسيس والقصص</button>',
            '        <button type="button" class="lib-cat-tab" data-cat="general">🧭 المراجع العامة (المنطق • الصوت • الرياضة)</button>',
            '        <button type="button" class="lib-cat-tab" data-cat="bayan">🖋️ موسوعة البيان</button>',
            '        <button type="button" class="lib-cat-tab" data-cat="adab">🌿 موسوعة الآداب وسرور وحور</button>',
            '        <button type="button" class="lib-cat-tab" data-cat="science">🔬 موسوعة العلوم</button>',
            '        <button type="button" class="lib-cat-tab" data-cat="math">📐 موسوعة الرياضيات</button>',
            '        <button type="button" class="lib-cat-tab" data-cat="university">🏛️ التخصصات الجامعية</button>',
            '        <button type="button" class="lib-cat-tab" data-cat="custom" id="lib-cat-tab-custom" style="display:none;">✨ كتب مضافة</button>',
            '      </div>',
            '    </div>',
            '    <div class="lib-books-grid" id="lib-books-grid"></div>',
            '  </div>',
            '</section>',

            '<section class="lib-reader-view" id="lib-reader-view">',
            '  <button type="button" class="reader-corner-btn corner-top-right" id="reader-back-btn" title="العودة إلى رفوف المكتبة">📚 المكتبة</button>',
            '  <button type="button" class="reader-corner-btn corner-top-left" id="corner-controls-btn" title="إظهار أو إخفاء أدوات التحكم والحروف">⚙️ التحكم</button>',
            '  <button type="button" class="reader-corner-btn corner-bottom-right" id="btn-prev-page" title="الصفحة السابقة">▶ السابقة</button>',
            '  <button type="button" class="reader-corner-btn corner-bottom-left" id="btn-next-page" title="الصفحة التالية">التالية ◀</button>',

            '  <div class="reader-control-deck" id="reader-control-deck">',
            '    <div class="reader-row-top">',
            '      <div class="reader-nav-group">',
            '        <span class="reader-active-book-title" id="reader-book-title"></span>',
            '        <select class="reader-select" id="reader-vol-select" title="اختر المجلد" style="display:none;"></select>',
            '        <select class="reader-select" id="reader-cycle-select" title="اختر الدورة أو السورة"></select>',
            '      </div>',
            '      <div class="reader-tools-group">',
            '        <button type="button" class="r-tool-btn" id="r-font-dec" title="تصغير الخط">أ-</button>',
            '        <span class="r-font-readout" id="r-font-readout">٢١</span>',
            '        <button type="button" class="r-tool-btn" id="r-font-inc" title="تكبير الخط">أ+</button>',
            '        <select class="reader-select" id="r-font-family" title="نوع الخط" style="max-width:148px;">',
            '          <option value="gemini">خط واضح (جيميناي)</option>',
            '          <option value="amiri">خط النسخ والمصحف</option>',
            '          <option value="cairo">خط القاهرة</option>',
            '        </select>',
            '        <button type="button" class="r-tool-btn" id="r-paper-btn" title="تغيير لون الورق">📜 ورق كريمي</button>',
            '        <button type="button" class="r-tool-btn" id="r-spread-btn" title="تبديل صفحتين أو صفحة واحدة">📖 صفحتان</button>',
            '        <button type="button" class="r-tool-btn" id="r-tashkeel-btn" title="تخفيف التشكيل لسهولة القراءة">◌ تخفيف التشكيل</button>',
            '        <button type="button" class="r-tool-btn" id="r-search-drawer-btn" title="البحث داخل الكتاب">🔍 بحث</button>',
            '        <button type="button" class="r-tool-btn" id="r-bm-drawer-btn" title="العلامات المرجعية">🔖 علاماتي</button>',
            '        <button type="button" class="r-tool-btn" id="r-tts-read-btn" title="قراءة الصفحة الحالية صوتياً">🔊</button>',
            '      </div>',
            '    </div>',
            '    <div class="reader-abjad-strip-wrap" id="reader-abjad-strip"></div>',
            '    <div class="reader-divisions-bar">',
            '      <div class="div-mode-switch" title="اختر بين التظليل اللوني للتقسيمات أو عرض تقسيم واحد فقط">',
            '        <button type="button" class="div-mode-opt active" id="div-mode-hl">🎨 تظليل التقسيمات</button>',
            '        <button type="button" class="div-mode-opt" id="div-mode-flt">🎯 فرز تقسيم فقط</button>',
            '      </div>',
            '      <div class="div-chips-scroll" id="reader-div-chips"></div>',
            '      <div class="personal-hl-palette" title="قلم التظليل الشخصي: اختر لوناً ثم اضغط على أي فقرة في الصفحة لتظليلها">',
            '        <span style="font-size:0.72rem;color:#fde68a;font-weight:700;margin-left:3px;">🖍️ تظليل حر:</span>',
            '        <button type="button" class="hl-swatch c-yellow" data-pen="yellow" title="تظليل أصفر"></button>',
            '        <button type="button" class="hl-swatch c-green" data-pen="green" title="تظليل أخضر"></button>',
            '        <button type="button" class="hl-swatch c-blue" data-pen="blue" title="تظليل سماوي"></button>',
            '        <button type="button" class="hl-swatch c-rose" data-pen="rose" title="تظليل وردي"></button>',
            '        <button type="button" class="hl-swatch c-erase" data-pen="erase" title="مسح تظليل الفقرة">✕</button>',
            '      </div>',
            '    </div>',
            '    <div class="ctrl-slider-row">',
            '      <span class="reader-page-counter" id="reader-page-counter">صفحة ١ من ١</span>',
            '      <input type="range" class="reader-page-slider" id="reader-page-slider" min="1" max="1" value="1">',
            '    </div>',
            '  </div>',

            '  <div class="reader-stage-area" id="reader-stage-area">',
            '    <div class="open-book-frame" id="open-book-frame">',
            '      <div class="book-spread-pages paper-warm" id="book-spread-pages">',
            '        <article class="book-leaf" id="book-leaf-right"></article>',
            '        <article class="book-leaf leaf-secondary-desktop" id="book-leaf-left"></article>',
            '      </div>',
            '    </div>',
            '    <aside class="reader-side-drawer" id="reader-side-drawer">',
            '      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">',
            '        <strong id="drawer-title" style="color:#fef08a;font-size:0.95rem;">🔍 البحث في الكتاب</strong>',
            '        <button type="button" class="r-tool-btn" id="drawer-close-btn">✖ إغلاق</button>',
            '      </div>',
            '      <div id="drawer-search-box-wrap">',
            '        <input type="text" class="lib-search-input" id="reader-inbook-search" style="width:100%;" placeholder="اكتب كلمة للبحث في صفحات الكتاب...">',
            '      </div>',
            '      <div class="drawer-results-list" id="drawer-results-list"></div>',
            '    </aside>',
            '  </div>',
            '</section>',

            '<div id="lib-admin-modal-backdrop" role="dialog" aria-label="إضافة أو تعديل كتاب في المكتبة">',
            '  <div class="lib-admin-modal-card" id="lib-admin-modal-card">',
            '    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">',
            '      <h3 id="adm-modal-heading" style="margin:0;color:#fef08a;font-family:\'Aref Ruqaa\',serif;font-size:1.45rem;">➕ إضافة كتاب جديد إلى المكتبة (وضع الإدارة)</h3>',
            '      <button type="button" class="r-tool-btn" id="adm-modal-close-x">✖ إغلاق</button>',
            '    </div>',
            '    <div class="lib-adm-rules-box">',
            '      <h4>📋 الشروط والضوابط المطلوبة في ملف الكتاب (مرن بالكامل — يقبل الكتب المقسّمة وغير المقسّمة):</h4>',
            '      <ul class="lib-adm-rules-list">',
            '        <li><strong>١. صيغة الملف وترميزه (الشرط الوحيد الإلزامي):</strong> ارفعي ملفاً نصياً بصيغة <span class="lib-adm-code-pill">.txt</span> بترميز <span class="lib-adm-code-pill">UTF-8</span> (ويمكن اختيار عدة ملفات معاً لكتاب متعدد المجلدات).</li>',
            '        <li><strong>٢. هل يُشترط التقسيم من الألف إلى الغين (أ – غ)؟ لا يُشترط إطلاقاً؛</strong> يقبل المحرك ٣ أنواع من الكتب تلقائياً:' ,
            '          <br>• <strong>كتاب مقسّم على الحروف (أ – غ):</strong> ضعي عنوان كل باب في سطر مستقل مثل <span class="lib-adm-code-pill">باب الحرف أ: العنوان</span> أو <span class="lib-adm-code-pill">باب الألف: ...</span> أو <span class="lib-adm-code-pill">حرف ب: ...</span> ← يبدأ كل حرف دائماً في مطلع صفحة جديدة مع شريط الحروف الـ ٢٨ بالأعلى.',
            '          <br>• <strong>كتاب مقسّم إلى فصول أو أبواب عامة (دون حروف):</strong> ضعي عنوان كل فصل في سطر مستقل يبدأ بـ <span class="lib-adm-code-pill">الفصل الأول: ...</span> أو <span class="lib-adm-code-pill">الباب ١: ...</span> أو <span class="lib-adm-code-pill">القسم ...</span> أو <span class="lib-adm-code-pill"># عنوان الفصل</span> ← يبدأ كل فصل في صفحة جديدة مستقلة مع فهرس فصول علوي.',
            '          <br>• <strong>كتاب حرّ غير مقسّم (نص متواصل):</strong> ارفعي النص العادي كما هو دون أي عناوين أو حروف ← تتتالى فقراته طبيعياً وتملأ الصفحات تباعاً في قالب الكتاب مقلّب الصفحات.</li>',
            '        <li><strong>٣. وسوم التظليل والفرز الاختيارية داخل الفقرات:</strong> إن رغبتِ بتمكين القارئ من تظليل أو فرز أنواع النصوص، ابدئي الفقرة بوسم اختياري مثل <span class="lib-adm-code-pill">الآية:</span> أو <span class="lib-adm-code-pill">القاعدة:</span> أو <span class="lib-adm-code-pill">القصة:</span> أو <span class="lib-adm-code-pill">التطبيق:</span> أو <span class="lib-adm-code-pill">السؤال:</span> (وإن لم توضع يُعرض النص كاملاً بوضوح تام مع بقاء أقلام التظليل الحرّ والبحث والعلامات المرجعية).</li>',
            '        <li><strong>٤. الحفظ الفوري والتثبيت في مجلد المنصة:</strong> الضغط على الحفظ يُظهر الكتاب فوراً في مكتبتكِ، ولتثبيته دائماً لجميع الزوار بدون برمجة اضغطي <strong>«حفظ + تنزيل ملف custom-books.js»</strong> وضعي الملف داخل مجلد <span class="lib-adm-code-pill">assets/library_books/</span>.</li>',
            '      </ul>',
            '    </div>',
            '    <div class="lib-adm-form-grid">',
            '      <div class="lib-adm-field full">',
            '        <label>ملف أو ملفات الكتاب النصية (.txt):</label>',
            '        <label class="lib-adm-file-drop" for="adm-book-files">',
            '          <span style="font-size:1.3rem;">📄</span>',
            '          <span style="font-weight:700;color:#fef08a;font-size:0.86rem;">اضغطي هنا لاختيار ملف الكتاب (.txt) من جهازكِ (أو عدة ملفات لمجلدات متعددة)</span>',
            '          <input type="file" id="adm-book-files" accept=".txt,text/plain" multiple style="display:none;">',
            '        </label>',
            '        <div class="lib-adm-diagnosis" id="adm-file-diagnosis"></div>',
            '      </div>',
            '      <div class="lib-adm-field">',
            '        <label for="adm-book-title">اسم الكتاب على الغلاف:</label>',
            '        <input type="text" id="adm-book-title" class="lib-adm-input" placeholder="مثال: كتاب الحكمة والبيان">',
            '      </div>',
            '      <div class="lib-adm-field">',
            '        <label for="adm-book-badge">العبارة العلوية الصغيرة على الغلاف:</label>',
            '        <input type="text" id="adm-book-badge" class="lib-adm-input" value="مرجع في مكتبة العلم" placeholder="مثال: كتاب مرجعي">',
            '      </div>',
            '      <div class="lib-adm-field full">',
            '        <label for="adm-book-subtitle">وصف مختصر يظهر تحت اسم الكتاب:</label>',
            '        <input type="text" id="adm-book-subtitle" class="lib-adm-input" placeholder="وصف موجز لمضمون الكتاب وتقسيماته...">',
            '      </div>',
            '      <div class="lib-adm-field">',
            '        <label for="adm-book-divmode">نظام قراءة وتقسيم الكتاب:</label>',
            '        <select id="adm-book-divmode" class="lib-adm-select">',
            '          <option value="custom_auto">تلقائي ذكي (يكتشف الحروف أ–غ أو الفصول أو النص المتصل)</option>',
            '          <option value="custom_abjad">مقسّم على الحروف الأبجدية (أ – غ)</option>',
            '          <option value="custom_chapters">مقسّم إلى فصول / أبواب عامة</option>',
            '          <option value="custom_continuous">نص متصل حرّ بدون تقسيم أبواب</option>',
            '        </select>',
            '      </div>',
            '      <div class="lib-adm-field">',
            '        <label for="adm-book-category">الرفّ / التصنيف في المكتبة:</label>',
            '        <select id="adm-book-category" class="lib-adm-select">',
            '          <option value="custom">✨ كتب مضافة حديثاً</option>',
            '          <option value="foundation">🕋 القرآن والتأسيس والقصص</option>',
            '          <option value="general">🧭 المراجع العامة</option>',
            '          <option value="bayan">🖋️ موسوعة البيان</option>',
            '          <option value="adab">🌿 موسوعة الآداب وسرور وحور</option>',
            '          <option value="science">🔬 موسوعة العلوم</option>',
            '          <option value="math">📐 موسوعة الرياضيات</option>',
            '        </select>',
            '      </div>',
            '      <div class="lib-adm-field">',
            '        <label for="adm-book-theme">لون وهوية غلاف الكتاب:</label>',
            '        <select id="adm-book-theme" class="lib-adm-select">',
            '          <option value="book-theme-quran">أخضر زمردي داكن</option>',
            '          <option value="book-theme-prophet">أزرق ملكي ليلي</option>',
            '          <option value="book-theme-bayan">عنبر ذهبي تراثي</option>',
            '          <option value="book-theme-hoor">ياقوتي أرجواني</option>',
            '          <option value="book-theme-logic">بنفسجي عميق</option>',
            '          <option value="book-theme-tajweed">فيروزي هادئ</option>',
            '          <option value="book-theme-science">سماوي محيطي</option>',
            '          <option value="book-theme-math">نيلي هندسي</option>',
            '          <option value="book-theme-sports">نحاسي دافئ</option>',
            '        </select>',
            '      </div>',
            '      <div class="lib-adm-field">',
            '        <label for="adm-book-emblem">أيقونة شعار الغلاف:</label>',
            '        <select id="adm-book-emblem" class="lib-adm-select">',
            '          <option value="📘">📘 كتاب أزرق</option>',
            '          <option value="📜">📜 مخطوطة / عهد</option>',
            '          <option value="🌟">🌟 نجمة مشرقة</option>',
            '          <option value="🕌">🕌 منارة / تراث</option>',
            '          <option value="🧭">🧭 بوصلة الحكمة</option>',
            '          <option value="🌿">🌿 غصن الآداب</option>',
            '          <option value="🔬">🔬 علوم وبحث</option>',
            '          <option value="📐">📐 هندسة وحساب</option>',
            '          <option value="⚖️">⚖️ ميزان وعدل</option>',
            '          <option value="🖋️">🖋️ قلم وبيان</option>',
            '        </select>',
            '      </div>',
            '    </div>',
            '    <div id="adm-modal-error" style="color:#fda4af;font-size:0.82rem;font-weight:700;display:none;"></div>',
            '    <div class="lib-adm-actions">',
            '      <button type="button" class="r-tool-btn" id="adm-modal-cancel-btn">إلغاء</button>',
            '      <button type="button" class="r-tool-btn" id="adm-convert-txt-to-js-btn" title="تحويل ملف .txt محدث إلى ملف .js مطابق لوضعه في assets/library_books/js">⚡ توليد .js محلي من .txt</button>',
            '      <button type="button" class="lib-admin-export-btn" id="adm-save-and-export-btn">💾 حفظ + تنزيل ملف custom-books.js</button>',
            '      <button type="button" class="lib-admin-add-btn" id="adm-save-only-btn">✅ حفظ وإضافة للمكتبة الآن</button>',
            '    </div>',
            '  </div>',
            '</div>'
        ].join('\n');

        document.body.appendChild(overlayEl);
        bindLibraryEvents();
        renderShelves();
        syncControlsVisualState();
        return overlayEl;
    }

    function setControlsDeckOpen(openFlag) {
        state.controlsOpen = !!openFlag;
        var deck = document.getElementById('reader-control-deck');
        var btn = document.getElementById('corner-controls-btn');
        if (deck) deck.classList.toggle('controls-open', state.controlsOpen);
        if (btn) {
            btn.classList.toggle('active-toggle', state.controlsOpen);
            btn.innerHTML = state.controlsOpen ? '✖ إخفاء التحكم' : '⚙️ التحكم';
        }
    }

    function renderShelves() {
        var grid = document.getElementById('lib-books-grid');
        if (!grid) return;
        var q = state.shelfQuery.trim().toLowerCase();
        var cardsHtml = [];

        LIBRARY_SERIES.forEach(function (sr) {
            if (state.shelfCategory !== 'all' && sr.category !== state.shelfCategory) return;

            if (state.shelfViewMode === 'series' || sr.volumes.length === 1) {
                var hay = (sr.title + ' ' + sr.subtitle + ' ' + sr.badge).toLowerCase();
                if (q && hay.indexOf(q) === -1) return;

                var volPills = '';
                if (sr.volumes.length > 1) {
                    volPills = '<div class="lib-book-vol-pills">' + sr.volumes.map(function (v, vIdx) {
                        return '<button type="button" class="lib-vol-mini-btn" data-open-series="' + sr.seriesId + '" data-open-vol="' + vIdx + '" title="' + escapeHtml(v.label) + '">' + escapeHtml(v.shortLabel) + '</button>';
                    }).join('') + '</div>';
                }

                var adminCtrls = '';
                if (sr.isCustom && isLibraryAdminMode()) {
                    adminCtrls = '<div class="lib-card-admin-bar">' +
                        '<button type="button" class="lib-card-adm-btn" data-edit-custom="' + escapeHtml(sr.seriesId) + '">✏️ تعديل</button>' +
                        '<button type="button" class="lib-card-adm-btn danger" data-delete-custom="' + escapeHtml(sr.seriesId) + '">🗑️ حذف</button>' +
                        '</div>';
                }

                cardsHtml.push(
                    '<div class="lib-book-card-wrap">' +
                    '  <button type="button" class="lib-book-3d ' + sr.theme + '" data-open-series="' + sr.seriesId + '" data-open-vol="0">' +
                    '    <span class="lib-book-spine"></span>' +
                    '    <span class="lib-book-ribbon"></span>' +
                    '    <div class="lib-book-inner-frame">' +
                    '      <span class="lib-book-top-tag">' + escapeHtml(sr.badge) + '</span>' +
                    '      <div class="lib-book-emblem">' + sr.emblem + '</div>' +
                    '      <div>' +
                    '        <div class="lib-book-title">' + escapeHtml(sr.title) + '</div>' +
                    '        <div class="lib-book-subtitle">' + escapeHtml(sr.subtitle) + '</div>' +
                    '      </div>' +
                    '      <div class="lib-book-footer-meta">📖 ' + escapeHtml(sr.meta) + '</div>' +
                    '    </div>' +
                    '  </button>' +
                    volPills +
                    adminCtrls +
                    '</div>'
                );
            } else {
                sr.volumes.forEach(function (vol, vIdx) {
                    var hayV = (sr.title + ' ' + vol.label + ' ' + sr.subtitle).toLowerCase();
                    if (q && hayV.indexOf(q) === -1) return;
                    cardsHtml.push(
                        '<div class="lib-book-card-wrap">' +
                        '  <button type="button" class="lib-book-3d ' + sr.theme + '" data-open-series="' + sr.seriesId + '" data-open-vol="' + vIdx + '">' +
                        '    <span class="lib-book-spine"></span>' +
                        '    <span class="lib-book-ribbon"></span>' +
                        '    <div class="lib-book-inner-frame">' +
                        '      <span class="lib-book-top-tag">' + escapeHtml(sr.title) + '</span>' +
                        '      <div class="lib-book-emblem">' + sr.emblem + '</div>' +
                        '      <div>' +
                        '        <div class="lib-book-title">' + escapeHtml(sr.title + ' — ' + vol.shortLabel) + '</div>' +
                        '        <div class="lib-book-subtitle">' + escapeHtml(vol.label) + '</div>' +
                        '      </div>' +
                        '      <div class="lib-book-footer-meta">📖 افتح المجلد للقراءة</div>' +
                        '    </div>' +
                        '  </button>' +
                        '</div>'
                    );
                });
            }
        });

        if (!cardsHtml.length) {
            grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:#fde68a;font-weight:700;">لا توجد كتب مطابقة لعبارة البحث الحالية.</div>';
        } else {
            grid.innerHTML = cardsHtml.join('');
        }
    }

    function openBookSeries(seriesId, volIdx, targetPageIdx, keepControlsState) {
        var sr = null;
        for (var i = 0; i < LIBRARY_SERIES.length; i++) {
            if (LIBRARY_SERIES[i].seriesId === seriesId) { sr = LIBRARY_SERIES[i]; break; }
        }
        if (!sr) return;
        var vIndex = Math.max(0, Math.min(sr.volumes.length - 1, Number(volIdx) || 0));
        var vol = sr.volumes[vIndex];

        state.activeSeries = sr;
        state.activeVolIdx = vIndex;
        state.activeCycleIdx = 0;
        state.filterDiv = 'all';
        state.inBookQuery = '';

        if (!keepControlsState) {
            setControlsDeckOpen(false);
        }

        document.getElementById('lib-shelves-view').style.display = 'none';
        document.getElementById('lib-main-header').style.display = 'none';
        var readerView = document.getElementById('lib-reader-view');
        readerView.classList.add('active');

        var frameEl = document.getElementById('open-book-frame');
        if (frameEl) frameEl.classList.toggle('single-page-mode', !isDesktopTwoPageActive());

        document.getElementById('reader-book-title').textContent = sr.title;
        var rightLeaf = document.getElementById('book-leaf-right');
        var leftLeaf = document.getElementById('book-leaf-left');
        rightLeaf.innerHTML = '<div style="margin:auto;text-align:center;font-weight:700;color:var(--book-heading-color);">⏳ جاري فتح الكتاب وتنضيد صفحاته...</div>';
        leftLeaf.innerHTML = '';

        var volSelect = document.getElementById('reader-vol-select');
        if (sr.volumes.length > 1) {
            volSelect.style.display = '';
            volSelect.innerHTML = sr.volumes.map(function (v, idx) {
                return '<option value="' + idx + '"' + (idx === vIndex ? ' selected' : '') + '>' + escapeHtml(v.label) + '</option>';
            }).join('');
        } else {
            volSelect.style.display = 'none';
        }

        var loadPromises = [loadBookRawText(vol.slug)];
        if (sr.parserType === 'logic') {
            loadPromises.push(ensureQuranLookup());
        }

        Promise.all(loadPromises).then(function (res) {
            var rawText = res[0];
            state.parsedBook = parseBookByType(sr.parserType, vol.slug, rawText, sr.title);
            populateCycleSelector();
            renderDivisionChips();
            var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };
            raf(function () {
                rebuildBookPages(targetPageIdx || 0);
            });
        }).catch(function () {
            rightLeaf.innerHTML = '<div style="margin:auto;text-align:center;color:#dc2626;font-weight:700;">⚠️ تعذّر تحميل ملف الكتاب؛ تأكد من وجود مجلد assets/library_books بجانب index.html.</div>';
        });
    }

    function populateCycleSelector() {
        var cycSelect = document.getElementById('reader-cycle-select');
        var pb = state.parsedBook;
        if (!pb || !pb.cycles.length) return;

        if (pb.navMode === 'surah') {
            var units = pb.cycles[0].units;
            cycSelect.innerHTML = units.map(function (u) {
                return '<option value="u_' + escapeHtml(u.key) + '">' + escapeHtml(u.letter + '. ' + u.title) + '</option>';
            }).join('');
        } else if (pb.navMode === 'rights' || pb.navMode === 'chapters') {
            var rUnits = pb.cycles[0].units;
            cycSelect.innerHTML = rUnits.map(function (u) {
                var prefix = (pb.navMode === 'chapters' && u.letter !== 'مقدمة') ? (u.letter + '. ') : '';
                return '<option value="u_' + escapeHtml(u.key) + '">' + escapeHtml(prefix + u.title) + '</option>';
            }).join('');
        } else {
            cycSelect.innerHTML = pb.cycles.map(function (c, idx) {
                return '<option value="c_' + idx + '"' + (idx === state.activeCycleIdx ? ' selected' : '') + '>' + escapeHtml(c.title) + '</option>';
            }).join('');
        }
    }

    function renderAbjadTopStrip() {
        var strip = document.getElementById('reader-abjad-strip');
        var pb = state.parsedBook;
        if (!strip || !pb) return;

        var activeCycle = pb.cycles[state.activeCycleIdx] || pb.cycles[0];
        if (!activeCycle) { strip.innerHTML = ''; return; }

        if (pb.navMode === 'surah') {
            var quickSurahs = [1, 2, 3, 18, 36, 55, 56, 67, 78, 87, 93, 97, 103, 109, 112, 113, 114];
            strip.innerHTML = '<span class="abjad-strip-label">انتقال سريع للسور:</span>' + quickSurahs.map(function (sNum) {
                return '<button type="button" class="abjad-letter-btn" data-jump-unit="' + sNum + '" title="سورة ' + SURAH_NAMES[sNum] + '">' + SURAH_NAMES[sNum] + '</button>';
            }).join('');
            return;
        }

        if (pb.navMode === 'rights') {
            strip.innerHTML = '<span class="abjad-strip-label">الحقوق (١–٥٠):</span>' + activeCycle.units.map(function (u) {
                return '<button type="button" class="abjad-letter-btn" data-jump-unit="' + escapeHtml(u.key) + '" title="' + escapeHtml(u.title) + '">' + escapeHtml(u.letter) + '</button>';
            }).join('');
            return;
        }

        if (pb.navMode === 'chapters') {
            strip.innerHTML = '<span class="abjad-strip-label">فهرس الفصول والأبواب:</span>' + activeCycle.units.map(function (u) {
                return '<button type="button" class="abjad-letter-btn" data-jump-unit="' + escapeHtml(u.key) + '" title="' + escapeHtml(u.title) + '">' + escapeHtml(u.letter) + '</button>';
            }).join('');
            return;
        }

        if (pb.navMode === 'continuous') {
            var totalP = state.pages.length || 1;
            var stepP = totalP > 80 ? 20 : (totalP > 25 ? 10 : 5);
            var mileBtns = ['<button type="button" class="abjad-letter-btn" data-jump-page="0" title="بداية الكتاب">ص ١</button>'];
            for (var mp = stepP; mp <= totalP; mp += stepP) {
                mileBtns.push('<button type="button" class="abjad-letter-btn" data-jump-page="' + (mp - 1) + '" title="انتقال إلى صفحة ' + toArabicDigits(mp) + '">ص ' + toArabicDigits(mp) + '</button>');
            }
            if (totalP > 2 && ((totalP - 1) % stepP !== 0)) {
                mileBtns.push('<button type="button" class="abjad-letter-btn" data-jump-page="' + (totalP - 1) + '" title="نهاية الكتاب">ص ' + toArabicDigits(totalP) + '</button>');
            }
            strip.innerHTML = '<span class="abjad-strip-label">محطات الصفحات:</span>' + mileBtns.join('');
            return;
        }

        var unitTitleByKey = {};
        activeCycle.units.forEach(function (u) {
            if (!unitTitleByKey[u.key]) unitTitleByKey[u.key] = u.title;
        });

        var letters = pb.lettersOrder && pb.lettersOrder.length ? pb.lettersOrder : ABJAD_28;
        var html = ['<span class="abjad-strip-label">أبواب الحروف (٢٨):</span>'];
        letters.forEach(function (letChar, idx) {
            if (idx > 0 && idx % 4 === 0 && letters === ABJAD_28) {
                html.push('<span class="abjad-seal-sep"></span>');
            }
            var tip = unitTitleByKey[letChar] || ('باب الحرف ' + letChar);
            var exists = unitTitleByKey[letChar] !== undefined;
            html.push(
                '<button type="button" class="abjad-letter-btn" data-jump-unit="' + escapeHtml(letChar) + '" ' +
                (exists ? '' : 'style="opacity:0.4;" ') +
                'title="' + escapeHtml(tip) + '">' + escapeHtml(letChar) + '</button>'
            );
        });
        strip.innerHTML = html.join('');
    }

    function renderDivisionChips() {
        var box = document.getElementById('reader-div-chips');
        var pb = state.parsedBook;
        if (!box || !pb) return;

        var divs = pb.divisions || [];
        var modeSwitch = overlayEl ? overlayEl.querySelector('.div-mode-switch') : null;
        if (!divs.length) {
            if (modeSwitch) modeSwitch.style.display = 'none';
            box.innerHTML = '<span style="font-size:0.74rem;color:#a7f3d0;opacity:0.85;">نص متواصل حرّ — يمكنك استخدام قلم التظليل الحرّ لتظليل أي فقرة بالضغط عليها</span>';
            return;
        }
        if (modeSwitch) modeSwitch.style.display = '';
        var chips = [];
        if (state.divMode === 'filter') {
            chips.push(
                '<button type="button" class="div-chip-btn ' + (state.filterDiv === 'all' ? 'highlighted' : '') + '" data-div-chip="all">' +
                'عرض كامل المحتوى</button>'
            );
        }
        divs.forEach(function (dKey) {
            var meta = DIVISION_META[dKey] || { label: dKey, color: '#eab308' };
            var isOn = state.divMode === 'highlight' ? !!state.highlightedDivs[dKey] : (state.filterDiv === dKey);
            chips.push(
                '<button type="button" class="div-chip-btn ' + (isOn ? 'highlighted' : '') + '" data-div-chip="' + dKey + '">' +
                '<span class="dot" style="background:' + meta.color + ';"></span>' +
                escapeHtml(meta.label) +
                '</button>'
            );
        });
        box.innerHTML = chips.join('');
    }

    function isDesktopTwoPageActive() {
        return state.twoPageSpread && (window.innerWidth || 1200) > 980;
    }

    function rebuildBookPages(targetPageIdx) {
        var pb = state.parsedBook;
        if (!pb || !pb.cycles.length) return;
        var frameEl = document.getElementById('open-book-frame');
        var leftLeaf = document.getElementById('book-leaf-left');
        var twoUp = isDesktopTwoPageActive();
        if (frameEl) frameEl.classList.toggle('single-page-mode', !twoUp);
        if (leftLeaf) leftLeaf.style.display = twoUp ? '' : 'none';

        var cyc = pb.cycles[state.activeCycleIdx] || pb.cycles[0];
        var res = paginateCycleUnitsByPixels(cyc.units, state.divMode === 'filter' ? state.filterDiv : 'all');
        state.pages = res.pages;
        state.unitStartPage = res.unitStartPage;
        renderAbjadTopStrip();
        goToPage(targetPageIdx || 0, null);
    }

    function renderLeafHTML(pageObj, pageNumber, totalPages) {
        if (!pageObj) {
            return '<div style="margin:auto;text-align:center;color:var(--book-muted-color);font-size:0.9rem;">— نهاية صفحات الكتاب —</div>';
        }
        var bookSlug = state.activeSeries.volumes[state.activeVolIdx].slug;
        var bmId = bookSlug + '::' + state.activeCycleIdx + '::' + pageNumber;
        var isSavedBm = state.bookmarks.some(function (b) { return b.id === bmId; });

        var bodyParts = [];
        if (pageObj.showBanner) {
            bodyParts.push(buildBannerHTML(pageObj.unitKicker, pageObj.unitTitle));
        }

        pageObj.blocks.forEach(function (item) {
            var fullBlockKey = bookSlug + '::' + state.activeCycleIdx + '::' + item.blockId;
            bodyParts.push(buildSingleBlockHTML(item.data, fullBlockKey));
        });

        return [
            '<div class="book-leaf-header">',
            '  <span class="leaf-unit-pill"><span class="leaf-letter-seal">' + escapeHtml(pageObj.unitLetter) + '</span> ' + escapeHtml(pageObj.unitTitle.slice(0, 48)) + '</span>',
            '  <button type="button" class="bookmark-leaf-btn ' + (isSavedBm ? 'saved' : '') + '" data-toggle-bm="' + escapeHtml(bmId) + '" data-bm-page="' + (pageNumber - 1) + '" data-bm-label="' + escapeHtml(pageObj.unitTitle) + '">',
            '    ' + (isSavedBm ? '🔖 محفوظة' : '🔖 علامة') + '',
            '  </button>',
            '</div>',
            '<div class="book-leaf-body">' + bodyParts.join('') + '</div>',
            '<div class="book-leaf-footer">',
            '  <span>' + escapeHtml(state.activeSeries.title) + '</span>',
            '  <span>صفحة ' + toArabicDigits(pageNumber) + ' من ' + toArabicDigits(totalPages) + '</span>',
            '</div>'
        ].join('');
    }


    function stopReaderAudio() {
        if (window.Al3lmPlatformCore && typeof window.Al3lmPlatformCore.stopSpeaking === 'function') {
            window.Al3lmPlatformCore.stopSpeaking();
        } else if (typeof window.speechSynthesis !== 'undefined' && window.speechSynthesis) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
        }
        var btn = document.getElementById('r-tts-read-btn');
        if (btn) {
            btn.classList.remove('active');
            btn.textContent = '🔊';
        }
    }

    function toggleReadCurrentPage() {
        var Core = window.Al3lmPlatformCore;
        var btn = document.getElementById('r-tts-read-btn');
        if (Core && Core.isSpeakingNow()) {
            stopReaderAudio();
            return;
        }
        var pRight = state.pages[state.pageIndex];
        if (!pRight) return;
        var segments = [];
        var hasQuran = (state.activeSeries && state.activeSeries.seriesId === 'quran');
        var pagesToRead = [pRight];
        if (isDesktopTwoPageActive() && state.pages[state.pageIndex + 1]) {
            pagesToRead.push(state.pages[state.pageIndex + 1]);
        }
        pagesToRead.forEach(function (pg) {
            if (pg.showBanner && pg.unitTitle) segments.push(pg.unitTitle + ' .');
            pg.blocks.forEach(function (item) {
                if (item.data.div === 'verse' || item.data.kind === 'ayah_stream') hasQuran = true;
                if (item.data.text) segments.push(item.data.text);
            });
        });
        var rawTxt = segments.join(' . ');
        if (Core && typeof Core.speakArabicSegment === 'function') {
            Core.speakArabicSegment(rawTxt, hasQuran, function (playing) {
                if (btn) {
                    btn.classList.toggle('active', !!playing);
                    btn.textContent = playing ? '⏹' : '🔊';
                }
            });
        }
    }

    function goToPage(rawIdx, direction) {
        stopReaderAudio();
        var total = state.pages.length;
        var rightLeaf = document.getElementById('book-leaf-right');
        var leftLeaf = document.getElementById('book-leaf-left');
        var spreadEl = document.getElementById('book-spread-pages');
        var frameEl = document.getElementById('open-book-frame');
        if (!rightLeaf || !leftLeaf || !spreadEl || !frameEl) return;

        var twoUp = isDesktopTwoPageActive();
        frameEl.classList.toggle('single-page-mode', !twoUp);

        if (!total) {
            rightLeaf.innerHTML = '<div style="margin:auto;text-align:center;color:var(--book-muted-color);font-weight:700;">لا توجد فقرات ضمن هذا التقسيم الفرعي في هذه الدورة.</div>';
            leftLeaf.innerHTML = '';
            document.getElementById('reader-page-counter').textContent = '٠ / ٠';
            return;
        }

        var idx = Math.max(0, Math.min(total - 1, Number(rawIdx) || 0));
        if (twoUp && idx % 2 === 1) {
            idx = idx - 1;
        }
        state.pageIndex = idx;

        if (direction) {
            spreadEl.classList.remove('anim-next', 'anim-prev');
            void spreadEl.offsetWidth;
            spreadEl.classList.add(direction === 'next' ? 'anim-next' : 'anim-prev');
        }

        rightLeaf.innerHTML = renderLeafHTML(state.pages[idx], idx + 1, total);
        rightLeaf.scrollTop = 0;

        if (twoUp) {
            leftLeaf.style.display = '';
            leftLeaf.innerHTML = renderLeafHTML(state.pages[idx + 1] || null, idx + 2, total);
            leftLeaf.scrollTop = 0;
        } else {
            leftLeaf.style.display = 'none';
            leftLeaf.innerHTML = '';
        }

        var counterEl = document.getElementById('reader-page-counter');
        if (twoUp && idx + 1 < total) {
            counterEl.textContent = 'صفحتا ' + toArabicDigits(idx + 1) + '–' + toArabicDigits(idx + 2) + ' من ' + toArabicDigits(total);
        } else {
            counterEl.textContent = 'صفحة ' + toArabicDigits(idx + 1) + ' من ' + toArabicDigits(total);
        }

        var slider = document.getElementById('reader-page-slider');
        slider.max = String(total);
        slider.value = String(idx + 1);

        var step = twoUp ? 2 : 1;
        document.getElementById('btn-prev-page').disabled = (idx <= 0);
        document.getElementById('btn-next-page').disabled = (idx + step >= total);

        var rightKey = state.pages[idx].unitKey;
        var leftKey = (twoUp && state.pages[idx + 1]) ? state.pages[idx + 1].unitKey : rightKey;
        var stripBtns = document.querySelectorAll('#reader-abjad-strip .abjad-letter-btn');
        for (var b = 0; b < stripBtns.length; b++) {
            var k = stripBtns[b].getAttribute('data-jump-unit');
            stripBtns[b].classList.toggle('active', k === rightKey || k === leftKey);
        }

        if (state.parsedBook && (state.parsedBook.navMode === 'surah' || state.parsedBook.navMode === 'rights' || state.parsedBook.navMode === 'chapters')) {
            var cycSel = document.getElementById('reader-cycle-select');
            if (cycSel) cycSel.value = 'u_' + rightKey;
        }
    }

    function syncControlsVisualState() {
        if (!overlayEl) return;
        var spreadEl = document.getElementById('book-spread-pages');
        if (spreadEl) {
            spreadEl.classList.remove('paper-warm', 'paper-white', 'paper-night');
            spreadEl.classList.add(state.paperTheme);
            spreadEl.style.setProperty('--reader-font-size', state.fontSize + 'px');
            spreadEl.style.setProperty('--reader-font-family', getFontStack(state.fontFamily));
        }

        var fontReadout = document.getElementById('r-font-readout');
        if (fontReadout) fontReadout.textContent = toArabicDigits(state.fontSize);

        var famSel = document.getElementById('r-font-family');
        if (famSel) famSel.value = state.fontFamily;

        var paperBtn = document.getElementById('r-paper-btn');
        if (paperBtn) {
            paperBtn.textContent = state.paperTheme === 'paper-warm'
                ? '📜 ورق كريمي'
                : (state.paperTheme === 'paper-white' ? '☀️ ورق ناصع' : '🌙 وضع ليلي');
        }

        var spreadBtn = document.getElementById('r-spread-btn');
        if (spreadBtn) {
            spreadBtn.textContent = state.twoPageSpread ? '📖 صفحتان' : '📄 صفحة واسعة';
            spreadBtn.classList.toggle('active', !state.twoPageSpread);
        }

        var tashBtn = document.getElementById('r-tashkeel-btn');
        if (tashBtn) {
            tashBtn.classList.toggle('active', state.lightTashkeel);
            tashBtn.textContent = state.lightTashkeel ? '✨ إظهار التشكيل' : '◌ تخفيف التشكيل';
        }

        var viewModeBtn = document.getElementById('lib-toggle-view-mode');
        if (viewModeBtn) {
            viewModeBtn.textContent = state.shelfViewMode === 'series'
                ? '🗂️ عرض كل المجلدات (' + toArabicDigits(getTotalVolumeCount()) + ')'
                : '📚 عرض السلاسل المجمّعة (١٠)';
            viewModeBtn.classList.toggle('active', state.shelfViewMode === 'volumes');
        }

        var hlModeBtn = document.getElementById('div-mode-hl');
        var fltModeBtn = document.getElementById('div-mode-flt');
        if (hlModeBtn) hlModeBtn.classList.toggle('active', state.divMode === 'highlight');
        if (fltModeBtn) fltModeBtn.classList.toggle('active', state.divMode === 'filter');

        var swatches = overlayEl.querySelectorAll('.hl-swatch');
        for (var i = 0; i < swatches.length; i++) {
            swatches[i].classList.toggle('active', swatches[i].getAttribute('data-pen') === state.activePen);
        }
    }

    function openSideDrawer(mode) {
        var drawer = document.getElementById('reader-side-drawer');
        var title = document.getElementById('drawer-title');
        var searchWrap = document.getElementById('drawer-search-box-wrap');
        if (!drawer) return;

        if (state.drawerMode === mode && drawer.classList.contains('open')) {
            drawer.classList.remove('open');
            state.drawerMode = null;
            return;
        }
        state.drawerMode = mode;
        drawer.classList.add('open');
        setControlsDeckOpen(false);

        if (mode === 'search') {
            title.textContent = '🔍 البحث السريع في الكتاب';
            searchWrap.style.display = '';
            var inp = document.getElementById('reader-inbook-search');
            inp.value = state.inBookQuery;
            renderSearchResults(state.inBookQuery);
            setTimeout(function () { inp.focus(); }, 80);
        } else {
            title.textContent = '🔖 علاماتي المرجعية المحفوظة';
            searchWrap.style.display = 'none';
            renderBookmarksDrawer();
        }
    }

    function renderSearchResults(query) {
        var list = document.getElementById('drawer-results-list');
        if (!list) return;
        var q = stripTashkeel(query || '').trim();
        if (q.length < 2) {
            list.innerHTML = '<div style="color:#94a3b8;font-size:0.84rem;text-align:center;padding:18px;">اكتب كلمتين أو أكثر للبحث في جميع صفحات الدورة الحالية.</div>';
            return;
        }
        var hits = [];
        for (var p = 0; p < state.pages.length; p++) {
            var pg = state.pages[p];
            for (var b = 0; b < pg.blocks.length; b++) {
                var raw = pg.blocks[b].data.text || '';
                var plain = stripTashkeel(raw);
                var pos = plain.indexOf(q);
                if (pos !== -1) {
                    var snippet = raw.slice(Math.max(0, pos - 30), Math.min(raw.length, pos + 90));
                    hits.push({ pageIdx: p, unitTitle: pg.unitTitle, snippet: snippet });
                    break;
                }
            }
            if (hits.length >= 40) break;
        }
        if (!hits.length) {
            list.innerHTML = '<div style="color:#fda4af;font-size:0.85rem;text-align:center;padding:18px;">لم يُعثر على نتائج مطابقة في هذا القسم.</div>';
            return;
        }
        list.innerHTML = hits.map(function (h) {
            return '<button type="button" class="drawer-result-item" data-goto-hit="' + h.pageIdx + '">' +
                '<div style="color:#fde047;font-weight:700;font-size:0.78rem;margin-bottom:3px;">صفحة ' + toArabicDigits(h.pageIdx + 1) + ' • ' + escapeHtml(h.unitTitle.slice(0, 42)) + '</div>' +
                '<div>...' + escapeHtml(h.snippet) + '...</div>' +
                '</button>';
        }).join('');
    }

    function renderBookmarksDrawer() {
        var list = document.getElementById('drawer-results-list');
        if (!list) return;
        if (!state.bookmarks.length) {
            list.innerHTML = '<div style="color:#94a3b8;font-size:0.84rem;text-align:center;padding:18px;">لم تحفظ أي علامة مرجعية بعد؛ اضغط «🔖 علامة» أعلى أي صفحة للرجوع إليها لاحقاً.</div>';
            return;
        }
        list.innerHTML = state.bookmarks.map(function (bm, idx) {
            return '<button type="button" class="drawer-result-item" data-open-bm="' + idx + '">' +
                '<div style="color:#fde047;font-weight:700;font-size:0.8rem;">📚 ' + escapeHtml(bm.bookTitle) + '</div>' +
                '<div style="font-size:0.82rem;margin-top:2px;">' + escapeHtml(bm.unitLabel) + ' — صفحة ' + toArabicDigits(bm.pageIdx + 1) + '</div>' +
                '</button>';
        }).join('');
    }


    function syncAdminHeaderUI() {
        if (!overlayEl) return;
        var isAdmin = isLibraryAdminMode();
        var badge = document.getElementById('lib-admin-badge');
        var addBtn = document.getElementById('lib-open-add-book-btn');
        var expBtn = document.getElementById('lib-export-custom-js-btn');
        var customTab = document.getElementById('lib-cat-tab-custom');

        if (badge) badge.style.display = isAdmin ? 'inline-flex' : 'none';
        if (addBtn) addBtn.style.display = isAdmin ? 'inline-flex' : 'none';
        if (expBtn) expBtn.style.display = (isAdmin && _customSeriesList.length > 0) ? 'inline-flex' : 'none';

        var hasCustomCat = LIBRARY_SERIES.some(function (s) { return s.category === 'custom'; });
        if (customTab) customTab.style.display = (hasCustomCat || isAdmin) ? '' : 'none';
    }

    function renderAdminDiagnosisPreview() {
        var diagBox = document.getElementById('adm-file-diagnosis');
        var modeSel = document.getElementById('adm-book-divmode');
        if (!diagBox) return;
        if (!_pendingUploadedFiles.length) {
            diagBox.classList.remove('visible');
            diagBox.innerHTML = '';
            return;
        }
        var pref = modeSel ? modeSel.value : 'custom_auto';
        var first = _pendingUploadedFiles[0];
        var d = diagnoseCustomBookText(first.rawText, pref);
        var modeDesc = '';
        if (d.navMode === 'abjad') {
            modeDesc = 'تم اكتشاف تقسيم أبجدي منظم (' + toArabicDigits(d.unitCount) + ' باباً يبدأ كل حرف منها في مطلع صفحة جديدة)';
        } else if (d.navMode === 'chapters') {
            modeDesc = 'تم اكتشاف ' + toArabicDigits(d.unitCount) + ' فصلاً / باباً مستقلاً (يبدأ كل فصل في مطلع صفحة جديدة)';
        } else {
            modeDesc = 'نص متصل حرّ بدون أبواب فرعية (سيتتالى طبيعياً عبر صفحات ممتلئة متتالية)';
        }
        var divDesc = d.divisions.length
            ? (' • وسوم تظليل مكتشفة: ' + d.divisions.map(function (k) { return (DIVISION_META[k] && DIVISION_META[k].label) || k; }).join('، '))
            : ' • نص صافي مع تظليل حرّ شخصي كامل';
        var filesDesc = _pendingUploadedFiles.length > 1
            ? ('📚 ' + toArabicDigits(_pendingUploadedFiles.length) + ' مجلدات نصية مختارة — فحص المجلد الأول: ')
            : ('✅ الملف جاهز (' + toArabicDigits(d.wordCount) + ' كلمة): ');

        diagBox.innerHTML = '<strong>' + filesDesc + '</strong>' + modeDesc + divDesc;
        diagBox.classList.add('visible');
    }

    function openAdminBookModal(editSeriesId) {
        if (!isLibraryAdminMode()) return;
        var backdrop = document.getElementById('lib-admin-modal-backdrop');
        if (!backdrop) return;
        var errEl = document.getElementById('adm-modal-error');
        if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }

        _editingCustomSeriesId = editSeriesId || null;
        _pendingUploadedFiles = [];
        var fileInput = document.getElementById('adm-book-files');
        if (fileInput) fileInput.value = '';

        var existing = null;
        if (_editingCustomSeriesId) {
            for (var i = 0; i < _customSeriesList.length; i++) {
                if (_customSeriesList[i].seriesId === _editingCustomSeriesId) {
                    existing = _customSeriesList[i];
                    break;
                }
            }
        }

        document.getElementById('adm-modal-heading').textContent = existing
            ? ('✏️ تعديل الكتاب: ' + existing.title)
            : '➕ إضافة كتاب جديد إلى المكتبة (وضع الإدارة)';
        document.getElementById('adm-book-title').value = existing ? existing.title : '';
        document.getElementById('adm-book-badge').value = existing ? existing.badge : 'مرجع في مكتبة العلم';
        document.getElementById('adm-book-subtitle').value = existing ? existing.subtitle : '';
        document.getElementById('adm-book-divmode').value = (existing && existing.parserType) ? existing.parserType : 'custom_auto';
        document.getElementById('adm-book-category').value = existing ? existing.category : 'custom';
        document.getElementById('adm-book-theme').value = existing ? existing.theme : 'book-theme-quran';
        document.getElementById('adm-book-emblem').value = existing ? existing.emblem : '📘';

        if (existing && existing.volumes && existing.volumes.length) {
            _pendingUploadedFiles = existing.volumes.map(function (v) {
                return {
                    name: v.label,
                    rawText: v.rawText || (_rawBookCache[v.slug] || '')
                };
            });
        }
        renderAdminDiagnosisPreview();
        backdrop.classList.add('open');
    }

    function closeAdminBookModal() {
        var backdrop = document.getElementById('lib-admin-modal-backdrop');
        if (backdrop) backdrop.classList.remove('open');
    }

    function saveAdminBookFromModal(alsoExportBundle) {
        var errEl = document.getElementById('adm-modal-error');
        function showErr(msg) {
            if (errEl) { errEl.textContent = msg; errEl.style.display = 'block'; }
        }

        var title = (document.getElementById('adm-book-title').value || '').trim();
        var badge = (document.getElementById('adm-book-badge').value || '').trim() || 'مرجع مضاف';
        var subtitle = (document.getElementById('adm-book-subtitle').value || '').trim();
        var parserType = document.getElementById('adm-book-divmode').value || 'custom_auto';
        var category = document.getElementById('adm-book-category').value || 'custom';
        var theme = document.getElementById('adm-book-theme').value || 'book-theme-quran';
        var emblem = document.getElementById('adm-book-emblem').value || '📘';

        if (!_pendingUploadedFiles.length) {
            showErr('⚠️ يرجى اختيار ملف الكتاب النصي (.txt) أولاً.');
            return;
        }
        if (!title) {
            title = _pendingUploadedFiles[0].name.replace(/\.txt$/i, '').replace(/[_-]+/g, ' ').trim() || 'كتاب جديد';
        }

        var sId = _editingCustomSeriesId || ('custom_' + Date.now());
        var diag0 = diagnoseCustomBookText(_pendingUploadedFiles[0].rawText, parserType);
        var autoMeta = '';
        if (_pendingUploadedFiles.length > 1) {
            autoMeta = toArabicDigits(_pendingUploadedFiles.length) + ' مجلدات نصية';
        } else if (diag0.navMode === 'abjad') {
            autoMeta = toArabicDigits(diag0.unitCount) + ' باباً أبجدياً';
        } else if (diag0.navMode === 'chapters') {
            autoMeta = toArabicDigits(diag0.unitCount) + ' فصلاً ومبحثاً';
        } else {
            autoMeta = toArabicDigits(diag0.wordCount) + ' كلمة • نص متصل';
        }

        if (!subtitle) {
            subtitle = diag0.navMode === 'abjad'
                ? 'كتاب مرجعي مقسّم على أبواب الحروف مع تقليب الصفحات والبحث والتظليل'
                : (diag0.navMode === 'chapters'
                    ? 'كتاب مقسّم إلى فصول وأبواب منظّمة مع فهرس تنقّل وتقليب صفحات'
                    : 'كتاب نصي متكامل بعرض متتالٍ واضح وتقليب صفحات وبحث وتظليل');
        }

        var volumes = _pendingUploadedFiles.map(function (fObj, idx) {
            var cleanName = String(fObj.name || '').replace(/\.txt$/i, '').trim();
            return {
                slug: sId + '_v' + (idx + 1),
                label: _pendingUploadedFiles.length > 1 ? ('المجلد ' + toArabicDigits(idx + 1) + ' — ' + cleanName) : (cleanName || title),
                shortLabel: _pendingUploadedFiles.length > 1 ? ('ج ' + toArabicDigits(idx + 1)) : 'كامل',
                rawText: fObj.rawText
            };
        });

        var newSeriesObj = {
            seriesId: sId,
            category: category,
            theme: theme,
            emblem: emblem,
            badge: badge,
            title: title,
            subtitle: subtitle,
            meta: autoMeta,
            parserType: parserType,
            isCustom: true,
            volumes: volumes
        };

        registerCustomSeriesInMemory(newSeriesObj);
        pushCustomBookToCloud(newSeriesObj);
        saveCustomSeriesToStore(newSeriesObj).then(function () {
            closeAdminBookModal();
            syncAdminHeaderUI();
            syncControlsVisualState();
            renderShelves();
            if (alsoExportBundle) {
                triggerDownloadTextFile('custom-books.js', buildPermanentCustomBooksJSContent());
            }
        });
    }

    function bindLibraryEvents() {
        document.getElementById('lib-close-overlay-btn').addEventListener('click', closeAl3lmLibrary);

        document.getElementById('reader-back-btn').addEventListener('click', function () {
            setControlsDeckOpen(false);
            stopReaderAudio();
            document.getElementById('lib-reader-view').classList.remove('active');
            document.getElementById('reader-side-drawer').classList.remove('open');
            document.getElementById('lib-main-header').style.display = '';
            document.getElementById('lib-shelves-view').style.display = '';
            state.activeSeries = null;
        });

        document.getElementById('corner-controls-btn').addEventListener('click', function (ev) {
            ev.stopPropagation();
            setControlsDeckOpen(!state.controlsOpen);
        });

        document.getElementById('reader-stage-area').addEventListener('click', function () {
            if (state.controlsOpen) {
                setControlsDeckOpen(false);
            }
        });
        document.getElementById('reader-control-deck').addEventListener('click', function (ev) {
            ev.stopPropagation();
        });

        document.getElementById('lib-shelf-search').addEventListener('input', function (e) {
            state.shelfQuery = e.target.value || '';
            renderShelves();
        });
        document.getElementById('lib-toggle-view-mode').addEventListener('click', function () {
            state.shelfViewMode = state.shelfViewMode === 'series' ? 'volumes' : 'series';
            persistPrefs();
            syncControlsVisualState();
            renderShelves();
        });
        document.getElementById('lib-cat-tabs').addEventListener('click', function (e) {
            var btn = e.target.closest('.lib-cat-tab');
            if (!btn) return;
            state.shelfCategory = btn.getAttribute('data-cat') || 'all';
            var allTabs = document.querySelectorAll('#lib-cat-tabs .lib-cat-tab');
            for (var i = 0; i < allTabs.length; i++) {
                allTabs[i].classList.toggle('active', allTabs[i] === btn);
            }
            renderShelves();
        });

        document.getElementById('lib-books-grid').addEventListener('click', function (e) {
            var editBtn = e.target.closest('[data-edit-custom]');
            if (editBtn) {
                e.stopPropagation();
                openAdminBookModal(editBtn.getAttribute('data-edit-custom'));
                return;
            }
            var delBtn = e.target.closest('[data-delete-custom]');
            if (delBtn) {
                e.stopPropagation();
                var delId = delBtn.getAttribute('data-delete-custom');
                if (typeof window.confirm !== 'function' || window.confirm('هل أنتِ متأكدة من حذف هذا الكتاب المضاف من المكتبة؟')) {
                    unregisterCustomSeriesFromMemory(delId);
                    deleteCustomBookFromCloud(delId);
                    deleteCustomSeriesFromStore(delId).then(function () {
                        syncAdminHeaderUI();
                        syncControlsVisualState();
                        renderShelves();
                    });
                }
                return;
            }
            var trg = e.target.closest('[data-open-series]');
            if (!trg) return;
            var sId = trg.getAttribute('data-open-series');
            var vIdx = parseInt(trg.getAttribute('data-open-vol') || '0', 10);
            openBookSeries(sId, vIdx, 0, false);
        });

        document.getElementById('lib-open-add-book-btn').addEventListener('click', function () {
            openAdminBookModal(null);
        });
        document.getElementById('lib-export-custom-js-btn').addEventListener('click', function () {
            if (!_customSeriesList.length) return;
            triggerDownloadTextFile('custom-books.js', buildPermanentCustomBooksJSContent());
        });
        document.getElementById('adm-modal-close-x').addEventListener('click', closeAdminBookModal);
        document.getElementById('adm-modal-cancel-btn').addEventListener('click', closeAdminBookModal);
        document.getElementById('lib-admin-modal-backdrop').addEventListener('click', function (e) {
            if (e.target.id === 'lib-admin-modal-backdrop') closeAdminBookModal();
        });
        document.getElementById('adm-book-divmode').addEventListener('change', renderAdminDiagnosisPreview);
        document.getElementById('adm-book-files').addEventListener('change', function (e) {
            var files = e.target.files ? Array.prototype.slice.call(e.target.files) : [];
            if (!files.length) return;
            var readers = files.map(function (file) {
                return new Promise(function (resolve) {
                    var fr = new FileReader();
                    fr.onload = function () {
                        resolve({ name: file.name, rawText: String(fr.result || '') });
                    };
                    fr.onerror = function () {
                        resolve({ name: file.name, rawText: '' });
                    };
                    fr.readAsText(file, 'UTF-8');
                });
            });
            Promise.all(readers).then(function (loaded) {
                _pendingUploadedFiles = loaded.filter(function (x) { return x.rawText.trim().length > 0; });
                var titleInp = document.getElementById('adm-book-title');
                if (titleInp && !titleInp.value.trim() && _pendingUploadedFiles.length) {
                    titleInp.value = _pendingUploadedFiles[0].name.replace(/\.txt$/i, '').replace(/[_-]+/g, ' ').trim();
                }
                renderAdminDiagnosisPreview();
            });
        });
        document.getElementById('r-tts-read-btn').addEventListener('click', toggleReadCurrentPage);
        document.getElementById('adm-convert-txt-to-js-btn').addEventListener('click', function () {
            if (!_pendingUploadedFiles.length) {
                var errEl = document.getElementById('adm-modal-error');
                if (errEl) { errEl.textContent = '⚠️ اختاري ملف (.txt) أولاً ليتم توليد نسخة (.js) المحلية منه فوراً.'; errEl.style.display = 'block'; }
                return;
            }
            _pendingUploadedFiles.forEach(function (fObj) {
                var slug = String(fObj.name || 'book').replace(/\.txt$/i, '').trim();
                var jsCode = 'window.__AL3LM_LIBRARY_RAW__ = window.__AL3LM_LIBRARY_RAW__ || {};\n' +
                    'window.__AL3LM_LIBRARY_RAW__[' + JSON.stringify(slug) + '] = ' + JSON.stringify(fObj.rawText) + ';\n';
                triggerDownloadTextFile(slug + '.js', jsCode);
            });
        });
        document.getElementById('adm-save-only-btn').addEventListener('click', function () {
            saveAdminBookFromModal(false);
        });
        document.getElementById('adm-save-and-export-btn').addEventListener('click', function () {
            saveAdminBookFromModal(true);
        });

        document.getElementById('reader-vol-select').addEventListener('change', function (e) {
            if (!state.activeSeries) return;
            openBookSeries(state.activeSeries.seriesId, parseInt(e.target.value, 10), 0, true);
        });
        document.getElementById('reader-cycle-select').addEventListener('change', function (e) {
            var val = String(e.target.value || '');
            if (val.indexOf('u_') === 0) {
                var uKey = val.slice(2);
                var pIdx = state.unitStartPage[uKey];
                if (pIdx !== undefined) goToPage(pIdx, 'next');
            } else if (val.indexOf('c_') === 0) {
                state.activeCycleIdx = parseInt(val.slice(2), 10) || 0;
                rebuildBookPages(0);
            }
        });

        document.getElementById('reader-abjad-strip').addEventListener('click', function (e) {
            var pgBtn = e.target.closest('[data-jump-page]');
            if (pgBtn) {
                var targetPg = parseInt(pgBtn.getAttribute('data-jump-page') || '0', 10);
                goToPage(targetPg, targetPg >= state.pageIndex ? 'next' : 'prev');
                setControlsDeckOpen(false);
                return;
            }
            var btn = e.target.closest('[data-jump-unit]');
            if (!btn) return;
            var uKey = btn.getAttribute('data-jump-unit');
            var pIdx = state.unitStartPage[uKey];
            if (pIdx !== undefined) {
                var dir = pIdx >= state.pageIndex ? 'next' : 'prev';
                goToPage(pIdx, dir);
                setControlsDeckOpen(false);
            }
        });

        document.getElementById('r-font-inc').addEventListener('click', function () {
            var curUnit = state.pages[state.pageIndex] ? state.pages[state.pageIndex].unitKey : null;
            state.fontSize = Math.min(30, state.fontSize + 2);
            persistPrefs();
            syncControlsVisualState();
            rebuildBookPages(0);
            if (curUnit && state.unitStartPage[curUnit] !== undefined) goToPage(state.unitStartPage[curUnit], null);
        });
        document.getElementById('r-font-dec').addEventListener('click', function () {
            var curUnit = state.pages[state.pageIndex] ? state.pages[state.pageIndex].unitKey : null;
            state.fontSize = Math.max(16, state.fontSize - 2);
            persistPrefs();
            syncControlsVisualState();
            rebuildBookPages(0);
            if (curUnit && state.unitStartPage[curUnit] !== undefined) goToPage(state.unitStartPage[curUnit], null);
        });
        document.getElementById('r-font-family').addEventListener('change', function (e) {
            var curUnit = state.pages[state.pageIndex] ? state.pages[state.pageIndex].unitKey : null;
            state.fontFamily = e.target.value || 'gemini';
            persistPrefs();
            syncControlsVisualState();
            rebuildBookPages(0);
            if (curUnit && state.unitStartPage[curUnit] !== undefined) goToPage(state.unitStartPage[curUnit], null);
        });
        document.getElementById('r-paper-btn').addEventListener('click', function () {
            var order = ['paper-warm', 'paper-white', 'paper-night'];
            state.paperTheme = order[(order.indexOf(state.paperTheme) + 1) % order.length];
            persistPrefs();
            syncControlsVisualState();
        });
        document.getElementById('r-spread-btn').addEventListener('click', function () {
            var curUnit = state.pages[state.pageIndex] ? state.pages[state.pageIndex].unitKey : null;
            state.twoPageSpread = !state.twoPageSpread;
            persistPrefs();
            syncControlsVisualState();
            rebuildBookPages(0);
            if (curUnit && state.unitStartPage[curUnit] !== undefined) goToPage(state.unitStartPage[curUnit], null);
        });
        document.getElementById('r-tashkeel-btn').addEventListener('click', function () {
            state.lightTashkeel = !state.lightTashkeel;
            persistPrefs();
            syncControlsVisualState();
            goToPage(state.pageIndex, null);
        });

        document.getElementById('div-mode-hl').addEventListener('click', function () {
            state.divMode = 'highlight';
            state.filterDiv = 'all';
            syncControlsVisualState();
            renderDivisionChips();
            rebuildBookPages(state.pageIndex);
        });
        document.getElementById('div-mode-flt').addEventListener('click', function () {
            state.divMode = 'filter';
            syncControlsVisualState();
            renderDivisionChips();
            rebuildBookPages(0);
        });
        document.getElementById('reader-div-chips').addEventListener('click', function (e) {
            var chip = e.target.closest('[data-div-chip]');
            if (!chip) return;
            var dKey = chip.getAttribute('data-div-chip');
            if (state.divMode === 'highlight') {
                state.highlightedDivs[dKey] = !state.highlightedDivs[dKey];
                renderDivisionChips();
                goToPage(state.pageIndex, null);
            } else {
                state.filterDiv = dKey;
                renderDivisionChips();
                rebuildBookPages(0);
            }
        });

        overlayEl.querySelector('.personal-hl-palette').addEventListener('click', function (e) {
            var sw = e.target.closest('[data-pen]');
            if (!sw) return;
            var p = sw.getAttribute('data-pen');
            state.activePen = (state.activePen === p) ? null : p;
            syncControlsVisualState();
            goToPage(state.pageIndex, null);
            if (state.activePen) setControlsDeckOpen(false);
        });

        document.getElementById('book-spread-pages').addEventListener('click', function (e) {
            var bmBtn = e.target.closest('[data-toggle-bm]');
            if (bmBtn && state.activeSeries) {
                e.stopPropagation();
                var bmId = bmBtn.getAttribute('data-toggle-bm');
                var pgNum = parseInt(bmBtn.getAttribute('data-bm-page') || '0', 10);
                var lbl = bmBtn.getAttribute('data-bm-label') || '';
                var existingIdx = -1;
                for (var bi = 0; bi < state.bookmarks.length; bi++) {
                    if (state.bookmarks[bi].id === bmId) { existingIdx = bi; break; }
                }
                if (existingIdx >= 0) {
                    state.bookmarks.splice(existingIdx, 1);
                } else {
                    state.bookmarks.unshift({
                        id: bmId,
                        seriesId: state.activeSeries.seriesId,
                        volIdx: state.activeVolIdx,
                        cycleIdx: state.activeCycleIdx,
                        pageIdx: pgNum,
                        bookTitle: state.activeSeries.title,
                        unitLabel: lbl
                    });
                }
                saveJsonStore(BM_KEY, state.bookmarks);
                goToPage(state.pageIndex, null);
                if (state.drawerMode === 'bookmarks') renderBookmarksDrawer();
                return;
            }

            if (state.activePen) {
                var blkEl = e.target.closest('[data-hl-key]');
                if (!blkEl) return;
                e.stopPropagation();
                var hlKey = blkEl.getAttribute('data-hl-key');
                if (state.activePen === 'erase') {
                    delete state.userHighlights[hlKey];
                } else {
                    if (state.userHighlights[hlKey] === state.activePen) {
                        delete state.userHighlights[hlKey];
                    } else {
                        state.userHighlights[hlKey] = state.activePen;
                    }
                }
                saveJsonStore(HL_KEY, state.userHighlights);
                goToPage(state.pageIndex, null);
            }
        });

        document.getElementById('btn-prev-page').addEventListener('click', function () {
            var step = isDesktopTwoPageActive() ? 2 : 1;
            goToPage(state.pageIndex - step, 'prev');
        });
        document.getElementById('btn-next-page').addEventListener('click', function () {
            var step = isDesktopTwoPageActive() ? 2 : 1;
            goToPage(state.pageIndex + step, 'next');
        });
        document.getElementById('reader-page-slider').addEventListener('input', function (e) {
            goToPage(parseInt(e.target.value, 10) - 1, null);
        });

        document.getElementById('r-search-drawer-btn').addEventListener('click', function () { openSideDrawer('search'); });
        document.getElementById('r-bm-drawer-btn').addEventListener('click', function () { openSideDrawer('bookmarks'); });
        document.getElementById('drawer-close-btn').addEventListener('click', function () {
            document.getElementById('reader-side-drawer').classList.remove('open');
            state.drawerMode = null;
        });
        document.getElementById('reader-inbook-search').addEventListener('input', function (e) {
            state.inBookQuery = e.target.value || '';
            renderSearchResults(state.inBookQuery);
            goToPage(state.pageIndex, null);
        });
        document.getElementById('drawer-results-list').addEventListener('click', function (e) {
            var hitBtn = e.target.closest('[data-goto-hit]');
            if (hitBtn) {
                var pIdx = parseInt(hitBtn.getAttribute('data-goto-hit'), 10);
                document.getElementById('reader-side-drawer').classList.remove('open');
                state.drawerMode = null;
                goToPage(pIdx, 'next');
                return;
            }
            var bmItem = e.target.closest('[data-open-bm]');
            if (bmItem) {
                var bm = state.bookmarks[parseInt(bmItem.getAttribute('data-open-bm'), 10)];
                if (!bm) return;
                document.getElementById('reader-side-drawer').classList.remove('open');
                state.drawerMode = null;
                if (state.activeSeries && state.activeSeries.seriesId === bm.seriesId && state.activeVolIdx === bm.volIdx) {
                    state.activeCycleIdx = bm.cycleIdx || 0;
                    populateCycleSelector();
                    rebuildBookPages(bm.pageIdx || 0);
                } else {
                    openBookSeries(bm.seriesId, bm.volIdx, bm.pageIdx || 0, false);
                }
            }
        });

        var touchStartX = 0, touchStartY = 0;
        var stageArea = document.getElementById('book-spread-pages');
        stageArea.addEventListener('touchstart', function (ev) {
            if (!ev.touches || !ev.touches.length) return;
            touchStartX = ev.touches[0].clientX;
            touchStartY = ev.touches[0].clientY;
        }, { passive: true });
        stageArea.addEventListener('touchend', function (ev) {
            if (!ev.changedTouches || !ev.changedTouches.length) return;
            var dx = ev.changedTouches[0].clientX - touchStartX;
            var dy = ev.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
                var step = isDesktopTwoPageActive() ? 2 : 1;
                if (dx > 0) goToPage(state.pageIndex + step, 'next');
                else goToPage(state.pageIndex - step, 'prev');
            }
        }, { passive: true });

        window.addEventListener('keydown', function (ev) {
            if (!overlayEl || !overlayEl.classList.contains('open')) return;
            var tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : '';
            if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

            var readerOpen = document.getElementById('lib-reader-view').classList.contains('active');
            if (ev.key === 'Escape') {
                if (state.controlsOpen) {
                    setControlsDeckOpen(false);
                } else if (document.getElementById('reader-side-drawer').classList.contains('open')) {
                    document.getElementById('reader-side-drawer').classList.remove('open');
                } else if (readerOpen) {
                    document.getElementById('reader-back-btn').click();
                } else {
                    closeAl3lmLibrary();
                }
                return;
            }
            if (!readerOpen) return;
            var step = isDesktopTwoPageActive() ? 2 : 1;
            if (ev.key === 'ArrowLeft') {
                ev.preventDefault();
                goToPage(state.pageIndex + step, 'next');
            } else if (ev.key === 'ArrowRight') {
                ev.preventDefault();
                goToPage(state.pageIndex - step, 'prev');
            }
        });

        var resizeTimer = null;
        window.addEventListener('resize', function () {
            if (!overlayEl || !overlayEl.classList.contains('open') || !state.activeSeries) return;
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                var curUnit = state.pages[state.pageIndex] ? state.pages[state.pageIndex].unitKey : null;
                rebuildBookPages(0);
                if (curUnit && state.unitStartPage[curUnit] !== undefined) {
                    goToPage(state.unitStartPage[curUnit], null);
                }
            }, 220);
        });
    }

    window.openAl3lmLibrary = function (initialSeriesId, initialVolIdx) {
        ensureLibraryDOM();
        initCustomBooksRegistry();
        syncAdminHeaderUI();
        renderShelves();
        overlayEl.classList.add('open');
        document.body.style.overflow = 'hidden';
        try {
            if (window.location.hash !== '#library') {
                history.replaceState(null, '', '#library');
            }
        } catch (e) {}

        if (initialSeriesId) {
            openBookSeries(initialSeriesId, initialVolIdx || 0, 0, false);
        } else {
            stopReaderAudio();
            document.getElementById('lib-reader-view').classList.remove('active');
            document.getElementById('lib-main-header').style.display = '';
            document.getElementById('lib-shelves-view').style.display = '';
        }
    };

    window.al3lmLibraryAdminAPI = {
        isAdmin: isLibraryAdminMode,
        addCustomBook: registerCustomSeriesInMemory,
        exportBundleJS: buildPermanentCustomBooksJSContent,
        diagnoseText: diagnoseCustomBookText
    };

    window.closeAl3lmLibrary = function () {
        stopReaderAudio();
        if (!overlayEl) return;
        if (/library\.html/i.test(window.location.pathname || '')) {
            window.location.href = 'index.html';
            return;
        }
        overlayEl.classList.remove('open');
        document.body.style.overflow = '';
        try {
            if (window.location.hash === '#library') {
                history.replaceState(null, '', window.location.pathname + window.location.search);
            }
        } catch (e) {}
    };

    function checkAutoOpenLibrary() {
        ensureAllLibraryStyles();
        initCustomBooksRegistry();
        var h = window.location.hash || '';
        var p = new URLSearchParams(window.location.search || '');
        if (h === '#library' || p.get('library') === '1' || /library\.html/i.test(window.location.pathname || '')) {
            window.openAl3lmLibrary(p.get('book') || null, parseInt(p.get('vol') || '0', 10));
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', checkAutoOpenLibrary);
    } else {
        checkAutoOpenLibrary();
    }
})();
