(function () {
  "use strict";

  // Frame-busting guard against unauthorized framing
  try {
    if (window.top !== window.self) {
      window.top.location = window.self.location;
    }
  } catch (e) {}

  const FALLBACK_STATS = {"meta":{"modelName":"BTC AURA QUANT","updatedAt":"2026-12-13T23:11:08Z","lastClosedDate":"2026-12-12","updatedDateIt":"12 Dic 2026","btcStartPrice2020":7195.24,"dataLagNote":"Dati mensili aggregati (NAV di chiusura periodo) · Aggiornamento automatico settimanale a tutela della proprietà intellettuale.","aggregateStats":{"winRatePct":30.2,"winLossRatio":8.6,"profitFactor":3.7,"totalMonths":84}},"months":[{"ym":"2020-01","botRetPct":54.26,"btcCloseUsd":9352.89,"isCurrentMonth":false},{"ym":"2020-02","botRetPct":-7.92,"btcCloseUsd":8523.61,"isCurrentMonth":false},{"ym":"2020-03","botRetPct":23.45,"btcCloseUsd":6410.44,"isCurrentMonth":false},{"ym":"2020-04","botRetPct":38.13,"btcCloseUsd":8620.0,"isCurrentMonth":false},{"ym":"2020-05","botRetPct":22.34,"btcCloseUsd":9448.27,"isCurrentMonth":false},{"ym":"2020-06","botRetPct":-19.78,"btcCloseUsd":9138.55,"isCurrentMonth":false},{"ym":"2020-07","botRetPct":37.05,"btcCloseUsd":11335.46,"isCurrentMonth":false},{"ym":"2020-08","botRetPct":4.74,"btcCloseUsd":11649.51,"isCurrentMonth":false},{"ym":"2020-09","botRetPct":-24.11,"btcCloseUsd":10776.59,"isCurrentMonth":false},{"ym":"2020-10","botRetPct":76.72,"btcCloseUsd":13791.0,"isCurrentMonth":false},{"ym":"2020-11","botRetPct":90.91,"btcCloseUsd":19695.87,"isCurrentMonth":false},{"ym":"2020-12","botRetPct":74.42,"btcCloseUsd":28923.63,"isCurrentMonth":false},{"ym":"2021-01","botRetPct":-6.54,"btcCloseUsd":33092.98,"isCurrentMonth":false},{"ym":"2021-02","botRetPct":73.75,"btcCloseUsd":45135.66,"isCurrentMonth":false},{"ym":"2021-03","botRetPct":27.39,"btcCloseUsd":58740.55,"isCurrentMonth":false},{"ym":"2021-04","botRetPct":-10.39,"btcCloseUsd":57694.27,"isCurrentMonth":false},{"ym":"2021-05","botRetPct":-11.58,"btcCloseUsd":37253.81,"isCurrentMonth":false},{"ym":"2021-06","botRetPct":2.97,"btcCloseUsd":35045.0,"isCurrentMonth":false},{"ym":"2021-07","botRetPct":42.88,"btcCloseUsd":41461.83,"isCurrentMonth":false},{"ym":"2021-08","botRetPct":23.22,"btcCloseUsd":47100.89,"isCurrentMonth":false},{"ym":"2021-09","botRetPct":-36.51,"btcCloseUsd":43824.1,"isCurrentMonth":false},{"ym":"2021-10","botRetPct":42.47,"btcCloseUsd":61299.8,"isCurrentMonth":false},{"ym":"2021-11","botRetPct":2.86,"btcCloseUsd":56950.56,"isCurrentMonth":false},{"ym":"2021-12","botRetPct":16.84,"btcCloseUsd":46216.93,"isCurrentMonth":false},{"ym":"2022-01","botRetPct":10.41,"btcCloseUsd":38466.9,"isCurrentMonth":false},{"ym":"2022-02","botRetPct":-22.98,"btcCloseUsd":43160.0,"isCurrentMonth":false},{"ym":"2022-03","botRetPct":-3.42,"btcCloseUsd":45510.34,"isCurrentMonth":false},{"ym":"2022-04","botRetPct":-0.48,"btcCloseUsd":37630.8,"isCurrentMonth":false},{"ym":"2022-05","botRetPct":12.18,"btcCloseUsd":31801.04,"isCurrentMonth":false},{"ym":"2022-06","botRetPct":22.09,"btcCloseUsd":19942.21,"isCurrentMonth":false},{"ym":"2022-07","botRetPct":3.32,"btcCloseUsd":23293.32,"isCurrentMonth":false},{"ym":"2022-08","botRetPct":-17.55,"btcCloseUsd":20050.02,"isCurrentMonth":false},{"ym":"2022-09","botRetPct":-26.37,"btcCloseUsd":19422.61,"isCurrentMonth":false},{"ym":"2022-10","botRetPct":-4.87,"btcCloseUsd":20490.74,"isCurrentMonth":false},{"ym":"2022-11","botRetPct":-12.32,"btcCloseUsd":17163.64,"isCurrentMonth":false},{"ym":"2022-12","botRetPct":-23.9,"btcCloseUsd":16542.4,"isCurrentMonth":false},{"ym":"2023-01","botRetPct":106.41,"btcCloseUsd":23125.13,"isCurrentMonth":false},{"ym":"2023-02","botRetPct":0.14,"btcCloseUsd":23141.57,"isCurrentMonth":false},{"ym":"2023-03","botRetPct":15.11,"btcCloseUsd":28465.36,"isCurrentMonth":false},{"ym":"2023-04","botRetPct":-6.85,"btcCloseUsd":29233.21,"isCurrentMonth":false},{"ym":"2023-05","botRetPct":-16.54,"btcCloseUsd":27210.35,"isCurrentMonth":false},{"ym":"2023-06","botRetPct":10.29,"btcCloseUsd":30472.0,"isCurrentMonth":false},{"ym":"2023-07","botRetPct":-8.35,"btcCloseUsd":29232.25,"isCurrentMonth":false},{"ym":"2023-08","botRetPct":11.32,"btcCloseUsd":25940.78,"isCurrentMonth":false},{"ym":"2023-09","botRetPct":-2.72,"btcCloseUsd":26962.56,"isCurrentMonth":false},{"ym":"2023-10","botRetPct":55.78,"btcCloseUsd":34639.77,"isCurrentMonth":false},{"ym":"2023-11","botRetPct":14.38,"btcCloseUsd":37723.96,"isCurrentMonth":false},{"ym":"2023-12","botRetPct":18.59,"btcCloseUsd":42283.58,"isCurrentMonth":false},{"ym":"2024-01","botRetPct":-0.87,"btcCloseUsd":42580.0,"isCurrentMonth":false},{"ym":"2024-02","botRetPct":72.77,"btcCloseUsd":61130.98,"isCurrentMonth":false},{"ym":"2024-03","botRetPct":25.66,"btcCloseUsd":71280.01,"isCurrentMonth":false},{"ym":"2024-04","botRetPct":-10.19,"btcCloseUsd":60672.0,"isCurrentMonth":false},{"ym":"2024-05","botRetPct":-0.45,"btcCloseUsd":67540.01,"isCurrentMonth":false},{"ym":"2024-06","botRetPct":0.05,"btcCloseUsd":62772.01,"isCurrentMonth":false},{"ym":"2024-07","botRetPct":-4.87,"btcCloseUsd":64628.0,"isCurrentMonth":false},{"ym":"2024-08","botRetPct":-29.21,"btcCloseUsd":58973.99,"isCurrentMonth":false},{"ym":"2024-09","botRetPct":-5.31,"btcCloseUsd":63327.59,"isCurrentMonth":false},{"ym":"2024-10","botRetPct":9.07,"btcCloseUsd":70292.01,"isCurrentMonth":false},{"ym":"2024-11","botRetPct":66.91,"btcCloseUsd":96407.99,"isCurrentMonth":false},{"ym":"2024-12","botRetPct":-11.95,"btcCloseUsd":93576.0,"isCurrentMonth":false},{"ym":"2025-01","botRetPct":-13.23,"btcCloseUsd":102429.56,"isCurrentMonth":false},{"ym":"2025-02","botRetPct":-0.69,"btcCloseUsd":84349.94,"isCurrentMonth":false},{"ym":"2025-03","botRetPct":1.65,"btcCloseUsd":82550.01,"isCurrentMonth":false},{"ym":"2025-04","botRetPct":17.71,"btcCloseUsd":94172.0,"isCurrentMonth":false},{"ym":"2025-05","botRetPct":20.24,"btcCloseUsd":104591.88,"isCurrentMonth":false},{"ym":"2025-06","botRetPct":-7.49,"btcCloseUsd":107146.5,"isCurrentMonth":false},{"ym":"2025-07","botRetPct":16.14,"btcCloseUsd":115764.08,"isCurrentMonth":false},{"ym":"2025-08","botRetPct":-2.08,"btcCloseUsd":108246.35,"isCurrentMonth":false},{"ym":"2025-09","botRetPct":-14.41,"btcCloseUsd":114048.93,"isCurrentMonth":false},{"ym":"2025-10","botRetPct":-8.36,"btcCloseUsd":109608.01,"isCurrentMonth":false},{"ym":"2025-11","botRetPct":16.57,"btcCloseUsd":90360.0,"isCurrentMonth":false},{"ym":"2025-12","botRetPct":2.0,"btcCloseUsd":87648.22,"isCurrentMonth":false},{"ym":"2026-01","botRetPct":8.25,"btcCloseUsd":78741.09,"isCurrentMonth":false},{"ym":"2026-02","botRetPct":11.77,"btcCloseUsd":66973.26,"isCurrentMonth":false},{"ym":"2026-03","botRetPct":-31.7,"btcCloseUsd":68284.48,"isCurrentMonth":false},{"ym":"2026-04","botRetPct":31.81,"btcCloseUsd":76346.57,"isCurrentMonth":false},{"ym":"2026-05","botRetPct":6.08,"btcCloseUsd":73674.39,"isCurrentMonth":false},{"ym":"2026-06","botRetPct":18.77,"btcCloseUsd":58624.71,"isCurrentMonth":false},{"ym":"2026-07","botRetPct":-11.4,"btcCloseUsd":62887.88,"isCurrentMonth":false},{"ym":"2026-08","botRetPct":59.95,"btcCloseUsd":78581.29,"isCurrentMonth":false},{"ym":"2026-09","botRetPct":14.24,"btcCloseUsd":83623.6,"isCurrentMonth":false},{"ym":"2026-10","botRetPct":-1.65,"btcCloseUsd":77582.02,"isCurrentMonth":false},{"ym":"2026-11","botRetPct":21.26,"btcCloseUsd":59612.76,"isCurrentMonth":false},{"ym":"2026-12","botRetPct":11.7,"btcCloseUsd":47625.38,"isCurrentMonth":true}]};

  const FLIP_50_SUMMARY = [
    { id: "band-20k-50k", bandLabel: "Fascia 20k$ – 50k$", totalAccounts: 40, burnedPct: 25.0, aliveAccounts: 30, alivePct: 75.0, totalInvestedEur: 2000, totalValueTodayEur: 58160, avgPer50Eur: 1454 },
    { id: "band-50k-80k", bandLabel: "Fascia 50k$ – 80k$", isCurrentBand: true, totalAccounts: 31, burnedPct: 58.1, aliveAccounts: 13, alivePct: 41.9, totalInvestedEur: 1550, totalValueTodayEur: 17544, avgPer50Eur: 566 },
    { id: "band-over-80k", bandLabel: "Fascia > 80k$", totalAccounts: 30, burnedPct: 63.3, aliveAccounts: 11, alivePct: 36.7, totalInvestedEur: 1500, totalValueTodayEur: 8236, avgPer50Eur: 275 },
    { id: "band-2026-ytd", bandLabel: "Solo 2026 YTD", isYtdHighlight: true, totalAccounts: 16, burnedPct: 43.8, aliveAccounts: 9, alivePct: 56.2, totalInvestedEur: 800, totalValueTodayEur: 5852, avgPer50Eur: 366 }
  ];

  const CAPITAL_CHIPS = [500, 1000, 2500, 5000, 10000, 25000, 50000];
  const MONTH_NAMES = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
  const SVG_NS = "http://www.w3.org/2000/svg";

  const state = {
    stats: FALLBACK_STATS,
    isLiveSynced: false,
    viewMode: "BOTH",
    startYm: "2020-01",
    endYm: "2026-12",
    activePreset: "2020-latest",
    initialCapital: 1000,
    compareBtc: true,
    feePct: 0,
    chartUnit: "EUR",
    useLogScale: true,
    hoverIdx: null,
    lastCurve: [],
    barbellCapital: 1000,
    barbellTickets: 1,
    barbellMode: "SPLIT"
  };

  function byId(id) { return document.getElementById(id); }

  function formatItalianNumber(val, decimals) {
    const dec = typeof decimals === "number" ? decimals : 0;
    const absFixed = Math.abs(val).toFixed(dec);
    const parts = absFixed.split(".");
    const intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    const sign = val < 0 ? "-" : "";
    return sign + intPart + (dec > 0 ? "," + parts[1] : "");
  }

  function formatEur(val, decimals) {
    const dec = typeof decimals === "number" ? decimals : 0;
    if (val === null || val === undefined || !Number.isFinite(val)) return "0 €";
    return formatItalianNumber(val, dec) + " €";
  }

  function formatCompactEur(val) {
    if (!Number.isFinite(val)) return "0 €";
    const absV = Math.abs(val);
    if (absV >= 1000000) return new Intl.NumberFormat("it-IT", { minimumFractionDigits: 1, maximumFractionDigits: 2 }).format(val / 1000000) + "M €";
    if (absV >= 10000) return new Intl.NumberFormat("it-IT", { minimumFractionDigits: 0, maximumFractionDigits: 1 }).format(val / 1000) + "k €";
    return formatItalianNumber(val, 0) + " €";
  }

  function formatCompactPct(val) {
    if (!Number.isFinite(val)) return "0%";
    const sign = val > 0 ? "+" : "";
    const absV = Math.abs(val);
    if (absV >= 10000) return sign + new Intl.NumberFormat("it-IT", { minimumFractionDigits: 0, maximumFractionDigits: 1 }).format(val / 1000) + "k%";
    return sign + formatItalianNumber(Math.round(val), 0) + "%";
  }

  function formatUsd(val, decimals) {
    const dec = typeof decimals === "number" ? decimals : 0;
    if (!Number.isFinite(val)) return "$0";
    return "$" + formatItalianNumber(val, dec);
  }

  function formatPct(val, decimals, showPlus) {
    const dec = typeof decimals === "number" ? decimals : 2;
    const plus = showPlus === undefined ? true : showPlus;
    if (!Number.isFinite(val)) return "0,00%";
    const sign = plus && val > 0 ? "+" : "";
    return sign + formatItalianNumber(val, dec) + "%";
  }

  function formatYmLabel(ym) {
    if (!ym || ym.length < 7) return ym || "";
    const parts = ym.split("-");
    const idx = parseInt(parts[1], 10) - 1;
    return (MONTH_NAMES[idx] || parts[1]) + " " + parts[0];
  }

  function formatYmShort(ym) {
    if (!ym || ym.length < 7) return ym || "";
    const parts = ym.split("-");
    const idx = parseInt(parts[1], 10) - 1;
    return (MONTH_NAMES[idx] || parts[1]) + " '" + parts[0].slice(2);
  }

  function isValidStatsPayload(json) {
    if (!json || typeof json !== "object" || !Array.isArray(json.months) || json.months.length < 84) return false;
    for (let i = 0; i < json.months.length; i++) {
      const m = json.months[i];
      if (!m || typeof m.ym !== "string" || !Number.isFinite(m.botRetPct) || !Number.isFinite(m.btcCloseUsd)) return false;
    }
    return true;
  }

  function runMonthlyNavSimulation(statsData, opts) {
    const months = statsData.months || [];
    const feeRate = Math.max(0, Math.min(100, opts.performanceFeePct)) / 100;
    const btcStart2020 = (statsData.meta && statsData.meta.btcStartPrice2020) || 7195.24;
    const filtered = months.filter(function (m) { return m.ym >= opts.startYm && m.ym <= opts.endYm; });

    if (filtered.length === 0) {
      return {
        curve: [{ ym: "START", label: "Inizio", botRetMonthPct: 0, botEquityEur: opts.initialCapitalEur, botReturnPct: 0, btcEquityEur: opts.initialCapitalEur, btcReturnPct: 0, alphaAdvantageEur: 0, alphaAdvantagePct: 0, botDrawdownPct: 0, btcDrawdownPct: 0, btcPriceUsd: btcStart2020, hwmEur: opts.initialCapitalEur, isCurrentMonth: false }],
        kpis: { initialCapitalEur: opts.initialCapitalEur, finalCapitalEur: opts.initialCapitalEur, totalNetProfitEur: 0, totalFeesPaidEur: 0, totalReturnPct: 0, btcFinalCapitalEur: opts.initialCapitalEur, btcTotalReturnPct: 0, outperformancePct: 0, cagrPct: 0, btcCagrPct: 0, maxDrawdownPct: 0, btcMaxDrawdownPct: 0, calmarRatio: 0, positiveMonths: 0, totalMonths: 0, bestMonthPct: 0, bestMonthLabel: "-", worstMonthPct: 0, worstMonthLabel: "-" }
      };
    }

    const firstIdx = months.findIndex(function (m) { return m.ym === filtered[0].ym; });
    const initialBtcPrice = firstIdx > 0 ? months[firstIdx - 1].btcCloseUsd : btcStart2020;

    let netEquity = opts.initialCapitalEur;
    let hwm = opts.initialCapitalEur;
    let totalFeesPaid = 0;
    let botPeak = opts.initialCapitalEur;
    let btcPeak = opts.initialCapitalEur;
    let maxBotDdPct = 0;
    let maxBtcDdPct = 0;
    let bestMonth = filtered[0];
    let worstMonth = filtered[0];
    let positiveMonths = 0;

    const curve = [{
      ym: "START",
      label: "Inizio (" + formatYmLabel(filtered[0].ym) + ")",
      botRetMonthPct: 0,
      botEquityEur: opts.initialCapitalEur,
      botReturnPct: 0,
      btcEquityEur: opts.initialCapitalEur,
      btcReturnPct: 0,
      alphaAdvantageEur: 0,
      alphaAdvantagePct: 0,
      botDrawdownPct: 0,
      btcDrawdownPct: 0,
      btcPriceUsd: initialBtcPrice,
      hwmEur: opts.initialCapitalEur,
      isCurrentMonth: false
    }];

    for (let i = 0; i < filtered.length; i++) {
      const m = filtered[i];
      const factor = 1.0 + m.botRetPct / 100.0;
      const eqBeforeFee = netEquity * factor;

      if (feeRate > 0 && eqBeforeFee > hwm) {
        const fee = (eqBeforeFee - hwm) * feeRate;
        netEquity = eqBeforeFee - fee;
        hwm = netEquity;
        totalFeesPaid += fee;
      } else {
        netEquity = eqBeforeFee;
      }

      const botReturnPct = ((netEquity - opts.initialCapitalEur) / opts.initialCapitalEur) * 100.0;
      const btcEquity = opts.initialCapitalEur * (m.btcCloseUsd / initialBtcPrice);
      const btcReturnPct = ((btcEquity - opts.initialCapitalEur) / opts.initialCapitalEur) * 100.0;

      if (netEquity > botPeak) botPeak = netEquity;
      if (btcEquity > btcPeak) btcPeak = btcEquity;

      const botDdPct = ((netEquity - botPeak) / botPeak) * 100.0;
      const btcDdPct = ((btcEquity - btcPeak) / btcPeak) * 100.0;
      if (botDdPct < maxBotDdPct) maxBotDdPct = botDdPct;
      if (btcDdPct < maxBtcDdPct) maxBtcDdPct = btcDdPct;

      if (m.botRetPct > 0) positiveMonths += 1;
      if (m.botRetPct > bestMonth.botRetPct) bestMonth = m;
      if (m.botRetPct < worstMonth.botRetPct) worstMonth = m;

      curve.push({
        ym: m.ym,
        label: formatYmLabel(m.ym) + (m.isCurrentMonth ? " (In corso)" : ""),
        botRetMonthPct: m.botRetPct,
        botEquityEur: netEquity,
        botReturnPct: botReturnPct,
        btcEquityEur: btcEquity,
        btcReturnPct: btcReturnPct,
        alphaAdvantageEur: netEquity - btcEquity,
        alphaAdvantagePct: botReturnPct - btcReturnPct,
        botDrawdownPct: botDdPct,
        btcDrawdownPct: btcDdPct,
        btcPriceUsd: m.btcCloseUsd,
        hwmEur: hwm,
        isCurrentMonth: Boolean(m.isCurrentMonth)
      });
    }

    const yearsSpan = filtered.length / 12.0;
    const totalReturnPct = ((netEquity - opts.initialCapitalEur) / opts.initialCapitalEur) * 100.0;
    const lastPt = curve[curve.length - 1];
    const btcFinalCapitalEur = lastPt.btcEquityEur;
    const btcTotalReturnPct = lastPt.btcReturnPct;
    const cagrPct = yearsSpan >= 0.9 ? (Math.pow(Math.max(0.01, netEquity / opts.initialCapitalEur), 1 / yearsSpan) - 1) * 100 : totalReturnPct;
    const btcCagrPct = yearsSpan >= 0.9 ? (Math.pow(Math.max(0.01, btcFinalCapitalEur / opts.initialCapitalEur), 1 / yearsSpan) - 1) * 100 : btcTotalReturnPct;
    const calmarRatio = maxBotDdPct < 0 ? cagrPct / Math.abs(maxBotDdPct) : cagrPct;

    return {
      curve: curve,
      kpis: {
        initialCapitalEur: opts.initialCapitalEur,
        finalCapitalEur: netEquity,
        totalNetProfitEur: netEquity - opts.initialCapitalEur,
        totalFeesPaidEur: totalFeesPaid,
        totalReturnPct: totalReturnPct,
        btcFinalCapitalEur: btcFinalCapitalEur,
        btcTotalReturnPct: btcTotalReturnPct,
        outperformancePct: totalReturnPct - btcTotalReturnPct,
        cagrPct: cagrPct,
        btcCagrPct: btcCagrPct,
        maxDrawdownPct: maxBotDdPct,
        btcMaxDrawdownPct: maxBtcDdPct,
        calmarRatio: calmarRatio,
        positiveMonths: positiveMonths,
        totalMonths: filtered.length,
        bestMonthPct: bestMonth.botRetPct,
        bestMonthLabel: formatYmLabel(bestMonth.ym),
        worstMonthPct: worstMonth.botRetPct,
        worstMonthLabel: formatYmLabel(worstMonth.ym)
      }
    };
  }

  function svgEl(tag, attrs, text) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, String(attrs[k])); });
    }
    if (text !== undefined) el.textContent = String(text);
    return el;
  }

  function getLatestYm() {
    const ms = state.stats.months || [];
    return ms.length > 0 ? ms[ms.length - 1].ym : "2026-12";
  }

  function setProfileMode(mode) {
    state.viewMode = mode;
    document.body.setAttribute("data-mode", mode);
    try { localStorage.setItem("aura_view_profile", mode); } catch (e) {}

    document.querySelectorAll(".seg-btn[data-mode]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-mode") === mode);
    });

    const heroSub = byId("hero-subtitle");
    if (heroSub) {
      heroSub.textContent = mode === "SIMPLE"
        ? "Un algoritmo automatico che analizza Bitcoin una sola volta al giorno: ti fa partecipare ai grandi rialzi e ti protegge guadagnando anche durante i grandi crolli, lasciando il capitale sempre sul tuo conto personale."
        : "Motore Quantitativo Sistematico su chiusura giornaliera con Filtro Macro-Ciclico Proprietario e Gestione Dinamica dell'Esposizione Long & Short 24/7 sul Conto Personale del Cliente.";
    }
  }

  function renderTelemetry(curve) {
    if (!curve || curve.length === 0) return;
    const idx = state.hoverIdx !== null && state.hoverIdx < curve.length ? state.hoverIdx : curve.length - 1;
    const pt = curve[idx];
    byId("hover-date-badge").textContent = pt.label;
    const mb = byId("hover-month-badge");
    if (pt.ym === "START") {
      mb.hidden = true;
    } else {
      mb.hidden = false;
      mb.textContent = "Mese: " + formatPct(pt.botRetMonthPct, 2);
      mb.className = "pill-month font-mono " + (pt.botRetMonthPct >= 0 ? "pos" : "neg");
    }

    byId("tel-fee-tag").textContent = state.feePct > 0 ? "(Netto " + state.feePct + "% HWM)" : "(Lordo)";
    byId("tel-bot-eur").textContent = formatEur(pt.botEquityEur, 0);
    byId("tel-bot-pct").textContent = "(" + formatPct(pt.botReturnPct, 1) + ")";

    byId("tel-btc-group").hidden = !state.compareBtc;
    byId("tel-alpha-group").hidden = !state.compareBtc;
    byId("tel-btc-px").textContent = formatUsd(pt.btcPriceUsd, 0);
    byId("tel-btc-eur").textContent = formatEur(pt.btcEquityEur, 0);
    byId("tel-btc-pct").textContent = "(" + formatPct(pt.btcReturnPct, 1) + ")";

    const alphaEl = byId("tel-alpha-eur");
    alphaEl.textContent = (pt.alphaAdvantageEur >= 0 ? "+" : "") + formatEur(pt.alphaAdvantageEur, 0);
    alphaEl.className = pt.alphaAdvantageEur >= 0 ? "text-indigo" : "text-coral";

    byId("dd-bot-val").textContent = formatPct(pt.botDrawdownPct, 1, false);
    byId("dd-btc-val").textContent = formatPct(pt.btcDrawdownPct, 1, false);
    byId("dd-btc-legend").hidden = !state.compareBtc;
  }

  function renderCharts(curve) {
    state.lastCurve = curve;
    const svg = byId("equity-chart-svg");
    const ddSvg = byId("drawdown-chart-svg");
    if (!svg || !ddSvg || curve.length === 0) return;

    const width = 1040, height = 370, ddHeight = 144;
    const padLeft = 88, padRight = 24, padTop = 26, padBottom = 36;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;
    const ddPlotH = ddHeight - 16 - 26;
    const n = curve.length;

    function getVal(pt, isBtc) {
      return state.chartUnit === "PCT" ? (isBtc ? pt.btcReturnPct : pt.botReturnPct) : (isBtc ? pt.btcEquityEur : pt.botEquityEur);
    }

    let minV = Infinity, maxV = -Infinity;
    for (let i = 0; i < n; i++) {
      const vb = getVal(curve[i], false);
      if (vb < minV) minV = vb;
      if (vb > maxV) maxV = vb;
      if (state.compareBtc) {
        const vbtc = getVal(curve[i], true);
        if (vbtc < minV) minV = vbtc;
        if (vbtc > maxV) maxV = vbtc;
      }
    }
    if (!Number.isFinite(minV) || !Number.isFinite(maxV)) { minV = 0; maxV = 1000; }
    if (minV === maxV) { minV -= 10; maxV += 10; }

    const ticks = [];
    let paddedMin = minV, paddedMax = maxV;
    if (state.useLogScale && state.chartUnit === "EUR") {
      paddedMin = Math.max(50, minV * 0.88);
      paddedMax = Math.max(paddedMin * 2, maxV * 1.12);
      const logMin = Math.log10(paddedMin), logMax = Math.log10(paddedMax);
      for (let i = 0; i <= 4; i++) ticks.push(Math.pow(10, logMin + ((logMax - logMin) * i) / 4));
    } else if (state.useLogScale && state.chartUnit === "PCT") {
      const minShift = Math.max(10, 100 + minV * 0.9);
      const maxShift = Math.max(minShift * 1.5, 100 + maxV * 1.08);
      const logMin = Math.log10(minShift), logMax = Math.log10(maxShift);
      for (let i = 0; i <= 4; i++) ticks.push(Math.pow(10, logMin + ((logMax - logMin) * i) / 4) - 100);
      paddedMin = minShift - 100;
      paddedMax = maxShift - 100;
    } else {
      const span = maxV - minV;
      paddedMin = state.chartUnit === "EUR" ? Math.max(0, minV - span * 0.05) : minV - span * 0.06;
      paddedMax = maxV + span * 0.06;
      for (let i = 0; i <= 4; i++) ticks.push(paddedMin + ((paddedMax - paddedMin) * i) / 4);
    }

    function mapX(idx) { return n <= 1 ? padLeft + plotW / 2 : padLeft + (idx / (n - 1)) * plotW; }
    function mapY(val) {
      if (state.useLogScale && state.chartUnit === "EUR") {
        const sv = Math.max(paddedMin, val);
        const r = (Math.log10(sv) - Math.log10(paddedMin)) / (Math.log10(paddedMax) - Math.log10(paddedMin) || 1);
        return padTop + plotH - r * plotH;
      }
      if (state.useLogScale && state.chartUnit === "PCT") {
        const sMin = Math.max(10, 100 + paddedMin);
        const sMax = Math.max(sMin * 1.2, 100 + paddedMax);
        const sVal = Math.max(sMin, 100 + val);
        const r = (Math.log10(sVal) - Math.log10(sMin)) / (Math.log10(sMax) - Math.log10(sMin) || 1);
        return padTop + plotH - r * plotH;
      }
      const r = (val - paddedMin) / (paddedMax - paddedMin || 1);
      return padTop + plotH - r * plotH;
    }

    svg.textContent = "";
    const defs = svgEl("defs");
    const areaG = svgEl("linearGradient", { id: "emeraldAreaGrad", x1: 0, y1: 0, x2: 0, y2: 1 });
    areaG.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#10B981", "stop-opacity": "0.34" }));
    areaG.appendChild(svgEl("stop", { offset: "65%", "stop-color": "#10B981", "stop-opacity": "0.07" }));
    areaG.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#10B981", "stop-opacity": "0" }));
    const lineG = svgEl("linearGradient", { id: "emeraldLineGrad", x1: 0, y1: 0, x2: 1, y2: 0 });
    lineG.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#34D399" }));
    lineG.appendChild(svgEl("stop", { offset: "50%", "stop-color": "#10B981" }));
    lineG.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#6EE7B7" }));
    defs.appendChild(areaG);
    defs.appendChild(lineG);
    svg.appendChild(defs);

    ticks.forEach(function (tv) {
      const y = mapY(tv);
      svg.appendChild(svgEl("line", { x1: padLeft, y1: y, x2: width - padRight, y2: y, stroke: "rgba(255,255,255,0.06)", "stroke-dasharray": "4 4" }));
      svg.appendChild(svgEl("text", { x: padLeft - 10, y: y + 4, "text-anchor": "end", fill: "#94A3B8", "font-size": "11", "font-family": "JetBrains Mono, monospace" }, state.chartUnit === "EUR" ? formatCompactEur(tv) : formatCompactPct(tv)));
    });

    const xCount = Math.min(6, n);
    const xIdxSet = new Set();
    for (let i = 0; i < xCount; i++) xIdxSet.add(n <= 1 ? 0 : Math.round((i / (xCount - 1)) * (n - 1)));
    xIdxSet.forEach(function (idx) {
      const pt = curve[idx];
      const x = mapX(idx);
      svg.appendChild(svgEl("line", { x1: x, y1: padTop, x2: x, y2: padTop + plotH, stroke: "rgba(255,255,255,0.03)" }));
      svg.appendChild(svgEl("text", { x: x, y: height - 8, "text-anchor": "middle", fill: "#64748B", "font-size": "11", "font-family": "JetBrains Mono, monospace" }, pt.ym === "START" ? "Inizio" : formatYmShort(pt.ym)));
    });

    const botPts = [], btcPts = [], hwmPts = [];
    for (let i = 0; i < n; i++) {
      const x = mapX(i).toFixed(1);
      botPts.push(x + "," + mapY(getVal(curve[i], false)).toFixed(1));
      btcPts.push(x + "," + mapY(getVal(curve[i], true)).toFixed(1));
      hwmPts.push(x + "," + mapY(curve[i].hwmEur).toFixed(1));
    }
    const botLine = "M " + botPts.join(" L ");
    const baseY = (padTop + plotH).toFixed(1);
    const botArea = botLine + " L " + mapX(n - 1).toFixed(1) + "," + baseY + " L " + mapX(0).toFixed(1) + "," + baseY + " Z";

    svg.appendChild(svgEl("path", { d: botArea, fill: "url(#emeraldAreaGrad)" }));
    if (state.feePct > 0 && state.chartUnit === "EUR") {
      svg.appendChild(svgEl("path", { d: "M " + hwmPts.join(" L "), fill: "none", stroke: "#818CF8", "stroke-width": "1.5", "stroke-dasharray": "3 3", opacity: "0.75" }));
    }
    if (state.compareBtc) {
      svg.appendChild(svgEl("path", { d: "M " + btcPts.join(" L "), fill: "none", stroke: "#F59E0B", "stroke-width": "2.1", "stroke-dasharray": "6 5", opacity: "0.9" }));
    }
    svg.appendChild(svgEl("path", { d: botLine, fill: "none", stroke: "url(#emeraldLineGrad)", "stroke-width": "2.8", "stroke-linecap": "round", "stroke-linejoin": "round" }));

    const activeIdx = state.hoverIdx !== null && state.hoverIdx < n ? state.hoverIdx : n - 1;
    const activePt = curve[activeIdx];
    const ax = mapX(activeIdx);
    svg.appendChild(svgEl("line", { x1: ax, y1: padTop, x2: ax, y2: padTop + plotH, stroke: "rgba(255,255,255,0.32)", "stroke-width": "1", "stroke-dasharray": "3 3" }));
    if (state.compareBtc) {
      svg.appendChild(svgEl("circle", { cx: ax, cy: mapY(getVal(activePt, true)), r: "5", fill: "#060913", stroke: "#F59E0B", "stroke-width": "2.5" }));
    }
    svg.appendChild(svgEl("circle", { cx: ax, cy: mapY(getVal(activePt, false)), r: "6", fill: "#10B981", stroke: "#FFFFFF", "stroke-width": "2.5" }));

    // Drawdown Sub-Chart
    let minDd = -15;
    for (let i = 0; i < n; i++) {
      if (curve[i].botDrawdownPct < minDd) minDd = curve[i].botDrawdownPct;
      if (state.compareBtc && curve[i].btcDrawdownPct < minDd) minDd = curve[i].btcDrawdownPct;
    }
    minDd = Math.min(-10, minDd * 1.08);
    function mapDdY(ddPct) {
      const clamped = Math.min(0, Math.max(minDd, ddPct));
      return 14 + (clamped / minDd) * ddPlotH;
    }

    ddSvg.textContent = "";
    const ddDefs = svgEl("defs");
    const ddGrad = svgEl("linearGradient", { id: "ddAreaGrad", x1: 0, y1: 0, x2: 0, y2: 1 });
    ddGrad.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#6366F1", "stop-opacity": "0.05" }));
    ddGrad.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#6366F1", "stop-opacity": "0.34" }));
    ddDefs.appendChild(ddGrad);
    ddSvg.appendChild(ddDefs);

    [0, minDd / 2, minDd].forEach(function (dv) {
      const y = mapDdY(dv);
      ddSvg.appendChild(svgEl("line", { x1: padLeft, y1: y, x2: width - padRight, y2: y, stroke: dv === 0 ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.05)", "stroke-dasharray": dv === 0 ? "" : "3 3" }));
      ddSvg.appendChild(svgEl("text", { x: padLeft - 10, y: y + 4, "text-anchor": "end", fill: "#64748B", "font-size": "10.5", "font-family": "JetBrains Mono, monospace" }, Math.round(dv) + "%"));
    });

    const bDdPts = [], btcDdPts = [];
    for (let i = 0; i < n; i++) {
      const x = mapX(i).toFixed(1);
      bDdPts.push(x + "," + mapDdY(curve[i].botDrawdownPct).toFixed(1));
      btcDdPts.push(x + "," + mapDdY(curve[i].btcDrawdownPct).toFixed(1));
    }
    const bDdLine = "M " + bDdPts.join(" L ");
    const bDdArea = bDdLine + " L " + mapX(n - 1).toFixed(1) + ",14.0 L " + mapX(0).toFixed(1) + ",14.0 Z";
    ddSvg.appendChild(svgEl("path", { d: bDdArea, fill: "url(#ddAreaGrad)" }));
    if (state.compareBtc) {
      ddSvg.appendChild(svgEl("path", { d: "M " + btcDdPts.join(" L "), fill: "none", stroke: "#EF4444", "stroke-width": "1.6", "stroke-dasharray": "4 4", opacity: "0.85" }));
    }
    ddSvg.appendChild(svgEl("path", { d: bDdLine, fill: "none", stroke: "#818CF8", "stroke-width": "2" }));
    ddSvg.appendChild(svgEl("line", { x1: ax, y1: 14, x2: ax, y2: 14 + ddPlotH, stroke: "rgba(255,255,255,0.3)", "stroke-dasharray": "3 3" }));
    ddSvg.appendChild(svgEl("circle", { cx: ax, cy: mapDdY(activePt.botDrawdownPct), r: "4.5", fill: "#6366F1", stroke: "#FFFFFF", "stroke-width": "2" }));
    if (state.compareBtc) {
      ddSvg.appendChild(svgEl("circle", { cx: ax, cy: mapDdY(activePt.btcDrawdownPct), r: "4", fill: "#060913", stroke: "#EF4444", "stroke-width": "2" }));
    }

    byId("legend-bot-label").textContent = "Curva Mensile BTC AURA QUANT" + (state.feePct > 0 ? " (Netto HWM " + state.feePct + "%)" : "");
    byId("legend-btc-item").hidden = !state.compareBtc;
    byId("legend-hwm-item").hidden = !(state.feePct > 0 && state.chartUnit === "EUR");
    byId("chart-scale-badge").textContent = "Scala " + (state.useLogScale ? "Logaritmica" : "Lineare");
    renderTelemetry(curve);
  }

  function renderHeatmap() {
    const tbody = byId("heatmap-tbody");
    if (!tbody) return;
    tbody.textContent = "";

    const yearsMap = new Map();
    (state.stats.months || []).forEach(function (m) {
      const y = parseInt(m.ym.slice(0, 4), 10);
      const mIdx = parseInt(m.ym.slice(5, 7), 10) - 1;
      if (!yearsMap.has(y)) yearsMap.set(y, { months: Array(12).fill(null), isCur: Array(12).fill(false), factor: 1.0 });
      const row = yearsMap.get(y);
      row.months[mIdx] = m.botRetPct;
      row.isCur[mIdx] = Boolean(m.isCurrentMonth);
      row.factor *= 1.0 + m.botRetPct / 100.0;
    });

    Array.from(yearsMap.entries()).sort(function (a, b) { return a[0] - b[0]; }).forEach(function (pair) {
      const year = pair[0], d = pair[1];
      const tr = document.createElement("tr");

      const tdYear = document.createElement("td");
      tdYear.className = "sticky-col";
      const yWrap = document.createElement("div");
      yWrap.className = "year-cell";
      const ySpan = document.createElement("span");
      ySpan.textContent = String(year);
      const simBtn = document.createElement("button");
      simBtn.type = "button";
      simBtn.className = "sim-year-btn";
      simBtn.textContent = "Simula";
      simBtn.addEventListener("click", function () { filterYearFromHeatmap(year); });
      yWrap.appendChild(ySpan);
      yWrap.appendChild(simBtn);
      tdYear.appendChild(yWrap);
      tr.appendChild(tdYear);

      for (let i = 0; i < 12; i++) {
        const td = document.createElement("td");
        const box = document.createElement("div");
        const val = d.months[i];
        if (val === null) {
          box.className = "hm-cell muted";
          box.textContent = "—";
        } else {
          const absV = Math.abs(val);
          let cls = "hm-cell ";
          if (val > 0) cls += absV >= 40 ? "hm-pos-hi" : absV >= 15 ? "hm-pos-md" : "hm-pos-lo";
          else cls += absV >= 15 ? "hm-neg-hi" : "hm-neg-lo";
          if (d.isCur[i]) {
            cls += " hm-cur";
            box.title = "Mese in corso (aggiornamento settimanale)";
          }
          box.className = cls;
          box.textContent = formatPct(val, 1);
        }
        td.appendChild(box);
        tr.appendChild(td);
      }

      const yearTotalPct = (d.factor - 1.0) * 100.0;
      const tdTot = document.createElement("td");
      tdTot.className = "year-total-cell";
      const totBadge = document.createElement("span");
      totBadge.className = "year-total-badge " + (yearTotalPct >= 0 ? "ytb-pos" : "ytb-neg");
      totBadge.textContent = formatPct(yearTotalPct, 2);
      tdTot.appendChild(totBadge);
      tr.appendChild(tdTot);
      tbody.appendChild(tr);
    });
  }

  function renderFlipTable() {
    const tbody = byId("flip-tbody");
    if (!tbody) return;
    tbody.textContent = "";
    FLIP_50_SUMMARY.forEach(function (b) {
      const tr = document.createElement("tr");
      const cells = [
        { cls: "sticky-col font-sans font-semibold text-white", text: b.bandLabel },
        { cls: "text-center", text: String(b.totalAccounts) },
        { cls: "text-center text-coral", text: b.burnedPct.toFixed(1) + "%" },
        { cls: "text-center text-emerald-soft", text: b.aliveAccounts + " (" + b.alivePct.toFixed(1) + "%)" },
        { cls: "text-right", text: formatEur(b.totalInvestedEur, 0) },
        { cls: "text-right text-white font-semibold", text: formatEur(b.totalValueTodayEur, 0) },
        { cls: "text-right text-emerald font-semibold", text: formatEur(b.avgPer50Eur, 0) }
      ];
      cells.forEach(function (c) {
        const td = document.createElement("td");
        td.className = c.cls;
        td.textContent = c.text;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }

  function renderBarbell() {
    const flipEur = state.barbellTickets * 50;
    const coreEur = state.barbellMode === "SPLIT" ? Math.max(0, state.barbellCapital - flipEur) : state.barbellCapital;
    const totEur = coreEur + flipEur;
    const riskPct = totEur > 0 ? (flipEur / totEur) * 100 : 0;
    const curBand = FLIP_50_SUMMARY.find(function (x) { return x.isCurrentBand; }) || FLIP_50_SUMMARY[1];
    const expFlip = state.barbellTickets * curBand.avgPer50Eur;

    byId("barbell-cap-label").textContent = formatEur(state.barbellCapital, 0);
    byId("barbell-total-eur").textContent = formatEur(totEur, 0);
    byId("barbell-core-eur").textContent = formatEur(coreEur, 0);
    byId("barbell-flip-eur").textContent = formatEur(flipEur, 0);
    byId("barbell-risk-pct").textContent = riskPct.toFixed(1);
    byId("barbell-expected-eur").textContent = formatEur(expFlip, 0);

    document.querySelectorAll(".mode-choice[data-bmode]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-bmode") === state.barbellMode);
    });
    document.querySelectorAll(".ticket-btn[data-tickets]").forEach(function (btn) {
      btn.classList.toggle("active", Number(btn.getAttribute("data-tickets")) === state.barbellTickets);
    });
  }

  function applySmartLogScale(sYm, eYm) {
    const count = (state.stats.months || []).filter(function (m) { return m.ym >= sYm && m.ym <= eYm; }).length;
    state.useLogScale = count > 24;
    const btn = byId("toggle-log-btn");
    if (btn) {
      btn.textContent = "Scala " + (state.useLogScale ? "Logaritmica" : "Lineare");
      btn.classList.toggle("active-indigo", state.useLogScale);
    }
  }

  function filterYearFromHeatmap(year) {
    const latestYm = getLatestYm();
    const curYr = latestYm.slice(0, 4);
    state.startYm = year + "-01";
    state.endYm = String(year) === curYr ? latestYm : year + "-12";
    state.activePreset = "year-" + year;
    applySmartLogScale(state.startYm, state.endYm);
    updateAllDynamicViews();
    const el = byId("simulatore");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function populateSelectsAndPresets() {
    const months = state.stats.months || [];
    const latestYm = getLatestYm();
    const curYr = latestYm.slice(0, 4);

    const startSel = byId("select-start-ym");
    const endSel = byId("select-end-ym");
    startSel.textContent = "";
    endSel.textContent = "";
    months.forEach(function (m) {
      const o1 = document.createElement("option");
      o1.value = m.ym;
      o1.textContent = formatYmLabel(m.ym);
      o1.disabled = m.ym > state.endYm;
      startSel.appendChild(o1);

      const o2 = document.createElement("option");
      o2.value = m.ym;
      o2.textContent = formatYmLabel(m.ym);
      o2.disabled = m.ym < state.startYm;
      endSel.appendChild(o2);
    });
    startSel.value = state.startYm;
    endSel.value = state.endYm;

    const ytdSim = runMonthlyNavSimulation(state.stats, { startYm: curYr + "-01", endYm: latestYm, initialCapitalEur: 1000, performanceFeePct: 0 });
    const bearSim = runMonthlyNavSimulation(state.stats, { startYm: "2022-01", endYm: "2022-12", initialCapitalEur: 1000, performanceFeePct: 0 });
    const presets = [
      { id: "2020-latest", label: "2020–" + curYr + " (Ciclo Completo)", badge: "Storico Completo", s: "2020-01", e: latestYm },
      { id: "2021-latest", label: "2021–" + curYr, s: "2021-01", e: latestYm },
      { id: "2022-bear", label: "2022 Bear Market", badge: "BTC " + formatPct(bearSim.kpis.btcTotalReturnPct, 0), s: "2022-01", e: "2022-12" },
      { id: "2023-latest", label: "2023–" + curYr, s: "2023-01", e: latestYm },
      { id: "2024-latest", label: "2024–" + curYr, s: "2024-01", e: latestYm },
      { id: "ytd-current", label: "Solo " + curYr + " YTD", badge: formatPct(ytdSim.kpis.totalReturnPct, 0) + " YTD", s: curYr + "-01", e: latestYm }
    ];

    const pWrap = byId("preset-buttons");
    pWrap.textContent = "";
    presets.forEach(function (p) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-btn" + (state.activePreset === p.id ? " active" : "");
      const lbl = document.createElement("span");
      lbl.textContent = p.label;
      btn.appendChild(lbl);
      if (p.badge) {
        const b = document.createElement("span");
        b.className = "preset-badge";
        b.textContent = p.badge;
        btn.appendChild(b);
      }
      btn.addEventListener("click", function () {
        state.activePreset = p.id;
        state.startYm = p.s;
        state.endYm = p.e;
        applySmartLogScale(p.s, p.e);
        updateAllDynamicViews();
      });
      pWrap.appendChild(btn);
    });

    const chipWrap = byId("capital-chips");
    chipWrap.textContent = "";
    CAPITAL_CHIPS.forEach(function (c) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cap-chip" + (state.initialCapital === c ? " active" : "");
      btn.textContent = formatEur(c, 0);
      btn.addEventListener("click", function () {
        state.initialCapital = c;
        byId("capital-number-input").value = String(c);
        byId("capital-slider").value = String(Math.min(50000, Math.max(500, c)));
        updateAllDynamicViews();
      });
      chipWrap.appendChild(btn);
    });
  }

  function updateAllDynamicViews() {
    const latestYm = getLatestYm();
    const curYr = latestYm.slice(0, 4);
    const meta = state.stats.meta || {};
    const agg = meta.aggregateStats || { winRatePct: 30.2, winLossRatio: 8.6, profitFactor: 3.7 };
    const updatedIt = meta.updatedDateIt || "12 Dic 2026";

    document.querySelectorAll(".js-cur-year").forEach(function (el) { el.textContent = curYr; });
    document.querySelectorAll(".js-updated-date").forEach(function (el) { el.textContent = updatedIt; });
    document.querySelectorAll(".js-updated-pill").forEach(function (el) { el.textContent = "Aggiornato al " + updatedIt; });
    document.querySelectorAll(".js-wl-val").forEach(function (el) { el.textContent = String(agg.winLossRatio); });
    document.querySelectorAll(".js-pf-val").forEach(function (el) { el.textContent = String(agg.profitFactor); });

    byId("header-updated-label").textContent = "Live · " + updatedIt;
    byId("footer-live-tag").textContent = state.isLiveSynced ? "(Live Sync)" : "";
    byId("asym-win-rate").textContent = String(Math.round(agg.winRatePct));

    // Hero benchmarks (1.000 EUR standard reference)
    const fullSim = runMonthlyNavSimulation(state.stats, { startYm: "2020-01", endYm: latestYm, initialCapitalEur: 1000, performanceFeePct: 0 });
    const ytdSim = runMonthlyNavSimulation(state.stats, { startYm: curYr + "-01", endYm: latestYm, initialCapitalEur: 1000, performanceFeePct: 0 });
    const fk = fullSim.kpis, yk = ytdSim.kpis;

    byId("hero-btc-ytd-pct").textContent = formatPct(yk.btcTotalReturnPct, 1);
    byId("hero-btc-ytd-eur").textContent = formatEur(yk.btcFinalCapitalEur, 0);
    byId("hero-bot-ytd-pct").textContent = formatPct(yk.totalReturnPct, 1);
    byId("hero-bot-ytd-eur").textContent = formatEur(yk.finalCapitalEur, 0);
    byId("hero-full-eur").textContent = formatEur(fk.finalCapitalEur, 0);
    byId("hero-full-pct").textContent = "(" + formatPct(fk.totalReturnPct, 0) + ")";
    byId("hero-ytd-alpha").textContent = formatPct(yk.outperformancePct, 1);

    const maxShowcase = Math.max(yk.finalCapitalEur, yk.btcFinalCapitalEur, 1200);
    byId("hero-btc-bar").style.width = Math.max(12, Math.min(100, (yk.btcFinalCapitalEur / maxShowcase) * 100)).toFixed(1) + "%";
    byId("hero-bot-bar").style.width = Math.max(20, Math.min(100, (yk.finalCapitalEur / maxShowcase) * 100)).toFixed(1) + "%";

    byId("hero-kpi-full-pct").textContent = formatPct(fk.totalReturnPct, 0);
    byId("hero-kpi-full-eur").textContent = formatEur(fk.finalCapitalEur, 0);
    byId("hero-kpi-months").textContent = String(fk.totalMonths);
    byId("hero-kpi-ytd-pct").textContent = formatPct(yk.totalReturnPct, 2);
    byId("hero-kpi-ytd-eur").textContent = formatEur(yk.finalCapitalEur, 0);
    byId("hero-kpi-btc-ytd").textContent = formatPct(yk.btcTotalReturnPct, 1);

    byId("truth-bot-dd").textContent = formatPct(fk.maxDrawdownPct, 1, false);
    byId("truth-btc-dd").textContent = formatPct(fk.btcMaxDrawdownPct, 1, false);
    byId("heatmap-ytd-bot").textContent = formatPct(yk.totalReturnPct, 2);
    byId("heatmap-ytd-btc").textContent = formatPct(yk.btcTotalReturnPct, 2);

    // Interactive Simulation
    populateSelectsAndPresets();
    const sim = runMonthlyNavSimulation(state.stats, {
      startYm: state.startYm, endYm: state.endYm, initialCapitalEur: state.initialCapital, performanceFeePct: state.feePct
    });
    const k = sim.kpis;

    // Fee summary & button states
    document.querySelectorAll(".fee-btn[data-fee]").forEach(function (btn) {
      btn.classList.toggle("active", Number(btn.getAttribute("data-fee")) === state.feePct);
    });
    byId("fee-summary-box").hidden = !(state.feePct > 0);
    byId("fee-total-paid").textContent = formatEur(k.totalFeesPaidEur, 0);

    // Sticky summary pill
    byId("sticky-cap-in").textContent = formatEur(state.initialCapital, 0);
    byId("sticky-cap-out").textContent = formatEur(k.finalCapitalEur, 0);
    byId("sticky-ret-pct").textContent = "(" + formatPct(k.totalReturnPct, 1) + ")";
    byId("sticky-period-label").textContent = "· " + formatYmLabel(state.startYm) + " – " + formatYmLabel(state.endYm);

    // Comparative Banner
    const compBanner = byId("comparative-banner");
    compBanner.hidden = !(state.compareBtc && k.totalMonths > 0);
    byId("comp-period").textContent = formatYmLabel(state.startYm) + " → " + formatYmLabel(state.endYm);
    byId("comp-start-eur").textContent = formatEur(state.initialCapital, 0);
    byId("comp-bot-eur").textContent = formatEur(k.finalCapitalEur, 0);
    byId("comp-btc-eur").textContent = formatEur(k.btcFinalCapitalEur, 0);
    const mult = k.btcFinalCapitalEur > 0 ? k.finalCapitalEur / k.btcFinalCapitalEur : 1;
    byId("comp-mult-val").textContent = mult >= 1 ? mult.toFixed(1) + "x superiore a BTC" : formatPct(k.outperformancePct, 1);

    // 6 Simulator KPIs
    byId("kpi1-fee-badge").textContent = state.feePct > 0 ? "Netto " + state.feePct + "% HWM" : "Lordo";
    byId("kpi-final-eur").textContent = formatEur(k.finalCapitalEur, 0);
    byId("kpi-start-eur").textContent = formatEur(k.initialCapitalEur, 0);
    byId("kpi-btc-final-eur").textContent = formatEur(k.btcFinalCapitalEur, 0);
    byId("kpi-final-bar").style.width = Math.max(18, Math.min(100, (k.finalCapitalEur / Math.max(k.finalCapitalEur, k.btcFinalCapitalEur, 1)) * 100)).toFixed(0) + "%";

    byId("kpi-alpha-pct").textContent = "Alpha: " + formatPct(k.outperformancePct, 1);
    const totPctEl = byId("kpi-total-pct");
    totPctEl.textContent = formatPct(k.totalReturnPct, 2);
    totPctEl.className = "kpi-card-val font-mono " + (k.totalReturnPct >= 0 ? "text-white" : "text-coral");
    byId("kpi-net-profit").textContent = formatEur(k.totalNetProfitEur, 0);
    byId("kpi-btc-ret-pct").textContent = formatPct(k.btcTotalReturnPct, 1);
    byId("kpi-ret-bar").style.width = Math.max(12, Math.min(100, (Math.max(0, k.totalReturnPct) / Math.max(100, k.totalReturnPct)) * 100)).toFixed(0) + "%";

    byId("kpi-months-count").textContent = k.totalMonths + " mesi";
    byId("kpi-cagr-pct").textContent = formatPct(k.cagrPct, 1);
    byId("kpi-btc-cagr-pct").textContent = formatPct(k.btcCagrPct, 1);
    byId("kpi-max-dd").textContent = formatPct(k.maxDrawdownPct, 2, false);
    byId("kpi-btc-max-dd").textContent = formatPct(k.btcMaxDrawdownPct, 1, false);
    byId("kpi-wl-ratio").textContent = "Win/Loss: " + agg.winLossRatio + "x";
    byId("kpi-profit-factor").textContent = String(agg.profitFactor);
    byId("kpi-calmar").textContent = k.calmarRatio.toFixed(2);
    byId("kpi-pos-months").textContent = k.positiveMonths + "/" + k.totalMonths;
    byId("kpi-best-label").textContent = k.bestMonthLabel;
    byId("kpi-best-pct").textContent = formatPct(k.bestMonthPct, 1);
    byId("kpi-worst-pct").textContent = formatPct(k.worstMonthPct, 1);
    byId("kpi-worst-label").textContent = k.worstMonthLabel;

    renderCharts(sim.curve);
    renderHeatmap();
  }

  function wireInteractions() {
    // Welcome Gate Dialog
    const gate = byId("welcome-gate");
    document.querySelectorAll(".gate-card[data-profile]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setProfileMode(btn.getAttribute("data-profile") || "BOTH");
        if (gate && gate.open) gate.close();
      });
    });
    if (gate) {
      gate.addEventListener("cancel", function () { setProfileMode("BOTH"); });
    }
    byId("open-gate-btn").addEventListener("click", function () {
      if (gate && typeof gate.showModal === "function") gate.showModal();
    });

    // Mode Toggle in Header
    document.querySelectorAll(".seg-btn[data-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () { setProfileMode(btn.getAttribute("data-mode") || "BOTH"); });
    });

    // Month pickers
    byId("select-start-ym").addEventListener("change", function (e) {
      state.startYm = e.target.value;
      state.activePreset = "custom";
      applySmartLogScale(state.startYm, state.endYm);
      updateAllDynamicViews();
    });
    byId("select-end-ym").addEventListener("change", function (e) {
      state.endYm = e.target.value;
      state.activePreset = "custom";
      applySmartLogScale(state.startYm, state.endYm);
      updateAllDynamicViews();
    });

    // Capital controls
    byId("capital-number-input").addEventListener("input", function (e) {
      const v = Math.max(100, Math.min(250000, Number(e.target.value) || 1000));
      state.initialCapital = v;
      byId("capital-slider").value = String(Math.min(50000, Math.max(500, v)));
      updateAllDynamicViews();
    });
    byId("capital-slider").addEventListener("input", function (e) {
      const v = Number(e.target.value);
      state.initialCapital = v;
      byId("capital-number-input").value = String(v);
      updateAllDynamicViews();
    });

    // Fee & Benchmark & Scale & Unit
    document.querySelectorAll(".fee-btn[data-fee]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.feePct = Number(btn.getAttribute("data-fee"));
        updateAllDynamicViews();
      });
    });
    byId("compare-btc-checkbox").addEventListener("change", function (e) {
      state.compareBtc = Boolean(e.target.checked);
      updateAllDynamicViews();
    });
    byId("unit-eur-btn").addEventListener("click", function () {
      state.chartUnit = "EUR";
      byId("unit-eur-btn").classList.add("active");
      byId("unit-pct-btn").classList.remove("active");
      updateAllDynamicViews();
    });
    byId("unit-pct-btn").addEventListener("click", function () {
      state.chartUnit = "PCT";
      byId("unit-pct-btn").classList.add("active");
      byId("unit-eur-btn").classList.remove("active");
      updateAllDynamicViews();
    });
    byId("toggle-log-btn").addEventListener("click", function () {
      state.useLogScale = !state.useLogScale;
      const btn = byId("toggle-log-btn");
      btn.textContent = "Scala " + (state.useLogScale ? "Logaritmica" : "Lineare");
      btn.classList.toggle("active-indigo", state.useLogScale);
      updateAllDynamicViews();
    });

    // SVG hover & touch crosshair
    [byId("equity-chart-svg"), byId("drawdown-chart-svg")].forEach(function (svgElNode) {
      if (!svgElNode) return;
      function onMove(ev) {
        if (state.lastCurve.length <= 1) return;
        const rect = svgElNode.getBoundingClientRect();
        const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
        const relX = ((clientX - rect.left) / rect.width) * 1040;
        const ratio = Math.max(0, Math.min(1, (relX - 88) / (1040 - 88 - 24)));
        const nextIdx = Math.round(ratio * (state.lastCurve.length - 1));
        if (nextIdx !== state.hoverIdx) {
          state.hoverIdx = nextIdx;
          renderCharts(state.lastCurve);
        }
      }
      svgElNode.addEventListener("mousemove", onMove);
      svgElNode.addEventListener("touchmove", onMove, { passive: true });
      svgElNode.addEventListener("mouseleave", function () {
        state.hoverIdx = null;
        renderCharts(state.lastCurve);
      });
    });

    // Barbell controls
    byId("barbell-slider").addEventListener("input", function (e) {
      state.barbellCapital = Number(e.target.value);
      renderBarbell();
    });
    document.querySelectorAll(".mode-choice[data-bmode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.barbellMode = btn.getAttribute("data-bmode") || "SPLIT";
        renderBarbell();
      });
    });
    document.querySelectorAll(".ticket-btn[data-tickets]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.barbellTickets = Number(btn.getAttribute("data-tickets")) || 1;
        renderBarbell();
      });
    });

    // FAQ accordion
    document.querySelectorAll(".faq-item").forEach(function (item) {
      const btn = item.querySelector(".faq-q");
      const ans = item.querySelector(".faq-a");
      const plus = item.querySelector(".faq-plus");
      if (!btn || !ans) return;
      ans.hidden = btn.getAttribute("aria-expanded") !== "true";
      btn.addEventListener("click", function () {
        const isExpanded = btn.getAttribute("aria-expanded") === "true";
        document.querySelectorAll(".faq-item").forEach(function (other) {
          const ob = other.querySelector(".faq-q");
          const oa = other.querySelector(".faq-a");
          const op = other.querySelector(".faq-plus");
          if (ob && oa && op) {
            ob.setAttribute("aria-expanded", "false");
            oa.hidden = true;
            op.textContent = "+";
          }
        });
        if (!isExpanded) {
          btn.setAttribute("aria-expanded", "true");
          ans.hidden = false;
          if (plus) plus.textContent = "−";
        }
      });
    });

    // Sticky Summary Bar + ScrollSpy
    const stickyBar = byId("sticky-sim-bar");
    window.addEventListener("scroll", function () {
      if (stickyBar) stickyBar.hidden = window.scrollY < 900;
    }, { passive: true });

    if ("IntersectionObserver" in window) {
      const navLinks = document.querySelectorAll(".nav-link[data-section]");
      const obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(function (l) { l.classList.toggle("active", l.getAttribute("data-section") === id); });
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" });
      ["panoramica", "simulatore", "heatmap", "come-funziona", "core-vs-flip", "rischio-hwm", "faq"].forEach(function (id) {
        const sec = byId(id);
        if (sec) obs.observe(sec);
      });
    }
  }

  function init() {
    state.endYm = getLatestYm();
    let savedProfile = null;
    try { savedProfile = localStorage.getItem("aura_view_profile"); } catch (e) {}
    setProfileMode(savedProfile || "BOTH");

    wireInteractions();
    renderFlipTable();
    renderBarbell();
    applySmartLogScale(state.startYm, state.endYm);
    updateAllDynamicViews();

    const gate = byId("welcome-gate");
    if (!savedProfile && gate && typeof gate.showModal === "function") {
      try { gate.showModal(); } catch (e) {}
    }

    fetch("./public-stats.json?t=" + Date.now())
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (json) {
        if (isValidStatsPayload(json)) {
          state.stats = json;
          state.isLiveSynced = true;
          if (state.activePreset !== "2022-bear" && !state.activePreset.startsWith("year-")) {
            state.endYm = getLatestYm();
          }
          updateAllDynamicViews();
        }
      })
      .catch(function () {});
  }

  document.addEventListener("DOMContentLoaded", init);
})();
