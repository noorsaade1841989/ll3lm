/* ============================================================================
   منظومة «دولة عدل» — النواة الدستورية الموحّدة للموقعيّات، التدرّج الانتخابي السنوي،
   تناسب الأمناء والمساعدين، ميثاق المسؤولية والتقويم، وتأكيد وإظهار كلمة المرور (v16)
   ============================================================================ */
(function() {
  "use strict";
  if (window.__ADL_CONSTITUTIONAL_CORE_V16__) return;
  window.__ADL_CONSTITUTIONAL_CORE_V16__ = true;

  var KEYS = {
    TOWN_LOC: "alahd_town_sovereign_location_v1",
    GOV_LOC: "alawn_governorate_sovereign_location_v1",
    COUNTRY_LOC: "alayn_country_sovereign_location_v1",
    CORRECTIONS_AHD: "alahd_president_corrections_ledger_v1",
    CORRECTIONS_AWN: "alawn_president_corrections_ledger_v1",
    CORRECTIONS_AYN: "alayn_president_corrections_ledger_v1",
    AWN_ASSISTANTS30: "alawn_governor_assistants30_v1"
  };

  /* الأقاليم العشرة المتناظرة مناخياً: ٥ شمال خطّ الاستواء (+١..+٥) تناظرها ٥ جنوبه (-١..-٥) */
  var SYMMETRIC_IQLIMS_10 = [
    { order: 1, code: "+1", label: "الإقليم الأوّل الشمالي (+١) — مداري استوائي شمالاً", twin: "-1", maxCountries: 12 },
    { order: 2, code: "-1", label: "الإقليم الأوّل الجنوبي (-١) — مداري استوائي جنوباً (مناظر لـ +١)", twin: "+1", maxCountries: 12 },
    { order: 3, code: "+2", label: "الإقليم الثاني الشمالي (+٢) — دافئ شبه مداري شمالاً", twin: "-2", maxCountries: 9 },
    { order: 4, code: "-2", label: "الإقليم الثاني الجنوبي (-٢) — دافئ شبه مداري جنوباً (مناظر لـ +٢)", twin: "+2", maxCountries: 9 },
    { order: 5, code: "+3", label: "الإقليم الثالث الشمالي (+٣) — معتدل متوسطي شمالاً", twin: "-3", maxCountries: 7 },
    { order: 6, code: "-3", label: "الإقليم الثالث الجنوبي (-٣) — معتدل متوسطي جنوباً (مناظر لـ +٣)", twin: "+3", maxCountries: 7 },
    { order: 7, code: "+4", label: "الإقليم الرابع الشمالي (+٤) — بارد سهلي وغابي شمالاً", twin: "-4", maxCountries: 3 },
    { order: 8, code: "-4", label: "الإقليم الرابع الجنوبي (-٤) — بارد سهلي وغابي جنوباً (مناظر لـ +٤)", twin: "+4", maxCountries: 3 },
    { order: 9, code: "+5", label: "الإقليم الخامس الشمالي (+٥) — قطبي أعالي الشمال", twin: "-5", maxCountries: 1 },
    { order: 10, code: "-5", label: "الإقليم الخامس الجنوبي (-٥) — قطبي أعالي الجنوب (مناظر لـ +٥)", twin: "+5", maxCountries: 1 }
  ];

  /* سُلّم التصاعد الانتخابي الحصري الثماني (لا يُقفز فوق مرتبة، والمساعد كالعيال لا يصعد من المساعدة) */
  var ELECTORAL_LADDER_8 = [
    { step: 1, key: "ayal", title: "عِيال" },
    { step: 2, key: "ummal", title: "عُمّال" },
    { step: 3, key: "amin_ahd", title: "أمين بلدة (العهد)" },
    { step: 4, key: "arif", title: "عَرِيف البلدة (رئيس العهد)" },
    { step: 5, key: "amin_awn", title: "أمين محافظة (العون)" },
    { step: 6, key: "muhafiz", title: "المُحافِظ (رئيس العون)" },
    { step: 7, key: "amin_ayn", title: "أمين عين (العين)" },
    { step: 8, key: "ayn", title: "العَيْن (رئيس المحافظات التسع في البلد)" }
  ];

  function rJSON(k, fb) {
    try {
      var v = localStorage.getItem(k);
      return v ? JSON.parse(v) : fb;
    } catch (_) { return fb; }
  }
  function wJSON(k, val) {
    try { localStorage.setItem(k, JSON.stringify(val)); } catch (_) {}
  }

  /* ١. حساب النصاب التناسبي في البلدة (٥,٠٠٠ – ١٠,٠٠٠ نسمة => ٦ لكلّ ١,٠٠٠ = ٣٠ إلى ٦٠ أميناً ومساعداً) */
  function getTownSovereignLocation() {
    var d = rJSON(KEYS.TOWN_LOC, null);
    if (d && typeof d === "object" && d.miqat) return d;
    return {
      sealed: false,
      townName: "البلدة التأسيسية ١",
      estimatedPopulation: 5000,
      miqat: "ميقات 1",
      miqatNum: 1,
      iqlim: "إقليم +1",
      iqlimOrder: 1,
      balad: "عين (بلد) 1",
      baladNum: 1,
      mantiqa: "محافظة (عون) 1",
      mantiqaNum: 1,
      balda: "بلدة (عهد) 1",
      baldaNum: 1,
      electionCycleDays: 365
    };
  }

  function computeTownProportionalQuota(popOptional) {
    var loc = getTownSovereignLocation();
    var p = Number(popOptional || loc.estimatedPopulation || 5000);
    if (!isFinite(p) || p < 5000) p = 5000;
    if (p > 10000) p = 10000;
    var q = Math.round((p / 1000) * 6);
    return Math.max(30, Math.min(60, q));
  }

  /* التحقق من صلاحية الإدارة لتثبيت موقعية البلدة (حساب التأسيس دولة_عدل أو عريف البلدة قبل قفل التأسيس) */
  function canAdminSetTownLocation() {
    try {
      var activeUn = (localStorage.getItem("alahd_active_user_v1") || "").replace(/^"|"$/g, "").trim();
      if (!activeUn) return false;
      if (activeUn === "دولة_عدل") return true;
      var db = rJSON("alahd_users_db_v1", {});
      var u = db[activeUn];
      if (u && u.roles && u.roles.arifSubRole === "arif") return true;
    } catch (_) {}
    return false;
  }

  /* نافذة تثبيت موقعية البلدة التأسيسي وعدد سكّانها (٥,٠٠٠ – ١٠,٠٠٠) للإدارة حصراً */
  function openTownSovereignLocationSetupModal(onSavedCb) {
    if (!canAdminSetTownLocation()) {
      alert("تعيين موقعية البلدة التأسيسي محصور بإدارة البلدة (حساب التأسيس أو العريف) عند تأسيس المنصّة، ويرثه جميع المشتركين آلياً.");
      return;
    }
    var cur = getTownSovereignLocation();
    var old = document.getElementById("adl-sovereign-loc-modal");
    if (old) old.remove();

    var iqOpts = SYMMETRIC_IQLIMS_10.map(function(z) {
      var sel = (Number(cur.iqlimOrder || 1) === z.order) ? " selected" : "";
      return '<option value="' + z.order + '" data-code="' + z.code + '" data-maxc="' + z.maxCountries + '"' + sel + '>' + z.label + ' (سعة العيون: ' + z.maxCountries + ')</option>';
    }).join("");

    var ov = document.createElement("div");
    ov.id = "adl-sovereign-loc-modal";
    ov.style.cssText = "position:fixed;inset:0;z-index:2147483642;background:rgba(6,12,22,0.9);backdrop-filter:blur(7px);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl;font-family:Cairo,Tajawal,sans-serif;";
    var card = document.createElement("div");
    card.style.cssText = "background:#0f172a;color:#f8fafc;border:2px solid #d4af37;border-radius:20px;max-width:600px;width:100%;padding:20px 22px;box-shadow:0 24px 60px rgba(0,0,0,0.85);max-height:92vh;overflow-y:auto;";
    card.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;border-bottom:1px solid rgba(212,175,55,0.3);padding-bottom:10px;">' +
        '<h3 style="margin:0;color:#fde68a;font-size:1.12rem;">🌍 تثبيت موقعية البلدة التأسيسي وسعتها السكّانية</h3>' +
        '<button type="button" id="adl-sov-close" style="background:transparent;border:1px solid rgba(255,255,255,0.3);color:#fff;border-radius:50%;width:30px;height:30px;cursor:pointer;">✕</button>' +
      '</div>' +
      '<p style="font-size:0.84rem;color:#cbd5e1;line-height:1.65;margin:0 0 12px;">تُعيَّن موقعية البلدة هنا <strong>مرّة واحدة فقط للبلدة كلّها</strong> عند تنزيل المنصّة، فتنتقل آلياً إلى بطاقات جميع المشتركين في منصّة العهد دون أن يعيّن أيّ فرد موقعه بنفسه.</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">' +
        '<div><label style="font-size:0.8rem;color:#fde68a;font-weight:800;display:block;margin-bottom:4px;">اسم البلدة الرسمي (العهد)</label>' +
          '<input id="adl-sov-tname" type="text" value="' + (cur.townName || "البلدة ١").replace(/"/g, "&quot;") + '" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#fff;font-family:inherit;" /></div>' +
        '<div><label style="font-size:0.8rem;color:#fde68a;font-weight:800;display:block;margin-bottom:4px;">عدد سكّان البلدة (٥,٠٠٠ – ١٠,٠٠٠ شخص)</label>' +
          '<input id="adl-sov-pop" type="number" min="5000" max="10000" step="100" value="' + (cur.estimatedPopulation || 5000) + '" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#fde68a;font-weight:800;font-family:inherit;" /></div>' +
      '</div>' +
      '<div id="adl-sov-quota-preview" style="background:rgba(16,185,129,0.13);border:1px solid rgba(16,185,129,0.4);color:#a7f3d0;padding:8px 12px;border-radius:10px;font-size:0.83rem;font-weight:800;margin-bottom:10px;"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">' +
        '<div><label style="font-size:0.8rem;color:#cbd5e1;font-weight:700;display:block;margin-bottom:4px;">١. الشريحة الطولية / الميقات (١–٣٦٠، كلّ شريحة ٤ دقائق)</label>' +
          '<input id="adl-sov-miqat" type="number" min="1" max="360" value="' + (cur.miqatNum || 1) + '" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#fff;font-family:inherit;" /></div>' +
        '<div><label style="font-size:0.8rem;color:#cbd5e1;font-weight:700;display:block;margin-bottom:4px;">٢. الإقليم المناخي المتناظر (العفا: ٥ شمالاً و٥ جنوباً)</label>' +
          '<select id="adl-sov-iqlim" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#fff;font-family:inherit;">' + iqOpts + '</select></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:12px;">' +
        '<div><label style="font-size:0.79rem;color:#cbd5e1;font-weight:700;display:block;margin-bottom:4px;">٣. البلد / العين (حسب سعة الإقليم)</label>' +
          '<input id="adl-sov-balad" type="number" min="1" max="12" value="' + (cur.baladNum || 1) + '" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#fff;font-family:inherit;" /></div>' +
        '<div><label style="font-size:0.79rem;color:#cbd5e1;font-weight:700;display:block;margin-bottom:4px;">٤. المحافظة / العون (١–٩)</label>' +
          '<input id="adl-sov-gov" type="number" min="1" max="9" value="' + (cur.mantiqaNum || 1) + '" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#fff;font-family:inherit;" /></div>' +
        '<div><label style="font-size:0.79rem;color:#cbd5e1;font-weight:700;display:block;margin-bottom:4px;">٥. ترتيب البلدة في العون (١–٩)</label>' +
          '<input id="adl-sov-town" type="number" min="1" max="9" value="' + (cur.baldaNum || 1) + '" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid #475569;background:#1e293b;color:#fff;font-family:inherit;" /></div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;">' +
        (document.getElementById("unified-globe-modal")
          ? '<button type="button" id="adl-sov-open-globe" style="background:#1e293b;color:#fde68a;border:1px solid #d4af37;border-radius:10px;padding:9px 14px;font-weight:800;cursor:pointer;font-family:inherit;">🌐 اختيار من الكرة الأرضية التفاعلية</button>'
          : '<span></span>') +
        '<button type="button" id="adl-sov-save" style="background:linear-gradient(135deg,#d4af37,#f59e0b);color:#0f172a;border:none;border-radius:10px;padding:9px 20px;font-weight:900;cursor:pointer;font-family:inherit;">✓ اعتماد وتثبيت موقعية البلدة للجميع</button>' +
      '</div>';

    ov.appendChild(card);
    document.body.appendChild(ov);

    var popInp = document.getElementById("adl-sov-pop");
    var iqSel = document.getElementById("adl-sov-iqlim");
    var balInp = document.getElementById("adl-sov-balad");
    var prevBox = document.getElementById("adl-sov-quota-preview");

    function updatePreview() {
      var p = Math.max(5000, Math.min(10000, parseInt(popInp.value, 10) || 5000));
      var q = Math.max(30, Math.min(60, Math.round((p / 1000) * 6)));
      var z = SYMMETRIC_IQLIMS_10.find(function(x) { return x.order === (parseInt(iqSel.value, 10) || 1); }) || SYMMETRIC_IQLIMS_10[0];
      balInp.max = String(z.maxCountries);
      if ((parseInt(balInp.value, 10) || 1) > z.maxCountries) balInp.value = String(z.maxCountries);
      prevBox.textContent = "النصاب التناسبي المعتمد لهذه البلدة (٦ لكلّ ١,٠٠٠ بالتقريب الطبيعي): " + q + " أمين مشروع + " + q + " مساعداً للعريف (متساوون عدداً ومشاريع، بلا زيادة أبداً).";
    }
    popInp.addEventListener("input", updatePreview);
    iqSel.addEventListener("change", updatePreview);
    updatePreview();

    document.getElementById("adl-sov-close").onclick = function() { ov.remove(); };
    ov.onclick = function(e) { if (e.target === ov) ov.remove(); };

    var gBtn = document.getElementById("adl-sov-open-globe");
    if (gBtn) {
      gBtn.onclick = function() {
        ov.remove();
        var gm = document.getElementById("unified-globe-modal");
        if (gm) gm.classList.add("open");
      };
    }

    document.getElementById("adl-sov-save").onclick = function() {
      var p = Math.max(5000, Math.min(10000, parseInt(popInp.value, 10) || 5000));
      var mq = Math.max(1, Math.min(360, parseInt(document.getElementById("adl-sov-miqat").value, 10) || 1));
      var iqOrd = parseInt(iqSel.value, 10) || 1;
      var z = SYMMETRIC_IQLIMS_10.find(function(x) { return x.order === iqOrd; }) || SYMMETRIC_IQLIMS_10[0];
      var bl = Math.max(1, Math.min(z.maxCountries, parseInt(balInp.value, 10) || 1));
      var gv = Math.max(1, Math.min(9, parseInt(document.getElementById("adl-sov-gov").value, 10) || 1));
      var tn = Math.max(1, Math.min(9, parseInt(document.getElementById("adl-sov-town").value, 10) || 1));
      var tName = (document.getElementById("adl-sov-tname").value || "").trim() || ("البلدة " + tn);

      var savedObj = {
        sealed: true,
        townName: tName,
        estimatedPopulation: p,
        proportionalQuota: Math.max(30, Math.min(60, Math.round((p / 1000) * 6))),
        miqatNum: mq,
        miqat: "ميقات " + mq + " (٤ دقائق)",
        iqlimOrder: iqOrd,
        iqlim: "إقليم " + z.code,
        baladNum: bl,
        balad: "عين (بلد) " + bl,
        mantiqaNum: gv,
        mantiqa: "محافظة (عون) " + gv,
        baldaNum: tn,
        balda: tName + " (#" + tn + ")",
        sealedAt: new Date().toISOString()
      };
      wJSON(KEYS.TOWN_LOC, savedObj);
      propagateTownSovereignLocationToAllUsers(savedObj);
      ov.remove();
      if (typeof onSavedCb === "function") onSavedCb(savedObj);
      else window.location.reload();
    };
  }

  function propagateTownSovereignLocationToAllUsers(loc) {
    var L = loc || getTownSovereignLocation();
    try {
      var db = rJSON("alahd_users_db_v1", {});
      var changed = false;
      Object.keys(db).forEach(function(un) {
        var u = db[un];
        if (!u || typeof u !== "object") return;
        u.townNum = L.baldaNum || 1;
        u.townName = L.townName || ("البلدة " + (L.baldaNum || 1));
        u.location = {
          miqat: L.miqat,
          iqlim: L.iqlim,
          balad: L.balad,
          mantiqa: L.mantiqa,
          balda: L.balda
        };
        changed = true;
      });
      if (changed) wJSON("alahd_users_db_v1", db);
    } catch (_) {}
  }

  /* ٢. ارتقاء موقعية المحافظة في العون آلياً من البلدة الفائزة بالمشروع والانتخاب السنوي */
  function promoteWinningTownLocationToGovernorate(winnerObj) {
    var tLoc = getTownSovereignLocation();
    var govLoc = {
      electedGovernorKey: (winnerObj && (winnerObj.loginKey || winnerObj.username)) || "",
      electedGovernorName: (winnerObj && (winnerObj.fullName || winnerObj.name)) || "المحافظ المنتخب",
      winningProjectTitle: (winnerObj && winnerObj.projectTitle) || "المشروع الفائز باستبيان المحافظة السنوي",
      winningTownNum: (winnerObj && winnerObj.townNum) || tLoc.baldaNum || 1,
      winningTownName: (winnerObj && winnerObj.townName) || tLoc.townName || "البلدة الفائزة",
      miqatNum: (winnerObj && winnerObj.miqatNum) || tLoc.miqatNum || 1,
      miqat: (winnerObj && winnerObj.miqat) || tLoc.miqat,
      iqlimOrder: (winnerObj && winnerObj.iqlimOrder) || tLoc.iqlimOrder || 1,
      iqlim: (winnerObj && winnerObj.iqlim) || tLoc.iqlim,
      baladNum: (winnerObj && winnerObj.baladNum) || tLoc.baladNum || 1,
      balad: (winnerObj && winnerObj.balad) || tLoc.balad,
      mantiqaNum: (winnerObj && winnerObj.mantiqaNum) || tLoc.mantiqaNum || 1,
      mantiqa: (winnerObj && winnerObj.mantiqa) || tLoc.mantiqa,
      trusteesFixedQuota: 30,
      assistantsFixedQuota: 30,
      electionTermDays: 365,
      renewableMultipleTerms: true,
      electedAt: new Date().toISOString()
    };
    wJSON(KEYS.GOV_LOC, govLoc);
    return govLoc;
  }

  /* ٣. ارتقاء موقعية البلد في العين آلياً من المحافظة الفائزة بالمشروع والانتخاب السنوي */
  function promoteWinningGovernorateLocationToCountry(winnerObj) {
    var gLoc = rJSON(KEYS.GOV_LOC, null) || getTownSovereignLocation();
    var cLoc = {
      electedAynKey: (winnerObj && (winnerObj.loginKey || winnerObj.username)) || "",
      electedAynName: (winnerObj && (winnerObj.fullName || winnerObj.name)) || "العين المنتخب",
      presidentOfficialTitle: "العَيْن",
      winningProjectTitle: (winnerObj && winnerObj.projectTitle) || "المشروع الفائز بقيادة البلد السنوية",
      winningGovNum: (winnerObj && winnerObj.govNum) || gLoc.mantiqaNum || 1,
      miqatNum: (winnerObj && winnerObj.miqatNum) || gLoc.miqatNum || 1,
      miqat: (winnerObj && winnerObj.miqat) || gLoc.miqat || "ميقات 1",
      iqlimOrder: (winnerObj && winnerObj.iqlimOrder) || gLoc.iqlimOrder || 1,
      iqlim: (winnerObj && winnerObj.iqlim) || gLoc.iqlim || "إقليم +1",
      baladNum: (winnerObj && winnerObj.baladNum) || gLoc.baladNum || 1,
      balad: (winnerObj && winnerObj.balad) || gLoc.balad || "عين (بلد) 1",
      trusteesFixedQuota: 30,
      assistantsFixedQuota: 30,
      electionTermDays: 365,
      renewableMultipleTerms: true,
      electedAt: new Date().toISOString()
    };
    wJSON(KEYS.COUNTRY_LOC, cLoc);
    return cLoc;
  }

  /* ٤. فحص الأهلية في سُلّم التصاعد الانتخابي الحصري (منع المساعدين من الصعود ومنع القفز) */
  function evaluateElectoralAscensionEligibility(userObj, targetStepKey) {
    if (!userObj) return { eligible: false, reason: "يرجى تسجيل الدخول أوّلاً." };
    var subR = (userObj.roles && userObj.roles.arifSubRole) || userObj.roleCode || "";
    var history = userObj.electoralHistory || {};
    var isPureAssistantOnly = (
      (subR === "assistant" || userObj.isGovAssistant || userObj.isAynAssistant) &&
      !history.servedAsAminAhd && !history.servedAsArif && !history.servedAsAminAwn && !history.servedAsMuhafiz &&
      subR !== "amin" && subR !== "former_arif_amin" && subR !== "arif"
    );
    if (isPureAssistantOnly && targetStepKey !== "amin_ahd") {
      return {
        eligible: false,
        reason: "ضابط دستوري حاسم: المساعد في أيّ طبقة كالعيال أينما حلّ لا يحقّ له الصعود من موقع المساعدة، بل يجب التدرّج الانتخابي الكامل (عيال ⟵ عمّال ⟵ أمين بلدة ⟵ عريف ⟵ أمين محافظة ⟵ محافظ ⟵ أمين عين ⟵ عين)."
      };
    }
    if (targetStepKey === "muhafiz") {
      var passedArifOrAminAwn = Boolean(
        history.servedAsArif || history.servedAsAminAwn ||
        subR === "arif" || subR === "former_arif_amin" ||
        userObj.certifiedFromArif || userObj.isAminMuhafaza
      );
      if (!passedArifOrAminAwn) {
        return {
          eligible: false,
          reason: "لا يُقبل الترشّح لمنصب «المحافظ» إلّا ممّن تدرّج انتخابياً من عيال ⟵ عمّال ⟵ أمين بلدة ⟵ عريف ⟵ أمين محافظة (ولا يُصعَّد المساعدون)."
        };
      }
    }
    if (targetStepKey === "amin_ayn" || targetStepKey === "ayn") {
      var passedGovChain = Boolean(
        history.servedAsMuhafiz || history.servedAsAminAyn ||
        userObj.isFormerOrCurrentGovernor || userObj.certifiedGovForAyn
      );
      if (!passedGovChain) {
        return {
          eligible: false,
          reason: "لا يصعد إلى أمانة العين أو مركز «العَيْن» إلّا من مرّ بباعٍ طويل من الخدمة المتسلسلة انتخابياً (عيال ⟵ عمّال ⟵ أمين بلدة ⟵ عريف ⟵ أمين محافظة ⟵ محافظ ⟵ أمين عين)."
        };
      }
    }
    return { eligible: true, reason: "مستوفٍ لتسلسل الخدمة الانتخابية السنوية (ويحقّ للناخبين تجديد انتخابه عدّة مرّات)." };
  }

  /* ٥. لوحة ميثاق المسؤولية المشتركة وفصل الأقسام وسجلّ تقويم الرئيس (للعهد والعون والعين) */
  function buildAccountabilityAndCorrectionHtml(tierCode, presidentTitle) {
    var ledgerKey = tierCode === "awn" ? KEYS.CORRECTIONS_AWN : (tierCode === "ayn" ? KEYS.CORRECTIONS_AYN : KEYS.CORRECTIONS_AHD);
    var items = rJSON(ledgerKey, []);
    var rows = !items.length
      ? '<div style="font-size:0.8rem;color:#94a3b8;">لا توجد مذكّرات تقويم مسجّلة حالياً — النزاهة واليقظة المتبادلة قائمة.</div>'
      : items.slice(0, 8).map(function(it) {
          return '<div style="background:rgba(15,23,42,0.85);border:1px solid rgba(250,204,21,0.3);border-radius:10px;padding:8px 11px;font-size:0.81rem;">' +
            '<div style="display:flex;justify-content:space-between;color:#fde68a;font-weight:800;margin-bottom:3px;">' +
              '<span>⚖️ قسم/مشروع: ' + String(it.department || "عام").replace(/</g, "&lt;") + '</span>' +
              '<span>' + String(it.at || "") + '</span>' +
            '</div>' +
            '<div style="color:#e2e8f0;">' + String(it.note || "").replace(/</g, "&lt;") + '</div>' +
            '<div style="font-size:0.75rem;color:#93c5fd;margin-top:3px;">المقوِّم: ' + String(it.by || "أمين/مساعد").replace(/</g, "&lt;") + '</div>' +
          '</div>';
        }).join("");

    return (
      '<div class="adl-charter-box" style="margin-top:12px;background:linear-gradient(145deg,rgba(15,23,42,0.96),rgba(23,37,84,0.38));border:1.5px solid rgba(212,175,55,0.55);border-radius:14px;padding:13px 15px;direction:rtl;">' +
        '<div style="font-weight:900;color:#fde68a;font-size:0.92rem;margin-bottom:7px;">⚖️ ميثاق المسؤولية المشتركة وفصل الأقسام وواجب تقويم «' + presidentTitle + '»</div>' +
        '<div style="font-size:0.81rem;color:#cbd5e1;line-height:1.7;display:flex;flex-direction:column;gap:4px;margin-bottom:10px;">' +
          '<div>١ - <strong>تساوي العدد والوظيفة الفعلية:</strong> المساعدون مساوون للأمناء في العدد والتوزيع على المشاريع والأعداد (لا يزيدون عنهم أبداً)، ولا يحقّ تعيين مساعد بلا وظيفة كما لا يحقّ الإخلال بتعيينهم فيقع التقصير في العمل.</div>' +
          '<div>٢ - <strong>المساعدون لا يصعدون من المساعدة:</strong> المساعد كالعيال أينما حلّ لا يمنحه موقع المساعدة أيّ حقّ في التصاعد، بل التصاعد حصراً بالتسلسل الانتخابي السنوي (عيال ⟵ عمّال ⟵ أمين بلدة ⟵ عريف ⟵ أمين محافظة ⟵ محافظ ⟵ أمين عين ⟵ عين) مع جواز إعادة انتخاب الكفء عدّة مرّات.</div>' +
          '<div>٣ - <strong>استقلال الأقسام وتلازم تبعة الرئيس ومساعده:</strong> المساعد في القسم المالي لا شأن له بخطأ المساعد في القسم الأمني ما لم يشتركا فيه، أمّا خطأ المساعد فيقع عليه وعلى «' + presidentTitle + '» الذي عيّنه معاً فيُعاملان معاملةً واحدة.</div>' +
          '<div>٤ - <strong>واجب تقويم الرئيس عند الخطأ:</strong> إذا أخطأ «' + presidentTitle + '» لحق عبء خطئه بمن هم تحته أيضاً، فيجب عليهم وجوباً تقويمه حتّى لا يصعد إلى المركز إلّا من ينجز بنزاهة.</div>' +
        '</div>' +
        '<div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:9px;">' +
          '<input type="text" id="adl-corr-dept-' + tierCode + '" placeholder="القسم أو المشروع المعنيّ..." style="flex:1;min-width:150px;padding:7px 10px;border-radius:9px;border:1px solid rgba(212,175,55,0.4);background:#0f172a;color:#fff;font-family:inherit;font-size:0.82rem;" />' +
          '<input type="text" id="adl-corr-note-' + tierCode + '" placeholder="مذكّرة تقويم نظامية لـ ' + presidentTitle + ' أو تنبيه شغور/خطأ..." style="flex:2;min-width:220px;padding:7px 10px;border-radius:9px;border:1px solid rgba(212,175,55,0.4);background:#0f172a;color:#fff;font-family:inherit;font-size:0.82rem;" />' +
          '<button type="button" onclick="window.__ADL_SUBMIT_CORRECTION__(\'' + tierCode + '\')" style="background:#d4af37;color:#0f172a;border:none;border-radius:9px;padding:7px 14px;font-weight:900;cursor:pointer;font-family:inherit;font-size:0.82rem;">تسجيل التقويم</button>' +
        '</div>' +
        '<div id="adl-corr-list-' + tierCode + '" style="display:flex;flex-direction:column;gap:6px;">' + rows + '</div>' +
      '</div>'
    );
  }

  window.__ADL_SUBMIT_CORRECTION__ = function(tierCode) {
    var dEl = document.getElementById("adl-corr-dept-" + tierCode);
    var nEl = document.getElementById("adl-corr-note-" + tierCode);
    if (!nEl || !nEl.value.trim()) {
      alert("يرجى كتابة نصّ مذكّرة التقويم بوضوح قبل التسجيل.");
      return;
    }
    var activeUn = "";
    try {
      activeUn = (localStorage.getItem("alahd_active_user_v1") || localStorage.getItem("alawn_session_v7") || localStorage.getItem("alayn_session_v1") || "").replace(/^"|"$/g, "").trim();
    } catch (_) {}
    var ledgerKey = tierCode === "awn" ? KEYS.CORRECTIONS_AWN : (tierCode === "ayn" ? KEYS.CORRECTIONS_AYN : KEYS.CORRECTIONS_AHD);
    var list = rJSON(ledgerKey, []);
    list.unshift({
      id: "CORR-" + Date.now(),
      department: (dEl && dEl.value.trim()) || "الشأن العام",
      note: nEl.value.trim(),
      by: activeUn || "عضو هيئة الأمناء والمساعدين",
      at: new Date().toLocaleDateString("ar-EG")
    });
    wJSON(ledgerKey, list);
    nEl.value = "";
    if (dEl) dEl.value = "";
    window.location.reload();
  };

  /* ٦. زرّ العين (👁 إظهار / إخفاء كلمة المرور) تلقائياً لكلّ حقل كلمة مرور في جميع الصفحات */
  function enhancePasswordInputsWithEyeToggle(rootNode) {
    var scope = rootNode || document;
    if (!scope.querySelectorAll) return;
    var inputs = scope.querySelectorAll('input[type="password"]:not([data-adl-eye-bound])');
    inputs.forEach(function(inp) {
      inp.setAttribute("data-adl-eye-bound", "1");
      var parent = inp.parentElement;
      if (!parent) return;

      var wrap = document.createElement("div");
      wrap.className = "adl-pw-eye-wrap";
      wrap.style.cssText = "position:relative;display:flex;align-items:center;width:100%;";
      parent.insertBefore(wrap, inp);
      wrap.appendChild(inp);
      inp.style.paddingLeft = "38px";
      inp.style.width = "100%";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "adl-pw-eye-btn";
      btn.title = "إظهار أو إخفاء كلمة المرور للتأكّد منها";
      btn.setAttribute("aria-label", "إظهار أو إخفاء كلمة المرور");
      btn.textContent = "👁";
      btn.style.cssText = "position:absolute;left:7px;top:50%;transform:translateY(-50%);background:transparent;border:none;color:#fde68a;cursor:pointer;font-size:1rem;line-height:1;padding:3px 5px;opacity:0.88;z-index:3;";
      btn.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        var isPw = (inp.type === "password");
        inp.type = isPw ? "text" : "password";
        btn.textContent = isPw ? "🙈" : "👁";
      });
      wrap.appendChild(btn);
    });
  }

  function bootEnhancements() {
    enhancePasswordInputsWithEyeToggle(document);
    if (window.MutationObserver && document.body) {
      var mo = new MutationObserver(function() { enhancePasswordInputsWithEyeToggle(document); });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootEnhancements);
  else bootEnhancements();

  window.AdlConstitutionalCore = {
    KEYS: KEYS,
    SYMMETRIC_IQLIMS_10: SYMMETRIC_IQLIMS_10,
    ELECTORAL_LADDER_8: ELECTORAL_LADDER_8,
    getTownSovereignLocation: getTownSovereignLocation,
    computeTownProportionalQuota: computeTownProportionalQuota,
    canAdminSetTownLocation: canAdminSetTownLocation,
    openTownSovereignLocationSetupModal: openTownSovereignLocationSetupModal,
    propagateTownSovereignLocationToAllUsers: propagateTownSovereignLocationToAllUsers,
    promoteWinningTownLocationToGovernorate: promoteWinningTownLocationToGovernorate,
    promoteWinningGovernorateLocationToCountry: promoteWinningGovernorateLocationToCountry,
    evaluateElectoralAscensionEligibility: evaluateElectoralAscensionEligibility,
    buildAccountabilityAndCorrectionHtml: buildAccountabilityAndCorrectionHtml,
    enhancePasswordInputsWithEyeToggle: enhancePasswordInputsWithEyeToggle
  };
})();
