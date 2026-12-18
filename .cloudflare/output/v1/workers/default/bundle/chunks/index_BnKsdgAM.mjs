globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as __exportAll } from "./rolldown-runtime_SJECZJSh.mjs";
import { C as AstroError, I as InvalidComponentArgs, d as renderHead, u as renderTemplate } from "./compiler_BBcV8sGD.mjs";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`<html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"><meta name="theme-color" content="#0B1F3A"><title>DINARBABY FINANCE &amp; ORDER MANAGEMENT — Full Version</title><style>
    :root {
      --navy-950: #071426;
      --navy-900: #0B1F3A;
      --navy-800: #12284C;
      --navy-700: #1B3A6B;
      --teal-600: #0D9488;
      --teal-500: #14B8A6;
      --teal-400: #2DD4BF;
      --emerald-600: #059669;
      --emerald-700: #047857;
      --rose-600: #E11D48;
      --rose-700: #BE123C;
      --sky-600: #0284C7;
      --pastel-600: #5B8FB9;
      --pastel-700: #4A7CA5;
      --purple-700: #6D28D9;
      --purple-600: #7C3AED;
      --purple-100: #EDE9FE;
      --purple-50: #F5F3FF;
      --orange-700: #C2410C;
      --orange-600: #EA580C;
      --orange-500: #F97316;
      --peach-100: #FFEDD5;
      --cream-50: #FFFBF5;
      --bg-page: #F1F5F9;
      --bg-card: #FFFFFF;
      --border-strong: #2C3E50;
      --border-soft: #E2E8F0;
      --text-main: #0F172A;
      --text-muted: #64748B;

      /* Warna baris Alur Pencairan */
      --row-saldo-awal: #E9ECEF;
      --row-pendapatan: #E3F2E8;
      --row-debit: #E4F0FA;
      --row-kredit: #FCE8EA;
      --row-neutral-odd: #FFFFFF;
      --row-neutral-even: #F5F7FA;
    }

    *, *::before, *::after {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    html, body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
      background-color: var(--bg-page);
      color: var(--text-main);
      font-size: 14px;
      line-height: 1.35;
      min-height: 100%;
      width: 100%;
      max-width: 100vw;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
      touch-action: manipulation;
    }

    body { padding-bottom: env(safe-area-inset-bottom, 0px); }
    button, input, select, textarea { font-family: inherit; touch-action: manipulation; }
    button { cursor: pointer; }
    svg { display: block; flex-shrink: 0; }
    .hidden { display: none !important; }
    .tabular-nums { font-variant-numeric: tabular-nums; }
    .sr-only {
      position: absolute; width: 1px; height: 1px;
      overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap;
    }

    /* =====================================================================
       1. HERO HEADER (Adaptif per Modul)
       ===================================================================== */
    .hero-header {
      background: linear-gradient(135deg, var(--navy-950) 0%, var(--navy-900) 48%, var(--navy-800) 100%);
      border-bottom: 3px solid var(--teal-500);
      color: #FFFFFF;
      box-shadow: 0 4px 12px rgba(7, 20, 38, 0.16);
      padding-top: env(safe-area-inset-top, 0px);
      transition: background 0.25s ease, border-color 0.25s ease;
    }
    .hero-header.theme-pencairan {
      background: linear-gradient(135deg, #06283D 0%, #0B3B5B 52%, #065F46 100%);
      border-bottom-color: #10B981;
    }
    .hero-header.theme-pengeluaran {
      background: linear-gradient(135deg, #2B547E 0%, #4A7CA5 55%, #5B8FB9 100%);
      border-bottom-color: #BAE6FD;
    }
    .hero-header.theme-diagram {
      background: linear-gradient(135deg, #071426 0%, #0B1F3A 60%, #1E3A5F 100%);
      border-bottom-color: #E2E8F0;
    }
    .hero-header.theme-bukukas {
      background: linear-gradient(135deg, #3B0764 0%, #5B21B6 52%, #7C3AED 100%);
      border-bottom-color: #C4B5FD;
    }
    .hero-header.theme-orderan {
      background: linear-gradient(135deg, #7C2D12 0%, #C2410C 52%, #EA580C 100%);
      border-bottom-color: #FDBA74;
    }

    .hero-inner {
      max-width: 1240px;
      margin: 0 auto;
      padding: 13px 16px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 11px;
    }

    .brand-row { display: flex; align-items: center; gap: 11px; min-width: 0; }
    .brand-icon {
      width: 40px; height: 40px; border-radius: 12px;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.22);
      display: flex; align-items: center; justify-content: center;
      color: #FFFFFF; flex-shrink: 0;
    }
    .brand-text { min-width: 0; }
    .brand-title-line { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .brand-title-line h1 {
      margin: 0; font-size: 18px; font-weight: 800; letter-spacing: 0.4px;
      color: #FFFFFF; line-height: 1.15;
    }
    .save-pill {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 2px 9px; border-radius: 9999px; font-size: 11px; font-weight: 600;
      background: rgba(255, 255, 255, 0.16); color: #F8FAFC;
      border: 1px solid rgba(255, 255, 255, 0.28); white-space: nowrap;
    }
    .status-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ADE80; flex-shrink: 0; }
    .status-dot.warn { background: #FBBF24; }
    .brand-subtitle { margin: 2px 0 0; font-size: 11.5px; color: rgba(255, 255, 255, 0.85); }

    .header-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .user-input-wrap { position: relative; width: 146px; }
    .user-input-icon {
      position: absolute; left: 9px; top: 50%; transform: translateY(-50%);
      color: rgba(255, 255, 255, 0.8); pointer-events: none;
    }
    .user-input {
      width: 100%; height: 35px; padding: 0 10px 0 30px; border-radius: 8px;
      background: rgba(255, 255, 255, 0.13); border: 1px solid rgba(255, 255, 255, 0.24);
      color: #FFFFFF; font-size: 13px; font-weight: 600; outline: none;
    }
    .user-input::placeholder { color: rgba(255, 255, 255, 0.65); }
    .user-input:focus { border-color: #FFFFFF; box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.28); }

    .period-controls { display: flex; align-items: center; gap: 6px; flex-wrap: nowrap; }
    .hero-select {
      height: 35px; padding: 0 9px; border-radius: 8px;
      background: rgba(255, 255, 255, 0.14); border: 1px solid rgba(255, 255, 255, 0.25);
      color: #FFFFFF; font-size: 12.5px; font-weight: 600; outline: none; cursor: pointer;
    }
    .hero-select option { color: #0F172A; background: #FFFFFF; }

    .btn-today {
      height: 35px; padding: 0 11px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.25);
      background: rgba(255, 255, 255, 0.18); color: #FFFFFF; font-size: 12px; font-weight: 700;
      display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;
      transition: background-color 0.15s;
    }
    .btn-today:hover { background: rgba(255, 255, 255, 0.28); }

    /* =====================================================================
       2. BAR NAVIGASI 6 HALAMAN + TOMBOL GESER < >
       ===================================================================== */
    .switcher-shell { max-width: 1240px; margin: 0 auto; padding: 11px 16px 0; }
    .switcher-bar {
      background: #FFFFFF; border: 1px solid var(--border-soft); border-radius: 14px;
      padding: 5px; box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
    }
    .slide-arrow-btn {
      width: 36px; height: 36px; border-radius: 10px; border: 1px solid #CBD5E1;
      background: #F8FAFC; color: var(--navy-900); font-size: 18px; font-weight: 800; line-height: 1;
      display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
      transition: background-color 0.15s, border-color 0.15s, color 0.15s, transform 0.08s;
    }
    .slide-arrow-btn:hover { background: #F0FDFA; border-color: var(--teal-600); color: var(--teal-600); }
    .slide-arrow-btn:active { transform: scale(0.95); }

    .switcher-tabs {
      flex: 1 1 auto; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 4px; background: #F1F5F9; padding: 3px; border-radius: 10px;
    }
    .switcher-tab {
      height: 33px; border: none; border-radius: 8px; background: transparent;
      color: var(--text-muted); font-size: 12px; font-weight: 700; padding: 0 6px;
      display: inline-flex; align-items: center; justify-content: center; gap: 5px;
      transition: background-color 0.18s, color 0.18s, box-shadow 0.18s;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .switcher-tab:hover:not(.active):not(.active-pencairan):not(.active-pastel):not(.active-diagram):not(.active-bukukas):not(.active-orderan) {
      color: var(--navy-900); background: rgba(255, 255, 255, 0.7);
    }
    .switcher-tab.active { background: var(--navy-900); color: #FFFFFF; box-shadow: 0 2px 6px rgba(11, 31, 58, 0.22); }
    .switcher-tab.active svg { color: var(--teal-400); }
    .switcher-tab.active-pencairan { background: linear-gradient(135deg, #0284C7, #059669); color: #FFFFFF; box-shadow: 0 2px 6px rgba(5, 150, 105, 0.28); }
    .switcher-tab.active-pastel { background: #5B8FB9; color: #FFFFFF; box-shadow: 0 2px 6px rgba(91, 143, 185, 0.35); }
    .switcher-tab.active-diagram { background: #1E3A5F; color: #FFFFFF; box-shadow: 0 2px 6px rgba(30, 58, 95, 0.28); }
    .switcher-tab.active-bukukas { background: linear-gradient(135deg, #6D28D9, #7C3AED); color: #FFFFFF; box-shadow: 0 2px 6px rgba(109, 40, 217, 0.3); }
    .switcher-tab.active-orderan { background: linear-gradient(135deg, #EA580C, #F97316); color: #FFFFFF; box-shadow: 0 2px 6px rgba(234, 88, 12, 0.3); }

    /* Utility Bar: Dashboard Utama + Pusat Laporan & Data */
    .utility-strip {
      max-width: 1240px; margin: 10px auto 0; padding: 0 16px;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
    }
    .utility-left, .utility-right { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .dash-pill-btn {
      height: 32px; padding: 0 12px; border-radius: 9999px; border: 1px solid #CBD5E1;
      background: #FFFFFF; color: var(--navy-900); font-size: 12px; font-weight: 700;
      display: inline-flex; align-items: center; gap: 6px;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05); transition: all 0.15s;
    }
    .dash-pill-btn:hover { background: #F0FDFA; border-color: var(--teal-600); color: #0F766E; }
    .dash-pill-btn.active { background: var(--navy-900); color: #FFFFFF; border-color: var(--navy-900); }
    .dash-pill-btn .chevron { transition: transform 0.18s ease; }
    .dash-pill-btn.active .chevron { transform: rotate(180deg); }

    /* =====================================================================
       DASHBOARD UTAMA PANEL
       ===================================================================== */
    .dashboard-shell { max-width: 1240px; margin: 10px auto 0; padding: 0 16px; }
    .dashboard-card {
      background: #FFFFFF; border: 1px solid #CBD5E1; border-radius: 16px;
      padding: 15px; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
      display: flex; flex-direction: column; gap: 12px; animation: fadeSlide 0.18s ease-out;
    }
    .dash-header {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
      border-bottom: 1px solid var(--border-soft); padding-bottom: 10px;
    }
    .dash-title { margin: 0; font-size: 15px; font-weight: 800; color: var(--navy-900); }
    .dash-sub { margin: 2px 0 0; font-size: 11.5px; color: var(--text-muted); }
    .dash-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .dash-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
    .dash-notice {
      background: #F8FAFC; border: 1px solid #E2E8F0; border-left: 4px solid #0284C7;
      border-radius: 10px; padding: 8px 12px; font-size: 11.5px; color: #334155;
    }
    .saldo-split-list { display: flex; flex-direction: column; gap: 3px; margin-top: 4px; font-size: 11.5px; }
    .saldo-split-row { display: flex; justify-content: space-between; gap: 6px; }

    /* =====================================================================
       MAIN WRAPPER & SHARED COMPONENTS
       ===================================================================== */
    .main-wrap { max-width: 1240px; margin: 0 auto; padding: 12px 16px 32px; }
    .module-view { display: flex; flex-direction: column; gap: 14px; animation: fadeSlide 0.18s ease-out; }
    @keyframes fadeSlide { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

    .section-topbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
    .period-heading-group { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .accent-bar { width: 4px; height: 18px; border-radius: 9999px; background: var(--teal-600); flex-shrink: 0; }
    .period-heading {
      margin: 0; font-size: 13.5px; font-weight: 800; text-transform: uppercase;
      letter-spacing: 0.4px; color: var(--navy-900); white-space: nowrap;
    }
    .count-pill {
      font-size: 11px; font-weight: 700; color: var(--text-muted); background: #FFFFFF;
      border: 1px solid var(--border-soft); padding: 2px 9px; border-radius: 9999px; white-space: nowrap;
    }
    .topbar-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }

    /* Buttons */
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 5px;
      height: 34px; padding: 0 12px; border-radius: 8px; border: 1px solid transparent;
      font-size: 12.5px; font-weight: 700; white-space: nowrap; user-select: none;
      transition: background-color 0.15s, border-color 0.15s, color 0.15s, transform 0.08s;
    }
    .btn:active { transform: translateY(1px); }
    .btn svg { width: 14px; height: 14px; }
    .btn-sm { height: 32px; padding: 0 11px; font-size: 12px; }
    .btn-xs { height: 26px; padding: 0 8px; font-size: 11px; border-radius: 6px; }

    .btn-teal { background: var(--teal-600); color: #FFFFFF; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08); }
    .btn-teal:hover { background: #0F766E; }
    .btn-purple { background: var(--purple-600); color: #FFFFFF; box-shadow: 0 1px 2px rgba(109, 40, 217, 0.2); }
    .btn-purple:hover { background: var(--purple-700); }
    .btn-orange { background: var(--orange-600); color: #FFFFFF; box-shadow: 0 1px 2px rgba(234, 88, 12, 0.2); }
    .btn-orange:hover { background: var(--orange-700); }
    .btn-toggle { background: #FFFFFF; color: var(--navy-900); border-color: #CBD5E1; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05); }
    .btn-toggle:hover { background: #F0F9FF; border-color: #94A3B8; }
    .btn-toggle .chevron { color: var(--teal-600); transition: transform 0.18s ease; }
    .btn-toggle .chevron.rotated { transform: rotate(180deg); }
    .btn-excel { background: var(--emerald-600); color: #FFFFFF; }
    .btn-excel:hover { background: var(--emerald-700); }
    .btn-pdf { background: var(--navy-800); color: #FFFFFF; }
    .btn-pdf:hover { background: var(--navy-900); }
    .btn-print { background: #475569; color: #FFFFFF; }
    .btn-print:hover { background: #334155; }
    .btn-sky { background: #F0F9FF; color: var(--navy-900); border-color: #7DD3FC; }
    .btn-sky:hover { background: #E0F2FE; }
    .btn-white { background: #FFFFFF; color: #334155; border-color: #CBD5E1; }
    .btn-white:hover { background: #F8FAFC; border-color: #94A3B8; }
    .btn-danger-soft { background: #FFF1F2; color: var(--rose-700); border-color: #FDA4AF; }
    .btn-danger-soft:hover { background: #FFE4E6; border-color: var(--rose-600); }
    .btn-danger { background: var(--rose-600); color: #FFFFFF; }
    .btn-danger:hover { background: var(--rose-700); }

    /* Summary Cards */
    .summary-grid-3 { margin-top: 10px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .summary-grid-4 { margin-top: 10px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
    .summary-card {
      background: #FFFFFF; border: 1px solid var(--border-soft); border-left: 4px solid var(--navy-800);
      border-radius: 12px; padding: 11px 14px; box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
    }
    .summary-card.sky { border-left-color: var(--sky-600); }
    .summary-card.rose { border-left-color: var(--rose-600); }
    .summary-card.navy { border-left-color: var(--navy-800); }
    .summary-card.emerald { border-left-color: var(--emerald-600); background: #F0FDF4; }
    .summary-card.teal { border-color: #99F6E4; border-left: 4px solid var(--teal-600); background: rgba(240, 253, 250, 0.65); }
    .summary-card.purple { border-color: #DDD6FE; border-left: 4px solid var(--purple-600); background: var(--purple-50); }
    .summary-card.orange { border-color: #FED7AA; border-left: 4px solid var(--orange-600); background: #FFF7ED; }

    .summary-info { min-width: 0; flex: 1; }
    .summary-label { font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.45px; color: var(--text-muted); }
    .summary-card.teal .summary-label { color: #115E59; }
    .summary-card.purple .summary-label { color: #5B21B6; }
    .summary-card.orange .summary-label { color: #9A3412; }
    .summary-value { font-size: 17.5px; font-weight: 800; color: var(--navy-900); margin-top: 2px; line-height: 1.2; word-break: break-word; }
    .summary-sub { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
    .summary-card.sky .summary-value { color: #0369A1; }
    .summary-card.rose .summary-value { color: var(--rose-700); }
    .summary-card.teal .summary-value { color: #0F766E; }
    .summary-card.emerald .summary-value { color: var(--emerald-700); }
    .summary-card.purple .summary-value { color: var(--purple-700); }
    .summary-card.orange .summary-value { color: var(--orange-700); }
    .summary-icon { width: 19px; height: 19px; opacity: 0.78; flex-shrink: 0; }

    /* Table Card Wrapper */
    .table-card {
      background: #FFFFFF; border-radius: 16px; border: 1px solid rgba(226, 232, 240, 0.95);
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05); overflow: hidden;
    }
    .table-scroll { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: thin; scrollbar-color: #CBD5E1 transparent; }

    .table-bottom-bar {
      padding: 10px 14px; background: rgba(248, 250, 252, 0.95); border-top: 1px solid var(--border-soft);
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
    }
    .bottom-hint { font-size: 11.5px; color: var(--text-muted); }
    .bottom-tools-panel {
      padding: 12px 14px 14px; background: #F8FAFC; border-top: 1px solid var(--border-soft);
      display: flex; flex-direction: column; gap: 10px;
    }
    .tools-grid { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
    .tools-grid .btn-delete-all-wrap { margin-left: auto; }

    .filter-drawer {
      padding-top: 10px; border-top: 1px solid var(--border-soft);
      display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
    }
    .search-box-wrap { position: relative; flex: 1 1 200px; }
    .search-box-input {
      width: 100%; height: 35px; padding: 0 30px 0 11px; border-radius: 8px;
      border: 1px solid #CBD5E1; background: #FFFFFF; color: var(--text-main); font-size: 13px; outline: none;
    }
    .search-box-input:focus { border-color: var(--teal-600); box-shadow: 0 0 0 2px rgba(13, 148, 136, 0.18); }
    .clear-search-btn {
      position: absolute; right: 4px; top: 50%; transform: translateY(-50%);
      width: 26px; height: 26px; border: none; background: transparent; color: #94A3B8;
      display: inline-flex; align-items: center; justify-content: center; border-radius: 6px;
    }
    .clear-search-btn:hover { color: #475569; background: #F1F5F9; }
    .filter-select {
      height: 35px; padding: 0 10px; border-radius: 8px; border: 1px solid #CBD5E1;
      background: #FFFFFF; color: #334155; font-size: 12.5px; font-weight: 700; outline: none;
    }
    .filter-select:focus { border-color: var(--teal-600); }

    /* =====================================================================
       MODULE 1: TRACKER PERFORMA (NAVY & TEAL)
       ===================================================================== */
    table.perf-table { width: 100%; min-width: 600px; border-collapse: collapse; text-align: left; }
    table.perf-table thead tr { background: var(--navy-900); color: #FFFFFF; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
    table.perf-table thead th { padding: 10px 8px; }
    table.perf-table tbody tr { border-top: 1px solid #F1F5F9; transition: background-color 0.12s; }
    table.perf-table tbody tr:nth-child(even) { background: #F8FAFC; }
    table.perf-table tbody tr:nth-child(odd) { background: #FFFFFF; }
    table.perf-table tbody tr:hover { background: #EFF6FF; }
    table.perf-table tbody td { padding: 6px 8px; vertical-align: middle; }
    table.perf-table tfoot tr { background: rgba(240, 249, 255, 0.85); border-top: 1px solid var(--border-soft); font-weight: 800; color: var(--navy-900); font-size: 12.5px; }
    table.perf-table tfoot td { padding: 9px 8px; }

    .perf-date-wrap {
      position: relative; display: flex; align-items: center; justify-content: space-between;
      gap: 4px; min-height: 34px; min-width: 96px; padding: 0 8px;
      border: 1px solid #E2E8F0; border-radius: 8px; background: #FFFFFF; cursor: pointer;
    }
    .perf-date-wrap:hover { border-color: var(--teal-600); }
    .perf-date-native { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; z-index: 2; }

    .perf-input {
      width: 100%; min-height: 34px; padding: 4px 8px; border: 1px solid #E2E8F0;
      border-radius: 8px; background: #FFFFFF; color: var(--text-main); font-size: 13px; outline: none;
    }
    .perf-input:focus { border-color: var(--teal-600); box-shadow: 0 0 0 3px rgba(13, 148, 136, 0.14); }
    .perf-input.right { text-align: right; }
    .perf-input.rp { padding-left: 30px; font-weight: 700; color: var(--navy-900); }

    .rp-wrap { position: relative; }
    .rp-prefix { position: absolute; left: 8px; top: 50%; transform: translateY(-50%); font-size: 11px; font-weight: 700; color: #0F766E; pointer-events: none; }

    .perf-pm-stack { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; flex-shrink: 0; }
    .perf-pm-btn {
      width: 20px; height: 16px; border: 1px solid #E2E8F0; border-radius: 4px; background: #F8FAFC;
      font-size: 12px; font-weight: 800; line-height: 1; display: inline-flex; align-items: center; justify-content: center;
      transition: background-color 0.12s, color 0.12s, border-color 0.12s;
    }
    .perf-pm-btn.add { color: var(--navy-700); }
    .perf-pm-btn.add:hover { background: #E0F2FE; color: var(--teal-600); border-color: var(--teal-500); }
    .perf-pm-btn.del { color: #94A3B8; }
    .perf-pm-btn.del:hover:not(:disabled) { background: #FFF1F2; color: var(--rose-600); border-color: #FDA4AF; }
    .perf-pm-btn:disabled { opacity: 0.35; cursor: not-allowed; }

    .perf-note-box { font-size: 10.5px; line-height: 1.3; text-transform: lowercase; }
    .perf-note-line { display: flex; align-items: center; justify-content: space-between; gap: 6px; white-space: nowrap; }
    .perf-badge { padding: 1px 6px; border-radius: 4px; font-size: 9.5px; font-weight: 700; border: 1px solid; }
    .perf-badge.stabil { background: #F0FDFA; color: #0F766E; border-color: #99F6E4; }
    .perf-badge.turun { background: #FFF1F2; color: #BE123C; border-color: #FECDD3; }
    .c-up { color: #059669; font-weight: 700; }
    .c-down { color: #E11D48; font-weight: 700; }
    .c-flat { color: #64748B; }
    .c-lbl-klik { color: #0369A1; font-weight: 700; }
    .c-lbl-pes { color: #4338CA; font-weight: 700; }
    .c-lbl-kom { color: #0F766E; font-weight: 700; }

    /* =====================================================================
       MODULE 2: ALUR PENCAIRAN (BIRU & HIJAU + TIMES NEW ROMAN 25PX)
       ===================================================================== */
    #viewPencairan, #viewPencairan * { font-family: 'Times New Roman', Times, Georgia, serif; }
    #viewPencairan .accent-bar { background: linear-gradient(180deg, #0284C7, #059669); }

    table.ledger-table { width: 100%; min-width: 680px; border-collapse: collapse; table-layout: fixed; }
    table.ledger-table thead tr, table.ledger-table tbody tr, table.ledger-table tfoot tr { height: 26px; }
    table.ledger-table th, table.ledger-table td {
      height: 26px; padding: 0 6px; border: 1px solid var(--border-strong); vertical-align: middle;
      font-size: 13px; line-height: 24px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }

    .col-tanggal { width: 146px; text-align: center; }
    .col-keterangan { width: auto; text-align: left; }
    .col-debit { width: 136px; text-align: right; }
    .col-kredit { width: 136px; text-align: right; }
    .col-saldo { width: 146px; text-align: right; }

    table.ledger-table thead th { background-color: var(--navy-900); color: #FFFFFF; font-weight: 700; text-align: center; letter-spacing: 0.4px; }
    #viewPencairan table.ledger-table thead th,
    #viewPencairan table.ledger-table tfoot tr.row-sisa-saldo td { background-color: #0B3B5B; color: #FFFFFF; }

    .th-sort-btn {
      background: transparent; border: none; color: #FFFFFF; font-weight: 700; font-size: inherit;
      text-transform: inherit; letter-spacing: inherit; display: inline-flex; align-items: center;
      justify-content: center; gap: 4px; padding: 0;
    }
    .th-sort-btn:hover { color: #5EEAD4; }
    .th-sort-arrow { color: var(--teal-400); font-size: 12px; }

    tr.row-saldo-awal { background-color: var(--row-saldo-awal); font-weight: 700; }
    tr.row-pendapatan { background-color: var(--row-pendapatan); font-weight: 700; }
    tr.row-debit { background-color: var(--row-debit); }
    tr.row-kredit { background-color: var(--row-kredit); }
    tr.row-neutral-odd { background-color: var(--row-neutral-odd); }
    tr.row-neutral-even { background-color: var(--row-neutral-even); }
    tr.row-selectable { cursor: pointer; }
    tr.row-selectable:hover { filter: brightness(0.975); }
    tr.row-selected { outline: 2px solid var(--teal-600); outline-offset: -2px; position: relative; }
    tr.row-selected td:first-child { box-shadow: inset 4px 0 0 var(--teal-600); }

    tfoot tr.row-sisa-saldo td { background-color: var(--navy-900); color: #FFFFFF; font-weight: 700; font-size: 13.5px; letter-spacing: 0.4px; }

    .date-cell-flex { display: flex; align-items: center; gap: 4px; height: 24px; width: 100%; }
    .date-cell-flex .date-input, .date-cell-flex .cair-input { flex: 1 1 auto; min-width: 0; }

    .row-pm-stack { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; flex-shrink: 0; }
    .row-pm-btn {
      width: 16px; height: 11px; padding: 0; border: none; border-radius: 3px; background: rgba(15, 23, 42, 0.05);
      font-size: 11px; font-weight: 800; line-height: 10px; display: inline-flex; align-items: center; justify-content: center;
      transition: background-color 0.12s, color 0.12s;
    }
    .row-pm-btn.add-btn { color: var(--navy-700); }
    .row-pm-btn.add-btn:hover { background-color: #E0F2FE; color: var(--teal-600); }
    .row-pm-btn.del-btn { color: #64748B; }
    .row-pm-btn.del-btn:hover:not(:disabled) { background-color: #FFF1F2; color: var(--rose-600); }
    .row-pm-btn:disabled { opacity: 0.3; cursor: not-allowed; }

    .cair-input {
      width: 100%; height: 24px; line-height: 24px; padding: 0 3px; margin: 0;
      border: 1px solid transparent; background: transparent; color: inherit;
      font-size: 13px; font-weight: inherit; outline: none; border-radius: 3px;
    }
    .cair-input:focus { background: rgba(255, 255, 255, 0.95); border-color: var(--teal-600); color: #0F172A; }
    .cair-input.date-input { text-align: center; padding: 0 2px; }
    .cair-input.money-input { text-align: right; }

    .saldo-readonly { font-weight: 700; color: #0F172A; user-select: text; }
    .saldo-negative { color: var(--rose-700) !important; }
    .muted-dash { color: #94A3B8; }

    .legend-strip {
      display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
      padding-top: 8px; border-top: 1px dashed #CBD5E1; font-size: 11.5px; color: var(--text-muted);
    }
    .legend-item { display: inline-flex; align-items: center; gap: 5px; }
    .swatch { width: 12px; height: 12px; border-radius: 3px; border: 1px solid #64748B; display: inline-block; }

    /* =====================================================================
       MODULE 3: RINCIAN PENGELUARAN (BIRU PASTEL)
       ===================================================================== */
    #viewPengeluaran, #viewPengeluaran * { font-family: 'Times New Roman', Times, Georgia, serif; }
    #viewPengeluaran .accent-bar { background: #6FA8DC; }
    #viewPengeluaran .period-heading { color: #2B547E; }
    #viewPengeluaran .count-pill { background: #F0F7FD; border-color: #BDD8F1; color: #36648B; }
    #viewPengeluaran .btn-pastel-input { background: #5B8FB9; color: #FFFFFF; box-shadow: 0 1px 2px rgba(43, 84, 126, 0.18); }
    #viewPengeluaran .btn-pastel-input:hover { background: #4A7CA5; }
    #viewPengeluaran .table-card { background: #F9FCFF; border: 1px solid #C5DDF2; box-shadow: 0 2px 10px rgba(91, 143, 185, 0.1); }
    #viewPengeluaran .summary-card { background: #F7FBFF; border-color: #C5DDF2; }
    #viewPengeluaran .summary-card.pastel-balance { background: #E8F3FC; border-color: #9EC5E8; border-left: 4px solid #4A7CA5; }
    #viewPengeluaran .summary-card.pastel-balance .summary-label { color: #2B547E; }
    #viewPengeluaran .summary-card.pastel-balance .summary-value { color: #1F4E79; }
    #viewPengeluaran table.ledger-table th, #viewPengeluaran table.ledger-table td { border-color: #8FB4D4; }
    #viewPengeluaran table.ledger-table thead th, #viewPengeluaran table.ledger-table tfoot tr.row-sisa-saldo td { background-color: #5B8FB9; color: #FFFFFF; }
    #viewPengeluaran tr.row-saldo-awal { background-color: #EDF4FA; }
    #viewPengeluaran tr.row-pendapatan { background-color: #E2F1FA; }
    #viewPengeluaran tr.row-debit { background-color: #DDEEFF; }
    #viewPengeluaran tr.row-kredit { background-color: #FDEEEF; color: #DC2626; }
    #viewPengeluaran tr.row-kredit .tx-desc, #viewPengeluaran tr.row-kredit .tx-kredit { color: #DC2626; font-weight: 700; }
    #viewPengeluaran tr.row-modal { background-color: #FFC6E2 !important; }
    #viewPengeluaran tr.row-modal td:first-child { box-shadow: inset 4px 0 0 #EC4899; }
    #viewPengeluaran tr.row-modal.row-kredit { color: #DC2626; }
    #viewPengeluaran tr.row-modal.row-kredit .tx-desc, #viewPengeluaran tr.row-modal.row-kredit .tx-kredit { color: #DC2626; font-weight: 700; }
    #viewPengeluaran tr.row-neutral-odd { background-color: #FFFFFF; }
    #viewPengeluaran tr.row-neutral-even { background-color: #F2F8FD; }
    #viewPengeluaran tr.row-selected { outline-color: #5B8FB9; }
    #viewPengeluaran tr.row-selected td:first-child { box-shadow: inset 4px 0 0 #5B8FB9; }
    #viewPengeluaran .table-bottom-bar { background: #EDF5FC; border-top-color: #C5DDF2; }
    #viewPengeluaran .bottom-tools-panel { background: #F3F8FD; border-top-color: #C5DDF2; }

    /* =====================================================================
       MODULE 4: DIAGRAM (PUTIH & NAVY)
       ===================================================================== */
    .diagram-card {
      background: #FFFFFF; border-radius: 16px; border: 1px solid rgba(226, 232, 240, 0.95);
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05); padding: 16px;
    }
    .diagram-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
    .diagram-title { font-size: 14px; font-weight: 800; color: var(--navy-900); margin: 0; }
    .diagram-sub { font-size: 12px; color: var(--text-muted); margin: 2px 0 0; }
    .chart-svg-wrap { width: 100%; overflow-x: auto; padding-bottom: 4px; }
    .diagram-legend { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; font-size: 11.5px; color: var(--text-muted); justify-content: center; }
    .diag-pills { display: flex; flex-wrap: wrap; gap: 6px; }
    .diag-pill {
      height: 30px; padding: 0 11px; border-radius: 9999px; border: 1px solid #CBD5E1;
      background: #F8FAFC; color: #334155; font-size: 11.5px; font-weight: 700; transition: all 0.15s;
    }
    .diag-pill:hover { border-color: var(--navy-900); color: var(--navy-900); }
    .diag-pill.active { background: var(--navy-900); color: #FFFFFF; border-color: var(--navy-900); }

    .diag-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }

    .diag-table { width: 100%; min-width: 520px; border-collapse: collapse; font-size: 12.5px; }
    .diag-table thead th { background: var(--navy-900); color: #FFFFFF; padding: 9px 10px; text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.4px; }
    .diag-table tbody td { padding: 8px 10px; border-top: 1px solid #F1F5F9; }
    .diag-table tbody tr { cursor: pointer; transition: background-color 0.12s; }
    .diag-table tbody tr:nth-child(even) { background: #F8FAFC; }
    .diag-table tbody tr:hover { background: #EFF6FF; }
    .diag-table tbody tr.diag-active-row { background: #F0FDFA !important; font-weight: 700; }

    .mom-pill { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-weight: 700; border: 1px solid; }
    .mom-pill.up { background: #ECFDF5; color: #047857; border-color: #A7F3D0; }
    .mom-pill.down { background: #FFF1F2; color: #BE123C; border-color: #FECDD3; }
    .mom-pill.flat { background: #F1F5F9; color: #475569; border-color: #CBD5E1; }

    /* =====================================================================
       MODULE 5: BUKU KAS (LAVENDER & UNGU)
       ===================================================================== */
    #viewBukuKas .accent-bar { background: var(--purple-600); }
    #viewBukuKas .period-heading { color: #4C1D95; }
    #viewBukuKas .count-pill { background: var(--purple-50); border-color: #DDD6FE; color: #5B21B6; }
    #viewBukuKas .table-card { background: #FDFBFF; border: 1px solid #DDD6FE; box-shadow: 0 2px 10px rgba(109, 40, 217, 0.08); }
    #viewBukuKas .table-bottom-bar { background: #F5F3FF; border-top-color: #DDD6FE; }
    #viewBukuKas .bottom-tools-panel { background: #FAF8FF; border-top-color: #DDD6FE; }

    table.kas-table { width: 100%; min-width: 720px; border-collapse: collapse; table-layout: fixed; }
    table.kas-table thead th {
      background: linear-gradient(135deg, #5B21B6, #7C3AED); color: #FFFFFF;
      padding: 9px 8px; font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px;
      border: 1px solid #6D28D9;
    }
    table.kas-table tbody td {
      padding: 5px 7px; border: 1px solid #DDD6FE; vertical-align: middle; font-size: 13px;
    }
    table.kas-table tbody tr.kas-sa-row { background: #EDE9FE; font-weight: 700; }
    table.kas-table tbody tr.kas-deb-row { background: #F5F3FF; }
    table.kas-table tbody tr.kas-kre-row { background: #FDF2F8; }
    table.kas-table tbody tr.kas-neu-odd { background: #FFFFFF; }
    table.kas-table tbody tr.kas-neu-even { background: #FAF8FF; }
    table.kas-table tbody tr:hover { background: #EDE9FE; }
    table.kas-table tfoot tr td {
      background: #5B21B6; color: #FFFFFF; font-weight: 800; padding: 8px 8px; border: 1px solid #5B21B6; font-size: 13px;
    }

    .kas-input {
      width: 100%; min-height: 30px; padding: 3px 6px; border: 1px solid transparent; border-radius: 6px;
      background: transparent; color: var(--text-main); font-size: 13px; outline: none;
    }
    .kas-input:focus { background: #FFFFFF; border-color: var(--purple-600); box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.16); }
    .kas-input.right { text-align: right; }

    .mini-row-actions { display: inline-flex; align-items: center; gap: 3px; flex-shrink: 0; }
    .mini-icon-btn {
      width: 24px; height: 24px; border-radius: 6px; border: 1px solid transparent; background: transparent;
      color: #64748B; display: inline-flex; align-items: center; justify-content: center; padding: 0;
    }
    .mini-icon-btn:hover { background: rgba(124, 58, 237, 0.12); color: var(--purple-700); border-color: #DDD6FE; }

    /* =====================================================================
       MODULE 6: ORDERAN (PEACH, CREAM, & ORANYE)
       ===================================================================== */
    #viewOrderan .accent-bar { background: var(--orange-600); }
    #viewOrderan .period-heading { color: #9A3412; }
    #viewOrderan .count-pill { background: #FFF7ED; border-color: #FED7AA; color: #C2410C; }
    #viewOrderan .table-card { background: var(--cream-50); border: 1px solid #FED7AA; box-shadow: 0 2px 10px rgba(234, 88, 12, 0.08); }
    #viewOrderan .table-bottom-bar { background: #FFF7ED; border-top-color: #FED7AA; }
    #viewOrderan .bottom-tools-panel { background: #FFFBF5; border-top-color: #FED7AA; }

    table.ord-table { width: 100%; min-width: 820px; border-collapse: collapse; table-layout: fixed; }
    table.ord-table thead th {
      background: linear-gradient(135deg, #C2410C, #EA580C); color: #FFFFFF;
      padding: 9px 7px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px;
      border: 1px solid #C2410C;
    }
    table.ord-table tbody td { padding: 5px 6px; border: 1px solid #FED7AA; vertical-align: middle; font-size: 12.5px; }
    table.ord-table tbody tr:nth-child(even) { background: #FFF7ED; }
    table.ord-table tbody tr:nth-child(odd) { background: #FFFFFF; }
    table.ord-table tbody tr:hover { background: #FFEDD5; }
    table.ord-table tbody tr.ord-cancelled { background: #F1F5F9 !important; opacity: 0.72; }
    table.ord-table tbody tr.ord-cancelled .ord-profit-val { text-decoration: line-through; color: #94A3B8; }
    table.ord-table tfoot tr td {
      background: #C2410C; color: #FFFFFF; font-weight: 800; padding: 8px 7px; border: 1px solid #C2410C; font-size: 12.5px;
    }

    .ord-input {
      width: 100%; min-height: 28px; padding: 2px 6px; border: 1px solid transparent; border-radius: 6px;
      background: transparent; color: var(--text-main); font-size: 12.5px; outline: none;
    }
    .ord-input:focus { background: #FFFFFF; border-color: var(--orange-500); box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.16); }
    .ord-input.right { text-align: right; }

    .ord-code-tag { font-size: 10px; font-weight: 700; color: #9A3412; opacity: 0.85; display: block; margin-top: 1px; }
    .ord-status-select {
      height: 22px; padding: 0 6px; border-radius: 9999px; font-size: 10.5px; font-weight: 700;
      border: 1px solid; outline: none; cursor: pointer; margin-top: 2px;
    }
    .st-baru { background: #EFF6FF; color: #1D4ED8; border-color: #BFDBFE; }
    .st-diproses { background: #FEF3C7; color: #B45309; border-color: #FDE68A; }
    .st-dikirim { background: #F3E8FF; color: #7E22CE; border-color: #E9D5FF; }
    .st-selesai { background: #ECFDF5; color: #047857; border-color: #A7F3D0; }
    .st-dibatalkan { background: #FFE4E6; color: #BE123C; border-color: #FECDD3; }

    .insight-strip {
      display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px;
    }
    .insight-box {
      background: #FFFFFF; border: 1px solid #FED7AA; border-radius: 12px; padding: 10px 12px;
      font-size: 12px; color: #334155;
    }
    .insight-box strong { color: #9A3412; }

    /* =====================================================================
       MODALS & TOASTS
       ===================================================================== */
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(7, 20, 38, 0.58); backdrop-filter: blur(3px);
      display: none; align-items: center; justify-content: center; padding: 14px; z-index: 1000;
      overflow-y: auto;
    }
    .modal-backdrop.open { display: flex; }
    .modal-box {
      background: #FFFFFF; border-radius: 16px; max-width: 460px; width: 100%; max-height: 92vh;
      display: flex; flex-direction: column; border: 1px solid var(--border-soft);
      box-shadow: 0 22px 44px rgba(7, 20, 38, 0.28); overflow: hidden;
    }
    .modal-box.modal-lg { max-width: 720px; }
    .modal-header {
      background: var(--navy-900); color: #FFFFFF; padding: 13px 18px; font-weight: 700; font-size: 14.5px;
      display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
    }
    .modal-header.danger { background: var(--rose-700); }
    .modal-header.purple { background: var(--purple-700); }
    .modal-header.orange { background: var(--orange-600); }
    .modal-close-x {
      width: 28px; height: 28px; border: none; border-radius: 8px;
      background: rgba(255, 255, 255, 0.16); color: #FFFFFF; font-size: 16px;
      display: inline-flex; align-items: center; justify-content: center;
    }
    .modal-close-x:hover { background: rgba(255, 255, 255, 0.28); }
    .modal-body { padding: 16px 18px; font-size: 13px; color: #334155; line-height: 1.5; overflow-y: auto; }
    .step-pill {
      display: inline-block; background: #FFF1F2; color: var(--rose-700); border: 1px solid #FDA4AF;
      padding: 2px 9px; border-radius: 9999px; font-size: 11px; font-weight: 700; margin-bottom: 8px;
    }
    .modal-footer {
      padding: 11px 18px 13px; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px;
      background: #F8FAFC; border-top: 1px solid var(--border-soft); flex-shrink: 0;
    }

    .form-group { margin-bottom: 11px; }
    .form-label { display: block; font-size: 12px; font-weight: 700; color: #334155; margin-bottom: 4px; }
    .form-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .form-hint { font-size: 11px; color: var(--text-muted); margin-top: 3px; }
    .seg-toggle { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; background: #F1F5F9; padding: 3px; border-radius: 9px; border: 1px solid #E2E8F0; }
    .seg-btn { height: 32px; border: none; border-radius: 7px; background: transparent; color: var(--text-muted); font-size: 12px; font-weight: 700; transition: all 0.15s; }
    .seg-btn.active-debit { background: #0284C7; color: #FFFFFF; }
    .seg-btn.active-kredit { background: #E11D48; color: #FFFFFF; }
    .seg-btn.active-purple { background: #7C3AED; color: #FFFFFF; }

    .sync-tag {
      display: inline-block; margin-left: 5px; padding: 0 5px; border-radius: 4px;
      font-size: 9.5px; font-weight: 700; background: rgba(13, 148, 136, 0.14); color: #0F766E; vertical-align: middle;
    }

    .report-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
    .report-box { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 12px; }
    .history-list { display: flex; flex-direction: column; gap: 6px; max-height: 260px; overflow-y: auto; }
    .history-item { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 7px 10px; font-size: 12px; display: flex; justify-content: space-between; gap: 8px; }

    .desc-popover {
      position: fixed; z-index: 1200; max-width: min(320px, calc(100vw - 24px));
      background: #0B1F3A; color: #FFFFFF; padding: 7px 11px; border-radius: 10px;
      font-size: 12px; line-height: 1.4; word-break: break-word; white-space: normal;
      box-shadow: 0 10px 24px rgba(7, 20, 38, 0.32); border: 1px solid rgba(45, 212, 191, 0.45);
      pointer-events: auto; opacity: 0; transform: translateY(4px); transition: opacity 0.14s ease, transform 0.14s ease;
    }
    .desc-popover.show { opacity: 1; transform: translateY(0); }
    .desc-popover-meta { font-size: 10px; color: #99F6E4; margin-bottom: 2px; font-weight: 700; }

    .toast-container {
      position: fixed; bottom: 16px; right: 16px; display: flex; flex-direction: column;
      align-items: flex-end; gap: 8px; z-index: 1100; pointer-events: none; max-width: calc(100vw - 32px);
    }
    .toast {
      pointer-events: auto; background: var(--navy-900); color: #FFFFFF; padding: 10px 14px;
      border-radius: 12px; font-size: 12.5px; font-weight: 600; box-shadow: 0 10px 22px rgba(7, 20, 38, 0.25);
      border-left: 4px solid var(--teal-500); opacity: 0; transform: translateY(10px); transition: opacity 0.2s, transform 0.2s;
    }
    .toast.show { opacity: 1; transform: translateY(0); }
    .toast.warn { background: #B45309; border-left-color: #FDE68A; }
    .toast.error { background: var(--rose-700); border-left-color: #FDA4AF; }

    @media (max-width: 960px) {
      .dash-grid-4, .summary-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .diag-grid-2 { grid-template-columns: 1fr; }
      .insight-strip { grid-template-columns: 1fr; }
    }
    @media (max-width: 720px) {
      .switcher-tabs { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    @media (max-width: 600px) {
      .hero-inner { padding: 11px 12px; }
      .brand-title-line h1 { font-size: 15.5px; }
      .header-controls, .user-input-wrap, .period-controls { width: 100%; }
      .period-controls .hero-select:first-child { flex: 1 1 auto; }
      .switcher-shell, .utility-strip, .dashboard-shell { padding-left: 10px; padding-right: 10px; }
      .switcher-tab { font-size: 11px; padding: 0 4px; gap: 3px; }
      .switcher-tab svg { display: none; }
      .main-wrap { padding: 10px 10px 24px; }
      .summary-grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .summary-grid-3 .summary-card:last-child { grid-column: span 2; }
      .summary-value { font-size: 15px; }
      .tools-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .tools-grid .btn-delete-all-wrap { margin-left: 0; grid-column: span 2; }
      .tools-grid .btn-delete-all-wrap .btn { width: 100%; }
      .toast-container { left: 12px; right: 12px; align-items: stretch; }
    }
    @media print {
      @page { size: A4 portrait; margin: 12mm; }
      body { background: #FFFFFF; }
      .switcher-shell, .utility-strip, .topbar-actions, .table-bottom-bar, .bottom-tools-panel,
      .toast-container, .modal-backdrop, .save-pill, .btn-today, .row-pm-stack, .perf-pm-stack, .mini-row-actions { display: none !important; }
      .table-scroll { overflow: visible; }
      table { min-width: 100% !important; }
    }
  </style>${renderHead($$result)}</head><body><!-- 1. HEADER TERPADU --><header class="hero-header" id="heroHeader"><div class="hero-inner"><div class="brand-row"><div class="brand-icon" id="brandIconBox" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5"></path></svg></div><div class="brand-text"><div class="brand-title-line"><h1 id="appMainTitle">DINARBABY FINANCE</h1><span class="save-pill" id="saveStatusBadge" aria-live="polite"><span class="status-dot" id="saveStatusDot"></span><span id="saveStatusText">Tersimpan</span></span></div><p class="brand-subtitle" id="appMainSubtitle">Pembukuan, Performa, Keuangan &amp; Manajemen Orderan</p></div></div><div class="header-controls"><div class="user-input-wrap"><span class="user-input-icon" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></span><input type="text" id="globalUserName" class="user-input" value="Dinarbaby" placeholder="Nama Anda..." aria-label="Nama Pengguna"></div><div class="period-controls"><select id="globalMonthFilter" class="hero-select" aria-label="Filter Bulan"></select><select id="globalYearFilter" class="hero-select" aria-label="Filter Tahun"></select><button type="button" id="btnGlobalToday" class="btn-today" title="Kembali ke bulan ini"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>Bulan Ini</button></div></div></div></header><!-- 2. NAVIGASI 6 HALAMAN + TOMBOL GESER < > --><nav class="switcher-shell" aria-label="Navigasi Enam Halaman"><div class="switcher-bar"><button type="button" id="btnSlidePrev" class="slide-arrow-btn" title="Geser ke halaman sebelumnya" aria-label="Geser ke kiri">&lsaquo;</button><div class="switcher-tabs" role="tablist"><button type="button" role="tab" id="tabPerforma" class="switcher-tab active" aria-selected="true" aria-controls="viewPerforma"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5"></path></svg>Performa</button><button type="button" role="tab" id="tabPencairan" class="switcher-tab" aria-selected="false" aria-controls="viewPencairan"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>Pencairan</button><button type="button" role="tab" id="tabPengeluaran" class="switcher-tab" aria-selected="false" aria-controls="viewPengeluaran"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path><rect x="9" y="3" width="6" height="4" rx="1"></rect></svg>Pengeluaran</button><button type="button" role="tab" id="tabDiagram" class="switcher-tab" aria-selected="false" aria-controls="viewDiagram"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>Diagram</button><button type="button" role="tab" id="tabBukuKas" class="switcher-tab" aria-selected="false" aria-controls="viewBukuKas"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>Buku Kas</button><button type="button" role="tab" id="tabOrderan" class="switcher-tab" aria-selected="false" aria-controls="viewOrderan"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>Orderan</button></div><button type="button" id="btnSlideNext" class="slide-arrow-btn" title="Geser ke halaman berikutnya" aria-label="Geser ke kanan">&rsaquo;</button></div></nav><!-- 2B. UTILITY STRIP: DASHBOARD UTAMA, PUSAT LAPORAN, KEAMANAN DATA & BACKUP --><div class="utility-strip"><div class="utility-left"><button type="button" id="btnToggleDashboard" class="dash-pill-btn" aria-expanded="false" aria-controls="dashboardShell"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="9" rx="1"></rect><rect x="14" y="3" width="7" height="5" rx="1"></rect><rect x="14" y="12" width="7" height="9" rx="1"></rect><rect x="3" y="16" width="7" height="5" rx="1"></rect></svg><span>Dashboard Utama</span><svg class="chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"></polyline></svg></button><button type="button" id="btnOpenReports" class="dash-pill-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg><span>Pusat Laporan</span></button></div><div class="utility-right"><button type="button" id="btnOpenDataCenter" class="dash-pill-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg><span>Backup, Impor &amp; Keamanan</span></button></div></div><!-- 2C. DASHBOARD UTAMA (RINGKASAN TERPISAH ANTI PENGHITUNGAN GANDA + GRAFIK USAHA) --><section id="dashboardShell" class="dashboard-shell hidden" aria-label="Dashboard Utama"><div class="dashboard-card"><div class="dash-header"><div><h2 class="dash-title">Dashboard Utama Usaha — <span id="dashPeriodTitle">November 2026</span></h2><p class="dash-sub">Ringkasan lintas modul dengan pemisahan sumber kas agar tidak terjadi penghitungan ganda.</p></div><div class="dash-filters"><select id="dashScopeSelect" class="filter-select" aria-label="Filter Periode Dashboard"><option value="month">Bulan Aktif</option><option value="year">Tahun Aktif</option><option value="all">Semua Periode</option></select><select id="dashChartMode" class="filter-select" aria-label="Mode Grafik Dashboard"><option value="monthly">Grafik Bulanan (12 Bln)</option><option value="yearly">Grafik Tahunan</option></select></div></div><div class="dash-grid-4"><div class="summary-card teal"><div class="summary-info"><div class="summary-label">Total Komisi (Performa)</div><div class="summary-value tabular-nums" id="dashKomisi">Rp 0</div><div class="summary-sub" id="dashKomisiSub">0 klik • 0 pesanan</div></div></div><div class="summary-card sky"><div class="summary-info"><div class="summary-label">Total Pencairan</div><div class="summary-value tabular-nums" id="dashPencairan">Rp 0</div><div class="summary-sub">Kredit dicairkan dari sheet Pencairan</div></div></div><div class="summary-card rose"><div class="summary-info"><div class="summary-label">Total Pengeluaran</div><div class="summary-value tabular-nums" id="dashPengeluaran">Rp 0</div><div class="summary-sub" id="dashModalKelSub">Termasuk Modal: Rp 0</div></div></div><div class="summary-card navy"><div class="summary-info"><div class="summary-label">Saldo Akhir (Per Sumber)</div><div class="saldo-split-list tabular-nums"><div class="saldo-split-row"><span>Pencairan:</span><strong id="dashSaldoCair">Rp 0</strong></div><div class="saldo-split-row"><span>Pengeluaran:</span><strong id="dashSaldoKel">Rp 0</strong></div><div class="saldo-split-row"><span>Buku Kas:</span><strong id="dashSaldoKas">Rp 0</strong></div></div></div></div><div class="summary-card orange"><div class="summary-info"><div class="summary-label">Total Orderan (Aktif)</div><div class="summary-value tabular-nums" id="dashOrdCount">0 Order</div><div class="summary-sub" id="dashOrdSub">0 selesai • 0 batal</div></div></div><div class="summary-card orange"><div class="summary-info"><div class="summary-label">Total Penjualan Orderan</div><div class="summary-value tabular-nums" id="dashOrdSales">Rp 0</div><div class="summary-sub">Tidak menghitung order dibatalkan</div></div></div><div class="summary-card purple"><div class="summary-info"><div class="summary-label">Total Modal Orderan</div><div class="summary-value tabular-nums" id="dashOrdModal">Rp 0</div><div class="summary-sub">HPP / modal produk orderan</div></div></div><div class="summary-card emerald"><div class="summary-info"><div class="summary-label">Total Keuntungan Orderan</div><div class="summary-value tabular-nums" id="dashOrdProfit">Rp 0</div><div class="summary-sub" id="dashOrdMargin">Margin rata-rata: 0%</div></div></div></div><div class="dash-notice"><strong>Catatan Akuntansi:</strong> Saldo <em>Pencairan</em>, <em>Pengeluaran</em>, dan <em>Buku Kas</em> ditampilkan terpisah karena Pencairan tersinkron otomatis ke Debit Pengeluaran sedangkan Buku Kas berdiri independen — sehingga tidak dijumlahkan sembarangan. Gabungan pendapatan kotor lintas kanal (Komisi Performa + Penjualan Orderan aktif): <strong id="dashGrossCombined" class="tabular-nums">Rp 0</strong>.</div><div><div class="diagram-header" style="margin-bottom:6px;"><h3 class="diagram-title" id="dashChartHeading">Perkembangan Usaha Bulanan</h3></div><div class="chart-svg-wrap" id="dashChartSvg"></div><div class="diagram-legend"><span class="legend-item"><span class="swatch" style="background:#0D9488;"></span> Komisi Performa</span><span class="legend-item"><span class="swatch" style="background:#0284C7;"></span> Pencairan</span><span class="legend-item"><span class="swatch" style="background:#E11D48;"></span> Pengeluaran</span><span class="legend-item"><span class="swatch" style="background:#EA580C;"></span> Penjualan Orderan</span><span class="legend-item"><span class="swatch" style="background:#059669;"></span> Keuntungan Orderan</span></div></div></div></section><!-- 3. KONTEN UTAMA 6 HALAMAN --><div class="main-wrap" id="swipeContainer"><!-- ===================================================================
         HALAMAN 1: PERFORMA (NAVY & TEAL) — FITUR LAMA DIPERTAHANKAN 100%
         =================================================================== --><div id="viewPerforma" class="module-view" role="tabpanel" aria-labelledby="tabPerforma"><section aria-label="Ringkasan Performa"><div class="section-topbar"><div class="period-heading-group"><span class="accent-bar" aria-hidden="true"></span><h2 class="period-heading" id="perfPeriodLabel">November 2026</h2><span class="count-pill" id="perfCountBadge">0 baris</span></div><div class="topbar-actions"><button type="button" class="btn btn-sm btn-teal" id="perfQuickInputBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Input</button><button type="button" class="btn btn-sm btn-toggle" id="perfToggleSummaryBtn" aria-expanded="false" aria-controls="perfSummaryPanel"><svg id="perfToggleSummaryIcon" class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="6 9 12 15 18 9"></polyline></svg><span id="perfToggleSummaryText">Ringkasan</span></button></div></div><div id="perfSummaryPanel" class="summary-grid-3 hidden"><div class="summary-card navy"><div class="summary-info"><div class="summary-label">Total Klik</div><div class="summary-value tabular-nums" id="perfTotalKlik">0</div></div></div><div class="summary-card sky"><div class="summary-info"><div class="summary-label">Total Pesanan</div><div class="summary-value tabular-nums" id="perfTotalPesanan">0</div></div></div><div class="summary-card teal"><div class="summary-info"><div class="summary-label">Total Komisi</div><div class="summary-value tabular-nums" id="perfTotalKomisi">Rp 0</div></div></div></div></section><section class="table-card"><div class="table-scroll"><table class="perf-table"><thead><tr><th style="width:176px;"><div style="display:flex; align-items:center; gap:6px;"><div class="perf-pm-stack"><button type="button" class="perf-pm-btn add" id="perfAddTopBtn" title="Tambah baris di bagian atas" aria-label="Tambah baris di atas">+</button></div><button type="button" class="th-sort-btn" id="perfSortDateBtn" title="Urutkan tanggal"><span>Tanggal</span><span class="th-sort-arrow" id="perfSortIcon">&uarr;</span></button></div></th><th style="width:96px; text-align:right;">Klik</th><th style="width:88px; text-align:right;">Pesanan</th><th style="width:158px; text-align:right;">Komisi (Rp)</th><th style="width:190px;">Catatan</th></tr></thead><tbody id="perfTableBody"></tbody><tfoot><tr><td style="text-transform:uppercase; color:#475569;">Total</td><td style="text-align:right;" class="tabular-nums" id="perfFootKlik">0</td><td style="text-align:right;" class="tabular-nums" id="perfFootPesanan">0</td><td style="text-align:right; color:#0F766E;" class="tabular-nums" id="perfFootKomisi">Rp 0</td><td style="font-size:11px; font-weight:400; color:#94A3B8;">vs H-1</td></tr></tfoot></table></div><div class="table-bottom-bar"><span class="bottom-hint">Gunakan tombol + / &minus; di kiri setiap baris &bull; Tersimpan otomatis</span><button type="button" class="btn btn-sm btn-toggle" id="perfToggleToolsBtn" aria-expanded="false" aria-controls="perfToolsPanel"><svg id="perfToggleToolsIcon" class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="6 9 12 15 18 9"></polyline></svg><span id="perfToggleToolsText">Fitur &amp; Ekspor</span></button></div><div id="perfToolsPanel" class="bottom-tools-panel hidden"><div class="tools-grid"><button type="button" class="btn btn-excel" id="perfExportExcelBtn">Excel</button><button type="button" class="btn btn-pdf" id="perfExportPdfBtn">PDF</button><button type="button" class="btn btn-print" id="perfPrintBtn">Cetak</button><button type="button" class="btn btn-sky" id="perfToggleFilterBtn" aria-expanded="false" aria-controls="perfFilterDrawer">Filter</button><button type="button" class="btn btn-white" id="perfBackupBtn">Backup JSON</button><button type="button" class="btn btn-white" id="perfRestoreBtn">Restore JSON</button><input type="file" id="perfRestoreFileInput" accept=".json,application/json" class="sr-only"><div class="btn-delete-all-wrap"><button type="button" class="btn btn-danger" id="perfDeleteAllBtn">Hapus Semua</button></div></div><div id="perfFilterDrawer" class="filter-drawer hidden"><div class="search-box-wrap"><input type="text" id="perfSearchInput" class="search-box-input" placeholder="Filter tanggal (19/Nov/26) atau status..." autocomplete="off"><button type="button" id="perfClearSearchBtn" class="clear-search-btn hidden" aria-label="Reset filter">&times;</button></div><select id="perfTrendFilter" class="filter-select" aria-label="Filter performa"><option value="all">Semua Performa</option><option value="up">Performa / Pesanan Naik</option><option value="down">Performa / Klik Turun</option><option value="flat">Stabil / Data Awal</option></select></div></div></section></div><!-- ===================================================================
         HALAMAN 2: PENCAIRAN (BIRU & HIJAU) — FITUR LAMA DIPERTAHANKAN 100%
         =================================================================== --><div id="viewPencairan" class="module-view hidden" role="tabpanel" aria-labelledby="tabPencairan"><section aria-label="Ringkasan Pembukuan Pencairan"><div class="section-topbar"><div class="period-heading-group"><span class="accent-bar" aria-hidden="true"></span><h2 class="period-heading" id="cairPeriodLabel">November 2026</h2><span class="count-pill" id="cairCountBadge">0 transaksi</span></div><div class="topbar-actions"><button type="button" class="btn btn-sm btn-teal" id="cairQuickInputBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Input</button><button type="button" class="btn btn-sm btn-toggle" id="cairToggleSummaryBtn" aria-expanded="false" aria-controls="cairSummaryPanel"><svg id="cairToggleSummaryIcon" class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="6 9 12 15 18 9"></polyline></svg><span id="cairToggleSummaryText">Munculkan Ringkasan</span></button></div></div><div id="cairSummaryPanel" class="summary-grid-4 hidden"><div class="summary-card sky"><div class="summary-info"><div class="summary-label">Total Debit (D)</div><div class="summary-value tabular-nums" id="cairSummaryDebit">Rp0</div></div></div><div class="summary-card rose"><div class="summary-info"><div class="summary-label">Total Kredit (K)</div><div class="summary-value tabular-nums" id="cairSummaryKredit">Rp0</div></div></div><div class="summary-card navy"><div class="summary-info"><div class="summary-label">Jumlah Transaksi</div><div class="summary-value tabular-nums" id="cairSummaryCount">0 Transaksi</div></div></div><div class="summary-card emerald"><div class="summary-info"><div class="summary-label">Sisa Saldo</div><div class="summary-value tabular-nums" id="cairSummarySaldo">Rp0</div></div></div></div></section><section class="table-card"><div class="table-scroll"><table class="ledger-table"><thead><tr><th class="col-tanggal"><button type="button" class="th-sort-btn" id="cairSortHeaderBtn" title="Klik untuk mengurutkan tanggal"><span>Tanggal</span><span class="th-sort-arrow" id="cairSortHeaderArrow">&uarr;</span></button></th><th class="col-keterangan">Keterangan</th><th class="col-debit">D (Debit)</th><th class="col-kredit">K (Kredit)</th><th class="col-saldo">S (Saldo)</th></tr></thead><tbody id="cairTableBody"></tbody><tfoot><tr class="row-sisa-saldo"><td colspan="2" style="text-align:left; padding-left:10px;">SISA SALDO</td><td class="col-debit tabular-nums" id="cairFooterDebit">Rp0</td><td class="col-kredit tabular-nums" id="cairFooterKredit">Rp0</td><td class="col-saldo tabular-nums" id="cairFooterSaldo">Rp0</td></tr></tfoot></table></div><div class="table-bottom-bar"><span class="bottom-hint" id="cairSelectionHint">Tombol + / &minus; di kiri setiap baris &bull; Saldo Awal otomatis dari Komisi Performa</span><button type="button" class="btn btn-sm btn-toggle" id="cairToggleToolsBtn" aria-expanded="false" aria-controls="cairToolsPanel"><svg id="cairToggleToolsIcon" class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="6 9 12 15 18 9"></polyline></svg><span id="cairToggleToolsText">Munculkan Fitur &amp; Ekspor</span></button></div><div id="cairToolsPanel" class="bottom-tools-panel hidden"><div class="tools-grid"><button type="button" class="btn btn-excel" id="cairExportExcelBtn">EXCEL</button><button type="button" class="btn btn-pdf" id="cairExportPdfBtn">PDF</button><button type="button" class="btn btn-print" id="cairPrintBtn">Cetak</button><button type="button" class="btn btn-sky" id="cairToggleFilterBtn" aria-expanded="false" aria-controls="cairFilterDrawer"><span id="cairToggleFilterText">Filter &amp; Cari</span></button><button type="button" class="btn btn-white" id="cairSortDateBtn"><span id="cairSortLabel">Urutkan Tanggal &uarr;</span></button><button type="button" class="btn btn-white" id="cairBackupBtn">Backup JSON</button><button type="button" class="btn btn-white" id="cairRestoreBtn">Restore JSON</button><input type="file" id="cairRestoreFileInput" accept=".json,application/json" class="sr-only"><div class="btn-delete-all-wrap"><button type="button" class="btn btn-danger" id="cairDeleteAllBtn">HAPUS SEMUA</button></div></div><div id="cairFilterDrawer" class="filter-drawer hidden"><div class="search-box-wrap"><input type="text" id="cairSearchInput" class="search-box-input" placeholder="Cari keterangan transaksi atau tanggal..." autocomplete="off"><button type="button" id="cairClearSearchBtn" class="clear-search-btn hidden" aria-label="Bersihkan pencarian">&times;</button></div><select id="cairTypeFilter" class="filter-select" aria-label="Filter jenis transaksi"><option value="all">Semua Transaksi</option><option value="debit">Hanya Debit (D)</option><option value="kredit">Hanya Kredit (K)</option></select></div><div class="legend-strip"><span class="legend-item"><span class="swatch" style="background:#E9ECEF;"></span> Saldo Awal (Komisi)</span><span class="legend-item"><span class="swatch" style="background:#E3F2E8;"></span> Pendapatan</span><span class="legend-item"><span class="swatch" style="background:#E4F0FA;"></span> Transaksi Debit</span><span class="legend-item"><span class="swatch" style="background:#FCE8EA;"></span> Transaksi Kredit</span></div></div></section></div><!-- ===================================================================
         HALAMAN 3: PENGELUARAN (BIRU PASTEL) — FITUR LAMA DIPERTAHANKAN 100%
         =================================================================== --><div id="viewPengeluaran" class="module-view hidden" role="tabpanel" aria-labelledby="tabPengeluaran"><section aria-label="Ringkasan Rincian Pengeluaran"><div class="section-topbar"><div class="period-heading-group"><span class="accent-bar" aria-hidden="true"></span><h2 class="period-heading" id="kelPeriodLabel">November 2026</h2><span class="count-pill" id="kelCountBadge">0 transaksi</span></div><div class="topbar-actions"><button type="button" class="btn btn-sm btn-pastel-input" id="kelQuickInputBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Input</button><button type="button" class="btn btn-sm btn-toggle" id="kelToggleSummaryBtn" aria-expanded="false" aria-controls="kelSummaryPanel"><svg id="kelToggleSummaryIcon" class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="6 9 12 15 18 9"></polyline></svg><span id="kelToggleSummaryText">Munculkan Ringkasan</span></button></div></div><div id="kelSummaryPanel" class="summary-grid-4 hidden"><div class="summary-card sky"><div class="summary-info"><div class="summary-label">Total Debit (D)</div><div class="summary-value tabular-nums" id="kelSummaryDebit">Rp0</div></div></div><div class="summary-card rose"><div class="summary-info"><div class="summary-label">Total Pengeluaran (K)</div><div class="summary-value tabular-nums" id="kelSummaryKredit">Rp0</div></div></div><div class="summary-card navy"><div class="summary-info"><div class="summary-label">Jumlah Transaksi</div><div class="summary-value tabular-nums" id="kelSummaryCount">0 Transaksi</div></div></div><div class="summary-card pastel-balance"><div class="summary-info"><div class="summary-label">Sisa Saldo</div><div class="summary-value tabular-nums" id="kelSummarySaldo">Rp0</div></div></div></div></section><section class="table-card"><div class="table-scroll"><table class="ledger-table"><thead><tr><th class="col-tanggal"><button type="button" class="th-sort-btn" id="kelSortHeaderBtn" title="Klik untuk mengurutkan tanggal"><span>Tanggal</span><span class="th-sort-arrow" id="kelSortHeaderArrow">&uarr;</span></button></th><th class="col-keterangan">Keterangan</th><th class="col-debit">D (Debit)</th><th class="col-kredit">K (Kredit)</th><th class="col-saldo">S (Saldo)</th></tr></thead><tbody id="kelTableBody"></tbody><tfoot><tr class="row-sisa-saldo"><td colspan="2" style="text-align:left; padding-left:10px;">SISA SALDO</td><td class="col-debit tabular-nums" id="kelFooterDebit">Rp0</td><td class="col-kredit tabular-nums" id="kelFooterKredit">Rp0</td><td class="col-saldo tabular-nums" id="kelFooterSaldo">Rp0</td></tr></tfoot></table></div><div class="table-bottom-bar"><span class="bottom-hint">Tombol + / &minus; di kiri setiap baris &bull; Pencairan tersinkron otomatis tanpa duplikasi</span><button type="button" class="btn btn-sm btn-toggle" id="kelToggleToolsBtn" aria-expanded="false" aria-controls="kelToolsPanel"><svg id="kelToggleToolsIcon" class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="6 9 12 15 18 9"></polyline></svg><span id="kelToggleToolsText">Munculkan Fitur &amp; Ekspor</span></button></div><div id="kelToolsPanel" class="bottom-tools-panel hidden"><div class="tools-grid"><button type="button" class="btn btn-excel" id="kelExportExcelBtn">EXCEL</button><button type="button" class="btn btn-pdf" id="kelExportPdfBtn">PDF</button><button type="button" class="btn btn-print" id="kelPrintBtn">Cetak</button><button type="button" class="btn btn-sky" id="kelToggleFilterBtn" aria-expanded="false" aria-controls="kelFilterDrawer"><span id="kelToggleFilterText">Filter Pengeluaran</span></button><button type="button" class="btn btn-white" id="kelSortDateBtn"><span id="kelSortLabel">Urutkan Tanggal &uarr;</span></button><button type="button" class="btn btn-white" id="kelBackupBtn">Backup JSON</button><button type="button" class="btn btn-white" id="kelRestoreBtn">Restore JSON</button><input type="file" id="kelRestoreFileInput" accept=".json,application/json" class="sr-only"><div class="btn-delete-all-wrap"><button type="button" class="btn btn-danger" id="kelDeleteAllBtn">HAPUS SEMUA</button></div></div><div id="kelFilterDrawer" class="filter-drawer hidden"><div class="search-box-wrap"><input type="text" id="kelSearchInput" class="search-box-input" placeholder="Cari keterangan pengeluaran atau tanggal..." autocomplete="off"><button type="button" id="kelClearSearchBtn" class="clear-search-btn hidden" aria-label="Bersihkan pencarian">&times;</button></div><select id="kelTypeFilter" class="filter-select" aria-label="Filter jenis transaksi pengeluaran"><option value="all">Semua Transaksi</option><option value="kredit">Hanya Pengeluaran (Kredit)</option><option value="modal">Khusus Modal (Pink)</option><option value="debit">Hanya Dana Masuk / Pencairan (Debit)</option></select></div><div class="legend-strip"><span class="legend-item"><span class="swatch" style="background:#EDF4FA;"></span> Saldo Awal</span><span class="legend-item"><span class="swatch" style="background:#E2F1FA;"></span> Anggaran / Dana</span><span class="legend-item"><span class="swatch" style="background:#DDEEFF;"></span> Dana Masuk / Pencairan</span><span class="legend-item"><span class="swatch" style="background:#FDEEEF;"></span> Pengeluaran (Merah)</span><span class="legend-item"><span class="swatch" style="background:#FFC6E2; border-color:#EC4899;"></span> Khusus Modal (Pink)</span></div></div></section></div><!-- ===================================================================
         HALAMAN 4: DIAGRAM (PUTIH & NAVY) — LAMA + 8 GRAFIK LENGKAP
         =================================================================== --><div id="viewDiagram" class="module-view hidden" role="tabpanel" aria-labelledby="tabDiagram"><section aria-label="Diagram Keuangan Lengkap"><div class="section-topbar"><div class="period-heading-group"><span class="accent-bar" style="background:var(--navy-900);" aria-hidden="true"></span><h2 class="period-heading" id="diagPeriodLabel">Diagram &amp; Analitik — November 2026</h2></div><div class="topbar-actions"><button type="button" class="btn btn-sm btn-excel" id="diagExportExcelBtn">Excel</button><button type="button" class="btn btn-sm btn-pdf" id="diagExportPdfBtn">PDF</button><button type="button" class="btn btn-sm btn-print" id="diagPrintBtn">Cetak</button><button type="button" class="btn btn-sm btn-white" id="diagBackupBtn">Backup JSON</button><button type="button" class="btn btn-sm btn-white" id="diagRestoreBtn">Restore JSON</button></div></div><div class="summary-grid-3"><div class="summary-card teal"><div class="summary-info"><div class="summary-label" id="diagCurMonthLbl">Komisi Bulan Ini</div><div class="summary-value tabular-nums" id="diagCurKomisi">Rp 0</div></div></div><div class="summary-card sky"><div class="summary-info"><div class="summary-label" id="diagPrevMonthLbl">Komisi Bulan Sebelumnya</div><div class="summary-value tabular-nums" id="diagPrevKomisi">Rp 0</div></div></div><div class="summary-card navy"><div class="summary-info"><div class="summary-label">Selisih vs Bulan Sebelumnya</div><div class="summary-value tabular-nums" id="diagDiffKomisi">Rp 0</div><div style="margin-top:4px;" id="diagDiffBadgeWrap"></div></div></div></div></section><!-- Grafik Lama: Perbandingan Komisi 6 Bulan (Dipertahankan) --><section class="diagram-card"><div class="diagram-header"><div><h3 class="diagram-title">1. Grafik Performa — Pendapatan Komisi (6 Bulan Terakhir)</h3><p class="diagram-sub">Data asli dari sheet Performa hingga periode yang dipilih</p></div></div><div class="chart-svg-wrap" id="diagSvgContainer"></div><div class="diagram-legend"><span class="legend-item"><span class="swatch" style="background:#0D9488;"></span> Bulan Dipilih</span><span class="legend-item"><span class="swatch" style="background:#5B8FB9;"></span> Bulan Sebelumnya</span><span class="legend-item"><span class="swatch" style="background:#BFD7EA;"></span> Bulan Lainnya</span></div></section><!-- Grafik Baru: Pemilihan Grafik Spesifik (Pencairan, Pengeluaran, Penjualan, Modal, Keuntungan) --><section class="diagram-card"><div class="diagram-header"><div><h3 class="diagram-title" id="diagMetricTitle">2. Grafik Pencairan Bulanan</h3><p class="diagram-sub" id="diagMetricSub">Pilih metrik keuangan untuk melihat tren 6 bulan terakhir</p></div><div class="diag-pills" id="diagMetricPills"><button type="button" class="diag-pill active" data-dmetric="pencairan">Pencairan</button><button type="button" class="diag-pill" data-dmetric="pengeluaran">Pengeluaran</button><button type="button" class="diag-pill" data-dmetric="penjualan">Penjualan Orderan</button><button type="button" class="diag-pill" data-dmetric="modal">Modal</button><button type="button" class="diag-pill" data-dmetric="keuntungan">Keuntungan</button></div></div><div class="chart-svg-wrap" id="diagMetricSvg"></div></section><!-- Grafik Perbandingan Bulanan (12 Bulan) & Grafik Tahunan --><div class="diag-grid-2"><section class="diagram-card"><div class="diagram-header"><div><h3 class="diagram-title" id="diagMonthlyCompTitle">3. Perbandingan Bulanan (Tahun 2026)</h3><p class="diagram-sub">Komisi vs Pencairan vs Pengeluaran vs Keuntungan Orderan</p></div></div><div class="chart-svg-wrap" id="diagMonthlyCompSvg"></div><div class="diagram-legend"><span class="legend-item"><span class="swatch" style="background:#0D9488;"></span> Komisi</span><span class="legend-item"><span class="swatch" style="background:#0284C7;"></span> Pencairan</span><span class="legend-item"><span class="swatch" style="background:#E11D48;"></span> Pengeluaran</span><span class="legend-item"><span class="swatch" style="background:#EA580C;"></span> Keuntungan</span></div></section><section class="diagram-card"><div class="diagram-header"><div><h3 class="diagram-title">4. Grafik Perbandingan Tahunan</h3><p class="diagram-sub">Total tahunan lintas semua tahun yang tercatat</p></div></div><div class="chart-svg-wrap" id="diagYearlySvg"></div><div class="diagram-legend"><span class="legend-item"><span class="swatch" style="background:#0B1F3A;"></span> Komisi</span><span class="legend-item"><span class="swatch" style="background:#059669;"></span> Penjualan Orderan</span><span class="legend-item"><span class="swatch" style="background:#EA580C;"></span> Keuntungan Orderan</span><span class="legend-item"><span class="swatch" style="background:#E11D48;"></span> Pengeluaran</span></div></section></div><!-- Tabel Rekap 6 Bulan (Dipertahankan & Diperkaya) --><section class="table-card"><div class="table-scroll"><table class="diag-table"><thead><tr><th>Periode Bulan</th><th style="text-align:right;">Total Klik</th><th style="text-align:right;">Pesanan</th><th style="text-align:right;">Komisi Performa</th><th style="text-align:right;">Pencairan</th><th style="text-align:right;">Pengeluaran</th><th style="text-align:right;">Keuntungan Order</th><th style="text-align:center;">Status MoM</th></tr></thead><tbody id="diagTableBody"></tbody></table></div></section></div><!-- ===================================================================
         HALAMAN 5: BUKU KAS (LAVENDER & UNGU) — HALAMAN BARU
         =================================================================== --><div id="viewBukuKas" class="module-view hidden" role="tabpanel" aria-labelledby="tabBukuKas"><section aria-label="Ringkasan Buku Kas"><div class="section-topbar"><div class="period-heading-group"><span class="accent-bar" aria-hidden="true"></span><h2 class="period-heading" id="kasPeriodLabel">Buku Kas — November 2026</h2><span class="count-pill" id="kasCountBadge">0 transaksi</span></div><div class="topbar-actions"><button type="button" class="btn btn-sm btn-purple" id="kasQuickInputBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Input Kas</button><button type="button" class="btn btn-sm btn-toggle" id="kasToggleRecapBtn" aria-expanded="false" aria-controls="kasRecapPanel"><span>Rekap Bulanan &amp; Tahunan</span></button></div></div><div class="summary-grid-4"><div class="summary-card purple"><div class="summary-info"><div class="summary-label">Saldo Awal</div><div class="summary-value tabular-nums" id="kasSummarySa">Rp 0</div></div></div><div class="summary-card sky"><div class="summary-info"><div class="summary-label">Total Debet</div><div class="summary-value tabular-nums" id="kasSummaryDebet">Rp 0</div></div></div><div class="summary-card rose"><div class="summary-info"><div class="summary-label">Total Kredit</div><div class="summary-value tabular-nums" id="kasSummaryKredit">Rp 0</div></div></div><div class="summary-card purple" style="background:#EDE9FE; border-color:#A78BFA;"><div class="summary-info"><div class="summary-label">Saldo Akhir</div><div class="summary-value tabular-nums" id="kasSummaryAkhir">Rp 0</div></div></div></div></section><!-- Rekap Bulanan & Tahunan Buku Kas --><section id="kasRecapPanel" class="diagram-card hidden" style="border-color:#DDD6FE;"><div class="diagram-header"><div><h3 class="diagram-title" style="color:#4C1D95;">Rekap Buku Kas Bulanan &amp; Tahunan (<span id="kasRecapYearLabel">2026</span>)</h3><p class="diagram-sub">Penyimpanan Buku Kas independen (tidak mengubah Pencairan maupun Pengeluaran)</p></div></div><div class="table-scroll"><table class="diag-table"><thead><tr style="background:#5B21B6;"><th style="background:#5B21B6;">Bulan</th><th style="background:#5B21B6; text-align:right;">Saldo Awal</th><th style="background:#5B21B6; text-align:right;">Total Debet</th><th style="background:#5B21B6; text-align:right;">Total Kredit</th><th style="background:#5B21B6; text-align:right;">Saldo Akhir</th></tr></thead><tbody id="kasRecapBody"></tbody></table></div></section><section class="table-card"><div class="table-scroll"><table class="kas-table"><thead><tr><th style="width:210px;">Nama</th><th style="width:auto;">Keterangan</th><th style="width:136px; text-align:right;">Debet</th><th style="width:136px; text-align:right;">Kredit</th><th style="width:146px; text-align:right;">Saldo</th></tr></thead><tbody id="kasTableBody"></tbody><tfoot><tr><td colspan="2" style="text-align:left;">TOTAL / SALDO AKHIR</td><td style="text-align:right;" class="tabular-nums" id="kasFootDebet">Rp 0</td><td style="text-align:right;" class="tabular-nums" id="kasFootKredit">Rp 0</td><td style="text-align:right;" class="tabular-nums" id="kasFootSaldo">Rp 0</td></tr></tfoot></table></div><div class="table-bottom-bar"><span class="bottom-hint">Tombol + / &minus; di kiri setiap baris &bull; Rumus: Saldo = Saldo Sebelumnya + Debet &minus; Kredit</span><button type="button" class="btn btn-sm btn-toggle" id="kasToggleToolsBtn" aria-expanded="false" aria-controls="kasToolsPanel"><svg id="kasToggleToolsIcon" class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="6 9 12 15 18 9"></polyline></svg><span id="kasToggleToolsText">Fitur &amp; Ekspor</span></button></div><div id="kasToolsPanel" class="bottom-tools-panel hidden"><div class="tools-grid"><button type="button" class="btn btn-excel" id="kasExportExcelBtn">Excel</button><button type="button" class="btn btn-pdf" id="kasExportPdfBtn">PDF</button><button type="button" class="btn btn-print" id="kasPrintBtn">Cetak</button><button type="button" class="btn btn-sky" id="kasToggleFilterBtn" aria-expanded="false" aria-controls="kasFilterDrawer">Filter &amp; Urutkan</button><button type="button" class="btn btn-white" id="kasBackupBtn">Backup JSON</button><button type="button" class="btn btn-white" id="kasRestoreBtn">Restore JSON</button><input type="file" id="kasRestoreFileInput" accept=".json,application/json" class="sr-only"><div class="btn-delete-all-wrap"><button type="button" class="btn btn-danger" id="kasDeleteAllBtn">Hapus Semua</button></div></div><div id="kasFilterDrawer" class="filter-drawer hidden"><div class="search-box-wrap"><input type="text" id="kasSearchInput" class="search-box-input" placeholder="Cari nama atau keterangan di Buku Kas..." autocomplete="off"><button type="button" id="kasClearSearchBtn" class="clear-search-btn hidden" aria-label="Reset pencarian">&times;</button></div><select id="kasTypeFilter" class="filter-select" aria-label="Filter jenis Buku Kas"><option value="all">Semua Transaksi</option><option value="debet">Hanya Debet</option><option value="kredit">Hanya Kredit</option></select><select id="kasSortSelect" class="filter-select" aria-label="Urutkan Buku Kas"><option value="default">Urutan Input</option><option value="name_asc">Nama A-Z</option><option value="name_desc">Nama Z-A</option><option value="date_asc">Tanggal Terlama</option><option value="date_desc">Tanggal Terbaru</option></select></div></div></section></div><!-- ===================================================================
         HALAMAN 6: ORDERAN (PEACH, CREAM, & ORANYE) — HALAMAN BARU
         =================================================================== --><div id="viewOrderan" class="module-view hidden" role="tabpanel" aria-labelledby="tabOrderan"><section aria-label="Ringkasan Orderan"><div class="section-topbar"><div class="period-heading-group"><span class="accent-bar" aria-hidden="true"></span><h2 class="period-heading" id="ordPeriodLabel">Orderan — November 2026</h2><span class="count-pill" id="ordCountBadge">0 orderan</span></div><div class="topbar-actions"><button type="button" class="btn btn-sm btn-orange" id="ordQuickInputBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Input Orderan</button><button type="button" class="btn btn-sm btn-toggle" id="ordToggleCustomerBtn" aria-expanded="false" aria-controls="ordCustomerPanel"><span>Rekap Pelanggan &amp; Status</span></button></div></div><div class="summary-grid-4"><div class="summary-card orange"><div class="summary-info"><div class="summary-label">Total Orderan Aktif</div><div class="summary-value tabular-nums" id="ordSumCount">0</div><div class="summary-sub" id="ordSumStatusSub">0 selesai • 0 belum • 0 batal</div></div></div><div class="summary-card orange"><div class="summary-info"><div class="summary-label">Total Penjualan</div><div class="summary-value tabular-nums" id="ordSumSales">Rp 0</div><div class="summary-sub">Order dibatalkan tidak dihitung</div></div></div><div class="summary-card rose"><div class="summary-info"><div class="summary-label">Total Modal</div><div class="summary-value tabular-nums" id="ordSumModal">Rp 0</div><div class="summary-sub">Modal order aktif</div></div></div><div class="summary-card emerald"><div class="summary-info"><div class="summary-label">Total Keuntungan</div><div class="summary-value tabular-nums" id="ordSumProfit">Rp 0</div><div class="summary-sub" id="ordSumAvgProfit">Rata-rata: Rp 0 / order</div></div></div></div><div class="insight-strip" style="margin-top:10px;"><div class="insight-box"><strong>Keuntungan Terbesar:</strong> <span id="ordTopProfitText">Belum ada orderan aktif</span></div><div class="insight-box"><strong>Orderan Selesai:</strong> <span id="ordDoneSummaryText">0 order (Rp 0)</span></div><div class="insight-box"><strong>Belum Selesai:</strong> <span id="ordPendingSummaryText">0 order (Rp 0)</span></div></div></section><!-- Rekap Pelanggan & Laporan Status --><section id="ordCustomerPanel" class="diagram-card hidden" style="border-color:#FED7AA;"><div class="diagram-header"><div><h3 class="diagram-title" style="color:#9A3412;">Rekap Pelanggan (<span id="ordCustPeriodLbl">November 2026</span>)</h3><p class="diagram-sub">Hanya menghitung orderan aktif (status Dibatalkan dikecualikan)</p></div></div><div class="table-scroll"><table class="diag-table"><thead><tr><th style="background:#C2410C;">Nama Pelanggan</th><th style="background:#C2410C; text-align:right;">Jumlah Order</th><th style="background:#C2410C; text-align:right;">Total Belanja</th><th style="background:#C2410C; text-align:right;">Total Modal</th><th style="background:#C2410C; text-align:right;">Total Keuntungan</th></tr></thead><tbody id="ordCustBody"></tbody></table></div></section><section class="table-card"><div class="table-scroll"><table class="ord-table"><thead><tr><th style="width:154px;"><div style="display:flex; align-items:center; gap:5px;"><div class="perf-pm-stack"><button type="button" class="perf-pm-btn add" id="ordAddTopBtn" title="Tambah orderan baru di atas" aria-label="Tambah baris di atas">+</button></div><button type="button" class="th-sort-btn" id="ordSortDateBtn" title="Urutkan tanggal"><span>Tanggal</span><span class="th-sort-arrow" id="ordSortArrow">&uarr;</span></button></div></th><th style="width:168px;">Nama</th><th style="width:auto;">Orderan</th><th style="width:124px; text-align:right;">Total Belanja</th><th style="width:118px; text-align:right;">Modal</th><th style="width:128px; text-align:right;">Keuntungan</th></tr></thead><tbody id="ordTableBody"></tbody><tfoot><tr><td colspan="3" style="text-align:left;">TOTAL ORDERAN AKTIF (NON-BATAL)</td><td style="text-align:right;" class="tabular-nums" id="ordFootSales">Rp 0</td><td style="text-align:right;" class="tabular-nums" id="ordFootModal">Rp 0</td><td style="text-align:right;" class="tabular-nums" id="ordFootProfit">Rp 0</td></tr></tfoot></table></div><div class="table-bottom-bar"><span class="bottom-hint">Tombol + / &minus; di kiri setiap baris &bull; Rumus: Keuntungan = Total Belanja &minus; Modal</span><button type="button" class="btn btn-sm btn-toggle" id="ordToggleToolsBtn" aria-expanded="false" aria-controls="ordToolsPanel"><svg id="ordToggleToolsIcon" class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="6 9 12 15 18 9"></polyline></svg><span id="ordToggleToolsText">Fitur &amp; Ekspor</span></button></div><div id="ordToolsPanel" class="bottom-tools-panel hidden"><div class="tools-grid"><button type="button" class="btn btn-excel" id="ordExportExcelBtn">Excel</button><button type="button" class="btn btn-pdf" id="ordExportPdfBtn">PDF</button><button type="button" class="btn btn-print" id="ordPrintBtn">Cetak</button><button type="button" class="btn btn-sky" id="ordToggleFilterBtn" aria-expanded="false" aria-controls="ordFilterDrawer">Filter &amp; Cari</button><button type="button" class="btn btn-white" id="ordBackupBtn">Backup JSON</button><button type="button" class="btn btn-white" id="ordRestoreBtn">Restore JSON</button><input type="file" id="ordRestoreFileInput" accept=".json,application/json" class="sr-only"><div class="btn-delete-all-wrap"><button type="button" class="btn btn-danger" id="ordDeleteAllBtn">Hapus Semua</button></div></div><div id="ordFilterDrawer" class="filter-drawer hidden"><div class="search-box-wrap"><input type="text" id="ordSearchNameInput" class="search-box-input" placeholder="Cari nama pelanggan / nomor order..." autocomplete="off"><button type="button" id="ordClearNameBtn" class="clear-search-btn hidden" aria-label="Reset cari nama">&times;</button></div><div class="search-box-wrap"><input type="text" id="ordSearchProdInput" class="search-box-input" placeholder="Cari produk / rincian orderan / catatan..." autocomplete="off"><button type="button" id="ordClearProdBtn" class="clear-search-btn hidden" aria-label="Reset cari produk">&times;</button></div><select id="ordStatusFilter" class="filter-select" aria-label="Filter status orderan"><option value="all">Semua Status</option><option value="Baru">Baru</option><option value="Diproses">Diproses</option><option value="Dikirim">Dikirim</option><option value="Selesai">Selesai</option><option value="Dibatalkan">Dibatalkan</option><option value="belum_selesai">Belum Selesai (Baru/Proses/Kirim)</option></select></div></div></section></div></div><!-- =====================================================================
       MODALS
       ===================================================================== --><!-- MODAL 1: KONFIRMASI UMUM --><div class="modal-backdrop" id="confirmModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-box"><div class="modal-header" id="modalHeader"><span id="modalTitle">Konfirmasi</span></div><div class="modal-body" id="modalBody"></div><div class="modal-footer"><button type="button" class="btn btn-white" id="modalCancelBtn">Batal</button><button type="button" class="btn btn-danger" id="modalConfirmBtn">Ya, Lanjutkan</button></div></div></div><!-- MODAL 2: INPUT PERFORMA CEPAT --><div class="modal-backdrop" id="quickInputModal" role="dialog" aria-modal="true" aria-labelledby="qiModalTitle"><div class="modal-box"><div class="modal-header"><span id="qiModalTitle">Input Performa Harian</span><button type="button" class="modal-close-x" id="qiCloseBtn" aria-label="Tutup">&times;</button></div><form id="quickInputForm"><div class="modal-body"><div class="form-group"><label for="qiDateInput" class="form-label">Tanggal</label><input type="date" id="qiDateInput" class="perf-input" required><div class="form-hint" id="qiDateHint"></div></div><div class="form-grid-2 form-group"><div><label for="qiKlikInput" class="form-label">Klik</label><input type="text" inputmode="numeric" id="qiKlikInput" class="perf-input right tabular-nums" placeholder="0"></div><div><label for="qiPesananInput" class="form-label">Pesanan</label><input type="text" inputmode="numeric" id="qiPesananInput" class="perf-input right tabular-nums" placeholder="0"></div></div><div class="form-group" style="margin-bottom:0;"><label for="qiKomisiInput" class="form-label">Komisi (Rp)</label><div class="rp-wrap"><span class="rp-prefix">Rp</span><input type="text" inputmode="numeric" id="qiKomisiInput" class="perf-input right rp tabular-nums" placeholder="0"></div></div></div><div class="modal-footer"><button type="button" class="btn btn-danger-soft" id="qiResetBtn">Bersihkan</button><button type="submit" class="btn btn-teal">Simpan</button></div></form></div></div><!-- MODAL 3: INPUT TRANSAKSI PENCAIRAN --><div class="modal-backdrop" id="cairInputModal" role="dialog" aria-modal="true" aria-labelledby="ciModalTitle"><div class="modal-box"><div class="modal-header" style="background:#0B3B5B;"><span id="ciModalTitle">Input Transaksi Pencairan</span><button type="button" class="modal-close-x" id="ciCloseBtn" aria-label="Tutup">&times;</button></div><form id="cairInputForm"><div class="modal-body"><div class="form-group"><label for="ciDateInput" class="form-label">Tanggal</label><input type="date" id="ciDateInput" class="perf-input" required></div><div class="form-group"><label for="ciDescInput" class="form-label">Keterangan</label><input type="text" id="ciDescInput" list="cairDescList" class="perf-input" placeholder="Contoh: Pencairan ke rekening" required autocomplete="off"></div><div class="form-group"><span class="form-label">Jenis Transaksi</span><div class="seg-toggle"><button type="button" id="ciTypeDebitBtn" class="seg-btn active-debit">Debit (Masuk)</button><button type="button" id="ciTypeKreditBtn" class="seg-btn">Kredit (Keluar)</button></div></div><div class="form-group" style="margin-bottom:0;"><label for="ciNominalInput" class="form-label">Nominal (Rp)</label><div class="rp-wrap"><span class="rp-prefix">Rp</span><input type="text" inputmode="numeric" id="ciNominalInput" class="perf-input right rp tabular-nums" placeholder="0" required></div></div></div><div class="modal-footer"><button type="button" class="btn btn-danger-soft" id="ciResetBtn">Bersihkan</button><button type="submit" class="btn btn-teal">Simpan</button></div></form></div></div><!-- MODAL 4: INPUT RINCIAN PENGELUARAN --><div class="modal-backdrop" id="kelInputModal" role="dialog" aria-modal="true" aria-labelledby="kiModalTitle"><div class="modal-box"><div class="modal-header" style="background:#5B8FB9;"><span id="kiModalTitle">Input Rincian Pengeluaran</span><button type="button" class="modal-close-x" id="kiCloseBtn" aria-label="Tutup">&times;</button></div><form id="kelInputForm"><div class="modal-body"><div class="form-group"><label for="kiDateInput" class="form-label">Tanggal</label><input type="date" id="kiDateInput" class="perf-input" required></div><div class="form-group"><label for="kiDescInput" class="form-label">Keterangan</label><input type="text" id="kiDescInput" list="kelDescList" class="perf-input" placeholder="Contoh: Modal / Belanja bulanan" required autocomplete="off"></div><div class="form-group"><span class="form-label">Jenis Transaksi</span><div class="seg-toggle"><button type="button" id="kiTypeKreditBtn" class="seg-btn active-kredit">Kredit (Pengeluaran)</button><button type="button" id="kiTypeDebitBtn" class="seg-btn">Debit (Tambahan Dana)</button></div></div><div class="form-group" style="margin-bottom:0;"><label for="kiNominalInput" class="form-label">Nominal (Rp)</label><div class="rp-wrap"><span class="rp-prefix">Rp</span><input type="text" inputmode="numeric" id="kiNominalInput" class="perf-input right rp tabular-nums" placeholder="0" required></div></div></div><div class="modal-footer"><button type="button" class="btn btn-danger-soft" id="kiResetBtn">Bersihkan</button><button type="submit" class="btn" style="background:#5B8FB9; color:#FFFFFF;">Simpan</button></div></form></div></div><!-- MODAL 5: INPUT / EDIT BUKU KAS --><div class="modal-backdrop" id="kasModal" role="dialog" aria-modal="true" aria-labelledby="kasModalTitle"><div class="modal-box"><div class="modal-header purple"><span id="kasModalTitle">Input Transaksi Buku Kas</span><button type="button" class="modal-close-x" id="kasCloseBtn" aria-label="Tutup">&times;</button></div><form id="kasForm"><input type="hidden" id="kasEditId"><div class="modal-body"><div class="form-grid-2 form-group"><div><label for="kasDateInput" class="form-label">Tanggal</label><input type="date" id="kasDateInput" class="perf-input" required></div><div><label for="kasNamaInput" class="form-label">Nama</label><input type="text" id="kasNamaInput" class="perf-input" placeholder="Nama pihak / pos kas" required></div></div><div class="form-group"><label for="kasKetInput" class="form-label">Keterangan</label><input type="text" id="kasKetInput" class="perf-input" placeholder="Rincian transaksi kas..." required></div><div class="form-group"><span class="form-label">Jenis Transaksi</span><div class="seg-toggle"><button type="button" id="kasTypeDebetBtn" class="seg-btn active-purple">Debet (Masuk)</button><button type="button" id="kasTypeKreditBtn" class="seg-btn">Kredit (Keluar)</button></div></div><div class="form-group" style="margin-bottom:0;"><label for="kasNominalInput" class="form-label">Nominal (Rp)</label><div class="rp-wrap"><span class="rp-prefix">Rp</span><input type="text" inputmode="numeric" id="kasNominalInput" class="perf-input right rp tabular-nums" placeholder="0" required></div></div></div><div class="modal-footer"><button type="button" class="btn btn-danger-soft" id="kasResetBtn">Bersihkan</button><button type="submit" class="btn btn-purple">Simpan Kas</button></div></form></div></div><!-- MODAL 6: INPUT / EDIT ORDERAN --><div class="modal-backdrop" id="ordModal" role="dialog" aria-modal="true" aria-labelledby="ordModalTitle"><div class="modal-box"><div class="modal-header orange"><span id="ordModalTitle">Input Orderan Baru</span><button type="button" class="modal-close-x" id="ordCloseBtn" aria-label="Tutup">&times;</button></div><form id="ordForm"><input type="hidden" id="ordEditId"><div class="modal-body"><div class="form-grid-2 form-group"><div><label for="ordDateInput" class="form-label">Tanggal</label><input type="date" id="ordDateInput" class="perf-input" required></div><div><label for="ordStatusInput" class="form-label">Status Orderan</label><select id="ordStatusInput" class="perf-input"><option value="Baru">Baru</option><option value="Diproses">Diproses</option><option value="Dikirim">Dikirim</option><option value="Selesai">Selesai</option><option value="Dibatalkan">Dibatalkan</option></select></div></div><div class="form-group"><label for="ordNamaInput" class="form-label">Nama Pelanggan</label><input type="text" id="ordNamaInput" class="perf-input" placeholder="Nama pembeli..." required></div><div class="form-group"><label for="ordItemInput" class="form-label">Nama / Rincian Orderan</label><input type="text" id="ordItemInput" class="perf-input" placeholder="Contoh: Gamis Anak 2 pcs" required></div><div class="form-grid-2 form-group"><div><label for="ordBelanjaInput" class="form-label">Total Belanja (Rp)</label><div class="rp-wrap"><span class="rp-prefix">Rp</span><input type="text" inputmode="numeric" id="ordBelanjaInput" class="perf-input right rp tabular-nums" placeholder="0" required></div></div><div><label for="ordModalInput" class="form-label">Modal (Rp)</label><div class="rp-wrap"><span class="rp-prefix">Rp</span><input type="text" inputmode="numeric" id="ordModalInput" class="perf-input right rp tabular-nums" placeholder="0" required></div></div></div><div class="form-group"><div style="background:#FFF7ED; border:1px solid #FED7AA; border-radius:8px; padding:7px 10px; display:flex; justify-content:space-between; font-size:12.5px;"><span>Estimasi Keuntungan Otomatis:</span><strong id="ordPreviewProfit" class="tabular-nums" style="color:#047857;">Rp 0</strong></div></div><div class="form-group" style="margin-bottom:0;"><label for="ordNoteInput" class="form-label">Catatan Pelanggan (Opsional)</label><input type="text" id="ordNoteInput" class="perf-input" placeholder="Alamat, request warna, kurir, dll."></div></div><div class="modal-footer"><button type="button" class="btn btn-danger-soft" id="ordResetBtn">Bersihkan</button><button type="submit" class="btn btn-orange">Simpan Orderan</button></div></form></div></div><!-- MODAL 7: PUSAT LAPORAN --><div class="modal-backdrop" id="reportModal" role="dialog" aria-modal="true" aria-labelledby="reportModalTitle"><div class="modal-box modal-lg"><div class="modal-header"><span id="reportModalTitle">Pusat Laporan Keuangan &amp; Orderan</span><button type="button" class="modal-close-x" id="reportCloseBtn" aria-label="Tutup">&times;</button></div><div class="modal-body"><div class="report-tabs" id="reportTypeTabs"><button type="button" class="diag-pill active" data-rtype="harian">Harian</button><button type="button" class="diag-pill" data-rtype="bulanan">Bulanan</button><button type="button" class="diag-pill" data-rtype="tahunan">Tahunan</button><button type="button" class="diag-pill" data-rtype="rentang">Tanggal Pilihan</button><button type="button" class="diag-pill" data-rtype="keuntungan">Rekap Keuntungan</button><button type="button" class="diag-pill" data-rtype="modal">Rekap Modal</button><button type="button" class="diag-pill" data-rtype="orderan">Rekap Orderan</button></div><div id="reportDateControls" class="form-grid-2 form-group hidden"><div><label for="repStartDate" class="form-label" id="repStartLbl">Tanggal</label><input type="date" id="repStartDate" class="perf-input"></div><div id="repEndWrap"><label for="repEndDate" class="form-label">Sampai Tanggal</label><input type="date" id="repEndDate" class="perf-input"></div></div><div id="reportContentArea" class="report-box"></div></div><div class="modal-footer"><button type="button" class="btn btn-excel" id="repExportExcelBtn">Ekspor Excel</button><button type="button" class="btn btn-pdf" id="repExportPdfBtn">Ekspor PDF</button><button type="button" class="btn btn-print" id="repPrintBtn">Cetak</button><button type="button" class="btn btn-white" id="repCloseFooterBtn">Tutup</button></div></div></div><!-- MODAL 8: KEAMANAN DATA, BACKUP FULL, IMPOR LAMA, & RIWAYAT PERUBAHAN --><div class="modal-backdrop" id="dataCenterModal" role="dialog" aria-modal="true" aria-labelledby="dcModalTitle"><div class="modal-box modal-lg"><div class="modal-header"><span id="dcModalTitle">Keamanan Data, Migrasi &amp; Backup Seluruh Aplikasi</span><button type="button" class="modal-close-x" id="dcCloseBtn" aria-label="Tutup">&times;</button></div><div class="modal-body" style="display:flex; flex-direction:column; gap:12px;"><div class="report-box"><div style="font-weight:800; color:#0B1F3A; margin-bottom:4px;">Status Database &amp; Migrasi</div><div id="dcStatusInfo" style="font-size:12px; color:#475569;"></div></div><div class="report-box"><div style="font-weight:800; color:#0B1F3A; margin-bottom:8px;">Backup, Restore &amp; Impor JSON Aplikasi Lama</div><div style="display:flex; flex-wrap:wrap; gap:8px;"><button type="button" class="btn btn-teal" id="dcFullBackupBtn">Backup Seluruh Aplikasi (JSON)</button><button type="button" class="btn btn-sky" id="dcFullRestoreBtn">Restore Seluruh Aplikasi</button><button type="button" class="btn btn-white" id="dcImportLegacyBtn">Impor Backup JSON Aplikasi Lama</button><button type="button" class="btn btn-white" id="dcRestorePreMigBtn">Pulihkan Cadangan Pra-Migrasi</button></div><input type="file" id="dcFullRestoreInput" accept=".json,application/json" class="sr-only"><input type="file" id="dcLegacyImportInput" accept=".json,application/json" class="sr-only"><p class="form-hint" style="margin-top:8px;">Jika Anda membuka file ini di browser/perangkat berbeda dari aplikasi lama, data <code>localStorage</code> browser lama tidak ikut tertanam otomatis di HTML. Gunakan tombol <strong>Impor Backup JSON Aplikasi Lama</strong> untuk memulihkan file backup JSON Performa, Pencairan, atau Pengeluaran lama Anda tanpa menimpa sheet lain.</p></div><div class="report-box"><div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;"><span style="font-weight:800; color:#0B1F3A;">Riwayat Perubahan Terakhir</span><span class="count-pill" id="dcHistoryCount">0 catatan</span></div><div class="history-list" id="dcHistoryList"></div></div></div><div class="modal-footer"><button type="button" class="btn btn-white" id="dcCloseFooterBtn">Tutup</button></div></div></div><!-- AUTOCOMPLETE DATALISTS --><datalist id="cairDescList"></datalist><datalist id="kelDescList"></datalist><!-- POPOVER & TOAST --><div class="desc-popover hidden" id="descPopover" role="tooltip"></div><div class="toast-container" id="toastContainer" aria-live="polite"></div><script>
    (function () {
      'use strict';

      /* =====================================================================
         1. CONSTANTS, KEYS & STATE (PERTAHANKAN KUNCI LAMA 100%)
         ===================================================================== */
      const KEY_APP = 'unified_performa_pencairan_meta_v1';
      const KEY_PERF = 'tracker_performa_records_v1';
      const KEY_CAIR = 'alur_pencairan_dinarbaby_v1';
      const KEY_KEL = 'rincian_pengeluaran_dinarbaby_v1';
      const KEY_KAS = 'buku_kas_dinarbaby_v1';
      const KEY_ORD = 'orderan_dinarbaby_v1';
      const KEY_DB_META = 'dinarbaby_db_meta_v2';
      const KEY_PRE_MIG = 'dinarbaby_pre_migration_backup_v1';
      const KEY_HISTORY = 'dinarbaby_change_history_v1';

      const DB_VERSION = 2;
      const TAB_ORDER = ['performa', 'pencairan', 'pengeluaran', 'diagram', 'bukukas', 'orderan'];
      const ORDER_STATUSES = ['Baru', 'Diproses', 'Dikirim', 'Selesai', 'Dibatalkan'];
      const DEFAULT_PENDAPATAN = 7400000;
      const MONTHS = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      const now = new Date();

      const appState = {
        activeTab: 'pengeluaran',
        userName: 'Dinarbaby',
        year: 2026,
        month: 11
      };

      const perfState = { records: [], sortAsc: true, searchQuery: '', trendFilter: 'all' };
      const cairState = { periods: {}, sortAsc: true, searchQuery: '', typeFilter: 'all', selectedRowId: null };
      const kelState = { periods: {}, sortAsc: true, searchQuery: '', typeFilter: 'all', selectedRowId: null };
      const kasState = { periods: {}, searchQuery: '', typeFilter: 'all', sortBy: 'default', selectedRowId: null };
      const ordState = { orders: [], sortAsc: true, searchName: '', searchProd: '', statusFilter: 'all', selectedRowId: null };
      const uiState = { diagMetric: 'pencairan', reportType: 'bulanan', dashScope: 'month', dashChartMode: 'monthly' };

      let changeHistory = [];
      let dbMeta = { version: DB_VERSION, migratedAt: null, lastValidatedAt: null, preMigrationBackedUp: false };
      let modalCallback = null;
      let toastTimer = null;

      /* =====================================================================
         2. DOM REFERENCES
         ===================================================================== */
      const $ = function (id) { return document.getElementById(id); };
      const heroHeader = $('heroHeader');
      const brandIconBox = $('brandIconBox');
      const appMainTitle = $('appMainTitle');
      const appMainSubtitle = $('appMainSubtitle');
      const saveStatusDot = $('saveStatusDot');
      const saveStatusText = $('saveStatusText');
      const globalUserName = $('globalUserName');
      const globalMonthFilter = $('globalMonthFilter');
      const globalYearFilter = $('globalYearFilter');
      const btnGlobalToday = $('btnGlobalToday');

      const btnSlidePrev = $('btnSlidePrev');
      const btnSlideNext = $('btnSlideNext');
      const tabEls = {
        performa: $('tabPerforma'),
        pencairan: $('tabPencairan'),
        pengeluaran: $('tabPengeluaran'),
        diagram: $('tabDiagram'),
        bukukas: $('tabBukuKas'),
        orderan: $('tabOrderan')
      };
      const viewEls = {
        performa: $('viewPerforma'),
        pencairan: $('viewPencairan'),
        pengeluaran: $('viewPengeluaran'),
        diagram: $('viewDiagram'),
        bukukas: $('viewBukuKas'),
        orderan: $('viewOrderan')
      };
      const swipeContainer = $('swipeContainer');

      // Utility & Dashboard DOM
      const btnToggleDashboard = $('btnToggleDashboard');
      const dashboardShell = $('dashboardShell');
      const dashPeriodTitle = $('dashPeriodTitle');
      const dashScopeSelect = $('dashScopeSelect');
      const dashChartMode = $('dashChartMode');
      const dashKomisi = $('dashKomisi');
      const dashKomisiSub = $('dashKomisiSub');
      const dashPencairan = $('dashPencairan');
      const dashPengeluaran = $('dashPengeluaran');
      const dashModalKelSub = $('dashModalKelSub');
      const dashSaldoCair = $('dashSaldoCair');
      const dashSaldoKel = $('dashSaldoKel');
      const dashSaldoKas = $('dashSaldoKas');
      const dashOrdCount = $('dashOrdCount');
      const dashOrdSub = $('dashOrdSub');
      const dashOrdSales = $('dashOrdSales');
      const dashOrdModal = $('dashOrdModal');
      const dashOrdProfit = $('dashOrdProfit');
      const dashOrdMargin = $('dashOrdMargin');
      const dashGrossCombined = $('dashGrossCombined');
      const dashChartHeading = $('dashChartHeading');
      const dashChartSvg = $('dashChartSvg');

      // Performa DOM
      const perfPeriodLabel = $('perfPeriodLabel');
      const perfCountBadge = $('perfCountBadge');
      const perfQuickInputBtn = $('perfQuickInputBtn');
      const perfToggleSummaryBtn = $('perfToggleSummaryBtn');
      const perfToggleSummaryIcon = $('perfToggleSummaryIcon');
      const perfToggleSummaryText = $('perfToggleSummaryText');
      const perfSummaryPanel = $('perfSummaryPanel');
      const perfTotalKlik = $('perfTotalKlik');
      const perfTotalPesanan = $('perfTotalPesanan');
      const perfTotalKomisi = $('perfTotalKomisi');
      const perfAddTopBtn = $('perfAddTopBtn');
      const perfSortDateBtn = $('perfSortDateBtn');
      const perfSortIcon = $('perfSortIcon');
      const perfTableBody = $('perfTableBody');
      const perfFootKlik = $('perfFootKlik');
      const perfFootPesanan = $('perfFootPesanan');
      const perfFootKomisi = $('perfFootKomisi');
      const perfToggleToolsBtn = $('perfToggleToolsBtn');
      const perfToggleToolsIcon = $('perfToggleToolsIcon');
      const perfToggleToolsText = $('perfToggleToolsText');
      const perfToolsPanel = $('perfToolsPanel');
      const perfExportExcelBtn = $('perfExportExcelBtn');
      const perfExportPdfBtn = $('perfExportPdfBtn');
      const perfPrintBtn = $('perfPrintBtn');
      const perfToggleFilterBtn = $('perfToggleFilterBtn');
      const perfFilterDrawer = $('perfFilterDrawer');
      const perfSearchInput = $('perfSearchInput');
      const perfClearSearchBtn = $('perfClearSearchBtn');
      const perfTrendFilter = $('perfTrendFilter');
      const perfBackupBtn = $('perfBackupBtn');
      const perfRestoreBtn = $('perfRestoreBtn');
      const perfRestoreFileInput = $('perfRestoreFileInput');
      const perfDeleteAllBtn = $('perfDeleteAllBtn');

      // Pencairan DOM
      const cairPeriodLabel = $('cairPeriodLabel');
      const cairCountBadge = $('cairCountBadge');
      const cairQuickInputBtn = $('cairQuickInputBtn');
      const cairInputModal = $('cairInputModal');
      const cairInputForm = $('cairInputForm');
      const ciCloseBtn = $('ciCloseBtn');
      const ciDateInput = $('ciDateInput');
      const ciDescInput = $('ciDescInput');
      const ciTypeDebitBtn = $('ciTypeDebitBtn');
      const ciTypeKreditBtn = $('ciTypeKreditBtn');
      const ciNominalInput = $('ciNominalInput');
      const ciResetBtn = $('ciResetBtn');
      const cairToggleSummaryBtn = $('cairToggleSummaryBtn');
      const cairToggleSummaryIcon = $('cairToggleSummaryIcon');
      const cairToggleSummaryText = $('cairToggleSummaryText');
      const cairSummaryPanel = $('cairSummaryPanel');
      const cairSummaryDebit = $('cairSummaryDebit');
      const cairSummaryKredit = $('cairSummaryKredit');
      const cairSummaryCount = $('cairSummaryCount');
      const cairSummarySaldo = $('cairSummarySaldo');
      const cairSortHeaderBtn = $('cairSortHeaderBtn');
      const cairSortHeaderArrow = $('cairSortHeaderArrow');
      const cairTableBody = $('cairTableBody');
      const cairFooterDebit = $('cairFooterDebit');
      const cairFooterKredit = $('cairFooterKredit');
      const cairFooterSaldo = $('cairFooterSaldo');
      const cairToggleToolsBtn = $('cairToggleToolsBtn');
      const cairToggleToolsIcon = $('cairToggleToolsIcon');
      const cairToggleToolsText = $('cairToggleToolsText');
      const cairToolsPanel = $('cairToolsPanel');
      const cairExportExcelBtn = $('cairExportExcelBtn');
      const cairExportPdfBtn = $('cairExportPdfBtn');
      const cairPrintBtn = $('cairPrintBtn');
      const cairToggleFilterBtn = $('cairToggleFilterBtn');
      const cairToggleFilterText = $('cairToggleFilterText');
      const cairFilterDrawer = $('cairFilterDrawer');
      const cairSearchInput = $('cairSearchInput');
      const cairClearSearchBtn = $('cairClearSearchBtn');
      const cairTypeFilter = $('cairTypeFilter');
      const cairSortDateBtn = $('cairSortDateBtn');
      const cairSortLabel = $('cairSortLabel');
      const cairBackupBtn = $('cairBackupBtn');
      const cairRestoreBtn = $('cairRestoreBtn');
      const cairRestoreFileInput = $('cairRestoreFileInput');
      const cairDeleteAllBtn = $('cairDeleteAllBtn');

      // Pengeluaran DOM
      const kelPeriodLabel = $('kelPeriodLabel');
      const kelCountBadge = $('kelCountBadge');
      const kelQuickInputBtn = $('kelQuickInputBtn');
      const kelInputModal = $('kelInputModal');
      const kelInputForm = $('kelInputForm');
      const kiCloseBtn = $('kiCloseBtn');
      const kiDateInput = $('kiDateInput');
      const kiDescInput = $('kiDescInput');
      const kiTypeDebitBtn = $('kiTypeDebitBtn');
      const kiTypeKreditBtn = $('kiTypeKreditBtn');
      const kiNominalInput = $('kiNominalInput');
      const kiResetBtn = $('kiResetBtn');
      const kelToggleSummaryBtn = $('kelToggleSummaryBtn');
      const kelToggleSummaryIcon = $('kelToggleSummaryIcon');
      const kelToggleSummaryText = $('kelToggleSummaryText');
      const kelSummaryPanel = $('kelSummaryPanel');
      const kelSummaryDebit = $('kelSummaryDebit');
      const kelSummaryKredit = $('kelSummaryKredit');
      const kelSummaryCount = $('kelSummaryCount');
      const kelSummarySaldo = $('kelSummarySaldo');
      const kelSortHeaderBtn = $('kelSortHeaderBtn');
      const kelSortHeaderArrow = $('kelSortHeaderArrow');
      const kelTableBody = $('kelTableBody');
      const kelFooterDebit = $('kelFooterDebit');
      const kelFooterKredit = $('kelFooterKredit');
      const kelFooterSaldo = $('kelFooterSaldo');
      const kelToggleToolsBtn = $('kelToggleToolsBtn');
      const kelToggleToolsIcon = $('kelToggleToolsIcon');
      const kelToggleToolsText = $('kelToggleToolsText');
      const kelToolsPanel = $('kelToolsPanel');
      const kelExportExcelBtn = $('kelExportExcelBtn');
      const kelExportPdfBtn = $('kelExportPdfBtn');
      const kelPrintBtn = $('kelPrintBtn');
      const kelToggleFilterBtn = $('kelToggleFilterBtn');
      const kelToggleFilterText = $('kelToggleFilterText');
      const kelFilterDrawer = $('kelFilterDrawer');
      const kelSearchInput = $('kelSearchInput');
      const kelClearSearchBtn = $('kelClearSearchBtn');
      const kelTypeFilter = $('kelTypeFilter');
      const kelSortDateBtn = $('kelSortDateBtn');
      const kelSortLabel = $('kelSortLabel');
      const kelBackupBtn = $('kelBackupBtn');
      const kelRestoreBtn = $('kelRestoreBtn');
      const kelRestoreFileInput = $('kelRestoreFileInput');
      const kelDeleteAllBtn = $('kelDeleteAllBtn');

      // Diagram DOM
      const diagPeriodLabel = $('diagPeriodLabel');
      const diagExportExcelBtn = $('diagExportExcelBtn');
      const diagExportPdfBtn = $('diagExportPdfBtn');
      const diagPrintBtn = $('diagPrintBtn');
      const diagBackupBtn = $('diagBackupBtn');
      const diagRestoreBtn = $('diagRestoreBtn');
      const diagCurMonthLbl = $('diagCurMonthLbl');
      const diagCurKomisi = $('diagCurKomisi');
      const diagPrevMonthLbl = $('diagPrevMonthLbl');
      const diagPrevKomisi = $('diagPrevKomisi');
      const diagDiffKomisi = $('diagDiffKomisi');
      const diagDiffBadgeWrap = $('diagDiffBadgeWrap');
      const diagSvgContainer = $('diagSvgContainer');
      const diagMetricPills = $('diagMetricPills');
      const diagMetricTitle = $('diagMetricTitle');
      const diagMetricSub = $('diagMetricSub');
      const diagMetricSvg = $('diagMetricSvg');
      const diagMonthlyCompTitle = $('diagMonthlyCompTitle');
      const diagMonthlyCompSvg = $('diagMonthlyCompSvg');
      const diagYearlySvg = $('diagYearlySvg');
      const diagTableBody = $('diagTableBody');

      // Buku Kas DOM
      const kasPeriodLabel = $('kasPeriodLabel');
      const kasCountBadge = $('kasCountBadge');
      const kasQuickInputBtn = $('kasQuickInputBtn');
      const kasToggleRecapBtn = $('kasToggleRecapBtn');
      const kasRecapPanel = $('kasRecapPanel');
      const kasRecapYearLabel = $('kasRecapYearLabel');
      const kasRecapBody = $('kasRecapBody');
      const kasSummarySa = $('kasSummarySa');
      const kasSummaryDebet = $('kasSummaryDebet');
      const kasSummaryKredit = $('kasSummaryKredit');
      const kasSummaryAkhir = $('kasSummaryAkhir');
      const kasTableBody = $('kasTableBody');
      const kasFootDebet = $('kasFootDebet');
      const kasFootKredit = $('kasFootKredit');
      const kasFootSaldo = $('kasFootSaldo');
      const kasToggleToolsBtn = $('kasToggleToolsBtn');
      const kasToggleToolsIcon = $('kasToggleToolsIcon');
      const kasToggleToolsText = $('kasToggleToolsText');
      const kasToolsPanel = $('kasToolsPanel');
      const kasExportExcelBtn = $('kasExportExcelBtn');
      const kasExportPdfBtn = $('kasExportPdfBtn');
      const kasPrintBtn = $('kasPrintBtn');
      const kasToggleFilterBtn = $('kasToggleFilterBtn');
      const kasFilterDrawer = $('kasFilterDrawer');
      const kasSearchInput = $('kasSearchInput');
      const kasClearSearchBtn = $('kasClearSearchBtn');
      const kasTypeFilter = $('kasTypeFilter');
      const kasSortSelect = $('kasSortSelect');
      const kasBackupBtn = $('kasBackupBtn');
      const kasRestoreBtn = $('kasRestoreBtn');
      const kasRestoreFileInput = $('kasRestoreFileInput');
      const kasDeleteAllBtn = $('kasDeleteAllBtn');
      const kasModal = $('kasModal');
      const kasModalTitle = $('kasModalTitle');
      const kasForm = $('kasForm');
      const kasEditId = $('kasEditId');
      const kasCloseBtn = $('kasCloseBtn');
      const kasDateInput = $('kasDateInput');
      const kasNamaInput = $('kasNamaInput');
      const kasKetInput = $('kasKetInput');
      const kasTypeDebetBtn = $('kasTypeDebetBtn');
      const kasTypeKreditBtn = $('kasTypeKreditBtn');
      const kasNominalInput = $('kasNominalInput');
      const kasResetBtn = $('kasResetBtn');

      // Orderan DOM
      const ordPeriodLabel = $('ordPeriodLabel');
      const ordCountBadge = $('ordCountBadge');
      const ordQuickInputBtn = $('ordQuickInputBtn');
      const ordToggleCustomerBtn = $('ordToggleCustomerBtn');
      const ordCustomerPanel = $('ordCustomerPanel');
      const ordCustPeriodLbl = $('ordCustPeriodLbl');
      const ordCustBody = $('ordCustBody');
      const ordSumCount = $('ordSumCount');
      const ordSumStatusSub = $('ordSumStatusSub');
      const ordSumSales = $('ordSumSales');
      const ordSumModal = $('ordSumModal');
      const ordSumProfit = $('ordSumProfit');
      const ordSumAvgProfit = $('ordSumAvgProfit');
      const ordTopProfitText = $('ordTopProfitText');
      const ordDoneSummaryText = $('ordDoneSummaryText');
      const ordPendingSummaryText = $('ordPendingSummaryText');
      const ordAddTopBtn = $('ordAddTopBtn');
      const ordSortDateBtn = $('ordSortDateBtn');
      const ordSortArrow = $('ordSortArrow');
      const ordTableBody = $('ordTableBody');
      const ordFootSales = $('ordFootSales');
      const ordFootModal = $('ordFootModal');
      const ordFootProfit = $('ordFootProfit');
      const ordToggleToolsBtn = $('ordToggleToolsBtn');
      const ordToggleToolsIcon = $('ordToggleToolsIcon');
      const ordToggleToolsText = $('ordToggleToolsText');
      const ordToolsPanel = $('ordToolsPanel');
      const ordExportExcelBtn = $('ordExportExcelBtn');
      const ordExportPdfBtn = $('ordExportPdfBtn');
      const ordPrintBtn = $('ordPrintBtn');
      const ordToggleFilterBtn = $('ordToggleFilterBtn');
      const ordFilterDrawer = $('ordFilterDrawer');
      const ordSearchNameInput = $('ordSearchNameInput');
      const ordClearNameBtn = $('ordClearNameBtn');
      const ordSearchProdInput = $('ordSearchProdInput');
      const ordClearProdBtn = $('ordClearProdBtn');
      const ordStatusFilter = $('ordStatusFilter');
      const ordBackupBtn = $('ordBackupBtn');
      const ordRestoreBtn = $('ordRestoreBtn');
      const ordRestoreFileInput = $('ordRestoreFileInput');
      const ordDeleteAllBtn = $('ordDeleteAllBtn');
      const ordModal = $('ordModal');
      const ordModalTitle = $('ordModalTitle');
      const ordForm = $('ordForm');
      const ordEditId = $('ordEditId');
      const ordCloseBtn = $('ordCloseBtn');
      const ordDateInput = $('ordDateInput');
      const ordStatusInput = $('ordStatusInput');
      const ordNamaInput = $('ordNamaInput');
      const ordItemInput = $('ordItemInput');
      const ordBelanjaInput = $('ordBelanjaInput');
      const ordModalInput = $('ordModalInput');
      const ordPreviewProfit = $('ordPreviewProfit');
      const ordNoteInput = $('ordNoteInput');
      const ordResetBtn = $('ordResetBtn');

      // Shared Modals & Utility DOM
      const confirmModal = $('confirmModal');
      const modalHeader = $('modalHeader');
      const modalTitle = $('modalTitle');
      const modalBody = $('modalBody');
      const modalCancelBtn = $('modalCancelBtn');
      const modalConfirmBtn = $('modalConfirmBtn');

      const quickInputModal = $('quickInputModal');
      const quickInputForm = $('quickInputForm');
      const qiCloseBtn = $('qiCloseBtn');
      const qiDateInput = $('qiDateInput');
      const qiDateHint = $('qiDateHint');
      const qiKlikInput = $('qiKlikInput');
      const qiPesananInput = $('qiPesananInput');
      const qiKomisiInput = $('qiKomisiInput');
      const qiResetBtn = $('qiResetBtn');

      const btnOpenReports = $('btnOpenReports');
      const reportModal = $('reportModal');
      const reportCloseBtn = $('reportCloseBtn');
      const repCloseFooterBtn = $('repCloseFooterBtn');
      const reportTypeTabs = $('reportTypeTabs');
      const reportDateControls = $('reportDateControls');
      const repStartLbl = $('repStartLbl');
      const repStartDate = $('repStartDate');
      const repEndWrap = $('repEndWrap');
      const repEndDate = $('repEndDate');
      const reportContentArea = $('reportContentArea');
      const repExportExcelBtn = $('repExportExcelBtn');
      const repExportPdfBtn = $('repExportPdfBtn');
      const repPrintBtn = $('repPrintBtn');

      const btnOpenDataCenter = $('btnOpenDataCenter');
      const dataCenterModal = $('dataCenterModal');
      const dcCloseBtn = $('dcCloseBtn');
      const dcCloseFooterBtn = $('dcCloseFooterBtn');
      const dcStatusInfo = $('dcStatusInfo');
      const dcFullBackupBtn = $('dcFullBackupBtn');
      const dcFullRestoreBtn = $('dcFullRestoreBtn');
      const dcImportLegacyBtn = $('dcImportLegacyBtn');
      const dcRestorePreMigBtn = $('dcRestorePreMigBtn');
      const dcFullRestoreInput = $('dcFullRestoreInput');
      const dcLegacyImportInput = $('dcLegacyImportInput');
      const dcHistoryCount = $('dcHistoryCount');
      const dcHistoryList = $('dcHistoryList');

      const descPopover = $('descPopover');
      const toastContainer = $('toastContainer');

      /* =====================================================================
         3. SHARED HELPERS & FORMATTERS
         ===================================================================== */
      function pad2(n) { return String(n).padStart(2, '0'); }
      function getMonthKey(y, m) { return y + '-' + pad2(m); }
      function getPeriodLabel(y, m) { return MONTHS[m - 1] + ' ' + y; }
      function genId(prefix) { return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8); }
      function escapeHtml(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      }
      function isModalText(str) {
        return /\\bmodal\\b/i.test(String(str || '').trim()) || String(str || '').toLowerCase().includes('modal');
      }
      function safeNum(v) {
        const n = Number(v);
        return Number.isFinite(n) && n >= 0 ? n : 0;
      }
      function formatIntID(n) {
        return Math.round(Math.abs(Number(n) || 0)).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.');
      }
      function formatRupiah(n, withSpace) {
        const num = Number(n) || 0;
        const neg = num < 0;
        return (neg ? '-' : '') + (withSpace ? 'Rp ' : 'Rp') + formatIntID(num);
      }
      function parseDigits(raw) {
        if (raw === null || raw === undefined) return { val: '', num: 0, neg: false };
        const str = String(raw).trim();
        if (!str) return { val: '', num: 0, neg: false };
        const neg = str.includes('-');
        const digits = str.replace(/[^\\d]/g, '');
        if (!digits) return { val: '', num: 0, neg };
        const num = parseInt(digits, 10);
        return { val: num, num: isNaN(num) ? 0 : num, neg };
      }
      function formatShortDate(iso) {
        if (!iso || !/^\\d{4}-\\d{2}-\\d{2}$/.test(iso)) return '';
        const p = iso.split('-');
        return p[2] + '/' + (MONTH_SHORT[parseInt(p[1], 10) - 1] || p[1]) + '/' + p[0].slice(-2);
      }
      function formatSlashDate(iso) {
        if (!iso || !/^\\d{4}-\\d{2}-\\d{2}$/.test(iso)) return iso || '';
        const p = iso.split('-');
        return p[2] + '/' + p[1] + '/' + p[0];
      }
      function getTodayIso() {
        const d = new Date();
        return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
      }
      function getDaysInMonth(y, m) { return new Date(y, m, 0).getDate(); }
      function getDefaultDateForPeriod(y, m) {
        const t = new Date();
        if (t.getFullYear() === y && (t.getMonth() + 1) === m) return y + '-' + pad2(m) + '-' + pad2(t.getDate());
        return y + '-' + pad2(m) + '-01';
      }
      function getMonthOffset(year, month, offset) {
        const d = new Date(year, (month - 1) + offset, 1);
        return { year: d.getFullYear(), month: d.getMonth() + 1 };
      }

      function showToast(msg, type) {
        const el = document.createElement('div');
        el.className = 'toast' + (type ? ' ' + type : '');
        el.textContent = msg;
        toastContainer.appendChild(el);
        requestAnimationFrame(function () { el.classList.add('show'); });
        setTimeout(function () {
          el.classList.remove('show');
          setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
        }, 2600);
      }

      function markSaved(notify) {
        const t = new Date();
        saveStatusDot.classList.remove('warn');
        saveStatusText.textContent = 'Tersimpan ' + pad2(t.getHours()) + ':' + pad2(t.getMinutes());
        if (notify) {
          clearTimeout(toastTimer);
          toastTimer = setTimeout(function () { showToast('Data tersimpan otomatis.'); }, 260);
        }
      }

      let tursoPendingBatch = {};
      let tursoSyncTimer = null;
      let tursoHydrating = false;

      function flushTursoSync() {
        const keys = Object.keys(tursoPendingBatch);
        if (keys.length === 0) return;
        const batch = tursoPendingBatch;
        tursoPendingBatch = {};
        saveStatusDot.classList.remove('warn');
        saveStatusText.textContent = 'Menyimpan ke Turso...';
        fetch('/api/store', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ batch: batch }),
          keepalive: true
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (res && res.ok) {
              const t = new Date();
              saveStatusDot.classList.remove('warn');
              saveStatusText.textContent = 'Tersimpan (Turso) ' + pad2(t.getHours()) + ':' + pad2(t.getMinutes());
            } else {
              saveStatusDot.classList.add('warn');
              saveStatusText.textContent = 'Tersimpan lokal (Turso gagal)';
            }
          })
          .catch(function () {
            saveStatusDot.classList.add('warn');
            saveStatusText.textContent = 'Tersimpan lokal (Offline)';
          });
      }

      function queueTursoSync(key, valStr) {
        if (tursoHydrating) return;
        tursoPendingBatch[key] = valStr;
        clearTimeout(tursoSyncTimer);
        tursoSyncTimer = setTimeout(flushTursoSync, 350);
      }

      window.addEventListener('pagehide', flushTursoSync);
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') flushTursoSync();
      });

      function safeSetStorage(key, valStr) {
        try {
          window.localStorage.setItem(key, valStr);
          queueTursoSync(key, valStr);
          return true;
        } catch (err) {
          // Tangani penyimpanan penuh dengan memangkas riwayat perubahan terlebih dahulu
          if (err && (err.name === 'QuotaExceededError' || err.code === 22)) {
            try {
              changeHistory = changeHistory.slice(0, 15);
              window.localStorage.setItem(KEY_HISTORY, JSON.stringify(changeHistory));
              window.localStorage.setItem(key, valStr);
              queueTursoSync(key, valStr);
              showToast('Penyimpanan hampir penuh — riwayat lama diringkas. Disarankan Backup JSON.', 'warn');
              return true;
            } catch (e2) {
              queueTursoSync(key, valStr);
              saveStatusDot.classList.add('warn');
              saveStatusText.textContent = 'Penyimpanan penuh!';
              showToast('Penyimpanan browser penuh! Segera unduh Backup JSON.', 'error');
              return false;
            }
          }
          queueTursoSync(key, valStr);
          saveStatusDot.classList.add('warn');
          saveStatusText.textContent = 'Penyimpanan terbatas';
          return false;
        }
      }

      function logHistory(action, detail) {
        changeHistory.unshift({
          at: new Date().toISOString(),
          action: action,
          detail: detail || ''
        });
        if (changeHistory.length > 80) changeHistory = changeHistory.slice(0, 80);
        const hStr = JSON.stringify(changeHistory);
        try { window.localStorage.setItem(KEY_HISTORY, hStr); } catch (e) {}
        queueTursoSync(KEY_HISTORY, hStr);
      }

      function triggerDownload(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 300);
      }

      function refreshDescDatalists() {
        const cairSet = new Set(['Pencairan', 'PENCAIRAN']);
        Object.keys(cairState.periods || {}).forEach(function (k) {
          const p = cairState.periods[k];
          if (p && Array.isArray(p.transactions)) {
            p.transactions.forEach(function (t) { if (t && t.desc && t.desc.trim()) cairSet.add(t.desc.trim()); });
          }
        });
        const cairList = $('cairDescList');
        if (cairList) cairList.innerHTML = Array.from(cairSet).map(function (v) { return '<option value="' + escapeHtml(v) + '"></option>'; }).join('');

        const kelSet = new Set(['Modal']);
        Object.keys(kelState.periods || {}).forEach(function (k) {
          const p = kelState.periods[k];
          if (p && Array.isArray(p.transactions)) {
            p.transactions.forEach(function (t) { if (t && t.desc && t.desc.trim()) kelSet.add(t.desc.trim()); });
          }
        });
        const kelList = $('kelDescList');
        if (kelList) kelList.innerHTML = Array.from(kelSet).map(function (v) { return '<option value="' + escapeHtml(v) + '"></option>'; }).join('');
      }

      /* =====================================================================
         4. MODAL CONTROLLER
         ===================================================================== */
      function openConfirm(opts) {
        modalTitle.textContent = opts.title || 'Konfirmasi';
        modalBody.innerHTML = opts.html || '';
        modalConfirmBtn.textContent = opts.confirmText || 'Ya, Lanjutkan';
        modalCancelBtn.textContent = opts.cancelText || 'Batal';
        if (opts.danger) {
          modalHeader.className = 'modal-header danger';
          modalConfirmBtn.className = 'btn btn-danger';
        } else {
          modalHeader.className = 'modal-header';
          modalConfirmBtn.className = 'btn btn-teal';
        }
        modalCallback = opts.onConfirm || null;
        confirmModal.classList.add('open');
        modalConfirmBtn.focus();
      }
      function closeConfirm() { confirmModal.classList.remove('open'); modalCallback = null; }
      modalCancelBtn.addEventListener('click', closeConfirm);
      confirmModal.addEventListener('click', function (e) { if (e.target === confirmModal) closeConfirm(); });
      modalConfirmBtn.addEventListener('click', function () {
        const cb = modalCallback;
        closeConfirm();
        if (typeof cb === 'function') cb();
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          [confirmModal, quickInputModal, cairInputModal, kelInputModal, kasModal, ordModal, reportModal, dataCenterModal].forEach(function (m) {
            if (m && m.classList.contains('open')) m.classList.remove('open');
          });
          hideDescPopover();
        }
      });

      /* =====================================================================
         5. STORAGE, VALIDATION & MIGRATION ENGINE
         ===================================================================== */
      function validatePerformaRecords(list) {
        if (!Array.isArray(list)) return [];
        return list.filter(function (r) { return r && typeof r === 'object'; }).map(function (r) {
          return {
            id: r.id || genId('pf'),
            monthKey: r.monthKey || (r.date ? String(r.date).slice(0, 7) : getMonthKey(appState.year, appState.month)),
            date: typeof r.date === 'string' ? r.date : '',
            klik: r.klik === '' ? '' : safeNum(r.klik),
            pesanan: r.pesanan === '' ? '' : safeNum(r.pesanan),
            komisi: r.komisi === '' ? '' : safeNum(r.komisi),
            createdAt: Number(r.createdAt) || Date.now()
          };
        });
      }

      function validateLedgerPeriods(periodsObj, isCair) {
        const out = {};
        if (!periodsObj || typeof periodsObj !== 'object') return out;
        Object.keys(periodsObj).forEach(function (k) {
          const p = periodsObj[k];
          if (!p || typeof p !== 'object') return;
          out[k] = {
            saldoAwal: safeNum(p.saldoAwal),
            saldoAwalDate: typeof p.saldoAwalDate === 'string' ? p.saldoAwalDate : (k + '-01'),
            pendapatanDate: typeof p.pendapatanDate === 'string' ? p.pendapatanDate : (k + '-01'),
            pendapatanDesc: typeof p.pendapatanDesc === 'string' ? p.pendapatanDesc : (isCair ? 'Pendapatan' : 'Anggaran / Dana'),
            pendapatanAmount: safeNum(p.pendapatanAmount),
            transactions: Array.isArray(p.transactions) ? p.transactions.filter(Boolean).map(function (t) {
              const row = {
                id: t.id || genId(isCair ? 'tx' : 'kl'),
                date: typeof t.date === 'string' ? t.date : '',
                desc: typeof t.desc === 'string' ? t.desc : '',
                debit: safeNum(t.debit),
                kredit: safeNum(t.kredit)
              };
              if (t.sourceCairId) row.sourceCairId = t.sourceCairId;
              return row;
            }) : []
          };
        });
        return out;
      }

      function validateKasPeriods(periodsObj) {
        const out = {};
        if (!periodsObj || typeof periodsObj !== 'object') return out;
        Object.keys(periodsObj).forEach(function (k) {
          const p = periodsObj[k];
          if (!p || typeof p !== 'object') return;
          out[k] = {
            saldoAwal: Number.isFinite(Number(p.saldoAwal)) ? Number(p.saldoAwal) : 0,
            transactions: Array.isArray(p.transactions) ? p.transactions.filter(Boolean).map(function (t) {
              return {
                id: t.id || genId('ks'),
                date: typeof t.date === 'string' ? t.date : (k + '-01'),
                nama: typeof t.nama === 'string' ? t.nama : '',
                keterangan: typeof t.keterangan === 'string' ? t.keterangan : '',
                debet: safeNum(t.debet),
                kredit: safeNum(t.kredit),
                createdAt: Number(t.createdAt) || Date.now()
              };
            }) : []
          };
        });
        return out;
      }

      function validateOrders(list) {
        if (!Array.isArray(list)) return [];
        return list.filter(function (o) { return o && typeof o === 'object'; }).map(function (o, idx) {
          const d = typeof o.date === 'string' ? o.date : getDefaultDateForPeriod(appState.year, appState.month);
          const mk = o.monthKey || (d ? d.slice(0, 7) : getMonthKey(appState.year, appState.month));
          const st = ORDER_STATUSES.indexOf(o.status) !== -1 ? o.status : 'Baru';
          return {
            id: o.id || genId('ord'),
            orderNo: typeof o.orderNo === 'string' && o.orderNo ? o.orderNo : ('ORD-' + mk.replace('-', '') + '-' + String(idx + 1).padStart(3, '0')),
            monthKey: mk,
            date: d,
            nama: typeof o.nama === 'string' ? o.nama : '',
            orderan: typeof o.orderan === 'string' ? o.orderan : '',
            totalBelanja: safeNum(o.totalBelanja),
            modal: safeNum(o.modal),
            status: st,
            catatan: typeof o.catatan === 'string' ? o.catatan : '',
            createdAt: Number(o.createdAt) || Date.now()
          };
        });
      }

      function loadAllStorageWithMigration() {
        try {
          const metaDbRaw = window.localStorage.getItem(KEY_DB_META);
          if (metaDbRaw) {
            const parsedMeta = JSON.parse(metaDbRaw);
            if (parsedMeta && typeof parsedMeta === 'object') dbMeta = Object.assign(dbMeta, parsedMeta);
          }

          const rawApp = window.localStorage.getItem(KEY_APP);
          const rawPerf = window.localStorage.getItem(KEY_PERF);
          const rawCair = window.localStorage.getItem(KEY_CAIR);
          const rawKel = window.localStorage.getItem(KEY_KEL);

          // Buat cadangan pra-migrasi sebelum memperbarui struktur (jangan hapus data sumber)
          const hasLegacy = Boolean(rawApp || rawPerf || rawCair || rawKel);
          if (hasLegacy && !window.localStorage.getItem(KEY_PRE_MIG)) {
            const snapshot = {
              backedUpAt: new Date().toISOString(),
              fromVersion: 1,
              raw: { app: rawApp, performa: rawPerf, pencairan: rawCair, pengeluaran: rawKel }
            };
            safeSetStorage(KEY_PRE_MIG, JSON.stringify(snapshot));
            dbMeta.preMigrationBackedUp = true;
            dbMeta.migratedAt = new Date().toISOString();
          }

          if (rawApp) {
            const m = JSON.parse(rawApp);
            if (m && typeof m === 'object') {
              if (TAB_ORDER.indexOf(m.activeTab) !== -1) appState.activeTab = m.activeTab;
              if (typeof m.userName === 'string' && m.userName.trim()) appState.userName = m.userName;
              if (typeof m.year === 'number') appState.year = m.year;
              if (typeof m.month === 'number' && m.month >= 1 && m.month <= 12) appState.month = m.month;
            }
          }
          if (rawPerf) perfState.records = validatePerformaRecords(JSON.parse(rawPerf));
          if (rawCair) {
            const c = JSON.parse(rawCair);
            if (c && c.periods) cairState.periods = validateLedgerPeriods(c.periods, true);
          }
          if (rawKel) {
            const k = JSON.parse(rawKel);
            if (k && k.periods) kelState.periods = validateLedgerPeriods(k.periods, false);
          }

          const rawKas = window.localStorage.getItem(KEY_KAS);
          if (rawKas) {
            const ks = JSON.parse(rawKas);
            if (ks && ks.periods) kasState.periods = validateKasPeriods(ks.periods);
          }
          const rawOrd = window.localStorage.getItem(KEY_ORD);
          if (rawOrd) {
            const od = JSON.parse(rawOrd);
            ordState.orders = validateOrders(Array.isArray(od) ? od : (od && od.orders));
          }
          const rawHist = window.localStorage.getItem(KEY_HISTORY);
          if (rawHist) {
            const h = JSON.parse(rawHist);
            if (Array.isArray(h)) changeHistory = h;
          }

          dbMeta.version = DB_VERSION;
          dbMeta.lastValidatedAt = new Date().toISOString();
          safeSetStorage(KEY_DB_META, JSON.stringify(dbMeta));
        } catch (err) {
          console.warn('LocalStorage terbatas:', err);
        }
      }

      function saveMeta() { safeSetStorage(KEY_APP, JSON.stringify(appState)); }
      function savePerforma(notify) {
        if (safeSetStorage(KEY_PERF, JSON.stringify(perfState.records))) {
          saveMeta(); markSaved(notify); refreshDashboardIfOpen();
        }
      }
      function savePencairan(notify) {
        syncPencairanToPengeluaran(appState.year, appState.month, true);
        if (safeSetStorage(KEY_CAIR, JSON.stringify({ activeYear: appState.year, activeMonth: appState.month, periods: cairState.periods, updatedAt: new Date().toISOString() }))) {
          saveMeta(); refreshDescDatalists(); markSaved(notify); refreshDashboardIfOpen();
        }
      }
      function savePengeluaran(notify) {
        if (safeSetStorage(KEY_KEL, JSON.stringify({ activeYear: appState.year, activeMonth: appState.month, periods: kelState.periods, updatedAt: new Date().toISOString() }))) {
          saveMeta(); refreshDescDatalists(); markSaved(notify); refreshDashboardIfOpen();
        }
      }
      function saveBukuKas(notify) {
        if (safeSetStorage(KEY_KAS, JSON.stringify({ periods: kasState.periods, updatedAt: new Date().toISOString() }))) {
          saveMeta(); markSaved(notify); refreshDashboardIfOpen();
        }
      }
      function saveOrderan(notify) {
        if (safeSetStorage(KEY_ORD, JSON.stringify({ orders: ordState.orders, updatedAt: new Date().toISOString() }))) {
          saveMeta(); markSaved(notify); refreshDashboardIfOpen();
        }
      }

      /* =====================================================================
         6. NAVIGATION: 6 PAGES + SLIDE ARROWS + SWIPE HP
         ===================================================================== */
      function setActiveTab(tab) {
        appState.activeTab = TAB_ORDER.indexOf(tab) !== -1 ? tab : 'performa';
        const t = appState.activeTab;

        TAB_ORDER.forEach(function (name) {
          const btn = tabEls[name];
          const view = viewEls[name];
          btn.className = 'switcher-tab';
          btn.setAttribute('aria-selected', String(name === t));
          view.classList.toggle('hidden', name !== t);
        });

        heroHeader.className = 'hero-header';
        if (t === 'performa') {
          tabEls.performa.classList.add('active');
          appMainTitle.textContent = 'TRACKER PERFORMA';
          appMainSubtitle.textContent = 'Catatan Performa Harian — Dinarbaby';
          brandIconBox.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5"/></svg>';
          renderPerforma();
        } else if (t === 'pencairan') {
          tabEls.pencairan.classList.add('active-pencairan');
          heroHeader.classList.add('theme-pencairan');
          appMainTitle.textContent = 'ALUR PENCAIRAN';
          appMainSubtitle.textContent = 'Pembukuan & Pencairan Dana Pribadi';
          brandIconBox.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>';
          renderPencairan();
        } else if (t === 'pengeluaran') {
          tabEls.pengeluaran.classList.add('active-pastel');
          heroHeader.classList.add('theme-pengeluaran');
          appMainTitle.textContent = 'RINCIAN PENGELUARAN';
          appMainSubtitle.textContent = 'Catatan & Pembukuan Pengeluaran Pribadi';
          brandIconBox.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/></svg>';
          renderPengeluaran();
        } else if (t === 'diagram') {
          tabEls.diagram.classList.add('active-diagram');
          heroHeader.classList.add('theme-diagram');
          appMainTitle.textContent = 'DIAGRAM & ANALITIK';
          appMainSubtitle.textContent = 'Grafik Performa, Pencairan, Pengeluaran & Orderan';
          brandIconBox.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>';
          renderDiagram();
        } else if (t === 'bukukas') {
          tabEls.bukukas.classList.add('active-bukukas');
          heroHeader.classList.add('theme-bukukas');
          appMainTitle.textContent = 'BUKU KAS';
          appMainSubtitle.textContent = 'Pembukuan Kas Independen — Debet, Kredit & Saldo';
          brandIconBox.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
          renderBukuKas();
        } else {
          tabEls.orderan.classList.add('active-orderan');
          heroHeader.classList.add('theme-orderan');
          appMainTitle.textContent = 'MANAJEMEN ORDERAN';
          appMainSubtitle.textContent = 'Pencatatan Orderan, Modal, Status & Keuntungan';
          brandIconBox.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
          renderOrderan();
        }
        saveMeta();
      }

      function stepSlide(delta) {
        const idx = TAB_ORDER.indexOf(appState.activeTab);
        setActiveTab(TAB_ORDER[(idx + delta + TAB_ORDER.length) % TAB_ORDER.length]);
      }

      btnSlidePrev.addEventListener('click', function () { stepSlide(-1); });
      btnSlideNext.addEventListener('click', function () { stepSlide(1); });
      TAB_ORDER.forEach(function (name) {
        tabEls[name].addEventListener('click', function () { setActiveTab(name); });
      });

      let touchStartX = 0, touchStartY = 0;
      swipeContainer.addEventListener('touchstart', function (e) {
        if (e.target.closest('.table-scroll')) return;
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      }, { passive: true });
      swipeContainer.addEventListener('touchend', function (e) {
        if (!touchStartX || e.target.closest('.table-scroll')) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = 0;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) stepSlide(dx < 0 ? 1 : -1);
      }, { passive: true });

      function initGlobalSelectors() {
        globalMonthFilter.innerHTML = '';
        MONTHS.forEach(function (name, idx) {
          const opt = document.createElement('option');
          opt.value = String(idx + 1);
          opt.textContent = name;
          globalMonthFilter.appendChild(opt);
        });
        globalYearFilter.innerHTML = '';
        const maxY = Math.max(now.getFullYear(), appState.year) + 5;
        const minY = Math.min(2022, appState.year - 2);
        for (let y = maxY; y >= minY; y--) {
          const opt = document.createElement('option');
          opt.value = String(y);
          opt.textContent = String(y);
          globalYearFilter.appendChild(opt);
        }
        globalMonthFilter.value = String(appState.month);
        globalYearFilter.value = String(appState.year);
        globalUserName.value = appState.userName;
      }

      function renderAllModules() {
        renderPerforma();
        renderPencairan();
        renderPengeluaran();
        renderDiagram();
        renderBukuKas();
        renderOrderan();
        refreshDashboardIfOpen();
      }

      globalUserName.addEventListener('input', function () {
        appState.userName = globalUserName.value.trim() || 'Dinarbaby';
        saveMeta(); markSaved(false);
      });
      globalMonthFilter.addEventListener('change', function () {
        appState.month = parseInt(globalMonthFilter.value, 10);
        cairState.selectedRowId = null; kelState.selectedRowId = null;
        saveMeta(); renderAllModules();
      });
      globalYearFilter.addEventListener('change', function () {
        appState.year = parseInt(globalYearFilter.value, 10);
        cairState.selectedRowId = null; kelState.selectedRowId = null;
        saveMeta(); renderAllModules();
      });
      btnGlobalToday.addEventListener('click', function () {
        const d = new Date();
        appState.year = d.getFullYear();
        appState.month = d.getMonth() + 1;
        initGlobalSelectors(); saveMeta(); renderAllModules();
        showToast('Kembali ke ' + getPeriodLabel(appState.year, appState.month));
      });

      /* =====================================================================
         7. OFFLINE ZIP + EXCEL (.XLSX) + A4 PDF ENGINE
         ===================================================================== */
      const crcTable = (function () {
        const t = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
          let c = n;
          for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
          t[n] = c >>> 0;
        }
        return t;
      })();
      function crc32(bytes) {
        let crc = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
        return (crc ^ 0xFFFFFFFF) >>> 0;
      }
      function strToBytes(str) {
        if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str);
        const u = unescape(encodeURIComponent(str));
        const a = new Uint8Array(u.length);
        for (let i = 0; i < u.length; i++) a[i] = u.charCodeAt(i);
        return a;
      }
      function buildZip(files) {
        const locals = [], centrals = [];
        let offset = 0;
        files.forEach(function (f) {
          const nb = strToBytes(f.name);
          const db = typeof f.content === 'string' ? strToBytes(f.content) : f.content;
          const crc = crc32(db), sz = db.length;
          const lh = new Uint8Array(30 + nb.length);
          const lv = new DataView(lh.buffer);
          lv.setUint32(0, 0x04034B50, true); lv.setUint16(4, 20, true); lv.setUint16(12, 0x5421, true);
          lv.setUint32(14, crc, true); lv.setUint32(18, sz, true); lv.setUint32(22, sz, true);
          lv.setUint16(26, nb.length, true); lh.set(nb, 30);
          locals.push(lh, db);

          const ch = new Uint8Array(46 + nb.length);
          const cv = new DataView(ch.buffer);
          cv.setUint32(0, 0x02014B50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
          cv.setUint16(14, 0x5421, true); cv.setUint32(16, crc, true); cv.setUint32(20, sz, true);
          cv.setUint32(24, sz, true); cv.setUint16(28, nb.length, true); cv.setUint32(42, offset, true);
          ch.set(nb, 46); centrals.push(ch);
          offset += lh.length + db.length;
        });
        let cSize = 0; centrals.forEach(function (c) { cSize += c.length; });
        const eocd = new Uint8Array(22);
        const ev = new DataView(eocd.buffer);
        ev.setUint32(0, 0x06054B50, true); ev.setUint16(8, files.length, true);
        ev.setUint16(10, files.length, true); ev.setUint32(12, cSize, true); ev.setUint32(16, offset, true);
        const out = new Uint8Array(offset + cSize + 22);
        let pos = 0;
        locals.forEach(function (p) { out.set(p, pos); pos += p.length; });
        centrals.forEach(function (p) { out.set(p, pos); pos += p.length; });
        out.set(eocd, pos);
        return out;
      }
      function xmlEsc(v) {
        return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
      }
      function pdfSan(s) {
        return String(s || '').replace(/[^\\x20-\\x7E]/g, ' ').replace(/\\\\/g, '\\\\\\\\').replace(/\\(/g, '\\\\(').replace(/\\)/g, '\\\\)');
      }
      function estW(txt, size, bold) { return String(txt || '').length * size * (bold ? 0.52 : 0.48); }
      function truncPdf(txt, maxW, size, bold) {
        const s = String(txt || '');
        if (estW(s, size, bold) <= maxW) return s;
        let o = s;
        while (o.length > 1 && estW(o + '...', size, bold) > maxW) o = o.slice(0, -1);
        return o + '...';
      }
      function assemblePdf(pages, fontRegularName, fontBoldName) {
        const objs = [];
        function add(b) { objs.push(b); return objs.length; }
        const catId = add('');
        const pagesId = add('');
        const f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /' + fontRegularName + ' >>');
        const f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /' + fontBoldName + ' >>');
        const pIds = [];
        pages.forEach(function (stream) {
          const cid = add('<< /Length ' + stream.length + ' >>\\nstream\\n' + stream + '\\nendstream');
          pIds.push(add('<< /Type /Page /Parent ' + pagesId + ' 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 ' + f1 + ' 0 R /F2 ' + f2 + ' 0 R >> >> /Contents ' + cid + ' 0 R >>'));
        });
        objs[catId - 1] = '<< /Type /Catalog /Pages ' + pagesId + ' 0 R >>';
        objs[pagesId - 1] = '<< /Type /Pages /Kids [' + pIds.map(function (id) { return id + ' 0 R'; }).join(' ') + '] /Count ' + pIds.length + ' >>';
        let pdf = '%PDF-1.4\\n';
        const offsets = [0];
        objs.forEach(function (b, i) { offsets.push(pdf.length); pdf += (i + 1) + ' 0 obj\\n' + b + '\\nendobj\\n'; });
        const xref = pdf.length;
        pdf += 'xref\\n0 ' + (objs.length + 1) + '\\n0000000000 65535 f \\n';
        for (let i = 1; i <= objs.length; i++) pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \\n';
        pdf += 'trailer\\n<< /Size ' + (objs.length + 1) + ' /Root ' + catId + ' 0 R >>\\nstartxref\\n' + xref + '\\n%%EOF';
        return strToBytes(pdf);
      }

      // Generic Simple Styled Excel Builder (for Buku Kas, Orderan, Diagram, Reports)
      function exportSimpleXlsx(opts) {
        function colLetter(i) { return String.fromCharCode(65 + i); }
        function cStr(ref, t, s) { return '<c r="' + ref + '" t="inlineStr" s="' + s + '"><is><t>' + xmlEsc(t) + '</t></is></c>'; }
        function cNum(ref, n, s) { return '<c r="' + ref + '" s="' + s + '"><v>' + Number(n) + '</v></c>'; }
        const colCount = opts.headers.length;
        const lastCol = colLetter(colCount - 1);
        const rows = [];
        rows.push('<row r="1" ht="24" customHeight="1">' + cStr('A1', opts.title, 1) + '</row>');
        rows.push('<row r="2" ht="18" customHeight="1">' + cStr('A2', opts.subtitle, 2) + '</row>');
        rows.push('<row r="3" ht="10" customHeight="1"></row>');
        rows.push('<row r="4" ht="22" customHeight="1">' + opts.headers.map(function (h, i) { return cStr(colLetter(i) + '4', h, 3); }).join('') + '</row>');

        let rIdx = 5;
        opts.rows.forEach(function (r) {
          rows.push('<row r="' + rIdx + '" ht="20" customHeight="1">' + r.map(function (cell, ci) {
            const ref = colLetter(ci) + rIdx;
            if (typeof cell === 'number') return cNum(ref, cell, opts.moneyCols && opts.moneyCols.indexOf(ci) !== -1 ? 6 : 5);
            return cStr(ref, cell === null || cell === undefined ? '' : String(cell), 4);
          }).join('') + '</row>');
          rIdx++;
        });
        if (opts.footer) {
          rows.push('<row r="' + rIdx + '" ht="22" customHeight="1">' + opts.footer.map(function (cell, ci) {
            const ref = colLetter(ci) + rIdx;
            if (typeof cell === 'number') return cNum(ref, cell, opts.moneyCols && opts.moneyCols.indexOf(ci) !== -1 ? 9 : 8);
            return cStr(ref, cell === null || cell === undefined ? '' : String(cell), 7);
          }).join('') + '</row>');
        }
        const colsXml = opts.colWidths.map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('');
        const headHex = opts.headerHex || 'FF0B1F3A';
        const sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols>' + colsXml + '</cols><sheetData>' + rows.join('') + '</sheetData><mergeCells count="2"><mergeCell ref="A1:' + lastCol + '1"/><mergeCell ref="A2:' + lastCol + '2"/></mergeCells></worksheet>';
        const styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0"/><numFmt numFmtId="165" formatCode="&quot;Rp &quot;#,##0;&quot;-Rp &quot;#,##0;&quot;Rp &quot;0"/></numFmts><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="13"/><color rgb="' + headHex + '"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="' + headHex + '"/><name val="Calibri"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="' + headHex + '"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF1F5F9"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFCBD5E1"/></left><right style="thin"><color rgb="FFCBD5E1"/></right><top style="thin"><color rgb="FFCBD5E1"/></top><bottom style="thin"><color rgb="FFCBD5E1"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="10"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right"/></xf><xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right"/></xf><xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="164" fontId="3" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right"/></xf><xf numFmtId="165" fontId="3" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
        const zip = buildZip([
          { name: '[Content_Types].xml', content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>' },
          { name: '_rels/.rels', content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
          { name: 'xl/workbook.xml', content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="' + xmlEsc((opts.sheetName || 'Data').slice(0, 31)) + '" sheetId="1" r:id="rId1"/></sheets></workbook>' },
          { name: 'xl/_rels/workbook.xml.rels', content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
          { name: 'xl/styles.xml', content: styles },
          { name: 'xl/worksheets/sheet1.xml', content: sheet }
        ]);
        triggerDownload(new Blob([zip], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), opts.filename);
        showToast('Excel (' + opts.filename + ') berhasil diunduh.');
      }

      function exportSimplePdf(opts) {
        const cols = opts.cols;
        const marginX = 36, topY = 801.89, botLim = 50;
        const headerRgb = opts.headerRgb || [0.043, 0.122, 0.227];
        const accentRgb = opts.accentRgb || [0.078, 0.722, 0.651];
        const pages = []; let ops = []; let cy = topY;
        function sFill(c) { ops.push(c[0].toFixed(3) + ' ' + c[1].toFixed(3) + ' ' + c[2].toFixed(3) + ' rg'); }
        function sStroke(c) { ops.push(c[0].toFixed(3) + ' ' + c[1].toFixed(3) + ' ' + c[2].toFixed(3) + ' RG'); }
        function dTxt(t, x, y, sz, b, c) { sFill(c); ops.push('BT /' + (b ? 'F2' : 'F1') + ' ' + sz + ' Tf ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' Td (' + pdfSan(t) + ') Tj ET'); }

        function head(first) {
          cy = topY;
          if (first) {
            sFill(headerRgb); ops.push('36 ' + (cy - 48).toFixed(2) + ' 523.28 48 re f');
            sFill(accentRgb); ops.push('36 ' + (cy - 50).toFixed(2) + ' 523.28 2 re f');
            dTxt(opts.title, 50, cy - 22, 14.5, true, [1, 1, 1]);
            dTxt(opts.subtitle, 50, cy - 38, 9.5, false, [0.92, 0.96, 1]);
            cy -= 62;
            if (opts.summaryLine) {
              sFill([0.95, 0.97, 0.99]); sStroke([0.82, 0.85, 0.90]); ops.push('0.6 w 36 ' + (cy - 22).toFixed(2) + ' 523.28 22 re B');
              dTxt(truncPdf(opts.summaryLine, 505, 8.8, true), 44, cy - 14.5, 8.8, true, headerRgb);
              cy -= 32;
            }
          } else {
            dTxt(opts.title + ' (Lanjutan)', 36, cy - 12, 10, true, headerRgb);
            cy -= 24;
          }
          let x = marginX; sStroke([0.2, 0.28, 0.36]); ops.push('0.6 w');
          cols.forEach(function (col) {
            sFill(headerRgb); ops.push(x.toFixed(2) + ' ' + (cy - 22).toFixed(2) + ' ' + col.w.toFixed(2) + ' 22 re B');
            dTxt(col.title, x + Math.max(4, (col.w - estW(col.title, 8.8, true)) / 2), cy - 14.5, 8.8, true, [1, 1, 1]);
            x += col.w;
          });
          cy -= 22;
        }

        head(true);
        opts.rows.forEach(function (vals, idx) {
          if (cy - 19 < botLim + 24) { pages.push(ops.join('\\n')); ops = []; head(false); }
          const bg = idx % 2 === 0 ? [1, 1, 1] : [0.97, 0.98, 0.99];
          let x = marginX; sStroke([0.85, 0.88, 0.92]); ops.push('0.5 w');
          cols.forEach(function (col, i) {
            sFill(bg); ops.push(x.toFixed(2) + ' ' + (cy - 19).toFixed(2) + ' ' + col.w.toFixed(2) + ' 19 re B');
            const t = truncPdf(vals[i] || '', col.w - 8, 8.3, false);
            const tw = estW(t, 8.3, false);
            let tx = x + 4;
            if (col.align === 'center') tx = x + Math.max(4, (col.w - tw) / 2);
            else if (col.align === 'right') tx = x + col.w - tw - 5;
            dTxt(t, tx, cy - 12.8, 8.3, false, [0.06, 0.09, 0.16]);
            x += col.w;
          });
          cy -= 19;
        });

        if (opts.footer) {
          if (cy - 22 < botLim) { pages.push(ops.join('\\n')); ops = []; head(false); }
          let fx = marginX; sStroke([0.2, 0.28, 0.36]); ops.push('0.6 w');
          cols.forEach(function (col, i) {
            sFill([0.93, 0.96, 1]); ops.push(fx.toFixed(2) + ' ' + (cy - 22).toFixed(2) + ' ' + col.w.toFixed(2) + ' 22 re B');
            const t = truncPdf(opts.footer[i] || '', col.w - 8, 8.5, true);
            const tw = estW(t, 8.5, true);
            const tx = col.align === 'right' ? (fx + col.w - tw - 5) : (fx + 5);
            dTxt(t, tx, cy - 14.5, 8.5, true, headerRgb);
            fx += col.w;
          });
        }
        pages.push(ops.join('\\n'));
        const pdfBytes = assemblePdf(pages, 'Helvetica', 'Helvetica-Bold');
        triggerDownload(new Blob([pdfBytes], { type: 'application/pdf' }), opts.filename);
        showToast('PDF (' + opts.filename + ') berhasil diunduh.');
      }

      /* =====================================================================
         8. HALAMAN 1: PERFORMA (100% RUMUS ASLI DIPERTAHANKAN)
         ===================================================================== */
      function perfGetMonthRecords(y, m) {
        const key = getMonthKey(y || appState.year, m || appState.month);
        return perfState.records.filter(function (r) { return r.monthKey === key; });
      }
      function perfSortRecords(list) {
        return list.slice().sort(function (a, b) {
          const ha = Boolean(a.date), hb = Boolean(b.date);
          if (ha && !hb) return -1;
          if (!ha && hb) return 1;
          if (ha && hb) {
            if (a.date < b.date) return perfState.sortAsc ? -1 : 1;
            if (a.date > b.date) return perfState.sortAsc ? 1 : -1;
          }
          return (a.createdAt || 0) - (b.createdAt || 0);
        });
      }
      function perfBuildDateMap() {
        const map = new Map();
        perfState.records.forEach(function (r) { if (r.date) map.set(r.date, r); });
        return map;
      }
      function perfPrevDayIso(iso) {
        if (!iso || !/^\\d{4}-\\d{2}-\\d{2}$/.test(iso)) return '';
        const p = iso.split('-').map(Number);
        const d = new Date(p[0], p[1] - 1, p[2]);
        d.setDate(d.getDate() - 1);
        return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
      }
      function perfComputeDelta(rec, dateMap) {
        if (!rec || !rec.date) return { text: '-', cat: 'flat', html: '<span class="c-flat">—</span>' };
        const prev = dateMap.get(perfPrevDayIso(rec.date));
        if (!prev) return { text: 'data awal', cat: 'flat', html: '<span class="c-flat">data awal</span>' };
        const dk = safeNum(rec.klik) - safeNum(prev.klik);
        const dp = safeNum(rec.pesanan) - safeNum(prev.pesanan);
        const dc = safeNum(rec.komisi) - safeNum(prev.komisi);
        const kTxt = dk > 0 ? 'naik ' + formatIntID(dk) + ' klik' : (dk < 0 ? 'turun ' + formatIntID(Math.abs(dk)) + ' klik' : 'stabil');
        const kCls = dk > 0 ? 'c-up' : (dk < 0 ? 'c-down' : 'c-flat');
        const pTxt = dp > 0 ? '+' + formatIntID(dp) : (dp < 0 ? '-' + formatIntID(Math.abs(dp)) : 'stabil');
        const pCls = dp > 0 ? 'c-up' : (dp < 0 ? 'c-down' : 'c-flat');
        const cTxt = dc > 0 ? '+' + formatIntID(dc) : (dc < 0 ? '-' + formatIntID(Math.abs(dc)) : 'stabil');
        const cCls = dc > 0 ? 'c-up' : (dc < 0 ? 'c-down' : 'c-flat');
        const isUp = dp > 0 || dc > 0 || (dk > 0 && dp >= 0 && dc >= 0);
        const isDown = !isUp && (dp < 0 || dc < 0 || dk < 0);
        const cat = isUp ? 'up' : (isDown ? 'down' : 'flat');
        const st = isDown ? 'turun' : 'stabil';
        return {
          text: 'klik: ' + kTxt + ' | pesanan: ' + pTxt + ' | komisi: ' + cTxt + ' (' + st + ')',
          cat: cat,
          html: '<div class="perf-note-box"><div class="perf-note-line"><span><span class="c-lbl-klik">klik :</span> <span class="' + kCls + '">' + escapeHtml(kTxt) + '</span></span><span class="perf-badge ' + st + '">' + st + '</span></div><div><span class="c-lbl-pes">pesanan :</span> <span class="' + pCls + '">' + escapeHtml(pTxt) + '</span></div><div><span class="c-lbl-kom">komisi :</span> <span class="' + cCls + '">' + escapeHtml(cTxt) + '</span></div></div>'
        };
      }
      function perfNextAvailableDate(y, m) {
        const key = getMonthKey(y, m);
        const used = new Set(perfState.records.filter(function (r) { return r.date; }).map(function (r) { return r.date; }));
        const maxD = getDaysInMonth(y, m);
        const isNow = now.getFullYear() === y && (now.getMonth() + 1) === m;
        const startD = isNow ? now.getDate() : maxD;
        for (let d = startD; d >= 1; d--) { const cand = key + '-' + pad2(d); if (!used.has(cand)) return cand; }
        for (let d = startD + 1; d <= maxD; d++) { const cand = key + '-' + pad2(d); if (!used.has(cand)) return cand; }
        return '';
      }
      function getPerformaTotalKomisi(y, m) {
        const key = getMonthKey(y, m);
        let total = 0;
        perfState.records.forEach(function (r) { if (r.monthKey === key) total += safeNum(r.komisi); });
        return total;
      }
      function perfUpdateTotals() {
        const mRecs = perfGetMonthRecords();
        let tk = 0, tp = 0, tc = 0;
        mRecs.forEach(function (r) { tk += safeNum(r.klik); tp += safeNum(r.pesanan); tc += safeNum(r.komisi); });
        perfTotalKlik.textContent = formatIntID(tk);
        perfTotalPesanan.textContent = formatIntID(tp);
        perfTotalKomisi.textContent = formatRupiah(tc, true);
        perfFootKlik.textContent = formatIntID(tk);
        perfFootPesanan.textContent = formatIntID(tp);
        perfFootKomisi.textContent = formatRupiah(tc, true);
        cairUpdateBalancesOnly();
        if (appState.activeTab === 'diagram') renderDiagram();
      }
      function perfRefreshNotes() {
        const map = perfBuildDateMap();
        perfTableBody.querySelectorAll('tr[data-perf-id]').forEach(function (tr) {
          const rec = perfState.records.find(function (r) { return r.id === tr.dataset.perfId; });
          const cell = tr.querySelector('.perf-note-cell');
          if (rec && cell) cell.innerHTML = perfComputeDelta(rec, map).html;
        });
      }

      function renderPerforma() {
        const pLabel = getPeriodLabel(appState.year, appState.month);
        perfPeriodLabel.textContent = pLabel;
        perfSortIcon.innerHTML = perfState.sortAsc ? '&uarr;' : '&darr;';
        const monthRecs = perfSortRecords(perfGetMonthRecords());
        perfUpdateTotals();

        const dateMap = perfBuildDateMap();
        const q = perfState.searchQuery.trim().toLowerCase();
        const tf = perfState.trendFilter;
        const visible = monthRecs.filter(function (r) {
          const delta = perfComputeDelta(r, dateMap);
          if (tf !== 'all' && delta.cat !== tf) return false;
          if (!q) return true;
          return formatShortDate(r.date).toLowerCase().includes(q) || (r.date || '').includes(q) || delta.text.toLowerCase().includes(q);
        });

        perfCountBadge.textContent = visible.length + ' baris' + ((q || tf !== 'all') ? ' (filter)' : '');
        perfTableBody.innerHTML = '';

        if (visible.length === 0) {
          const tr = document.createElement('tr');
          tr.innerHTML = '<td colspan="5" style="text-align:center; padding:26px 12px; color:#64748B;"><div style="margin-bottom:8px; font-weight:600;">' + ((q || tf !== 'all') ? 'Tidak ada data yang cocok dengan filter.' : 'Belum ada catatan performa pada ' + escapeHtml(pLabel)) + '</div>' + ((!q && tf === 'all') ? '<button type="button" class="btn btn-sm btn-teal perf-empty-add">+ Tambah Baris</button>' : '') + '</td>';
          perfTableBody.appendChild(tr);
          return;
        }

        visible.forEach(function (rec) {
          const tr = document.createElement('tr');
          tr.dataset.perfId = rec.id;
          const disp = formatShortDate(rec.date);
          const delta = perfComputeDelta(rec, dateMap);
          tr.innerHTML =
            '<td><div style="display:flex; align-items:center; gap:5px;">' +
              '<div class="perf-pm-stack">' +
                '<button type="button" class="perf-pm-btn add perf-add-row" title="Tambah baris di bawah" aria-label="Tambah baris">+</button>' +
                '<button type="button" class="perf-pm-btn del perf-del-row" title="Hapus baris" aria-label="Hapus baris">&minus;</button>' +
              '</div>' +
              '<div class="perf-date-wrap" style="flex:1;">' +
                '<span class="perf-date-disp tabular-nums" style="font-size:12px; font-weight:700; color:' + (disp ? '#0B1F3A' : '#94A3B8') + ';">' + (disp || 'Pilih tgl') + '</span>' +
                '<svg width="13" height="13" style="color:#0D9488; pointer-events:none;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' +
                '<input type="date" class="perf-date-native" value="' + escapeHtml(rec.date || '') + '" aria-label="Pilih tanggal">' +
              '</div>' +
            '</div></td>' +
            '<td><input type="text" inputmode="numeric" data-pfield="klik" class="perf-input right tabular-nums" placeholder="0" value="' + (rec.klik === '' ? '' : escapeHtml(rec.klik)) + '" aria-label="Klik"></td>' +
            '<td><input type="text" inputmode="numeric" data-pfield="pesanan" class="perf-input right tabular-nums" placeholder="0" value="' + (rec.pesanan === '' ? '' : escapeHtml(rec.pesanan)) + '" aria-label="Pesanan"></td>' +
            '<td><div class="rp-wrap"><span class="rp-prefix">Rp</span><input type="text" inputmode="numeric" data-pfield="komisi" class="perf-input right rp tabular-nums" placeholder="0" value="' + (rec.komisi === '' ? '' : formatIntID(rec.komisi)) + '" aria-label="Komisi"></div></td>' +
            '<td class="perf-note-cell">' + delta.html + '</td>';
          perfTableBody.appendChild(tr);
        });
      }

      function perfAddRow(afterId) {
        const key = getMonthKey(appState.year, appState.month);
        const autoDate = perfNextAvailableDate(appState.year, appState.month);
        const rec = { id: genId('pf'), monthKey: key, date: autoDate, klik: '', pesanan: '', komisi: '', createdAt: Date.now() };
        if (afterId) {
          const idx = perfState.records.findIndex(function (r) { return r.id === afterId; });
          if (idx >= 0) perfState.records.splice(idx + 1, 0, rec);
          else perfState.records.unshift(rec);
        } else {
          perfState.records.unshift(rec);
        }
        perfState.searchQuery = ''; perfState.trendFilter = 'all';
        perfSearchInput.value = ''; perfTrendFilter.value = 'all'; perfClearSearchBtn.classList.add('hidden');
        logHistory('Performa', 'Tambah baris performa (' + (autoDate || key) + ')');
        savePerforma(true);
        renderPerforma();
        const inp = perfTableBody.querySelector('tr[data-perf-id="' + rec.id + '"] input[data-pfield="klik"]');
        if (inp) inp.focus();
      }

      perfAddTopBtn.addEventListener('click', function () { perfAddRow(null); });
      perfTableBody.addEventListener('click', function (e) {
        if (e.target.closest('.perf-empty-add')) { perfAddRow(null); return; }
        const addBtn = e.target.closest('.perf-add-row');
        if (addBtn) {
          const tr = addBtn.closest('tr[data-perf-id]');
          perfAddRow(tr ? tr.dataset.perfId : null);
          return;
        }
        const del = e.target.closest('.perf-del-row');
        if (del) {
          const tr = del.closest('tr[data-perf-id]');
          if (!tr) return;
          const id = tr.dataset.perfId;
          const rec = perfState.records.find(function (r) { return r.id === id; });
          const label = rec && rec.date ? 'tanggal ' + formatShortDate(rec.date) : 'baris kosong ini';
          openConfirm({
            title: 'Hapus Baris Performa', danger: true, confirmText: 'Ya, Hapus',
            html: 'Apakah Anda yakin ingin menghapus catatan performa <strong>' + escapeHtml(label) + '</strong>?',
            onConfirm: function () {
              perfState.records = perfState.records.filter(function (r) { return r.id !== id; });
              logHistory('Performa', 'Hapus baris ' + label);
              savePerforma(true); renderPerforma();
            }
          });
        }
      });

      perfTableBody.addEventListener('change', function (e) {
        if (!e.target.classList.contains('perf-date-native')) return;
        const tr = e.target.closest('tr[data-perf-id]');
        if (!tr) return;
        const rec = perfState.records.find(function (r) { return r.id === tr.dataset.perfId; });
        if (!rec) return;
        const newIso = e.target.value;
        if (newIso && perfState.records.some(function (r) { return r.date === newIso && r.id !== rec.id; })) {
          e.target.value = rec.date || '';
          showToast('Tanggal ' + formatShortDate(newIso) + ' sudah ada!', 'error');
          return;
        }
        rec.date = newIso;
        if (newIso) {
          rec.monthKey = newIso.slice(0, 7);
          appState.year = parseInt(newIso.slice(0, 4), 10);
          appState.month = parseInt(newIso.slice(5, 7), 10);
          initGlobalSelectors();
        }
        savePerforma(true); renderPerforma();
      });

      perfTableBody.addEventListener('input', function (e) {
        const field = e.target.getAttribute('data-pfield');
        if (!field) return;
        const tr = e.target.closest('tr[data-perf-id]');
        if (!tr) return;
        const rec = perfState.records.find(function (r) { return r.id === tr.dataset.perfId; });
        if (!rec) return;
        const parsed = parseDigits(e.target.value);
        if (parsed.neg) showToast('Angka tidak boleh negatif.', 'warn');
        rec[field] = parsed.val;
        e.target.value = parsed.val === '' ? '' : (field === 'komisi' ? formatIntID(parsed.num) : String(parsed.num));
        if (!rec.date && parsed.val !== '') {
          const auto = perfNextAvailableDate(appState.year, appState.month);
          if (auto) {
            rec.date = auto; rec.monthKey = auto.slice(0, 7);
            const sp = tr.querySelector('.perf-date-disp'), dt = tr.querySelector('.perf-date-native');
            if (sp) { sp.textContent = formatShortDate(auto); sp.style.color = '#0B1F3A'; }
            if (dt) dt.value = auto;
          }
        }
        perfUpdateTotals(); perfRefreshNotes(); savePerforma(false);
      });

      perfToggleSummaryBtn.addEventListener('click', function () {
        const h = perfSummaryPanel.classList.toggle('hidden');
        perfToggleSummaryBtn.setAttribute('aria-expanded', String(!h));
        perfToggleSummaryText.textContent = h ? 'Ringkasan' : 'Sembunyikan';
        perfToggleSummaryIcon.classList.toggle('rotated', !h);
      });
      perfToggleToolsBtn.addEventListener('click', function () {
        const h = perfToolsPanel.classList.toggle('hidden');
        perfToggleToolsBtn.setAttribute('aria-expanded', String(!h));
        perfToggleToolsText.textContent = h ? 'Fitur & Ekspor' : 'Sembunyikan Fitur';
        perfToggleToolsIcon.classList.toggle('rotated', !h);
      });
      perfToggleFilterBtn.addEventListener('click', function () {
        const h = perfFilterDrawer.classList.toggle('hidden');
        perfToggleFilterBtn.setAttribute('aria-expanded', String(!h));
        if (!h) perfSearchInput.focus();
      });
      perfSortDateBtn.addEventListener('click', function () {
        perfState.sortAsc = !perfState.sortAsc; renderPerforma();
        showToast(perfState.sortAsc ? 'Urutan: Terlama → Terbaru' : 'Urutan: Terbaru → Terlama');
      });
      perfSearchInput.addEventListener('input', function () {
        perfState.searchQuery = perfSearchInput.value;
        perfClearSearchBtn.classList.toggle('hidden', !perfState.searchQuery);
        renderPerforma();
      });
      perfClearSearchBtn.addEventListener('click', function () {
        perfState.searchQuery = ''; perfSearchInput.value = ''; perfClearSearchBtn.classList.add('hidden'); renderPerforma();
      });
      perfTrendFilter.addEventListener('change', function () { perfState.trendFilter = perfTrendFilter.value || 'all'; renderPerforma(); });
      perfPrintBtn.addEventListener('click', function () { window.print(); });

      function loadQuickInputDate(iso) {
        qiDateInput.value = iso;
        const ex = perfState.records.find(function (r) { return r.date === iso; });
        if (ex) {
          qiKlikInput.value = ex.klik === '' ? '' : String(ex.klik);
          qiPesananInput.value = ex.pesanan === '' ? '' : String(ex.pesanan);
          qiKomisiInput.value = ex.komisi === '' ? '' : formatIntID(ex.komisi);
          qiDateHint.textContent = 'Tanggal ini sudah tercatat — Simpan akan memperbarui datanya.';
        } else {
          qiKlikInput.value = ''; qiPesananInput.value = ''; qiKomisiInput.value = '';
          qiDateHint.textContent = 'Tanggal baru — Simpan akan menambahkannya ke tabel.';
        }
      }
      perfQuickInputBtn.addEventListener('click', function () {
        const today = getTodayIso(), key = getMonthKey(appState.year, appState.month);
        const def = today.slice(0, 7) === key ? today : (perfNextAvailableDate(appState.year, appState.month) || (key + '-01'));
        loadQuickInputDate(def); quickInputModal.classList.add('open');
        setTimeout(function () { qiKlikInput.focus(); }, 50);
      });
      qiCloseBtn.addEventListener('click', function () { quickInputModal.classList.remove('open'); });
      quickInputModal.addEventListener('click', function (e) { if (e.target === quickInputModal) quickInputModal.classList.remove('open'); });
      qiDateInput.addEventListener('change', function () { loadQuickInputDate(qiDateInput.value); });
      qiKlikInput.addEventListener('input', function () { const p = parseDigits(qiKlikInput.value); qiKlikInput.value = p.val === '' ? '' : String(p.num); });
      qiPesananInput.addEventListener('input', function () { const p = parseDigits(qiPesananInput.value); qiPesananInput.value = p.val === '' ? '' : String(p.num); });
      qiKomisiInput.addEventListener('input', function () { const p = parseDigits(qiKomisiInput.value); qiKomisiInput.value = p.val === '' ? '' : formatIntID(p.num); });
      qiResetBtn.addEventListener('click', function () { qiKlikInput.value = ''; qiPesananInput.value = ''; qiKomisiInput.value = ''; qiKlikInput.focus(); });
      quickInputForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const iso = qiDateInput.value || getTodayIso();
        const k = parseDigits(qiKlikInput.value).val, p = parseDigits(qiPesananInput.value).val, c = parseDigits(qiKomisiInput.value).val;
        const mKey = iso.slice(0, 7);
        let rec = perfState.records.find(function (r) { return r.date === iso; });
        if (rec) { rec.klik = k; rec.pesanan = p; rec.komisi = c; rec.monthKey = mKey; }
        else { perfState.records.unshift({ id: genId('pf'), monthKey: mKey, date: iso, klik: k, pesanan: p, komisi: c, createdAt: Date.now() }); }
        appState.year = parseInt(iso.slice(0, 4), 10); appState.month = parseInt(iso.slice(5, 7), 10);
        initGlobalSelectors(); logHistory('Performa', 'Simpan cepat tanggal ' + iso);
        savePerforma(true); quickInputModal.classList.remove('open'); renderAllModules();
      });

      perfBackupBtn.addEventListener('click', function () {
        const blob = new Blob([JSON.stringify({ app: 'TRACKER PERFORMA', user: appState.userName, exportedAt: new Date().toISOString(), records: perfState.records }, null, 2)], { type: 'application/json' });
        triggerDownload(blob, 'Backup_Performa_' + getTodayIso() + '.json');
        showToast('Backup JSON Performa berhasil diunduh.');
      });
      perfRestoreBtn.addEventListener('click', function () { perfRestoreFileInput.value = ''; perfRestoreFileInput.click(); });
      perfRestoreFileInput.addEventListener('change', function () {
        const f = perfRestoreFileInput.files && perfRestoreFileInput.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = function (ev) {
          try {
            const parsed = JSON.parse(String(ev.target.result));
            if (!parsed || !Array.isArray(parsed.records)) { showToast('Format JSON Performa tidak valid.', 'error'); return; }
            openConfirm({
              title: 'Pulihkan Data Performa', danger: false, confirmText: 'Ya, Pulihkan',
              html: 'File berisi <strong>' + parsed.records.length + ' catatan</strong> performa. Data Performa saat ini akan diganti. Lanjutkan?',
              onConfirm: function () {
                perfState.records = validatePerformaRecords(parsed.records);
                logHistory('Performa', 'Restore ' + perfState.records.length + ' baris');
                savePerforma(false); renderAllModules(); showToast('Data Performa berhasil dipulihkan.');
              }
            });
          } catch (err) { showToast('Gagal membaca file JSON.', 'error'); }
        };
        r.readAsText(f);
      });
      perfDeleteAllBtn.addEventListener('click', function () {
        const key = getMonthKey(appState.year, appState.month), pLabel = getPeriodLabel(appState.year, appState.month), count = perfGetMonthRecords().length;
        if (count === 0) { showToast('Tidak ada data performa pada ' + pLabel + '.', 'warn'); return; }
        openConfirm({
          title: 'Hapus Semua Data Performa', danger: true, confirmText: 'Ya, Hapus Bulan Ini',
          html: 'Apakah Anda yakin ingin menghapus <strong>' + count + ' baris</strong> performa pada periode <strong>' + escapeHtml(pLabel) + '</strong>?',
          onConfirm: function () {
            perfState.records = perfState.records.filter(function (r) { return r.monthKey !== key; });
            logHistory('Performa', 'Hapus semua periode ' + pLabel);
            savePerforma(true); renderAllModules();
          }
        });
      });

      perfExportExcelBtn.addEventListener('click', function () {
        const pLabel = getPeriodLabel(appState.year, appState.month), recs = perfSortRecords(perfGetMonthRecords()), map = perfBuildDateMap();
        let tk = 0, tp = 0, tc = 0;
        const rows = recs.map(function (r) {
          const k = safeNum(r.klik), p = safeNum(r.pesanan), c = safeNum(r.komisi);
          tk += k; tp += p; tc += c;
          return [r.date ? formatShortDate(r.date) : '-', k, p, c, perfComputeDelta(r, map).text];
        });
        exportSimpleXlsx({
          title: 'TRACKER PERFORMA - CATATAN PERFORMA HARIAN',
          subtitle: 'Nama: ' + appState.userName + '  |  Periode: ' + pLabel,
          headers: ['Tanggal', 'Klik', 'Pesanan', 'Komisi (Rp)', 'Catatan'],
          rows: rows, footer: ['TOTAL', tk, tp, tc, ''], moneyCols: [3],
          colWidths: [15, 12, 12, 20, 42], sheetName: pLabel, headerHex: 'FF0B1F3A',
          filename: 'Tracker_Performa_' + MONTHS[appState.month - 1] + '_' + appState.year + '.xlsx'
        });
      });
      perfExportPdfBtn.addEventListener('click', function () {
        const pLabel = getPeriodLabel(appState.year, appState.month), recs = perfSortRecords(perfGetMonthRecords()), map = perfBuildDateMap();
        let tk = 0, tp = 0, tc = 0;
        const rows = recs.map(function (r) {
          const k = safeNum(r.klik), p = safeNum(r.pesanan), c = safeNum(r.komisi);
          tk += k; tp += p; tc += c;
          return [r.date ? formatShortDate(r.date) : '-', formatIntID(k), formatIntID(p), formatRupiah(c, true), perfComputeDelta(r, map).text];
        });
        exportSimplePdf({
          title: 'TRACKER PERFORMA', subtitle: 'Nama: ' + appState.userName + '   |   Periode: ' + pLabel,
          summaryLine: 'Total Klik: ' + formatIntID(tk) + '   |   Total Pesanan: ' + formatIntID(tp) + '   |   Total Komisi: ' + formatRupiah(tc, true),
          cols: [{ title: 'Tanggal', w: 72, align: 'center' }, { title: 'Klik', w: 58, align: 'right' }, { title: 'Pesanan', w: 62, align: 'right' }, { title: 'Komisi (Rp)', w: 105, align: 'right' }, { title: 'Catatan (vs H-1)', w: 226.28, align: 'left' }],
          rows: rows, footer: ['TOTAL', formatIntID(tk), formatIntID(tp), formatRupiah(tc, true), ''],
          headerRgb: [0.043, 0.122, 0.227], accentRgb: [0.078, 0.722, 0.651],
          filename: 'Tracker_Performa_' + MONTHS[appState.month - 1] + '_' + appState.year + '.pdf'
        });
      });

      /* =====================================================================
         9. HALAMAN 2: ALUR PENCAIRAN (100% RUMUS ASLI + SINKRON PERFORMA)
         ===================================================================== */
      function cairGetPeriodByKey(y, m) {
        const key = getMonthKey(y, m);
        if (!cairState.periods[key]) {
          const first = key + '-01';
          cairState.periods[key] = {
            saldoAwal: 0, saldoAwalDate: first, pendapatanDate: first,
            pendapatanDesc: 'Pendapatan', pendapatanAmount: DEFAULT_PENDAPATAN, transactions: []
          };
        }
        return cairState.periods[key];
      }
      function cairGetPeriod() { return cairGetPeriodByKey(appState.year, appState.month); }

      function cairComputeFor(period, y, m) {
        const linkedKomisi = getPerformaTotalKomisi(y, m);
        period.saldoAwal = linkedKomisi;
        const sa = Math.max(0, Number(linkedKomisi) || 0);
        const pend = Math.max(0, Number(period.pendapatanAmount) || 0);
        let bal = sa + pend;
        const saldoAfterPend = bal;
        let td = pend, tk = 0;
        const txs = period.transactions.map(function (tx) {
          const d = Math.max(0, Number(tx.debit) || 0);
          const k = Math.max(0, Number(tx.kredit) || 0);
          bal = bal + d - k;
          td += d; tk += k;
          return { id: tx.id, date: tx.date || '', desc: tx.desc || '', debit: d, kredit: k, saldo: bal };
        });
        return { saldoAwal: sa, pendapatanAmount: pend, saldoAfterPend: saldoAfterPend, transactions: txs, totalDebit: td, totalKredit: tk, sisaSaldo: bal, txCount: txs.length };
      }
      function cairCompute(period) { return cairComputeFor(period, appState.year, appState.month); }

      function cairUpdateBalancesOnly() {
        const period = cairGetPeriod(), calc = cairCompute(period);
        const saS = $('cair-sa-s'); if (saS) saS.textContent = formatRupiah(calc.saldoAwal, false);
        const pendS = $('cair-pend-s');
        if (pendS) { pendS.textContent = formatRupiah(calc.saldoAfterPend, false); pendS.classList.toggle('saldo-negative', calc.saldoAfterPend < 0); }
        let nIdx = 0;
        calc.transactions.forEach(function (tx) {
          const tr = cairTableBody.querySelector('tr[data-tx-id="' + tx.id + '"]'); if (!tr) return;
          tr.classList.remove('row-debit', 'row-kredit', 'row-neutral-odd', 'row-neutral-even');
          if (tx.debit > 0) tr.classList.add('row-debit');
          else if (tx.kredit > 0) tr.classList.add('row-kredit');
          else { nIdx++; tr.classList.add(nIdx % 2 === 1 ? 'row-neutral-odd' : 'row-neutral-even'); }
          const sc = tr.querySelector('.saldo-cell');
          if (sc) { sc.textContent = formatRupiah(tx.saldo, false); sc.classList.toggle('saldo-negative', tx.saldo < 0); }
        });
        cairSummaryDebit.textContent = formatRupiah(calc.totalDebit, false);
        cairSummaryKredit.textContent = formatRupiah(calc.totalKredit, false);
        cairSummaryCount.textContent = calc.txCount + ' Transaksi';
        cairSummarySaldo.textContent = formatRupiah(calc.sisaSaldo, false);
        cairSummarySaldo.classList.toggle('saldo-negative', calc.sisaSaldo < 0);
        cairFooterDebit.textContent = formatRupiah(calc.totalDebit, false);
        cairFooterKredit.textContent = formatRupiah(calc.totalKredit, false);
        cairFooterSaldo.textContent = formatRupiah(calc.sisaSaldo, false);
      }

      function renderPencairan() {
        const period = cairGetPeriod(), calc = cairCompute(period), pLabel = getPeriodLabel(appState.year, appState.month);
        cairPeriodLabel.textContent = pLabel;
        cairSortLabel.innerHTML = cairState.sortAsc ? 'Urutkan Tanggal &uarr;' : 'Urutkan Tanggal &darr;';
        cairSortHeaderArrow.innerHTML = cairState.sortAsc ? '&uarr;' : '&darr;';
        const q = cairState.searchQuery.trim().toLowerCase(), tf = cairState.typeFilter;
        cairTableBody.innerHTML = '';

        // 1. Saldo Awal
        const trSa = document.createElement('tr');
        trSa.className = 'row-saldo-awal';
        trSa.innerHTML =
          '<td class="col-tanggal"><input type="date" class="cair-input date-input" id="cairSaDate" aria-label="Tanggal Saldo Awal"></td>' +
          '<td class="col-keterangan">Saldo Awal<span class="sync-tag">Komisi Performa</span></td>' +
          '<td class="col-debit"><span class="muted-dash">—</span></td>' +
          '<td class="col-kredit"><span class="muted-dash">—</span></td>' +
          '<td class="col-saldo saldo-readonly tabular-nums" id="cair-sa-s"></td>';
        cairTableBody.appendChild(trSa);
        const saD = trSa.querySelector('#cairSaDate'); saD.value = period.saldoAwalDate || (getMonthKey(appState.year, appState.month) + '-01');
        trSa.querySelector('#cair-sa-s').textContent = formatRupiah(calc.saldoAwal, false);
        saD.addEventListener('change', function () { period.saldoAwalDate = saD.value; savePencairan(true); });

        // 2. Pendapatan (tombol + / - di kiri)
        const trPend = document.createElement('tr');
        trPend.className = 'row-pendapatan';
        trPend.innerHTML =
          '<td class="col-tanggal"><div class="date-cell-flex">' +
            '<div class="row-pm-stack">' +
              '<button type="button" class="row-pm-btn add-btn" id="cairAddFromPend" title="Tambah baris di bagian atas" aria-label="Tambah baris">+</button>' +
              '<button type="button" class="row-pm-btn del-btn" disabled title="Baris Pendapatan tidak dapat dihapus" aria-label="Tidak dapat dihapus">&minus;</button>' +
            '</div>' +
            '<input type="date" class="cair-input date-input" id="cairPendDate" aria-label="Tanggal Pendapatan">' +
          '</div></td>' +
          '<td class="col-keterangan"><input type="text" class="cair-input" id="cairPendDesc" aria-label="Keterangan Pendapatan"></td>' +
          '<td class="col-debit"><input type="text" inputmode="numeric" class="cair-input money-input tabular-nums" id="cairPendDebit" aria-label="Debit Pendapatan"></td>' +
          '<td class="col-kredit"><span class="muted-dash">—</span></td>' +
          '<td class="col-saldo saldo-readonly tabular-nums" id="cair-pend-s"></td>';
        cairTableBody.appendChild(trPend);

        const pD = trPend.querySelector('#cairPendDate'), pDesc = trPend.querySelector('#cairPendDesc'), pDeb = trPend.querySelector('#cairPendDebit');
        pD.value = period.pendapatanDate || (getMonthKey(appState.year, appState.month) + '-01');
        pDesc.value = period.pendapatanDesc || 'Pendapatan';
        pDeb.value = formatRupiah(calc.pendapatanAmount, false);
        trPend.querySelector('#cair-pend-s').textContent = formatRupiah(calc.saldoAfterPend, false);

        pD.addEventListener('change', function () { period.pendapatanDate = pD.value; savePencairan(true); });
        pDesc.addEventListener('input', function () { period.pendapatanDesc = pDesc.value; savePencairan(true); });
        pDeb.addEventListener('focus', function () { pDeb.value = period.pendapatanAmount ? String(period.pendapatanAmount) : ''; pDeb.select(); });
        pDeb.addEventListener('input', function () {
          const p = parseDigits(pDeb.value);
          if (p.neg) { showToast('Nominal tidak boleh negatif.', 'warn'); pDeb.value = p.num ? String(p.num) : ''; }
          period.pendapatanAmount = p.num; cairUpdateBalancesOnly(); savePencairan(true);
        });
        pDeb.addEventListener('blur', function () { pDeb.value = formatRupiah(period.pendapatanAmount, false); });
        trPend.querySelector('#cairAddFromPend').addEventListener('click', function (e) { e.stopPropagation(); cairAddRow(0); });

        // 3. Baris Transaksi
        const visible = calc.transactions.filter(function (tx) {
          if (tf === 'debit' && tx.debit <= 0) return false;
          if (tf === 'kredit' && tx.kredit <= 0) return false;
          if (!q) return true;
          return (tx.desc || '').toLowerCase().includes(q) || formatSlashDate(tx.date).includes(q);
        });
        const isFilt = Boolean(q) || tf !== 'all';
        cairCountBadge.textContent = visible.length + ' transaksi' + (isFilt ? ' (filter)' : '');

        let nIdx = 0;
        visible.forEach(function (tx) {
          const orig = period.transactions.find(function (t) { return t.id === tx.id; });
          const tr = document.createElement('tr');
          tr.setAttribute('data-tx-id', tx.id);
          let cls = 'row-selectable ';
          if (tx.debit > 0) cls += 'row-debit';
          else if (tx.kredit > 0) cls += 'row-kredit';
          else { nIdx++; cls += (nIdx % 2 === 1 ? 'row-neutral-odd' : 'row-neutral-even'); }
          if (cairState.selectedRowId === tx.id) cls += ' row-selected';
          tr.className = cls;

          tr.innerHTML =
            '<td class="col-tanggal"><div class="date-cell-flex">' +
              '<div class="row-pm-stack">' +
                '<button type="button" class="row-pm-btn add-btn tx-add-btn" title="Tambah baris di bawah" aria-label="Tambah baris">+</button>' +
                '<button type="button" class="row-pm-btn del-btn tx-del-btn" title="Hapus baris ini" aria-label="Hapus baris">&minus;</button>' +
              '</div>' +
              '<input type="date" class="cair-input date-input tx-date" aria-label="Tanggal Transaksi">' +
            '</div></td>' +
            '<td class="col-keterangan"><input type="text" list="cairDescList" class="cair-input tx-desc" placeholder="Tulis keterangan transaksi..." aria-label="Keterangan"></td>' +
            '<td class="col-debit"><input type="text" inputmode="numeric" class="cair-input money-input tabular-nums tx-debit" placeholder="Rp0" aria-label="Debit"></td>' +
            '<td class="col-kredit"><input type="text" inputmode="numeric" class="cair-input money-input tabular-nums tx-kredit" placeholder="Rp0" aria-label="Kredit"></td>' +
            '<td class="col-saldo saldo-readonly tabular-nums saldo-cell"></td>';

          const dIn = tr.querySelector('.tx-date'), descIn = tr.querySelector('.tx-desc'), debIn = tr.querySelector('.tx-debit'), kreIn = tr.querySelector('.tx-kredit'), sCell = tr.querySelector('.saldo-cell');
          dIn.value = tx.date; descIn.value = tx.desc;
          debIn.value = tx.debit > 0 ? formatRupiah(tx.debit, false) : '';
          kreIn.value = tx.kredit > 0 ? formatRupiah(tx.kredit, false) : '';
          sCell.textContent = formatRupiah(tx.saldo, false);
          if (tx.saldo < 0) sCell.classList.add('saldo-negative');

          tr.querySelector('.tx-add-btn').addEventListener('click', function (e) {
            e.stopPropagation();
            const ci = period.transactions.findIndex(function (t) { return t.id === tx.id; });
            cairAddRow(ci >= 0 ? ci + 1 : period.transactions.length);
          });
          tr.querySelector('.tx-del-btn').addEventListener('click', function (e) { e.stopPropagation(); cairDeleteRow(tx.id); });
          tr.addEventListener('click', function () {
            cairState.selectedRowId = tx.id;
            cairTableBody.querySelectorAll('tr.row-selected').forEach(function (el) { el.classList.remove('row-selected'); });
            tr.classList.add('row-selected');
          });
          dIn.addEventListener('change', function () { orig.date = dIn.value; savePencairan(true); });
          descIn.addEventListener('input', function () { orig.desc = descIn.value; savePencairan(true); });
          debIn.addEventListener('focus', function () { debIn.value = orig.debit > 0 ? String(orig.debit) : ''; debIn.select(); });
          debIn.addEventListener('input', function () {
            const p = parseDigits(debIn.value);
            if (p.neg) { showToast('Nominal tidak boleh negatif.', 'warn'); debIn.value = p.num ? String(p.num) : ''; }
            if (p.num > 0 && orig.kredit > 0) { showToast('Debit dan Kredit tidak boleh terisi bersamaan.', 'warn'); debIn.value = ''; orig.debit = 0; cairUpdateBalancesOnly(); return; }
            orig.debit = p.num; cairUpdateBalancesOnly(); savePencairan(true);
          });
          debIn.addEventListener('blur', function () { debIn.value = orig.debit > 0 ? formatRupiah(orig.debit, false) : ''; });
          kreIn.addEventListener('focus', function () { kreIn.value = orig.kredit > 0 ? String(orig.kredit) : ''; kreIn.select(); });
          kreIn.addEventListener('input', function () {
            const p = parseDigits(kreIn.value);
            if (p.neg) { showToast('Nominal tidak boleh negatif.', 'warn'); kreIn.value = p.num ? String(p.num) : ''; }
            if (p.num > 0 && orig.debit > 0) { showToast('Debit dan Kredit tidak boleh terisi bersamaan.', 'warn'); kreIn.value = ''; orig.kredit = 0; cairUpdateBalancesOnly(); return; }
            orig.kredit = p.num; cairUpdateBalancesOnly(); savePencairan(true);
          });
          kreIn.addEventListener('blur', function () { kreIn.value = orig.kredit > 0 ? formatRupiah(orig.kredit, false) : ''; });
          cairTableBody.appendChild(tr);
        });

        if (isFilt && visible.length === 0) {
          const eTr = document.createElement('tr'); eTr.className = 'row-neutral-odd';
          eTr.innerHTML = '<td colspan="5" style="text-align:center; color:#64748B; font-style:italic;">Tidak ada transaksi yang cocok dengan filter saat ini.</td>';
          cairTableBody.appendChild(eTr);
        }
        cairUpdateBalancesOnly();
      }

      function cairAddRow(insertIdx) {
        const period = cairGetPeriod();
        const tx = { id: genId('tx'), date: getDefaultDateForPeriod(appState.year, appState.month), desc: '', debit: 0, kredit: 0 };
        if (typeof insertIdx === 'number' && insertIdx >= 0 && insertIdx <= period.transactions.length) period.transactions.splice(insertIdx, 0, tx);
        else period.transactions.push(tx);
        cairState.selectedRowId = tx.id;
        cairState.searchQuery = ''; cairState.typeFilter = 'all';
        cairSearchInput.value = ''; cairTypeFilter.value = 'all'; cairClearSearchBtn.classList.add('hidden');
        logHistory('Pencairan', 'Tambah baris transaksi');
        savePencairan(true); renderPencairan();
        const inp = cairTableBody.querySelector('tr[data-tx-id="' + tx.id + '"] .tx-desc');
        if (inp) inp.focus();
      }

      function cairDeleteRow(txId) {
        const period = cairGetPeriod();
        const idx = period.transactions.findIndex(function (t) { return t.id === txId; });
        if (idx === -1) return;
        const tx = period.transactions[idx];
        const nom = tx.debit > 0 ? 'Debit ' + formatRupiah(tx.debit, false) : (tx.kredit > 0 ? 'Kredit ' + formatRupiah(tx.kredit, false) : 'Nominal Rp0');
        openConfirm({
          title: 'Hapus Baris Transaksi', danger: true, confirmText: 'Ya, Hapus Baris',
          html: 'Hapus transaksi berikut?<br><br><strong>Tanggal:</strong> ' + escapeHtml(formatSlashDate(tx.date) || '-') + '<br><strong>Keterangan:</strong> ' + escapeHtml(tx.desc || '(Tanpa keterangan)') + '<br><strong>Nominal:</strong> ' + escapeHtml(nom) + '<br><br>Seluruh saldo berikutnya akan dihitung ulang.',
          onConfirm: function () {
            period.transactions.splice(idx, 1); cairState.selectedRowId = null;
            logHistory('Pencairan', 'Hapus baris: ' + (tx.desc || '-'));
            savePencairan(true); renderPencairan(); showToast('Baris transaksi dihapus & saldo dihitung ulang.');
          }
        });
      }

      let ciSelectedType = 'debit';
      function setCiType(type) {
        ciSelectedType = type === 'kredit' ? 'kredit' : 'debit';
        ciTypeDebitBtn.className = 'seg-btn' + (ciSelectedType === 'debit' ? ' active-debit' : '');
        ciTypeKreditBtn.className = 'seg-btn' + (ciSelectedType === 'kredit' ? ' active-kredit' : '');
      }
      cairQuickInputBtn.addEventListener('click', function () {
        ciDateInput.value = getDefaultDateForPeriod(appState.year, appState.month);
        ciDescInput.value = ''; ciNominalInput.value = ''; setCiType('debit');
        cairInputModal.classList.add('open'); setTimeout(function () { ciDescInput.focus(); }, 50);
      });
      ciCloseBtn.addEventListener('click', function () { cairInputModal.classList.remove('open'); });
      cairInputModal.addEventListener('click', function (e) { if (e.target === cairInputModal) cairInputModal.classList.remove('open'); });
      ciTypeDebitBtn.addEventListener('click', function () { setCiType('debit'); });
      ciTypeKreditBtn.addEventListener('click', function () { setCiType('kredit'); });
      ciNominalInput.addEventListener('input', function () {
        const p = parseDigits(ciNominalInput.value);
        if (p.neg) showToast('Nominal tidak boleh negatif.', 'warn');
        ciNominalInput.value = p.val === '' ? '' : formatIntID(p.num);
      });
      ciResetBtn.addEventListener('click', function () { ciDescInput.value = ''; ciNominalInput.value = ''; setCiType('debit'); ciDescInput.focus(); });
      cairInputForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const iso = ciDateInput.value || getDefaultDateForPeriod(appState.year, appState.month);
        const desc = ciDescInput.value.trim(), nom = parseDigits(ciNominalInput.value).num;
        if (nom <= 0) { showToast('Masukkan nominal lebih dari Rp0.', 'warn'); ciNominalInput.focus(); return; }
        const y = parseInt(iso.slice(0, 4), 10), m = parseInt(iso.slice(5, 7), 10);
        if (y && m) { appState.year = y; appState.month = m; initGlobalSelectors(); }
        const period = cairGetPeriod();
        const newTx = { id: genId('tx'), date: iso, desc: desc || (ciSelectedType === 'debit' ? 'Pemasukan' : 'Pencairan'), debit: ciSelectedType === 'debit' ? nom : 0, kredit: ciSelectedType === 'kredit' ? nom : 0 };
        period.transactions.push(newTx); cairState.selectedRowId = newTx.id;
        cairState.searchQuery = ''; cairState.typeFilter = 'all'; cairSearchInput.value = ''; cairTypeFilter.value = 'all'; cairClearSearchBtn.classList.add('hidden');
        logHistory('Pencairan', 'Input cepat: ' + newTx.desc + ' (' + formatRupiah(nom, true) + ')');
        savePencairan(true); cairInputModal.classList.remove('open'); renderAllModules();
        showToast('Transaksi pencairan berhasil ditambahkan.');
      });

      cairToggleSummaryBtn.addEventListener('click', function () {
        const h = cairSummaryPanel.classList.toggle('hidden');
        cairToggleSummaryBtn.setAttribute('aria-expanded', String(!h));
        cairToggleSummaryText.textContent = h ? 'Munculkan Ringkasan' : 'Sembunyikan Ringkasan';
        cairToggleSummaryIcon.classList.toggle('rotated', !h);
      });
      cairToggleToolsBtn.addEventListener('click', function () {
        const h = cairToolsPanel.classList.toggle('hidden');
        cairToggleToolsBtn.setAttribute('aria-expanded', String(!h));
        cairToggleToolsText.textContent = h ? 'Munculkan Fitur & Ekspor' : 'Sembunyikan Fitur';
        cairToggleToolsIcon.classList.toggle('rotated', !h);
      });
      cairToggleFilterBtn.addEventListener('click', function () {
        const h = cairFilterDrawer.classList.toggle('hidden');
        cairToggleFilterBtn.setAttribute('aria-expanded', String(!h));
        cairToggleFilterText.textContent = h ? 'Filter & Cari' : 'Sembunyikan Filter';
        if (!h) cairSearchInput.focus();
      });
      function cairSortByDate() {
        const period = cairGetPeriod();
        if (period.transactions.length < 2) { showToast('Minimal 2 transaksi untuk mengurutkan.'); return; }
        cairState.sortAsc = !cairState.sortAsc;
        period.transactions.sort(function (a, b) { return cairState.sortAsc ? (a.date || '').localeCompare(b.date || '') : (b.date || '').localeCompare(a.date || ''); });
        savePencairan(true); renderPencairan();
      }
      cairSortDateBtn.addEventListener('click', cairSortByDate);
      cairSortHeaderBtn.addEventListener('click', cairSortByDate);
      cairSearchInput.addEventListener('input', function () { cairState.searchQuery = cairSearchInput.value; cairClearSearchBtn.classList.toggle('hidden', !cairState.searchQuery); renderPencairan(); });
      cairClearSearchBtn.addEventListener('click', function () { cairState.searchQuery = ''; cairSearchInput.value = ''; cairClearSearchBtn.classList.add('hidden'); renderPencairan(); });
      cairTypeFilter.addEventListener('change', function () { cairState.typeFilter = cairTypeFilter.value || 'all'; renderPencairan(); });
      cairPrintBtn.addEventListener('click', function () { window.print(); });

      cairDeleteAllBtn.addEventListener('click', function () {
        const period = cairGetPeriod(), pLabel = getPeriodLabel(appState.year, appState.month);
        if (period.transactions.length === 0) { showToast('Tidak ada transaksi untuk dihapus pada ' + pLabel + '.', 'warn'); return; }
        openConfirm({
          title: 'Peringatan Hapus Semua (1/2)', danger: true, confirmText: 'Lanjut ke Konfirmasi Akhir',
          html: '<span class="step-pill">Konfirmasi 1 dari 2</span><br>Anda akan menghapus <strong>seluruh ' + period.transactions.length + ' transaksi</strong> pada <strong>' + escapeHtml(pLabel) + '</strong>. Lanjutkan?',
          onConfirm: function () {
            setTimeout(function () {
              openConfirm({
                title: 'Konfirmasi Akhir Hapus Semua (2/2)', danger: true, confirmText: 'Ya, Hapus Semua Transaksi',
                html: '<span class="step-pill">Konfirmasi 2 dari 2 — Permanen</span><br>Semua transaksi di bulan <strong>' + escapeHtml(pLabel) + '</strong> akan dihapus permanen. Lanjutkan?',
                onConfirm: function () {
                  period.transactions = []; cairState.selectedRowId = null;
                  logHistory('Pencairan', 'Hapus semua transaksi ' + pLabel);
                  savePencairan(true); renderAllModules(); showToast('Seluruh transaksi pada ' + pLabel + ' berhasil dihapus.');
                }
              });
            }, 60);
          }
        });
      });

      cairBackupBtn.addEventListener('click', function () {
        const blob = new Blob([JSON.stringify({ app: 'ALUR PENCAIRAN', user: appState.userName, exportedAt: new Date().toISOString(), periods: cairState.periods }, null, 2)], { type: 'application/json' });
        triggerDownload(blob, 'Backup_Alur_Pencairan_' + getTodayIso() + '.json');
        showToast('Backup JSON Pencairan berhasil diunduh.');
      });
      cairRestoreBtn.addEventListener('click', function () { cairRestoreFileInput.value = ''; cairRestoreFileInput.click(); });
      cairRestoreFileInput.addEventListener('change', function () {
        const f = cairRestoreFileInput.files && cairRestoreFileInput.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = function (ev) {
          try {
            const parsed = JSON.parse(String(ev.target.result));
            if (!parsed || !parsed.periods || typeof parsed.periods !== 'object') { showToast('Format JSON Pencairan tidak valid.', 'error'); return; }
            openConfirm({
              title: 'Pulihkan Data Pencairan', danger: false, confirmText: 'Ya, Pulihkan',
              html: 'File berisi <strong>' + Object.keys(parsed.periods).length + ' periode bulan</strong>. Data Pencairan saat ini akan diganti. Lanjutkan?',
              onConfirm: function () {
                cairState.periods = validateLedgerPeriods(parsed.periods, true); cairState.selectedRowId = null;
                logHistory('Pencairan', 'Restore JSON Pencairan');
                savePencairan(false); renderAllModules(); showToast('Data Pencairan berhasil dipulihkan.');
              }
            });
          } catch (err) { showToast('Gagal membaca file JSON.', 'error'); }
        };
        r.readAsText(f);
      });

      cairExportExcelBtn.addEventListener('click', function () {
        const period = cairGetPeriod(), calc = cairCompute(period), pLabel = getPeriodLabel(appState.year, appState.month);
        const rows = [
          [formatSlashDate(period.saldoAwalDate), 'Saldo Awal (Komisi Performa)', '', '', calc.saldoAwal],
          [formatSlashDate(period.pendapatanDate), period.pendapatanDesc || 'Pendapatan', calc.pendapatanAmount, '', calc.saldoAfterPend]
        ];
        calc.transactions.forEach(function (tx) {
          rows.push([formatSlashDate(tx.date), tx.desc || '', tx.debit > 0 ? tx.debit : '', tx.kredit > 0 ? tx.kredit : '', tx.saldo]);
        });
        exportSimpleXlsx({
          title: 'ALUR PENCAIRAN', subtitle: 'Pengguna: ' + appState.userName + '  |  Periode: ' + pLabel,
          headers: ['Tanggal', 'Keterangan', 'D (Debit)', 'K (Kredit)', 'S (Saldo)'],
          rows: rows, footer: ['SISA SALDO', '', calc.totalDebit, calc.totalKredit, calc.sisaSaldo],
          moneyCols: [2, 3, 4], colWidths: [15, 38, 19, 19, 21], sheetName: pLabel, headerHex: 'FF0B3B5B',
          filename: 'Alur_Pencairan_' + MONTHS[appState.month - 1] + '_' + appState.year + '.xlsx'
        });
      });
      cairExportPdfBtn.addEventListener('click', function () {
        const period = cairGetPeriod(), calc = cairCompute(period), pLabel = getPeriodLabel(appState.year, appState.month);
        const rows = [
          [formatSlashDate(period.saldoAwalDate), 'Saldo Awal', '-', '-', formatRupiah(calc.saldoAwal, false)],
          [formatSlashDate(period.pendapatanDate), period.pendapatanDesc || 'Pendapatan', formatRupiah(calc.pendapatanAmount, false), '-', formatRupiah(calc.saldoAfterPend, false)]
        ];
        calc.transactions.forEach(function (tx) {
          rows.push([formatSlashDate(tx.date), tx.desc || '', tx.debit > 0 ? formatRupiah(tx.debit, false) : '', tx.kredit > 0 ? formatRupiah(tx.kredit, false) : '', formatRupiah(tx.saldo, false)]);
        });
        exportSimplePdf({
          title: 'ALUR PENCAIRAN', subtitle: 'Pengguna: ' + appState.userName + '   |   Periode: ' + pLabel,
          summaryLine: 'Total Debit: ' + formatRupiah(calc.totalDebit, false) + '   |   Total Kredit: ' + formatRupiah(calc.totalKredit, false) + '   |   Sisa Saldo: ' + formatRupiah(calc.sisaSaldo, false),
          cols: [{ title: 'Tanggal', w: 72, align: 'center' }, { title: 'Keterangan', w: 187.28, align: 'left' }, { title: 'D (Debit)', w: 86, align: 'right' }, { title: 'K (Kredit)', w: 86, align: 'right' }, { title: 'S (Saldo)', w: 92, align: 'right' }],
          rows: rows, footer: ['SISA SALDO', '', formatRupiah(calc.totalDebit, false), formatRupiah(calc.totalKredit, false), formatRupiah(calc.sisaSaldo, false)],
          headerRgb: [0.043, 0.231, 0.357], accentRgb: [0.063, 0.725, 0.506],
          filename: 'Alur_Pencairan_' + MONTHS[appState.month - 1] + '_' + appState.year + '.pdf'
        });
      });

      /* =====================================================================
         10. HALAMAN 3: RINCIAN PENGELUARAN (BIRU PASTEL + ANTI DUPLIKASI)
         ===================================================================== */
      function kelGetPeriodByKey(y, m) {
        const key = getMonthKey(y, m);
        if (!kelState.periods[key]) {
          const first = key + '-01';
          kelState.periods[key] = {
            saldoAwal: 0, saldoAwalDate: first, pendapatanDate: first,
            pendapatanDesc: 'Anggaran / Dana', pendapatanAmount: 0, transactions: []
          };
        }
        return kelState.periods[key];
      }
      function kelGetPeriod() { return kelGetPeriodByKey(appState.year, appState.month); }

      function syncPencairanToPengeluaran(y, m, shouldSave) {
        const key = getMonthKey(y, m);
        const cairPeriod = cairState.periods[key];
        const kelPeriod = kelGetPeriodByKey(y, m);
        const cairTxs = (cairPeriod && Array.isArray(cairPeriod.transactions)) ? cairPeriod.transactions : [];
        const activeCairMap = new Map();
        cairTxs.forEach(function (tx) {
          const nom = Math.max(0, Number(tx.kredit) || 0);
          if (nom > 0) activeCairMap.set(tx.id, { date: tx.date || '', desc: tx.desc || 'Pencairan', debit: nom });
        });

        const seenSynced = new Set();
        kelPeriod.transactions = kelPeriod.transactions.filter(function (ktx) {
          if (!ktx.sourceCairId) return true;
          if (!activeCairMap.has(ktx.sourceCairId)) return false;
          if (seenSynced.has(ktx.sourceCairId)) return false; // cegah duplikasi keras
          const srcData = activeCairMap.get(ktx.sourceCairId);
          ktx.date = srcData.date; ktx.desc = srcData.desc; ktx.debit = srcData.debit; ktx.kredit = 0;
          seenSynced.add(ktx.sourceCairId);
          return true;
        });

        const newSyncedRows = [];
        cairTxs.forEach(function (tx) {
          if (activeCairMap.has(tx.id) && !seenSynced.has(tx.id)) {
            const srcData = activeCairMap.get(tx.id);
            newSyncedRows.push({ id: 'sync_kel_' + tx.id, sourceCairId: tx.id, date: srcData.date, desc: srcData.desc, debit: srcData.debit, kredit: 0 });
            seenSynced.add(tx.id);
          }
        });
        if (newSyncedRows.length > 0) kelPeriod.transactions = kelPeriod.transactions.concat(newSyncedRows);
        if (shouldSave) savePengeluaran(false);
      }

      function kelCompute(period) {
        const sa = Math.max(0, Number(period.saldoAwal) || 0);
        const dana = Math.max(0, Number(period.pendapatanAmount) || 0);
        let bal = sa + dana;
        const saldoAfterDana = bal;
        let td = dana, tk = 0, totalModal = 0;
        const txs = period.transactions.map(function (tx) {
          const d = Math.max(0, Number(tx.debit) || 0), k = Math.max(0, Number(tx.kredit) || 0);
          bal = bal + d - k; td += d; tk += k;
          if (k > 0 && isModalText(tx.desc)) totalModal += k;
          return { id: tx.id, sourceCairId: tx.sourceCairId, date: tx.date || '', desc: tx.desc || '', debit: d, kredit: k, saldo: bal };
        });
        return { saldoAwal: sa, pendapatanAmount: dana, saldoAfterPend: saldoAfterDana, transactions: txs, totalDebit: td, totalKredit: tk, totalModal: totalModal, sisaSaldo: bal, txCount: txs.length };
      }

      function kelUpdateBalancesOnly() {
        const period = kelGetPeriod(), calc = kelCompute(period);
        const pendS = $('kel-pend-s');
        if (pendS) { pendS.textContent = formatRupiah(calc.saldoAfterPend, false); pendS.classList.toggle('saldo-negative', calc.saldoAfterPend < 0); }
        let nIdx = 0;
        calc.transactions.forEach(function (tx) {
          const tr = kelTableBody.querySelector('tr[data-kel-id="' + tx.id + '"]'); if (!tr) return;
          tr.classList.remove('row-debit', 'row-kredit', 'row-neutral-odd', 'row-neutral-even', 'row-modal');
          if (tx.debit > 0) tr.classList.add('row-debit');
          else if (tx.kredit > 0) tr.classList.add('row-kredit');
          else { nIdx++; tr.classList.add(nIdx % 2 === 1 ? 'row-neutral-odd' : 'row-neutral-even'); }
          if (isModalText(tx.desc)) tr.classList.add('row-modal');
          const sc = tr.querySelector('.saldo-cell');
          if (sc) { sc.textContent = formatRupiah(tx.saldo, false); sc.classList.toggle('saldo-negative', tx.saldo < 0); }
        });
        kelSummaryDebit.textContent = formatRupiah(calc.totalDebit, false);
        kelSummaryKredit.textContent = formatRupiah(calc.totalKredit, false);
        kelSummaryCount.textContent = calc.txCount + ' Transaksi';
        kelSummarySaldo.textContent = formatRupiah(calc.sisaSaldo, false);
        kelSummarySaldo.classList.toggle('saldo-negative', calc.sisaSaldo < 0);
        kelFooterDebit.textContent = formatRupiah(calc.totalDebit, false);
        kelFooterKredit.textContent = formatRupiah(calc.totalKredit, false);
        kelFooterSaldo.textContent = formatRupiah(calc.sisaSaldo, false);
      }

      function renderPengeluaran() {
        syncPencairanToPengeluaran(appState.year, appState.month, false);
        const period = kelGetPeriod(), calc = kelCompute(period), pLabel = getPeriodLabel(appState.year, appState.month);
        kelPeriodLabel.textContent = pLabel;
        kelSortLabel.innerHTML = kelState.sortAsc ? 'Urutkan Tanggal &uarr;' : 'Urutkan Tanggal &darr;';
        kelSortHeaderArrow.innerHTML = kelState.sortAsc ? '&uarr;' : '&darr;';
        const q = kelState.searchQuery.trim().toLowerCase(), tf = kelState.typeFilter;
        kelTableBody.innerHTML = '';

        // 1. Saldo Awal
        const trSa = document.createElement('tr'); trSa.className = 'row-saldo-awal';
        trSa.innerHTML =
          '<td class="col-tanggal"><input type="date" class="cair-input date-input" id="kelSaDate" aria-label="Tanggal Saldo Awal Pengeluaran"></td>' +
          '<td class="col-keterangan">Saldo Awal</td>' +
          '<td class="col-debit"><span class="muted-dash">—</span></td>' +
          '<td class="col-kredit"><span class="muted-dash">—</span></td>' +
          '<td class="col-saldo"><input type="text" inputmode="numeric" class="cair-input money-input tabular-nums" id="kelSaNom" aria-label="Nominal Saldo Awal Pengeluaran"></td>';
        kelTableBody.appendChild(trSa);
        const saD = trSa.querySelector('#kelSaDate'), saN = trSa.querySelector('#kelSaNom');
        saD.value = period.saldoAwalDate || (getMonthKey(appState.year, appState.month) + '-01');
        saN.value = formatRupiah(calc.saldoAwal, false);
        saD.addEventListener('change', function () { period.saldoAwalDate = saD.value; savePengeluaran(true); });
        saN.addEventListener('focus', function () { saN.value = period.saldoAwal ? String(period.saldoAwal) : ''; saN.select(); });
        saN.addEventListener('input', function () {
          const p = parseDigits(saN.value);
          if (p.neg) { showToast('Nominal tidak boleh negatif.', 'warn'); saN.value = p.num ? String(p.num) : ''; }
          period.saldoAwal = p.num; kelUpdateBalancesOnly(); savePengeluaran(true);
        });
        saN.addEventListener('blur', function () { saN.value = formatRupiah(period.saldoAwal, false); });

        // 2. Anggaran / Dana (tombol + / - di kiri)
        const trPend = document.createElement('tr'); trPend.className = 'row-pendapatan';
        trPend.innerHTML =
          '<td class="col-tanggal"><div class="date-cell-flex">' +
            '<div class="row-pm-stack">' +
              '<button type="button" class="row-pm-btn add-btn" id="kelAddFromPend" title="Tambah baris di bagian atas" aria-label="Tambah baris">+</button>' +
              '<button type="button" class="row-pm-btn del-btn" disabled title="Baris ini tidak dapat dihapus" aria-label="Tidak dapat dihapus">&minus;</button>' +
            '</div>' +
            '<input type="date" class="cair-input date-input" id="kelPendDate" aria-label="Tanggal Anggaran">' +
          '</div></td>' +
          '<td class="col-keterangan"><input type="text" class="cair-input" id="kelPendDesc" aria-label="Keterangan Anggaran"></td>' +
          '<td class="col-debit"><input type="text" inputmode="numeric" class="cair-input money-input tabular-nums" id="kelPendDebit" aria-label="Debit Anggaran"></td>' +
          '<td class="col-kredit"><span class="muted-dash">—</span></td>' +
          '<td class="col-saldo saldo-readonly tabular-nums" id="kel-pend-s"></td>';
        kelTableBody.appendChild(trPend);
        const pD = trPend.querySelector('#kelPendDate'), pDesc = trPend.querySelector('#kelPendDesc'), pDeb = trPend.querySelector('#kelPendDebit');
        pD.value = period.pendapatanDate || (getMonthKey(appState.year, appState.month) + '-01');
        pDesc.value = period.pendapatanDesc || 'Anggaran / Dana';
        pDeb.value = formatRupiah(calc.pendapatanAmount, false);
        trPend.querySelector('#kel-pend-s').textContent = formatRupiah(calc.saldoAfterPend, false);
        pD.addEventListener('change', function () { period.pendapatanDate = pD.value; savePengeluaran(true); });
        pDesc.addEventListener('input', function () { period.pendapatanDesc = pDesc.value; savePengeluaran(true); });
        pDeb.addEventListener('focus', function () { pDeb.value = period.pendapatanAmount ? String(period.pendapatanAmount) : ''; pDeb.select(); });
        pDeb.addEventListener('input', function () {
          const p = parseDigits(pDeb.value);
          if (p.neg) { showToast('Nominal tidak boleh negatif.', 'warn'); pDeb.value = p.num ? String(p.num) : ''; }
          period.pendapatanAmount = p.num; kelUpdateBalancesOnly(); savePengeluaran(true);
        });
        pDeb.addEventListener('blur', function () { pDeb.value = formatRupiah(period.pendapatanAmount, false); });
        trPend.querySelector('#kelAddFromPend').addEventListener('click', function (e) { e.stopPropagation(); kelAddRow(0); });

        // 3. Baris Transaksi Pengeluaran
        const visible = calc.transactions.filter(function (tx) {
          if (tf === 'debit' && tx.debit <= 0) return false;
          if (tf === 'kredit' && tx.kredit <= 0) return false;
          if (tf === 'modal' && !isModalText(tx.desc)) return false;
          if (!q) return true;
          return (tx.desc || '').toLowerCase().includes(q) || formatSlashDate(tx.date).includes(q);
        });
        const isFilt = Boolean(q) || tf !== 'all';
        kelCountBadge.textContent = visible.length + ' transaksi' + (isFilt ? ' (filter)' : '');

        let nIdx = 0;
        visible.forEach(function (tx) {
          const orig = period.transactions.find(function (t) { return t.id === tx.id; });
          const tr = document.createElement('tr'); tr.setAttribute('data-kel-id', tx.id);
          let cls = 'row-selectable ';
          if (tx.debit > 0) cls += 'row-debit';
          else if (tx.kredit > 0) cls += 'row-kredit';
          else { nIdx++; cls += (nIdx % 2 === 1 ? 'row-neutral-odd' : 'row-neutral-even'); }
          if (isModalText(tx.desc)) cls += ' row-modal';
          if (kelState.selectedRowId === tx.id) cls += ' row-selected';
          tr.className = cls;

          const isSyncedFromCair = Boolean(orig && orig.sourceCairId);
          tr.innerHTML =
            '<td class="col-tanggal"><div class="date-cell-flex">' +
              '<div class="row-pm-stack">' +
                '<button type="button" class="row-pm-btn add-btn tx-add-btn" title="Tambah baris di bawah" aria-label="Tambah baris">+</button>' +
                '<button type="button" class="row-pm-btn del-btn tx-del-btn" ' + (isSyncedFromCair ? 'disabled title="Ubah atau hapus melalui sheet Pencairan"' : 'title="Hapus baris ini"') + ' aria-label="Hapus baris">&minus;</button>' +
              '</div>' +
              '<input type="date" class="cair-input date-input tx-date" ' + (isSyncedFromCair ? 'readonly title="Otomatis dari sheet Pencairan"' : '') + ' aria-label="Tanggal Pengeluaran">' +
            '</div></td>' +
            '<td class="col-keterangan">' +
              (isSyncedFromCair
                ? '<div style="display:flex; align-items:center; justify-content:space-between; gap:4px;"><span style="overflow:hidden; text-overflow:ellipsis;">' + escapeHtml(tx.desc) + '</span><span class="sync-tag" style="background:rgba(91,143,185,0.18); color:#2B547E; flex-shrink:0;">Pencairan</span></div>'
                : '<input type="text" list="kelDescList" class="cair-input tx-desc" placeholder="Tulis rincian pengeluaran..." aria-label="Keterangan Pengeluaran">') +
            '</td>' +
            '<td class="col-debit">' +
              (isSyncedFromCair ? '<span class="tabular-nums" style="font-weight:700; color:#1F4E79;">' + formatRupiah(tx.debit, false) + '</span>' : '<input type="text" inputmode="numeric" class="cair-input money-input tabular-nums tx-debit" placeholder="Rp0" aria-label="Debit">') +
            '</td>' +
            '<td class="col-kredit">' +
              (isSyncedFromCair ? '<span class="muted-dash">—</span>' : '<input type="text" inputmode="numeric" class="cair-input money-input tabular-nums tx-kredit" placeholder="Rp0" aria-label="Kredit">') +
            '</td>' +
            '<td class="col-saldo saldo-readonly tabular-nums saldo-cell"></td>';

          const dIn = tr.querySelector('.tx-date'), sCell = tr.querySelector('.saldo-cell');
          dIn.value = tx.date; sCell.textContent = formatRupiah(tx.saldo, false);
          if (tx.saldo < 0) sCell.classList.add('saldo-negative');
          tr.querySelector('.tx-add-btn').addEventListener('click', function (e) {
            e.stopPropagation();
            const ci = period.transactions.findIndex(function (t) { return t.id === tx.id; });
            kelAddRow(ci >= 0 ? ci + 1 : period.transactions.length);
          });
          if (!isSyncedFromCair) {
            const descIn = tr.querySelector('.tx-desc'), debIn = tr.querySelector('.tx-debit'), kreIn = tr.querySelector('.tx-kredit');
            descIn.value = tx.desc;
            debIn.value = tx.debit > 0 ? formatRupiah(tx.debit, false) : '';
            kreIn.value = tx.kredit > 0 ? formatRupiah(tx.kredit, false) : '';
            tr.querySelector('.tx-del-btn').addEventListener('click', function (e) { e.stopPropagation(); kelDeleteRow(tx.id); });
            tr.addEventListener('click', function () {
              kelState.selectedRowId = tx.id;
              kelTableBody.querySelectorAll('tr.row-selected').forEach(function (el) { el.classList.remove('row-selected'); });
              tr.classList.add('row-selected');
            });
            dIn.addEventListener('change', function () { orig.date = dIn.value; savePengeluaran(true); });
            descIn.addEventListener('input', function () { orig.desc = descIn.value; tr.classList.toggle('row-modal', isModalText(orig.desc)); savePengeluaran(true); refreshDescDatalists(); });
            debIn.addEventListener('focus', function () { debIn.value = orig.debit > 0 ? String(orig.debit) : ''; debIn.select(); });
            debIn.addEventListener('input', function () {
              const p = parseDigits(debIn.value);
              if (p.neg) { showToast('Nominal tidak boleh negatif.', 'warn'); debIn.value = p.num ? String(p.num) : ''; }
              if (p.num > 0 && orig.kredit > 0) { showToast('Debit dan Kredit tidak boleh terisi bersamaan.', 'warn'); debIn.value = ''; orig.debit = 0; kelUpdateBalancesOnly(); return; }
              orig.debit = p.num; kelUpdateBalancesOnly(); savePengeluaran(true);
            });
            debIn.addEventListener('blur', function () { debIn.value = orig.debit > 0 ? formatRupiah(orig.debit, false) : ''; });
            kreIn.addEventListener('focus', function () { kreIn.value = orig.kredit > 0 ? String(orig.kredit) : ''; kreIn.select(); });
            kreIn.addEventListener('input', function () {
              const p = parseDigits(kreIn.value);
              if (p.neg) { showToast('Nominal tidak boleh negatif.', 'warn'); kreIn.value = p.num ? String(p.num) : ''; }
              if (p.num > 0 && orig.debit > 0) { showToast('Debit dan Kredit tidak boleh terisi bersamaan.', 'warn'); kreIn.value = ''; orig.kredit = 0; kelUpdateBalancesOnly(); return; }
              orig.kredit = p.num; kelUpdateBalancesOnly(); savePengeluaran(true);
            });
            kreIn.addEventListener('blur', function () { kreIn.value = orig.kredit > 0 ? formatRupiah(orig.kredit, false) : ''; });
          }
          kelTableBody.appendChild(tr);
        });

        if (isFilt && visible.length === 0) {
          const eTr = document.createElement('tr'); eTr.className = 'row-neutral-odd';
          eTr.innerHTML = '<td colspan="5" style="text-align:center; color:#64748B; font-style:italic;">Tidak ada pengeluaran yang cocok dengan filter saat ini.</td>';
          kelTableBody.appendChild(eTr);
        }
        kelUpdateBalancesOnly();
      }

      function kelAddRow(insertIdx) {
        const period = kelGetPeriod();
        const tx = { id: genId('kl'), date: getDefaultDateForPeriod(appState.year, appState.month), desc: '', debit: 0, kredit: 0 };
        if (typeof insertIdx === 'number' && insertIdx >= 0 && insertIdx <= period.transactions.length) period.transactions.splice(insertIdx, 0, tx);
        else period.transactions.push(tx);
        kelState.selectedRowId = tx.id;
        kelState.searchQuery = ''; kelState.typeFilter = 'all'; kelSearchInput.value = ''; kelTypeFilter.value = 'all'; kelClearSearchBtn.classList.add('hidden');
        logHistory('Pengeluaran', 'Tambah baris pengeluaran');
        savePengeluaran(true); renderPengeluaran();
        const inp = kelTableBody.querySelector('tr[data-kel-id="' + tx.id + '"] .tx-desc');
        if (inp) inp.focus();
      }

      function kelDeleteRow(txId) {
        const period = kelGetPeriod();
        const idx = period.transactions.findIndex(function (t) { return t.id === txId; });
        if (idx === -1) return;
        const tx = period.transactions[idx];
        const nom = tx.debit > 0 ? 'Debit ' + formatRupiah(tx.debit, false) : (tx.kredit > 0 ? 'Kredit ' + formatRupiah(tx.kredit, false) : 'Nominal Rp0');
        openConfirm({
          title: 'Hapus Baris Pengeluaran', danger: true, confirmText: 'Ya, Hapus Baris',
          html: 'Hapus rincian pengeluaran berikut?<br><br><strong>Tanggal:</strong> ' + escapeHtml(formatSlashDate(tx.date) || '-') + '<br><strong>Keterangan:</strong> ' + escapeHtml(tx.desc || '(Tanpa keterangan)') + '<br><strong>Nominal:</strong> ' + escapeHtml(nom) + '<br><br>Seluruh saldo berikutnya akan dihitung ulang.',
          onConfirm: function () {
            period.transactions.splice(idx, 1); kelState.selectedRowId = null;
            logHistory('Pengeluaran', 'Hapus baris: ' + (tx.desc || '-'));
            savePengeluaran(true); renderPengeluaran(); showToast('Baris pengeluaran dihapus & saldo dihitung ulang.');
          }
        });
      }

      let kiSelectedType = 'kredit';
      function setKiType(type) {
        kiSelectedType = type === 'debit' ? 'debit' : 'kredit';
        kiTypeKreditBtn.className = 'seg-btn' + (kiSelectedType === 'kredit' ? ' active-kredit' : '');
        kiTypeDebitBtn.className = 'seg-btn' + (kiSelectedType === 'debit' ? ' active-debit' : '');
      }
      kelQuickInputBtn.addEventListener('click', function () {
        kiDateInput.value = getDefaultDateForPeriod(appState.year, appState.month);
        kiDescInput.value = ''; kiNominalInput.value = ''; setKiType('kredit');
        kelInputModal.classList.add('open'); setTimeout(function () { kiDescInput.focus(); }, 50);
      });
      kiCloseBtn.addEventListener('click', function () { kelInputModal.classList.remove('open'); });
      kelInputModal.addEventListener('click', function (e) { if (e.target === kelInputModal) kelInputModal.classList.remove('open'); });
      kiTypeKreditBtn.addEventListener('click', function () { setKiType('kredit'); });
      kiTypeDebitBtn.addEventListener('click', function () { setKiType('debit'); });
      kiNominalInput.addEventListener('input', function () {
        const p = parseDigits(kiNominalInput.value);
        if (p.neg) showToast('Nominal tidak boleh negatif.', 'warn');
        kiNominalInput.value = p.val === '' ? '' : formatIntID(p.num);
      });
      kiResetBtn.addEventListener('click', function () { kiDescInput.value = ''; kiNominalInput.value = ''; setKiType('kredit'); kiDescInput.focus(); });
      kelInputForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const iso = kiDateInput.value || getDefaultDateForPeriod(appState.year, appState.month);
        const desc = kiDescInput.value.trim(), nom = parseDigits(kiNominalInput.value).num;
        if (nom <= 0) { showToast('Masukkan nominal lebih dari Rp0.', 'warn'); kiNominalInput.focus(); return; }
        const y = parseInt(iso.slice(0, 4), 10), m = parseInt(iso.slice(5, 7), 10);
        if (y && m) { appState.year = y; appState.month = m; initGlobalSelectors(); }
        const period = kelGetPeriod();
        const tx = { id: genId('kl'), date: iso, desc: desc || (kiSelectedType === 'kredit' ? 'Pengeluaran' : 'Tambahan Dana'), debit: kiSelectedType === 'debit' ? nom : 0, kredit: kiSelectedType === 'kredit' ? nom : 0 };
        period.transactions.push(tx); kelState.selectedRowId = tx.id;
        kelState.searchQuery = ''; kelState.typeFilter = 'all'; kelSearchInput.value = ''; kelTypeFilter.value = 'all'; kelClearSearchBtn.classList.add('hidden');
        logHistory('Pengeluaran', 'Input cepat: ' + tx.desc + ' (' + formatRupiah(nom, true) + ')');
        savePengeluaran(true); kelInputModal.classList.remove('open'); renderAllModules();
        showToast('Rincian pengeluaran berhasil ditambahkan.');
      });

      kelToggleSummaryBtn.addEventListener('click', function () {
        const h = kelSummaryPanel.classList.toggle('hidden');
        kelToggleSummaryBtn.setAttribute('aria-expanded', String(!h));
        kelToggleSummaryText.textContent = h ? 'Munculkan Ringkasan' : 'Sembunyikan Ringkasan';
        kelToggleSummaryIcon.classList.toggle('rotated', !h);
      });
      kelToggleToolsBtn.addEventListener('click', function () {
        const h = kelToolsPanel.classList.toggle('hidden');
        kelToggleToolsBtn.setAttribute('aria-expanded', String(!h));
        kelToggleToolsText.textContent = h ? 'Munculkan Fitur & Ekspor' : 'Sembunyikan Fitur';
        kelToggleToolsIcon.classList.toggle('rotated', !h);
      });
      kelToggleFilterBtn.addEventListener('click', function () {
        const h = kelFilterDrawer.classList.toggle('hidden');
        kelToggleFilterBtn.setAttribute('aria-expanded', String(!h));
        kelToggleFilterText.textContent = h ? 'Filter Pengeluaran' : 'Sembunyikan Filter';
        if (!h) kelSearchInput.focus();
      });
      function kelSortByDate() {
        const period = kelGetPeriod();
        if (period.transactions.length < 2) { showToast('Minimal 2 transaksi untuk mengurutkan.'); return; }
        kelState.sortAsc = !kelState.sortAsc;
        period.transactions.sort(function (a, b) { return kelState.sortAsc ? (a.date || '').localeCompare(b.date || '') : (b.date || '').localeCompare(a.date || ''); });
        savePengeluaran(true); renderPengeluaran();
      }
      kelSortDateBtn.addEventListener('click', kelSortByDate);
      kelSortHeaderBtn.addEventListener('click', kelSortByDate);
      kelSearchInput.addEventListener('input', function () { kelState.searchQuery = kelSearchInput.value; kelClearSearchBtn.classList.toggle('hidden', !kelState.searchQuery); renderPengeluaran(); });
      kelClearSearchBtn.addEventListener('click', function () { kelState.searchQuery = ''; kelSearchInput.value = ''; kelClearSearchBtn.classList.add('hidden'); renderPengeluaran(); });
      kelTypeFilter.addEventListener('change', function () { kelState.typeFilter = kelTypeFilter.value || 'all'; renderPengeluaran(); });
      kelPrintBtn.addEventListener('click', function () { window.print(); });

      kelDeleteAllBtn.addEventListener('click', function () {
        const period = kelGetPeriod(), pLabel = getPeriodLabel(appState.year, appState.month);
        const manualCount = period.transactions.filter(function (t) { return !t.sourceCairId; }).length;
        if (manualCount === 0) { showToast('Tidak ada pengeluaran manual untuk dihapus pada ' + pLabel + '.', 'warn'); return; }
        openConfirm({
          title: 'Peringatan Hapus Semua (1/2)', danger: true, confirmText: 'Lanjut ke Konfirmasi Akhir',
          html: '<span class="step-pill">Konfirmasi 1 dari 2</span><br>Anda akan menghapus <strong>' + manualCount + ' pengeluaran manual</strong> pada <strong>' + escapeHtml(pLabel) + '</strong>. Baris sinkronisasi dari Pencairan tetap terjaga. Lanjutkan?',
          onConfirm: function () {
            setTimeout(function () {
              openConfirm({
                title: 'Konfirmasi Akhir Hapus Semua (2/2)', danger: true, confirmText: 'Ya, Hapus Semua',
                html: '<span class="step-pill">Konfirmasi 2 dari 2 — Permanen</span><br>Semua pengeluaran manual di bulan <strong>' + escapeHtml(pLabel) + '</strong> akan dihapus permanen. Lanjutkan?',
                onConfirm: function () {
                  period.transactions = period.transactions.filter(function (t) { return Boolean(t.sourceCairId); });
                  kelState.selectedRowId = null; logHistory('Pengeluaran', 'Hapus pengeluaran manual ' + pLabel);
                  savePengeluaran(true); renderPengeluaran(); showToast('Seluruh pengeluaran manual berhasil dihapus.');
                }
              });
            }, 60);
          }
        });
      });

      kelBackupBtn.addEventListener('click', function () {
        const blob = new Blob([JSON.stringify({ app: 'RINCIAN PENGELUARAN', user: appState.userName, exportedAt: new Date().toISOString(), periods: kelState.periods }, null, 2)], { type: 'application/json' });
        triggerDownload(blob, 'Backup_Rincian_Pengeluaran_' + getTodayIso() + '.json');
        showToast('Backup JSON Pengeluaran berhasil diunduh.');
      });
      kelRestoreBtn.addEventListener('click', function () { kelRestoreFileInput.value = ''; kelRestoreFileInput.click(); });
      kelRestoreFileInput.addEventListener('change', function () {
        const f = kelRestoreFileInput.files && kelRestoreFileInput.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = function (ev) {
          try {
            const parsed = JSON.parse(String(ev.target.result));
            if (!parsed || !parsed.periods || typeof parsed.periods !== 'object') { showToast('Format JSON Pengeluaran tidak valid.', 'error'); return; }
            openConfirm({
              title: 'Pulihkan Data Pengeluaran', danger: false, confirmText: 'Ya, Pulihkan',
              html: 'File berisi <strong>' + Object.keys(parsed.periods).length + ' periode bulan</strong>. Data Pengeluaran saat ini akan diganti. Lanjutkan?',
              onConfirm: function () {
                kelState.periods = validateLedgerPeriods(parsed.periods, false); kelState.selectedRowId = null;
                logHistory('Pengeluaran', 'Restore JSON Pengeluaran');
                savePengeluaran(false); renderPengeluaran(); showToast('Data Pengeluaran berhasil dipulihkan.');
              }
            });
          } catch (err) { showToast('Gagal membaca file JSON.', 'error'); }
        };
        r.readAsText(f);
      });

      kelExportExcelBtn.addEventListener('click', function () {
        const period = kelGetPeriod(), calc = kelCompute(period), pLabel = getPeriodLabel(appState.year, appState.month);
        const rows = [
          [formatSlashDate(period.saldoAwalDate), 'Saldo Awal', '', '', calc.saldoAwal],
          [formatSlashDate(period.pendapatanDate), period.pendapatanDesc || 'Anggaran / Dana', calc.pendapatanAmount, '', calc.saldoAfterPend]
        ];
        calc.transactions.forEach(function (tx) {
          rows.push([formatSlashDate(tx.date), tx.desc || '', tx.debit > 0 ? tx.debit : '', tx.kredit > 0 ? tx.kredit : '', tx.saldo]);
        });
        exportSimpleXlsx({
          title: 'RINCIAN PENGELUARAN', subtitle: 'Pengguna: ' + appState.userName + '  |  Periode: ' + pLabel,
          headers: ['Tanggal', 'Keterangan', 'D (Debit)', 'K (Kredit)', 'S (Saldo)'],
          rows: rows, footer: ['SISA SALDO', '', calc.totalDebit, calc.totalKredit, calc.sisaSaldo],
          moneyCols: [2, 3, 4], colWidths: [15, 38, 19, 19, 21], sheetName: pLabel, headerHex: 'FF5B8FB9',
          filename: 'Rincian_Pengeluaran_' + MONTHS[appState.month - 1] + '_' + appState.year + '.xlsx'
        });
      });
      kelExportPdfBtn.addEventListener('click', function () {
        const period = kelGetPeriod(), calc = kelCompute(period), pLabel = getPeriodLabel(appState.year, appState.month);
        const rows = [
          [formatSlashDate(period.saldoAwalDate), 'Saldo Awal', '-', '-', formatRupiah(calc.saldoAwal, false)],
          [formatSlashDate(period.pendapatanDate), period.pendapatanDesc || 'Anggaran / Dana', formatRupiah(calc.pendapatanAmount, false), '-', formatRupiah(calc.saldoAfterPend, false)]
        ];
        calc.transactions.forEach(function (tx) {
          rows.push([formatSlashDate(tx.date), tx.desc || '', tx.debit > 0 ? formatRupiah(tx.debit, false) : '', tx.kredit > 0 ? formatRupiah(tx.kredit, false) : '', formatRupiah(tx.saldo, false)]);
        });
        exportSimplePdf({
          title: 'RINCIAN PENGELUARAN', subtitle: 'Pengguna: ' + appState.userName + '   |   Periode: ' + pLabel,
          summaryLine: 'Total Debit: ' + formatRupiah(calc.totalDebit, false) + '   |   Total Kredit: ' + formatRupiah(calc.totalKredit, false) + '   |   Sisa Saldo: ' + formatRupiah(calc.sisaSaldo, false),
          cols: [{ title: 'Tanggal', w: 72, align: 'center' }, { title: 'Keterangan', w: 187.28, align: 'left' }, { title: 'D (Debit)', w: 86, align: 'right' }, { title: 'K (Kredit)', w: 86, align: 'right' }, { title: 'S (Saldo)', w: 92, align: 'right' }],
          rows: rows, footer: ['SISA SALDO', '', formatRupiah(calc.totalDebit, false), formatRupiah(calc.totalKredit, false), formatRupiah(calc.sisaSaldo, false)],
          headerRgb: [0.357, 0.561, 0.725], accentRgb: [0.620, 0.796, 0.922],
          filename: 'Rincian_Pengeluaran_' + MONTHS[appState.month - 1] + '_' + appState.year + '.pdf'
        });
      });

      /* =====================================================================
         11. HALAMAN 5: BUKU KAS (LAVENDER & UNGU — INDEPENDEN)
         ===================================================================== */
      function kasGetPeriodByKey(y, m) {
        const key = getMonthKey(y, m);
        if (!kasState.periods[key]) kasState.periods[key] = { saldoAwal: 0, transactions: [] };
        return kasState.periods[key];
      }
      function kasGetPeriod() { return kasGetPeriodByKey(appState.year, appState.month); }

      function kasCompute(period) {
        const sa = Number(period.saldoAwal) || 0;
        let bal = sa, td = 0, tk = 0;
        const txs = period.transactions.map(function (tx) {
          const d = safeNum(tx.debet), k = safeNum(tx.kredit);
          bal = bal + d - k;
          td += d; tk += k;
          return { id: tx.id, date: tx.date || '', nama: tx.nama || '', keterangan: tx.keterangan || '', debet: d, kredit: k, saldo: bal, createdAt: tx.createdAt || 0 };
        });
        return { saldoAwal: sa, transactions: txs, totalDebet: td, totalKredit: tk, saldoAkhir: bal, count: txs.length };
      }

      function kasUpdateTotalsOnly() {
        const period = kasGetPeriod(), calc = kasCompute(period);
        calc.transactions.forEach(function (tx) {
          const tr = kasTableBody.querySelector('tr[data-kas-id="' + tx.id + '"]'); if (!tr) return;
          tr.classList.remove('kas-deb-row', 'kas-kre-row', 'kas-neu-odd', 'kas-neu-even');
          if (tx.debet > 0) tr.classList.add('kas-deb-row');
          else if (tx.kredit > 0) tr.classList.add('kas-kre-row');
          else tr.classList.add('kas-neu-odd');
          const sc = tr.querySelector('.kas-saldo-cell');
          if (sc) { sc.textContent = formatRupiah(tx.saldo, true); sc.classList.toggle('saldo-negative', tx.saldo < 0); }
        });
        kasSummarySa.textContent = formatRupiah(calc.saldoAwal, true);
        kasSummaryDebet.textContent = formatRupiah(calc.totalDebet, true);
        kasSummaryKredit.textContent = formatRupiah(calc.totalKredit, true);
        kasSummaryAkhir.textContent = formatRupiah(calc.saldoAkhir, true);
        kasSummaryAkhir.classList.toggle('saldo-negative', calc.saldoAkhir < 0);
        kasFootDebet.textContent = formatRupiah(calc.totalDebet, true);
        kasFootKredit.textContent = formatRupiah(calc.totalKredit, true);
        kasFootSaldo.textContent = formatRupiah(calc.saldoAkhir, true);
      }

      function renderKasRecap() {
        const y = appState.year;
        kasRecapYearLabel.textContent = String(y);
        kasRecapBody.innerHTML = '';
        let yDeb = 0, yKre = 0, lastSaldo = 0;
        for (let m = 1; m <= 12; m++) {
          const p = kasState.periods[getMonthKey(y, m)];
          const c = p ? kasCompute(p) : { saldoAwal: 0, totalDebet: 0, totalKredit: 0, saldoAkhir: 0 };
          yDeb += c.totalDebet; yKre += c.totalKredit;
          if (p) lastSaldo = c.saldoAkhir;
          const tr = document.createElement('tr');
          if (m === appState.month) tr.className = 'diag-active-row';
          tr.innerHTML =
            '<td>' + MONTHS[m - 1] + ' ' + y + '</td>' +
            '<td style="text-align:right;" class="tabular-nums">' + formatRupiah(c.saldoAwal, true) + '</td>' +
            '<td style="text-align:right; color:#0369A1;" class="tabular-nums">' + formatRupiah(c.totalDebet, true) + '</td>' +
            '<td style="text-align:right; color:#BE123C;" class="tabular-nums">' + formatRupiah(c.totalKredit, true) + '</td>' +
            '<td style="text-align:right; font-weight:700; color:#5B21B6;" class="tabular-nums">' + formatRupiah(c.saldoAkhir, true) + '</td>';
          tr.addEventListener('click', function () { appState.month = m; initGlobalSelectors(); renderAllModules(); });
          kasRecapBody.appendChild(tr);
        }
        const trTot = document.createElement('tr');
        trTot.style.background = '#EDE9FE'; trTot.style.fontWeight = '800';
        trTot.innerHTML =
          '<td>TOTAL TAHUN ' + y + '</td>' +
          '<td style="text-align:right;">—</td>' +
          '<td style="text-align:right;" class="tabular-nums">' + formatRupiah(yDeb, true) + '</td>' +
          '<td style="text-align:right;" class="tabular-nums">' + formatRupiah(yKre, true) + '</td>' +
          '<td style="text-align:right; color:#5B21B6;" class="tabular-nums">' + formatRupiah(lastSaldo, true) + '</td>';
        kasRecapBody.appendChild(trTot);
      }

      function renderBukuKas() {
        const period = kasGetPeriod(), calc = kasCompute(period), pLabel = getPeriodLabel(appState.year, appState.month);
        kasPeriodLabel.textContent = 'Buku Kas — ' + pLabel;
        const q = kasState.searchQuery.trim().toLowerCase(), tf = kasState.typeFilter, sb = kasState.sortBy;
        kasTableBody.innerHTML = '';

        // Baris Awal: Saldo Awal (dengan tombol + di kiri untuk tambah baris di bagian atas)
        const trSa = document.createElement('tr'); trSa.className = 'kas-sa-row';
        trSa.innerHTML =
          '<td><div style="display:flex; align-items:center; gap:6px;">' +
            '<div class="row-pm-stack">' +
              '<button type="button" class="row-pm-btn add-btn" id="kasAddTopBtn" title="Tambah baris di bagian atas" aria-label="Tambah baris di atas">+</button>' +
              '<button type="button" class="row-pm-btn del-btn" disabled title="Saldo Awal tidak dapat dihapus" aria-label="Tidak dapat dihapus">&minus;</button>' +
            '</div>' +
            '<span>Saldo Awal</span>' +
          '</div></td>' +
          '<td style="color:#5B21B6;">Saldo Awal Periode ' + escapeHtml(pLabel) + '</td>' +
          '<td style="text-align:right;"><span class="muted-dash">—</span></td>' +
          '<td style="text-align:right;"><span class="muted-dash">—</span></td>' +
          '<td><input type="text" inputmode="numeric" id="kasSaInput" class="kas-input right tabular-nums" style="font-weight:700;" aria-label="Saldo Awal Buku Kas"></td>';
        kasTableBody.appendChild(trSa);

        const saInp = trSa.querySelector('#kasSaInput');
        saInp.value = formatRupiah(calc.saldoAwal, true);
        saInp.addEventListener('focus', function () { saInp.value = period.saldoAwal ? String(period.saldoAwal) : ''; saInp.select(); });
        saInp.addEventListener('input', function () {
          const p = parseDigits(saInp.value);
          period.saldoAwal = p.neg ? -p.num : p.num;
          kasUpdateTotalsOnly(); saveBukuKas(true);
        });
        saInp.addEventListener('blur', function () { saInp.value = formatRupiah(period.saldoAwal, true); });
        trSa.querySelector('#kasAddTopBtn').addEventListener('click', function () { kasAddRow(0); });

        // Filter & Sort tampilan
        let visible = calc.transactions.filter(function (tx) {
          if (tf === 'debet' && tx.debet <= 0) return false;
          if (tf === 'kredit' && tx.kredit <= 0) return false;
          if (!q) return true;
          return tx.nama.toLowerCase().includes(q) || tx.keterangan.toLowerCase().includes(q) || formatSlashDate(tx.date).includes(q);
        });
        if (sb === 'name_asc') visible = visible.slice().sort(function (a, b) { return a.nama.localeCompare(b.nama); });
        else if (sb === 'name_desc') visible = visible.slice().sort(function (a, b) { return b.nama.localeCompare(a.nama); });
        else if (sb === 'date_asc') visible = visible.slice().sort(function (a, b) { return (a.date || '').localeCompare(b.date || ''); });
        else if (sb === 'date_desc') visible = visible.slice().sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });

        const isFilt = Boolean(q) || tf !== 'all';
        kasCountBadge.textContent = visible.length + ' transaksi' + (isFilt ? ' (filter)' : '');

        visible.forEach(function (tx, idx) {
          const orig = period.transactions.find(function (t) { return t.id === tx.id; });
          const tr = document.createElement('tr'); tr.setAttribute('data-kas-id', tx.id);
          tr.className = tx.debet > 0 ? 'kas-deb-row' : (tx.kredit > 0 ? 'kas-kre-row' : (idx % 2 === 0 ? 'kas-neu-odd' : 'kas-neu-even'));
          tr.innerHTML =
            '<td><div style="display:flex; align-items:center; gap:5px;">' +
              '<div class="row-pm-stack">' +
                '<button type="button" class="row-pm-btn add-btn kas-add-row" title="Tambah baris di bawah" aria-label="Tambah baris">+</button>' +
                '<button type="button" class="row-pm-btn del-btn kas-del-row" title="Hapus baris ini" aria-label="Hapus baris">&minus;</button>' +
              '</div>' +
              '<input type="text" class="kas-input kas-nama" placeholder="Nama..." aria-label="Nama">' +
            '</div></td>' +
            '<td><div style="display:flex; align-items:center; gap:4px;">' +
              '<input type="text" class="kas-input kas-ket" placeholder="Keterangan transaksi..." aria-label="Keterangan">' +
              '<div class="mini-row-actions">' +
                '<button type="button" class="mini-icon-btn kas-edit-btn" title="Edit transaksi" aria-label="Edit"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
                '<button type="button" class="mini-icon-btn kas-dup-btn" title="Duplikasi transaksi" aria-label="Duplikasi"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>' +
              '</div>' +
            '</div></td>' +
            '<td><input type="text" inputmode="numeric" class="kas-input right tabular-nums kas-deb" placeholder="Rp 0" aria-label="Debet"></td>' +
            '<td><input type="text" inputmode="numeric" class="kas-input right tabular-nums kas-kre" placeholder="Rp 0" aria-label="Kredit"></td>' +
            '<td style="text-align:right; font-weight:700;" class="tabular-nums kas-saldo-cell"></td>';

          const nIn = tr.querySelector('.kas-nama'), kIn = tr.querySelector('.kas-ket'), dIn = tr.querySelector('.kas-deb'), krIn = tr.querySelector('.kas-kre'), sCell = tr.querySelector('.kas-saldo-cell');
          nIn.value = tx.nama; kIn.value = tx.keterangan;
          dIn.value = tx.debet > 0 ? formatRupiah(tx.debet, true) : '';
          krIn.value = tx.kredit > 0 ? formatRupiah(tx.kredit, true) : '';
          sCell.textContent = formatRupiah(tx.saldo, true);
          if (tx.saldo < 0) sCell.classList.add('saldo-negative');

          tr.querySelector('.kas-add-row').addEventListener('click', function () {
            const ci = period.transactions.findIndex(function (t) { return t.id === tx.id; });
            kasAddRow(ci >= 0 ? ci + 1 : period.transactions.length);
          });
          tr.querySelector('.kas-del-row').addEventListener('click', function () { kasDeleteRow(tx.id); });
          tr.querySelector('.kas-edit-btn').addEventListener('click', function () { openKasEditModal(tx.id); });
          tr.querySelector('.kas-dup-btn').addEventListener('click', function () {
            const ci = period.transactions.findIndex(function (t) { return t.id === tx.id; });
            const copy = Object.assign({}, orig, { id: genId('ks'), createdAt: Date.now() });
            period.transactions.splice(ci + 1, 0, copy);
            logHistory('Buku Kas', 'Duplikasi transaksi: ' + (orig.nama || '-'));
            saveBukuKas(true); renderBukuKas(); showToast('Transaksi Buku Kas diduplikasi.');
          });

          nIn.addEventListener('input', function () { orig.nama = nIn.value; saveBukuKas(false); });
          kIn.addEventListener('input', function () { orig.keterangan = kIn.value; saveBukuKas(false); });
          dIn.addEventListener('focus', function () { dIn.value = orig.debet > 0 ? String(orig.debet) : ''; dIn.select(); });
          dIn.addEventListener('input', function () {
            const p = parseDigits(dIn.value);
            if (p.neg) { showToast('Nominal tidak boleh negatif.', 'warn'); dIn.value = p.num ? String(p.num) : ''; }
            orig.debet = p.num; kasUpdateTotalsOnly(); saveBukuKas(false);
          });
          dIn.addEventListener('blur', function () { dIn.value = orig.debet > 0 ? formatRupiah(orig.debet, true) : ''; });
          krIn.addEventListener('focus', function () { krIn.value = orig.kredit > 0 ? String(orig.kredit) : ''; krIn.select(); });
          krIn.addEventListener('input', function () {
            const p = parseDigits(krIn.value);
            if (p.neg) { showToast('Nominal tidak boleh negatif.', 'warn'); krIn.value = p.num ? String(p.num) : ''; }
            orig.kredit = p.num; kasUpdateTotalsOnly(); saveBukuKas(false);
          });
          krIn.addEventListener('blur', function () { krIn.value = orig.kredit > 0 ? formatRupiah(orig.kredit, true) : ''; });

          kasTableBody.appendChild(tr);
        });

        if (isFilt && visible.length === 0) {
          const eTr = document.createElement('tr');
          eTr.innerHTML = '<td colspan="5" style="text-align:center; padding:16px; color:#64748B; font-style:italic;">Tidak ada transaksi Buku Kas yang cocok dengan filter.</td>';
          kasTableBody.appendChild(eTr);
        }

        kasUpdateTotalsOnly();
        if (!kasRecapPanel.classList.contains('hidden')) renderKasRecap();
      }

      function kasAddRow(insertIdx) {
        const period = kasGetPeriod();
        const tx = { id: genId('ks'), date: getDefaultDateForPeriod(appState.year, appState.month), nama: '', keterangan: '', debet: 0, kredit: 0, createdAt: Date.now() };
        if (typeof insertIdx === 'number' && insertIdx >= 0 && insertIdx <= period.transactions.length) period.transactions.splice(insertIdx, 0, tx);
        else period.transactions.push(tx);
        kasState.searchQuery = ''; kasState.typeFilter = 'all'; kasState.sortBy = 'default';
        kasSearchInput.value = ''; kasTypeFilter.value = 'all'; kasSortSelect.value = 'default'; kasClearSearchBtn.classList.add('hidden');
        logHistory('Buku Kas', 'Tambah baris Buku Kas');
        saveBukuKas(true); renderBukuKas();
        const inp = kasTableBody.querySelector('tr[data-kas-id="' + tx.id + '"] .kas-nama');
        if (inp) inp.focus();
      }

      function kasDeleteRow(id) {
        const period = kasGetPeriod();
        const idx = period.transactions.findIndex(function (t) { return t.id === id; });
        if (idx === -1) return;
        const tx = period.transactions[idx];
        openConfirm({
          title: 'Hapus Transaksi Buku Kas', danger: true, confirmText: 'Ya, Hapus',
          html: 'Hapus transaksi <strong>' + escapeHtml(tx.nama || '(Tanpa Nama)') + '</strong> — ' + escapeHtml(tx.keterangan || '-') + '?<br>Saldo Buku Kas akan dihitung ulang otomatis.',
          onConfirm: function () {
            period.transactions.splice(idx, 1);
            logHistory('Buku Kas', 'Hapus transaksi: ' + (tx.nama || '-'));
            saveBukuKas(true); renderBukuKas(); showToast('Transaksi Buku Kas dihapus & saldo dihitung ulang.');
          }
        });
      }

      let kasModalType = 'debet';
      function setKasModalType(type) {
        kasModalType = type === 'kredit' ? 'kredit' : 'debet';
        kasTypeDebetBtn.className = 'seg-btn' + (kasModalType === 'debet' ? ' active-purple' : '');
        kasTypeKreditBtn.className = 'seg-btn' + (kasModalType === 'kredit' ? ' active-kredit' : '');
      }
      function openKasEditModal(editId) {
        const period = kasGetPeriod();
        const tx = editId ? period.transactions.find(function (t) { return t.id === editId; }) : null;
        kasEditId.value = tx ? tx.id : '';
        kasModalTitle.textContent = tx ? 'Edit Transaksi Buku Kas' : 'Input Transaksi Buku Kas';
        kasDateInput.value = tx && tx.date ? tx.date : getDefaultDateForPeriod(appState.year, appState.month);
        kasNamaInput.value = tx ? tx.nama : '';
        kasKetInput.value = tx ? tx.keterangan : '';
        if (tx && tx.kredit > 0) { setKasModalType('kredit'); kasNominalInput.value = formatIntID(tx.kredit); }
        else { setKasModalType('debet'); kasNominalInput.value = tx && tx.debet > 0 ? formatIntID(tx.debet) : ''; }
        kasModal.classList.add('open');
        setTimeout(function () { kasNamaInput.focus(); }, 50);
      }

      kasQuickInputBtn.addEventListener('click', function () { openKasEditModal(null); });
      kasCloseBtn.addEventListener('click', function () { kasModal.classList.remove('open'); });
      kasModal.addEventListener('click', function (e) { if (e.target === kasModal) kasModal.classList.remove('open'); });
      kasTypeDebetBtn.addEventListener('click', function () { setKasModalType('debet'); });
      kasTypeKreditBtn.addEventListener('click', function () { setKasModalType('kredit'); });
      kasNominalInput.addEventListener('input', function () { const p = parseDigits(kasNominalInput.value); kasNominalInput.value = p.val === '' ? '' : formatIntID(p.num); });
      kasResetBtn.addEventListener('click', function () { kasNamaInput.value = ''; kasKetInput.value = ''; kasNominalInput.value = ''; setKasModalType('debet'); kasNamaInput.focus(); });
      kasForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const iso = kasDateInput.value || getDefaultDateForPeriod(appState.year, appState.month);
        const nama = kasNamaInput.value.trim(), ket = kasKetInput.value.trim(), nom = parseDigits(kasNominalInput.value).num;
        if (nom <= 0) { showToast('Masukkan nominal lebih dari Rp 0.', 'warn'); kasNominalInput.focus(); return; }
        const y = parseInt(iso.slice(0, 4), 10), m = parseInt(iso.slice(5, 7), 10);
        if (y && m) { appState.year = y; appState.month = m; initGlobalSelectors(); }
        const period = kasGetPeriod();
        const eid = kasEditId.value;
        const ex = eid ? period.transactions.find(function (t) { return t.id === eid; }) : null;
        if (ex) {
          ex.date = iso; ex.nama = nama; ex.keterangan = ket;
          ex.debet = kasModalType === 'debet' ? nom : 0;
          ex.kredit = kasModalType === 'kredit' ? nom : 0;
          logHistory('Buku Kas', 'Edit transaksi: ' + nama);
        } else {
          period.transactions.push({ id: genId('ks'), date: iso, nama: nama, keterangan: ket, debet: kasModalType === 'debet' ? nom : 0, kredit: kasModalType === 'kredit' ? nom : 0, createdAt: Date.now() });
          logHistory('Buku Kas', 'Tambah transaksi: ' + nama);
        }
        saveBukuKas(true); kasModal.classList.remove('open'); renderBukuKas();
      });

      kasToggleRecapBtn.addEventListener('click', function () {
        const h = kasRecapPanel.classList.toggle('hidden');
        kasToggleRecapBtn.setAttribute('aria-expanded', String(!h));
        if (!h) renderKasRecap();
      });
      kasToggleToolsBtn.addEventListener('click', function () {
        const h = kasToolsPanel.classList.toggle('hidden');
        kasToggleToolsBtn.setAttribute('aria-expanded', String(!h));
        kasToggleToolsText.textContent = h ? 'Fitur & Ekspor' : 'Sembunyikan Fitur';
        kasToggleToolsIcon.classList.toggle('rotated', !h);
      });
      kasToggleFilterBtn.addEventListener('click', function () {
        const h = kasFilterDrawer.classList.toggle('hidden');
        kasToggleFilterBtn.setAttribute('aria-expanded', String(!h));
        if (!h) kasSearchInput.focus();
      });
      kasSearchInput.addEventListener('input', function () { kasState.searchQuery = kasSearchInput.value; kasClearSearchBtn.classList.toggle('hidden', !kasState.searchQuery); renderBukuKas(); });
      kasClearSearchBtn.addEventListener('click', function () { kasState.searchQuery = ''; kasSearchInput.value = ''; kasClearSearchBtn.classList.add('hidden'); renderBukuKas(); });
      kasTypeFilter.addEventListener('change', function () { kasState.typeFilter = kasTypeFilter.value || 'all'; renderBukuKas(); });
      kasSortSelect.addEventListener('change', function () { kasState.sortBy = kasSortSelect.value || 'default'; renderBukuKas(); });
      kasPrintBtn.addEventListener('click', function () { window.print(); });

      kasDeleteAllBtn.addEventListener('click', function () {
        const period = kasGetPeriod(), pLabel = getPeriodLabel(appState.year, appState.month);
        if (period.transactions.length === 0) { showToast('Belum ada transaksi Buku Kas pada ' + pLabel + '.', 'warn'); return; }
        openConfirm({
          title: 'Hapus Semua Transaksi Buku Kas', danger: true, confirmText: 'Ya, Hapus Semua',
          html: 'Hapus seluruh <strong>' + period.transactions.length + ' transaksi</strong> Buku Kas pada periode <strong>' + escapeHtml(pLabel) + '</strong>?',
          onConfirm: function () {
            period.transactions = []; logHistory('Buku Kas', 'Hapus semua periode ' + pLabel);
            saveBukuKas(true); renderBukuKas(); showToast('Semua transaksi Buku Kas dihapus.');
          }
        });
      });

      kasBackupBtn.addEventListener('click', function () {
        const blob = new Blob([JSON.stringify({ app: 'BUKU KAS', user: appState.userName, exportedAt: new Date().toISOString(), periods: kasState.periods }, null, 2)], { type: 'application/json' });
        triggerDownload(blob, 'Backup_Buku_Kas_' + getTodayIso() + '.json');
        showToast('Backup JSON Buku Kas berhasil diunduh.');
      });
      kasRestoreBtn.addEventListener('click', function () { kasRestoreFileInput.value = ''; kasRestoreFileInput.click(); });
      kasRestoreFileInput.addEventListener('change', function () {
        const f = kasRestoreFileInput.files && kasRestoreFileInput.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = function (ev) {
          try {
            const parsed = JSON.parse(String(ev.target.result));
            if (!parsed || !parsed.periods || typeof parsed.periods !== 'object') { showToast('Format JSON Buku Kas tidak valid.', 'error'); return; }
            openConfirm({
              title: 'Pulihkan Data Buku Kas', danger: false, confirmText: 'Ya, Pulihkan',
              html: 'File berisi <strong>' + Object.keys(parsed.periods).length + ' periode</strong> Buku Kas. Lanjutkan?',
              onConfirm: function () {
                kasState.periods = validateKasPeriods(parsed.periods);
                logHistory('Buku Kas', 'Restore JSON Buku Kas');
                saveBukuKas(false); renderBukuKas(); showToast('Data Buku Kas berhasil dipulihkan.');
              }
            });
          } catch (err) { showToast('Gagal membaca file JSON.', 'error'); }
        };
        r.readAsText(f);
      });

      kasExportExcelBtn.addEventListener('click', function () {
        const period = kasGetPeriod(), calc = kasCompute(period), pLabel = getPeriodLabel(appState.year, appState.month);
        const rows = [['Saldo Awal', 'Saldo Awal Periode ' + pLabel, '', '', calc.saldoAwal]];
        calc.transactions.forEach(function (tx) { rows.push([tx.nama, tx.keterangan, tx.debet > 0 ? tx.debet : '', tx.kredit > 0 ? tx.kredit : '', tx.saldo]); });
        exportSimpleXlsx({
          title: 'BUKU KAS — ' + appState.userName.toUpperCase(), subtitle: 'Periode: ' + pLabel,
          headers: ['Nama', 'Keterangan', 'Debet', 'Kredit', 'Saldo'],
          rows: rows, footer: ['TOTAL / SALDO AKHIR', '', calc.totalDebet, calc.totalKredit, calc.saldoAkhir],
          moneyCols: [2, 3, 4], colWidths: [24, 38, 18, 18, 20], sheetName: 'Buku Kas ' + pLabel, headerHex: 'FF5B21B6',
          filename: 'Buku_Kas_' + MONTHS[appState.month - 1] + '_' + appState.year + '.xlsx'
        });
      });
      kasExportPdfBtn.addEventListener('click', function () {
        const period = kasGetPeriod(), calc = kasCompute(period), pLabel = getPeriodLabel(appState.year, appState.month);
        const rows = [['Saldo Awal', 'Saldo Awal Periode ' + pLabel, '-', '-', formatRupiah(calc.saldoAwal, true)]];
        calc.transactions.forEach(function (tx) { rows.push([tx.nama, tx.keterangan, tx.debet > 0 ? formatRupiah(tx.debet, true) : '', tx.kredit > 0 ? formatRupiah(tx.kredit, true) : '', formatRupiah(tx.saldo, true)]); });
        exportSimplePdf({
          title: 'BUKU KAS', subtitle: 'Pengguna: ' + appState.userName + '   |   Periode: ' + pLabel,
          summaryLine: 'Saldo Awal: ' + formatRupiah(calc.saldoAwal, true) + '   |   Debet: ' + formatRupiah(calc.totalDebet, true) + '   |   Kredit: ' + formatRupiah(calc.totalKredit, true) + '   |   Saldo Akhir: ' + formatRupiah(calc.saldoAkhir, true),
          cols: [{ title: 'Nama', w: 110, align: 'left' }, { title: 'Keterangan', w: 155.28, align: 'left' }, { title: 'Debet', w: 84, align: 'right' }, { title: 'Kredit', w: 84, align: 'right' }, { title: 'Saldo', w: 90, align: 'right' }],
          rows: rows, footer: ['TOTAL / SALDO AKHIR', '', formatRupiah(calc.totalDebet, true), formatRupiah(calc.totalKredit, true), formatRupiah(calc.saldoAkhir, true)],
          headerRgb: [0.357, 0.129, 0.714], accentRgb: [0.769, 0.710, 0.992],
          filename: 'Buku_Kas_' + MONTHS[appState.month - 1] + '_' + appState.year + '.pdf'
        });
      });

      /* =====================================================================
         12. HALAMAN 6: ORDERAN (PEACH, CREAM, & ORANYE)
         ===================================================================== */
      function ordNextOrderNo(monthKey) {
        const prefix = 'ORD-' + monthKey.replace('-', '') + '-';
        let maxN = 0;
        ordState.orders.forEach(function (o) {
          if (o.orderNo && o.orderNo.indexOf(prefix) === 0) {
            const num = parseInt(o.orderNo.slice(prefix.length), 10);
            if (!isNaN(num) && num > maxN) maxN = num;
          }
        });
        return prefix + String(maxN + 1).padStart(3, '0');
      }

      function ordGetMonthOrders(y, m) {
        const key = getMonthKey(y || appState.year, m || appState.month);
        return ordState.orders.filter(function (o) { return o.monthKey === key; });
      }

      function ordComputeStats(list) {
        let activeCount = 0, doneCount = 0, pendingCount = 0, cancelCount = 0;
        let sales = 0, modal = 0, profit = 0, doneSales = 0, pendingSales = 0;
        let topOrder = null;
        const custMap = new Map();

        list.forEach(function (o) {
          const isCancel = o.status === 'Dibatalkan';
          const b = safeNum(o.totalBelanja), m = safeNum(o.modal), p = b - m;
          if (isCancel) { cancelCount++; return; }
          activeCount++;
          sales += b; modal += m; profit += p;
          if (o.status === 'Selesai') { doneCount++; doneSales += b; }
          else { pendingCount++; pendingSales += b; }
          if (!topOrder || p > (safeNum(topOrder.totalBelanja) - safeNum(topOrder.modal))) topOrder = o;

          const cname = (o.nama || '(Tanpa Nama)').trim();
          const cKey = cname.toLowerCase();
          if (!custMap.has(cKey)) custMap.set(cKey, { nama: cname, count: 0, sales: 0, modal: 0, profit: 0 });
          const cObj = custMap.get(cKey);
          cObj.count++; cObj.sales += b; cObj.modal += m; cObj.profit += p;
        });

        return {
          activeCount: activeCount, doneCount: doneCount, pendingCount: pendingCount, cancelCount: cancelCount,
          sales: sales, modal: modal, profit: profit,
          avgProfit: activeCount > 0 ? Math.round(profit / activeCount) : 0,
          doneSales: doneSales, pendingSales: pendingSales,
          topOrder: topOrder,
          customers: Array.from(custMap.values()).sort(function (a, b) { return b.profit - a.profit; })
        };
      }

      function ordStatusClass(st) {
        if (st === 'Baru') return 'st-baru';
        if (st === 'Diproses') return 'st-diproses';
        if (st === 'Dikirim') return 'st-dikirim';
        if (st === 'Selesai') return 'st-selesai';
        return 'st-dibatalkan';
      }

      function ordUpdateSummaryUI() {
        const mOrders = ordGetMonthOrders();
        const st = ordComputeStats(mOrders);
        ordSumCount.textContent = String(st.activeCount);
        ordSumStatusSub.textContent = st.doneCount + ' selesai • ' + st.pendingCount + ' belum • ' + st.cancelCount + ' batal';
        ordSumSales.textContent = formatRupiah(st.sales, true);
        ordSumModal.textContent = formatRupiah(st.modal, true);
        ordSumProfit.textContent = formatRupiah(st.profit, true);
        ordSumProfit.classList.toggle('saldo-negative', st.profit < 0);
        ordSumAvgProfit.textContent = 'Rata-rata: ' + formatRupiah(st.avgProfit, true) + ' / order';
        if (st.topOrder) {
          const tp = safeNum(st.topOrder.totalBelanja) - safeNum(st.topOrder.modal);
          ordTopProfitText.textContent = (st.topOrder.nama || '-') + ' (' + (st.topOrder.orderan || '-') + ') — ' + formatRupiah(tp, true);
        } else {
          ordTopProfitText.textContent = 'Belum ada orderan aktif';
        }
        ordDoneSummaryText.textContent = st.doneCount + ' order (' + formatRupiah(st.doneSales, true) + ')';
        ordPendingSummaryText.textContent = st.pendingCount + ' order (' + formatRupiah(st.pendingSales, true) + ')';
        ordFootSales.textContent = formatRupiah(st.sales, true);
        ordFootModal.textContent = formatRupiah(st.modal, true);
        ordFootProfit.textContent = formatRupiah(st.profit, true);

        if (!ordCustomerPanel.classList.contains('hidden')) {
          ordCustPeriodLbl.textContent = getPeriodLabel(appState.year, appState.month);
          ordCustBody.innerHTML = '';
          if (st.customers.length === 0) {
            ordCustBody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#64748B; padding:14px;">Belum ada data pelanggan aktif pada periode ini.</td></tr>';
          } else {
            st.customers.forEach(function (c) {
              const tr = document.createElement('tr');
              tr.innerHTML =
                '<td style="font-weight:700;">' + escapeHtml(c.nama) + '</td>' +
                '<td style="text-align:right;" class="tabular-nums">' + c.count + '</td>' +
                '<td style="text-align:right;" class="tabular-nums">' + formatRupiah(c.sales, true) + '</td>' +
                '<td style="text-align:right;" class="tabular-nums">' + formatRupiah(c.modal, true) + '</td>' +
                '<td style="text-align:right; font-weight:700; color:#047857;" class="tabular-nums">' + formatRupiah(c.profit, true) + '</td>';
              ordCustBody.appendChild(tr);
            });
          }
        }
      }

      function renderOrderan() {
        const pLabel = getPeriodLabel(appState.year, appState.month);
        ordPeriodLabel.textContent = 'Orderan — ' + pLabel;
        ordSortArrow.innerHTML = ordState.sortAsc ? '&uarr;' : '&darr;';
        ordUpdateSummaryUI();

        const qName = ordState.searchName.trim().toLowerCase();
        const qProd = ordState.searchProd.trim().toLowerCase();
        const sf = ordState.statusFilter;

        let list = ordGetMonthOrders().filter(function (o) {
          if (sf === 'belum_selesai') { if (o.status === 'Selesai' || o.status === 'Dibatalkan') return false; }
          else if (sf !== 'all' && o.status !== sf) return false;
          if (qName && !(o.nama || '').toLowerCase().includes(qName) && !(o.orderNo || '').toLowerCase().includes(qName)) return false;
          if (qProd && !(o.orderan || '').toLowerCase().includes(qProd) && !(o.catatan || '').toLowerCase().includes(qProd)) return false;
          return true;
        });

        list = list.slice().sort(function (a, b) {
          const cmp = (a.date || '').localeCompare(b.date || '');
          if (cmp !== 0) return ordState.sortAsc ? cmp : -cmp;
          return (a.createdAt || 0) - (b.createdAt || 0);
        });

        const isFilt = Boolean(qName || qProd || sf !== 'all');
        ordCountBadge.textContent = list.length + ' orderan' + (isFilt ? ' (filter)' : '');
        ordTableBody.innerHTML = '';

        if (list.length === 0) {
          const tr = document.createElement('tr');
          tr.innerHTML = '<td colspan="6" style="text-align:center; padding:26px 12px; color:#64748B;"><div style="margin-bottom:8px; font-weight:600;">' + (isFilt ? 'Tidak ada orderan yang cocok dengan filter.' : 'Belum ada orderan pada ' + escapeHtml(pLabel)) + '</div>' + (!isFilt ? '<button type="button" class="btn btn-sm btn-orange ord-empty-add">+ Tambah Orderan</button>' : '') + '</td>';
          ordTableBody.appendChild(tr);
          return;
        }

        list.forEach(function (ord) {
          const tr = document.createElement('tr');
          tr.setAttribute('data-ord-id', ord.id);
          if (ord.status === 'Dibatalkan') tr.className = 'ord-cancelled';
          const profit = safeNum(ord.totalBelanja) - safeNum(ord.modal);

          tr.innerHTML =
            '<td><div style="display:flex; align-items:center; gap:5px;">' +
              '<div class="row-pm-stack">' +
                '<button type="button" class="row-pm-btn add-btn ord-add-row" title="Tambah orderan di bawah" aria-label="Tambah baris">+</button>' +
                '<button type="button" class="row-pm-btn del-btn ord-del-row" title="Hapus orderan" aria-label="Hapus baris">&minus;</button>' +
              '</div>' +
              '<div style="flex:1; min-width:0;">' +
                '<input type="date" class="ord-input ord-date" style="padding:0 2px; font-size:11.5px;" value="' + escapeHtml(ord.date) + '" aria-label="Tanggal Order">' +
                '<span class="ord-code-tag">' + escapeHtml(ord.orderNo) + '</span>' +
              '</div>' +
            '</div></td>' +
            '<td>' +
              '<input type="text" class="ord-input ord-nama" placeholder="Nama pelanggan..." value="' + escapeHtml(ord.nama) + '" aria-label="Nama Pelanggan">' +
              '<div style="display:flex; align-items:center; justify-content:space-between; gap:4px;">' +
                '<select class="ord-status-select ' + ordStatusClass(ord.status) + '" aria-label="Status Orderan">' +
                  ORDER_STATUSES.map(function (st) { return '<option value="' + st + '"' + (ord.status === st ? ' selected' : '') + '>' + st + '</option>'; }).join('') +
                '</select>' +
                '<div class="mini-row-actions">' +
                  '<button type="button" class="mini-icon-btn ord-edit-btn" title="Edit detail & catatan" aria-label="Edit"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
                  '<button type="button" class="mini-icon-btn ord-dup-btn" title="Duplikasi orderan" aria-label="Duplikasi"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>' +
                '</div>' +
              '</div>' +
            '</td>' +
            '<td>' +
              '<input type="text" class="ord-input ord-item" placeholder="Rincian orderan..." value="' + escapeHtml(ord.orderan) + '" aria-label="Orderan">' +
              (ord.catatan ? '<div style="font-size:10.5px; color:#9A3412; padding-left:6px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="' + escapeHtml(ord.catatan) + '">Catatan: ' + escapeHtml(ord.catatan) + '</div>' : '') +
            '</td>' +
            '<td><input type="text" inputmode="numeric" class="ord-input right tabular-nums ord-belanja" placeholder="Rp 0" value="' + (ord.totalBelanja > 0 ? formatRupiah(ord.totalBelanja, true) : '') + '" aria-label="Total Belanja"></td>' +
            '<td><input type="text" inputmode="numeric" class="ord-input right tabular-nums ord-modal" placeholder="Rp 0" value="' + (ord.modal > 0 ? formatRupiah(ord.modal, true) : '') + '" aria-label="Modal"></td>' +
            '<td style="text-align:right; font-weight:800;" class="tabular-nums ord-profit-cell"><span class="ord-profit-val" style="color:' + (ord.status === 'Dibatalkan' ? '#94A3B8' : (profit >= 0 ? '#047857' : '#BE123C')) + ';">' + formatRupiah(profit, true) + '</span>' + (ord.status === 'Dibatalkan' ? '<div style="font-size:9.5px; color:#BE123C;">Tidak dihitung</div>' : '') + '</td>';

          const dateIn = tr.querySelector('.ord-date'), namaIn = tr.querySelector('.ord-nama'), itemIn = tr.querySelector('.ord-item');
          const belIn = tr.querySelector('.ord-belanja'), modIn = tr.querySelector('.ord-modal'), stSel = tr.querySelector('.ord-status-select');

          tr.querySelector('.ord-add-row').addEventListener('click', function () {
            const idx = ordState.orders.findIndex(function (x) { return x.id === ord.id; });
            ordAddRow(idx >= 0 ? idx + 1 : ordState.orders.length);
          });
          tr.querySelector('.ord-del-row').addEventListener('click', function () { ordDeleteRow(ord.id); });
          tr.querySelector('.ord-edit-btn').addEventListener('click', function () { openOrdModal(ord.id); });
          tr.querySelector('.ord-dup-btn').addEventListener('click', function () {
            const idx = ordState.orders.findIndex(function (x) { return x.id === ord.id; });
            const copy = Object.assign({}, ord, { id: genId('ord'), orderNo: ordNextOrderNo(ord.monthKey), createdAt: Date.now() });
            ordState.orders.splice(idx + 1, 0, copy);
            logHistory('Orderan', 'Duplikasi order ' + ord.orderNo + ' → ' + copy.orderNo);
            saveOrderan(true); renderOrderan(); showToast('Orderan diduplikasi (' + copy.orderNo + ').');
          });

          dateIn.addEventListener('change', function () {
            ord.date = dateIn.value;
            if (ord.date) { ord.monthKey = ord.date.slice(0, 7); appState.year = parseInt(ord.date.slice(0, 4), 10); appState.month = parseInt(ord.date.slice(5, 7), 10); initGlobalSelectors(); }
            saveOrderan(true); renderOrderan();
          });
          namaIn.addEventListener('input', function () { ord.nama = namaIn.value; ordUpdateSummaryUI(); saveOrderan(false); });
          itemIn.addEventListener('input', function () { ord.orderan = itemIn.value; saveOrderan(false); });
          stSel.addEventListener('change', function () {
            ord.status = stSel.value;
            logHistory('Orderan', 'Ubah status ' + ord.orderNo + ' → ' + ord.status);
            saveOrderan(true); renderOrderan();
          });

          function refreshRowProfit() {
            const pr = safeNum(ord.totalBelanja) - safeNum(ord.modal);
            const span = tr.querySelector('.ord-profit-val');
            if (span) {
              span.textContent = formatRupiah(pr, true);
              if (ord.status !== 'Dibatalkan') span.style.color = pr >= 0 ? '#047857' : '#BE123C';
            }
            ordUpdateSummaryUI();
          }

          belIn.addEventListener('focus', function () { belIn.value = ord.totalBelanja > 0 ? String(ord.totalBelanja) : ''; belIn.select(); });
          belIn.addEventListener('input', function () { const p = parseDigits(belIn.value); ord.totalBelanja = p.num; refreshRowProfit(); saveOrderan(false); });
          belIn.addEventListener('blur', function () { belIn.value = ord.totalBelanja > 0 ? formatRupiah(ord.totalBelanja, true) : ''; });

          modIn.addEventListener('focus', function () { modIn.value = ord.modal > 0 ? String(ord.modal) : ''; modIn.select(); });
          modIn.addEventListener('input', function () { const p = parseDigits(modIn.value); ord.modal = p.num; refreshRowProfit(); saveOrderan(false); });
          modIn.addEventListener('blur', function () { modIn.value = ord.modal > 0 ? formatRupiah(ord.modal, true) : ''; });

          ordTableBody.appendChild(tr);
        });
      }

      function ordAddRow(insertIdx) {
        const mk = getMonthKey(appState.year, appState.month);
        const ord = {
          id: genId('ord'), orderNo: ordNextOrderNo(mk), monthKey: mk,
          date: getDefaultDateForPeriod(appState.year, appState.month),
          nama: '', orderan: '', totalBelanja: 0, modal: 0, status: 'Baru', catatan: '', createdAt: Date.now()
        };
        if (typeof insertIdx === 'number' && insertIdx >= 0 && insertIdx <= ordState.orders.length) ordState.orders.splice(insertIdx, 0, ord);
        else ordState.orders.unshift(ord);
        ordState.searchName = ''; ordState.searchProd = ''; ordState.statusFilter = 'all';
        ordSearchNameInput.value = ''; ordSearchProdInput.value = ''; ordStatusFilter.value = 'all';
        ordClearNameBtn.classList.add('hidden'); ordClearProdBtn.classList.add('hidden');
        logHistory('Orderan', 'Tambah orderan ' + ord.orderNo);
        saveOrderan(true); renderOrderan();
        const inp = ordTableBody.querySelector('tr[data-ord-id="' + ord.id + '"] .ord-nama');
        if (inp) inp.focus();
      }

      function ordDeleteRow(id) {
        const idx = ordState.orders.findIndex(function (o) { return o.id === id; });
        if (idx === -1) return;
        const o = ordState.orders[idx];
        openConfirm({
          title: 'Hapus Orderan', danger: true, confirmText: 'Ya, Hapus',
          html: 'Hapus orderan <strong>' + escapeHtml(o.orderNo) + '</strong> atas nama <strong>' + escapeHtml(o.nama || '(Tanpa Nama)') + '</strong>?',
          onConfirm: function () {
            ordState.orders.splice(idx, 1);
            logHistory('Orderan', 'Hapus orderan ' + o.orderNo);
            saveOrderan(true); renderOrderan(); showToast('Orderan dihapus & total dihitung ulang.');
          }
        });
      }

      ordAddTopBtn.addEventListener('click', function () { ordAddRow(0); });
      ordTableBody.addEventListener('click', function (e) { if (e.target.closest('.ord-empty-add')) ordAddRow(0); });
      ordSortDateBtn.addEventListener('click', function () { ordState.sortAsc = !ordState.sortAsc; renderOrderan(); });

      function updateOrdPreviewProfit() {
        const b = parseDigits(ordBelanjaInput.value).num, m = parseDigits(ordModalInput.value).num, p = b - m;
        ordPreviewProfit.textContent = formatRupiah(p, true);
        ordPreviewProfit.style.color = p >= 0 ? '#047857' : '#BE123C';
      }
      function openOrdModal(editId) {
        const ex = editId ? ordState.orders.find(function (o) { return o.id === editId; }) : null;
        ordEditId.value = ex ? ex.id : '';
        ordModalTitle.textContent = ex ? ('Edit Orderan — ' + ex.orderNo) : 'Input Orderan Baru';
        ordDateInput.value = ex && ex.date ? ex.date : getDefaultDateForPeriod(appState.year, appState.month);
        ordStatusInput.value = ex ? ex.status : 'Baru';
        ordNamaInput.value = ex ? ex.nama : '';
        ordItemInput.value = ex ? ex.orderan : '';
        ordBelanjaInput.value = ex && ex.totalBelanja > 0 ? formatIntID(ex.totalBelanja) : '';
        ordModalInput.value = ex && ex.modal > 0 ? formatIntID(ex.modal) : '';
        ordNoteInput.value = ex ? ex.catatan : '';
        updateOrdPreviewProfit();
        ordModal.classList.add('open');
        setTimeout(function () { ordNamaInput.focus(); }, 50);
      }

      ordQuickInputBtn.addEventListener('click', function () { openOrdModal(null); });
      ordCloseBtn.addEventListener('click', function () { ordModal.classList.remove('open'); });
      ordModal.addEventListener('click', function (e) { if (e.target === ordModal) ordModal.classList.remove('open'); });
      ordBelanjaInput.addEventListener('input', function () { const p = parseDigits(ordBelanjaInput.value); ordBelanjaInput.value = p.val === '' ? '' : formatIntID(p.num); updateOrdPreviewProfit(); });
      ordModalInput.addEventListener('input', function () { const p = parseDigits(ordModalInput.value); ordModalInput.value = p.val === '' ? '' : formatIntID(p.num); updateOrdPreviewProfit(); });
      ordResetBtn.addEventListener('click', function () { ordNamaInput.value = ''; ordItemInput.value = ''; ordBelanjaInput.value = ''; ordModalInput.value = ''; ordNoteInput.value = ''; ordStatusInput.value = 'Baru'; updateOrdPreviewProfit(); ordNamaInput.focus(); });
      ordForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const iso = ordDateInput.value || getDefaultDateForPeriod(appState.year, appState.month);
        const mk = iso.slice(0, 7);
        const y = parseInt(iso.slice(0, 4), 10), m = parseInt(iso.slice(5, 7), 10);
        if (y && m) { appState.year = y; appState.month = m; initGlobalSelectors(); }
        const eid = ordEditId.value;
        const ex = eid ? ordState.orders.find(function (o) { return o.id === eid; }) : null;
        const payload = {
          monthKey: mk, date: iso, nama: ordNamaInput.value.trim(), orderan: ordItemInput.value.trim(),
          totalBelanja: parseDigits(ordBelanjaInput.value).num, modal: parseDigits(ordModalInput.value).num,
          status: ordStatusInput.value || 'Baru', catatan: ordNoteInput.value.trim()
        };
        if (ex) {
          Object.assign(ex, payload);
          logHistory('Orderan', 'Edit order ' + ex.orderNo);
        } else {
          const newOrd = Object.assign({ id: genId('ord'), orderNo: ordNextOrderNo(mk), createdAt: Date.now() }, payload);
          ordState.orders.unshift(newOrd);
          logHistory('Orderan', 'Tambah order ' + newOrd.orderNo);
        }
        saveOrderan(true); ordModal.classList.remove('open'); renderAllModules();
      });

      ordToggleCustomerBtn.addEventListener('click', function () {
        const h = ordCustomerPanel.classList.toggle('hidden');
        ordToggleCustomerBtn.setAttribute('aria-expanded', String(!h));
        if (!h) ordUpdateSummaryUI();
      });
      ordToggleToolsBtn.addEventListener('click', function () {
        const h = ordToolsPanel.classList.toggle('hidden');
        ordToggleToolsBtn.setAttribute('aria-expanded', String(!h));
        ordToggleToolsText.textContent = h ? 'Fitur & Ekspor' : 'Sembunyikan Fitur';
        ordToggleToolsIcon.classList.toggle('rotated', !h);
      });
      ordToggleFilterBtn.addEventListener('click', function () {
        const h = ordFilterDrawer.classList.toggle('hidden');
        ordToggleFilterBtn.setAttribute('aria-expanded', String(!h));
        if (!h) ordSearchNameInput.focus();
      });
      ordSearchNameInput.addEventListener('input', function () { ordState.searchName = ordSearchNameInput.value; ordClearNameBtn.classList.toggle('hidden', !ordState.searchName); renderOrderan(); });
      ordClearNameBtn.addEventListener('click', function () { ordState.searchName = ''; ordSearchNameInput.value = ''; ordClearNameBtn.classList.add('hidden'); renderOrderan(); });
      ordSearchProdInput.addEventListener('input', function () { ordState.searchProd = ordSearchProdInput.value; ordClearProdBtn.classList.toggle('hidden', !ordState.searchProd); renderOrderan(); });
      ordClearProdBtn.addEventListener('click', function () { ordState.searchProd = ''; ordSearchProdInput.value = ''; ordClearProdBtn.classList.add('hidden'); renderOrderan(); });
      ordStatusFilter.addEventListener('change', function () { ordState.statusFilter = ordStatusFilter.value || 'all'; renderOrderan(); });
      ordPrintBtn.addEventListener('click', function () { window.print(); });

      ordDeleteAllBtn.addEventListener('click', function () {
        const key = getMonthKey(appState.year, appState.month), pLabel = getPeriodLabel(appState.year, appState.month);
        const cnt = ordGetMonthOrders().length;
        if (cnt === 0) { showToast('Belum ada orderan pada ' + pLabel + '.', 'warn'); return; }
        openConfirm({
          title: 'Hapus Semua Orderan', danger: true, confirmText: 'Ya, Hapus Semua',
          html: 'Hapus seluruh <strong>' + cnt + ' orderan</strong> pada periode <strong>' + escapeHtml(pLabel) + '</strong>?',
          onConfirm: function () {
            ordState.orders = ordState.orders.filter(function (o) { return o.monthKey !== key; });
            logHistory('Orderan', 'Hapus semua orderan ' + pLabel);
            saveOrderan(true); renderAllModules(); showToast('Semua orderan pada ' + pLabel + ' dihapus.');
          }
        });
      });

      ordBackupBtn.addEventListener('click', function () {
        const blob = new Blob([JSON.stringify({ app: 'ORDERAN', user: appState.userName, exportedAt: new Date().toISOString(), orders: ordState.orders }, null, 2)], { type: 'application/json' });
        triggerDownload(blob, 'Backup_Orderan_' + getTodayIso() + '.json');
        showToast('Backup JSON Orderan berhasil diunduh.');
      });
      ordRestoreBtn.addEventListener('click', function () { ordRestoreFileInput.value = ''; ordRestoreFileInput.click(); });
      ordRestoreFileInput.addEventListener('change', function () {
        const f = ordRestoreFileInput.files && ordRestoreFileInput.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = function (ev) {
          try {
            const parsed = JSON.parse(String(ev.target.result));
            const list = Array.isArray(parsed) ? parsed : (parsed && parsed.orders);
            if (!Array.isArray(list)) { showToast('Format JSON Orderan tidak valid.', 'error'); return; }
            openConfirm({
              title: 'Pulihkan Data Orderan', danger: false, confirmText: 'Ya, Pulihkan',
              html: 'File berisi <strong>' + list.length + ' orderan</strong>. Data Orderan saat ini akan diganti. Lanjutkan?',
              onConfirm: function () {
                ordState.orders = validateOrders(list);
                logHistory('Orderan', 'Restore ' + ordState.orders.length + ' orderan');
                saveOrderan(false); renderAllModules(); showToast('Data Orderan berhasil dipulihkan.');
              }
            });
          } catch (err) { showToast('Gagal membaca file JSON.', 'error'); }
        };
        r.readAsText(f);
      });

      ordExportExcelBtn.addEventListener('click', function () {
        const list = ordGetMonthOrders(), st = ordComputeStats(list), pLabel = getPeriodLabel(appState.year, appState.month);
        const rows = list.map(function (o) {
          const pr = o.status === 'Dibatalkan' ? 0 : (safeNum(o.totalBelanja) - safeNum(o.modal));
          return [o.orderNo, formatSlashDate(o.date), o.nama, o.orderan, o.status, safeNum(o.totalBelanja), safeNum(o.modal), pr, o.catatan || ''];
        });
        exportSimpleXlsx({
          title: 'REKAP ORDERAN — ' + appState.userName.toUpperCase(), subtitle: 'Periode: ' + pLabel + ' (Order dibatalkan tidak masuk total)',
          headers: ['No Order', 'Tanggal', 'Nama', 'Orderan', 'Status', 'Total Belanja', 'Modal', 'Keuntungan', 'Catatan'],
          rows: rows, footer: ['TOTAL AKTIF', st.activeCount + ' order', '', '', '', st.sales, st.modal, st.profit, ''],
          moneyCols: [5, 6, 7], colWidths: [17, 13, 20, 28, 13, 17, 16, 17, 24], sheetName: 'Orderan ' + pLabel, headerHex: 'FFC2410C',
          filename: 'Orderan_' + MONTHS[appState.month - 1] + '_' + appState.year + '.xlsx'
        });
      });
      ordExportPdfBtn.addEventListener('click', function () {
        const list = ordGetMonthOrders(), st = ordComputeStats(list), pLabel = getPeriodLabel(appState.year, appState.month);
        const rows = list.map(function (o) {
          const pr = o.status === 'Dibatalkan' ? 0 : (safeNum(o.totalBelanja) - safeNum(o.modal));
          return [formatSlashDate(o.date), o.nama, o.orderan, o.status, formatRupiah(o.totalBelanja, false), formatRupiah(o.modal, false), formatRupiah(pr, false)];
        });
        exportSimplePdf({
          title: 'LAPORAN ORDERAN', subtitle: 'Pengguna: ' + appState.userName + '   |   Periode: ' + pLabel,
          summaryLine: 'Aktif: ' + st.activeCount + '   |   Penjualan: ' + formatRupiah(st.sales, true) + '   |   Modal: ' + formatRupiah(st.modal, true) + '   |   Keuntungan: ' + formatRupiah(st.profit, true),
          cols: [{ title: 'Tanggal', w: 60, align: 'center' }, { title: 'Nama', w: 86, align: 'left' }, { title: 'Orderan', w: 121.28, align: 'left' }, { title: 'Status', w: 56, align: 'center' }, { title: 'Belanja', w: 66, align: 'right' }, { title: 'Modal', w: 64, align: 'right' }, { title: 'Untung', w: 70, align: 'right' }],
          rows: rows, footer: ['TOTAL AKTIF', '', '', st.activeCount + ' ord', formatRupiah(st.sales, false), formatRupiah(st.modal, false), formatRupiah(st.profit, false)],
          headerRgb: [0.761, 0.255, 0.047], accentRgb: [0.992, 0.729, 0.455],
          filename: 'Orderan_' + MONTHS[appState.month - 1] + '_' + appState.year + '.pdf'
        });
      });

      /* =====================================================================
         13. AGGREGATION ENGINE (FOR DIAGRAM, DASHBOARD & REPORTS)
         ===================================================================== */
      function getMonthAllStats(y, m) {
        const key = getMonthKey(y, m);
        // Performa
        let klik = 0, pesanan = 0, komisi = 0;
        perfState.records.forEach(function (r) { if (r.monthKey === key) { klik += safeNum(r.klik); pesanan += safeNum(r.pesanan); komisi += safeNum(r.komisi); } });
        // Pencairan
        const cairP = cairState.periods[key];
        const cairCalc = cairP ? cairComputeFor(cairP, y, m) : { totalDebit: 0, totalKredit: 0, sisaSaldo: komisi };
        // Pengeluaran
        const kelP = kelState.periods[key];
        const kelCalc = kelP ? kelCompute(kelP) : { totalDebit: 0, totalKredit: 0, totalModal: 0, sisaSaldo: 0 };
        // Buku Kas
        const kasP = kasState.periods[key];
        const kasCalc = kasP ? kasCompute(kasP) : { totalDebet: 0, totalKredit: 0, saldoAkhir: 0 };
        // Orderan
        const ordSt = ordComputeStats(ordGetMonthOrders(y, m));

        return {
          year: y, month: m, key: key, label: getPeriodLabel(y, m), shortLabel: MONTH_SHORT[m - 1] + ' ' + String(y).slice(-2),
          klik: klik, pesanan: pesanan, komisi: komisi,
          pencairan: cairCalc.totalKredit, saldoPencairan: cairCalc.sisaSaldo,
          pengeluaran: kelCalc.totalKredit, modalPengeluaran: kelCalc.totalModal, saldoPengeluaran: kelCalc.sisaSaldo,
          kasDebet: kasCalc.totalDebet, kasKredit: kasCalc.totalKredit, saldoKas: kasCalc.saldoAkhir,
          ordCount: ordSt.activeCount, ordDone: ordSt.doneCount, ordPending: ordSt.pendingCount, ordCancel: ordSt.cancelCount,
          penjualan: ordSt.sales, modalOrderan: ordSt.modal, keuntungan: ordSt.profit,
          totalModalGabungan: kelCalc.totalModal + ordSt.modal
        };
      }

      function getAvailableYears() {
        const ys = new Set([appState.year]);
        perfState.records.forEach(function (r) { if (r.monthKey) ys.add(parseInt(r.monthKey.slice(0, 4), 10)); });
        Object.keys(cairState.periods).forEach(function (k) { ys.add(parseInt(k.slice(0, 4), 10)); });
        Object.keys(kelState.periods).forEach(function (k) { ys.add(parseInt(k.slice(0, 4), 10)); });
        Object.keys(kasState.periods).forEach(function (k) { ys.add(parseInt(k.slice(0, 4), 10)); });
        ordState.orders.forEach(function (o) { if (o.monthKey) ys.add(parseInt(o.monthKey.slice(0, 4), 10)); });
        return Array.from(ys).filter(function (y) { return y >= 2000 && y <= 2100; }).sort(function (a, b) { return a - b; });
      }

      function getYearAllStats(y) {
        let sum = { year: y, klik: 0, pesanan: 0, komisi: 0, pencairan: 0, pengeluaran: 0, modalPengeluaran: 0, ordCount: 0, ordDone: 0, ordCancel: 0, penjualan: 0, modalOrderan: 0, keuntungan: 0, saldoPencairan: 0, saldoPengeluaran: 0, saldoKas: 0 };
        for (let m = 1; m <= 12; m++) {
          const st = getMonthAllStats(y, m);
          sum.klik += st.klik; sum.pesanan += st.pesanan; sum.komisi += st.komisi;
          sum.pencairan += st.pencairan; sum.pengeluaran += st.pengeluaran; sum.modalPengeluaran += st.modalPengeluaran;
          sum.ordCount += st.ordCount; sum.ordDone += st.ordDone; sum.ordCancel += st.ordCancel;
          sum.penjualan += st.penjualan; sum.modalOrderan += st.modalOrderan; sum.keuntungan += st.keuntungan;
          if (cairState.periods[st.key]) sum.saldoPencairan = st.saldoPencairan;
          if (kelState.periods[st.key]) sum.saldoPengeluaran = st.saldoPengeluaran;
          if (kasState.periods[st.key]) sum.saldoKas = st.saldoKas;
        }
        return sum;
      }

      /* =====================================================================
         14. SVG CHART BUILDERS (100% OFFLINE)
         ===================================================================== */
      function buildSingleBarSvg(items, valueFn, colorFn, ariaLabel) {
        const svgW = 680, svgH = 240, padL = 78, padR = 20, padT = 30, padB = 36;
        const plotW = svgW - padL - padR, plotH = svgH - padT - padB;
        const vals = items.map(valueFn);
        const maxVal = Math.max(100000, Math.max.apply(null, vals.concat([0])) * 1.2);
        let svg = '<svg viewBox="0 0 ' + svgW + ' ' + svgH + '" style="width:100%; min-width:460px; height:auto; display:block;" role="img" aria-label="' + xmlEsc(ariaLabel) + '">';
        for (let g = 0; g <= 4; g++) {
          const v = (maxVal / 4) * g, y = padT + plotH - (plotH * g / 4);
          svg += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (svgW - padR) + '" y2="' + y.toFixed(1) + '" stroke="#E2E8F0" stroke-width="1"/>';
          const yLbl = v >= 1000000 ? ('Rp ' + (v / 1000000).toFixed(1).replace('.0', '') + ' jt') : ('Rp ' + formatIntID(v));
          svg += '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="10" fill="#64748B">' + xmlEsc(yLbl) + '</text>';
        }
        const slotW = plotW / Math.max(1, items.length), barW = Math.min(52, slotW * 0.56);
        items.forEach(function (it, idx) {
          const val = Math.max(0, valueFn(it));
          const h = Math.max(val > 0 ? 4 : 2, (val / maxVal) * plotH);
          const x = padL + idx * slotW + (slotW - barW) / 2, y = padT + plotH - h;
          const fill = colorFn(it, idx);
          svg += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="5" fill="' + fill + '"/>';
          svg += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 5).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E293B">' + xmlEsc(val > 0 ? formatRupiah(val, false) : 'Rp0') + '</text>';
          svg += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (padT + plotH + 17).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">' + xmlEsc(it.shortLabel || String(it.year)) + '</text>';
        });
        return svg + '</svg>';
      }

      function buildGroupedBarSvg(items, seriesDefs, ariaLabel) {
        const svgW = 680, svgH = 240, padL = 74, padR = 16, padT = 22, padB = 34;
        const plotW = svgW - padL - padR, plotH = svgH - padT - padB;
        let maxVal = 100000;
        items.forEach(function (it) { seriesDefs.forEach(function (sd) { const v = Math.max(0, sd.get(it)); if (v > maxVal) maxVal = v; }); });
        maxVal *= 1.18;
        let svg = '<svg viewBox="0 0 ' + svgW + ' ' + svgH + '" style="width:100%; min-width:440px; height:auto; display:block;" role="img" aria-label="' + xmlEsc(ariaLabel) + '">';
        for (let g = 0; g <= 4; g++) {
          const v = (maxVal / 4) * g, y = padT + plotH - (plotH * g / 4);
          svg += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (svgW - padR) + '" y2="' + y.toFixed(1) + '" stroke="#E2E8F0" stroke-width="1"/>';
          const yLbl = v >= 1000000 ? ('Rp ' + (v / 1000000).toFixed(1).replace('.0', '') + ' jt') : ('Rp ' + formatIntID(v));
          svg += '<text x="' + (padL - 7) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" fill="#64748B">' + xmlEsc(yLbl) + '</text>';
        }
        const slotW = plotW / Math.max(1, items.length);
        const grpW = slotW * 0.74, barW = Math.max(4, Math.min(18, grpW / seriesDefs.length - 1.5));
        items.forEach(function (it, idx) {
          const startX = padL + idx * slotW + (slotW - barW * seriesDefs.length - (seriesDefs.length - 1) * 1.5) / 2;
          seriesDefs.forEach(function (sd, si) {
            const val = Math.max(0, sd.get(it));
            const h = Math.max(val > 0 ? 3 : 1, (val / maxVal) * plotH);
            const x = startX + si * (barW + 1.5), y = padT + plotH - h;
            svg += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="2.5" fill="' + sd.color + '"><title>' + xmlEsc((it.label || it.year) + ' - ' + sd.label + ': ' + formatRupiah(val, true)) + '</title></rect>';
          });
          svg += '<text x="' + (padL + idx * slotW + slotW / 2).toFixed(1) + '" y="' + (padT + plotH + 16).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">' + xmlEsc(it.shortLabel || String(it.year)) + '</text>';
        });
        return svg + '</svg>';
      }

      /* =====================================================================
         15. HALAMAN 4: DIAGRAM (LAMA + 8 GRAFIK LENGKAP)
         ===================================================================== */
      function renderDiagram() {
        const curLabel = getPeriodLabel(appState.year, appState.month);
        diagPeriodLabel.textContent = 'Diagram & Analitik — ' + curLabel;

        const series = [];
        for (let offset = -5; offset <= 0; offset++) {
          const ym = getMonthOffset(appState.year, appState.month, offset);
          series.push(getMonthAllStats(ym.year, ym.month));
        }
        const cur = series[series.length - 1], prev = series[series.length - 2];
        const diff = cur.komisi - prev.komisi;
        const pctStr = prev.komisi > 0 ? (((diff / prev.komisi) * 100).toFixed(1) + '%') : (cur.komisi > 0 ? '+100%' : '0%');

        diagCurMonthLbl.textContent = 'Komisi ' + cur.label;
        diagCurKomisi.textContent = formatRupiah(cur.komisi, true);
        diagPrevMonthLbl.textContent = 'Komisi ' + prev.label;
        diagPrevKomisi.textContent = formatRupiah(prev.komisi, true);
        diagDiffKomisi.textContent = (diff > 0 ? '+' : (diff < 0 ? '-' : '')) + 'Rp ' + formatIntID(Math.abs(diff));
        diagDiffKomisi.style.color = diff > 0 ? '#047857' : (diff < 0 ? '#BE123C' : '#475569');
        const pillCls = diff > 0 ? 'up' : (diff < 0 ? 'down' : 'flat');
        diagDiffBadgeWrap.innerHTML = '<span class="mom-pill ' + pillCls + '">' + escapeHtml(diff > 0 ? ('Naik ' + pctStr) : (diff < 0 ? ('Turun ' + pctStr) : 'Stabil (0%)')) + '</span>';

        // 1. Grafik Performa (Komisi 6 bulan)
        diagSvgContainer.innerHTML = buildSingleBarSvg(series, function (s) { return s.komisi; }, function (s, i) {
          return i === series.length - 1 ? '#0D9488' : (i === series.length - 2 ? '#5B8FB9' : '#BFD7EA');
        }, 'Grafik Performa Komisi 6 Bulan');

        // 2. Grafik Spesifik (Pencairan / Pengeluaran / Penjualan / Modal / Keuntungan)
        const metricCfg = {
          pencairan: { title: '2. Grafik Pencairan Bulanan (6 Bulan)', sub: 'Total kredit yang dicairkan pada sheet Pencairan', color: '#0284C7', fn: function (s) { return s.pencairan; } },
          pengeluaran: { title: '2. Grafik Pengeluaran Bulanan (6 Bulan)', sub: 'Total pengeluaran (kredit) pada sheet Pengeluaran', color: '#E11D48', fn: function (s) { return s.pengeluaran; } },
          penjualan: { title: '2. Grafik Penjualan Orderan (6 Bulan)', sub: 'Total belanja orderan aktif (tidak termasuk dibatalkan)', color: '#EA580C', fn: function (s) { return s.penjualan; } },
          modal: { title: '2. Grafik Modal (Orderan + Modal Pengeluaran)', sub: 'Gabungan modal orderan dan pos Modal di Pengeluaran', color: '#7C3AED', fn: function (s) { return s.totalModalGabungan; } },
          keuntungan: { title: '2. Grafik Keuntungan Orderan (6 Bulan)', sub: 'Keuntungan bersih (Total Belanja - Modal) orderan aktif', color: '#059669', fn: function (s) { return s.keuntungan; } }
        };
        const cfg = metricCfg[uiState.diagMetric] || metricCfg.pencairan;
        diagMetricTitle.textContent = cfg.title;
        diagMetricSub.textContent = cfg.sub;
        diagMetricSvg.innerHTML = buildSingleBarSvg(series, cfg.fn, function (s, i) { return i === series.length - 1 ? cfg.color : '#94A3B8'; }, cfg.title);

        // 3. Perbandingan Bulanan (12 bulan pada tahun aktif)
        diagMonthlyCompTitle.textContent = '3. Perbandingan Bulanan (Tahun ' + appState.year + ')';
        const yearMonths = [];
        for (let m = 1; m <= 12; m++) {
          const st = getMonthAllStats(appState.year, m);
          st.shortLabel = MONTH_SHORT[m - 1];
          yearMonths.push(st);
        }
        diagMonthlyCompSvg.innerHTML = buildGroupedBarSvg(yearMonths, [
          { label: 'Komisi', color: '#0D9488', get: function (s) { return s.komisi; } },
          { label: 'Pencairan', color: '#0284C7', get: function (s) { return s.pencairan; } },
          { label: 'Pengeluaran', color: '#E11D48', get: function (s) { return s.pengeluaran; } },
          { label: 'Keuntungan', color: '#EA580C', get: function (s) { return s.keuntungan; } }
        ], 'Perbandingan Bulanan ' + appState.year);

        // 4. Grafik Tahunan
        const yearsList = getAvailableYears().map(getYearAllStats);
        diagYearlySvg.innerHTML = buildGroupedBarSvg(yearsList, [
          { label: 'Komisi', color: '#0B1F3A', get: function (s) { return s.komisi; } },
          { label: 'Penjualan Order', color: '#059669', get: function (s) { return s.penjualan; } },
          { label: 'Keuntungan Order', color: '#EA580C', get: function (s) { return s.keuntungan; } },
          { label: 'Pengeluaran', color: '#E11D48', get: function (s) { return s.pengeluaran; } }
        ], 'Perbandingan Tahunan');

        // Tabel 6 bulan
        diagTableBody.innerHTML = '';
        for (let i = series.length - 1; i >= 0; i--) {
          const item = series[i];
          const pItem = i > 0 ? series[i - 1] : getMonthAllStats(getMonthOffset(item.year, item.month, -1).year, getMonthOffset(item.year, item.month, -1).month);
          const d = item.komisi - pItem.komisi;
          const cls = d > 0 ? 'up' : (d < 0 ? 'down' : 'flat');
          const tr = document.createElement('tr');
          if (i === series.length - 1) tr.className = 'diag-active-row';
          tr.innerHTML =
            '<td>' + escapeHtml(item.label) + (i === series.length - 1 ? ' <span class="sync-tag">Aktif</span>' : '') + '</td>' +
            '<td style="text-align:right;" class="tabular-nums">' + formatIntID(item.klik) + '</td>' +
            '<td style="text-align:right;" class="tabular-nums">' + formatIntID(item.pesanan) + '</td>' +
            '<td style="text-align:right; font-weight:700; color:#0F766E;" class="tabular-nums">' + formatRupiah(item.komisi, true) + '</td>' +
            '<td style="text-align:right; color:#0369A1;" class="tabular-nums">' + formatRupiah(item.pencairan, true) + '</td>' +
            '<td style="text-align:right; color:#BE123C;" class="tabular-nums">' + formatRupiah(item.pengeluaran, true) + '</td>' +
            '<td style="text-align:right; color:#047857; font-weight:700;" class="tabular-nums">' + formatRupiah(item.keuntungan, true) + '</td>' +
            '<td style="text-align:center;"><span class="mom-pill ' + cls + '">' + (d > 0 ? 'Naik' : (d < 0 ? 'Turun' : 'Stabil')) + '</span></td>';
          tr.addEventListener('click', function () { appState.year = item.year; appState.month = item.month; initGlobalSelectors(); saveMeta(); renderAllModules(); });
          diagTableBody.appendChild(tr);
        }
      }

      diagMetricPills.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-dmetric]'); if (!btn) return;
        uiState.diagMetric = btn.getAttribute('data-dmetric');
        diagMetricPills.querySelectorAll('button').forEach(function (b) { b.classList.toggle('active', b === btn); });
        renderDiagram();
      });
      diagPrintBtn.addEventListener('click', function () { window.print(); });
      diagBackupBtn.addEventListener('click', function () { downloadFullAppBackup(); });
      diagRestoreBtn.addEventListener('click', function () { dcFullRestoreInput.value = ''; dcFullRestoreInput.click(); });
      diagExportExcelBtn.addEventListener('click', function () {
        const rows = [];
        for (let offset = -5; offset <= 0; offset++) {
          const ym = getMonthOffset(appState.year, appState.month, offset);
          const s = getMonthAllStats(ym.year, ym.month);
          rows.push([s.label, s.klik, s.pesanan, s.komisi, s.pencairan, s.pengeluaran, s.penjualan, s.modalOrderan, s.keuntungan]);
        }
        exportSimpleXlsx({
          title: 'REKAP ANALITIK & DIAGRAM 6 BULAN', subtitle: 'Pengguna: ' + appState.userName + '  |  Hingga: ' + getPeriodLabel(appState.year, appState.month),
          headers: ['Periode', 'Klik', 'Pesanan', 'Komisi', 'Pencairan', 'Pengeluaran', 'Penjualan Order', 'Modal Order', 'Keuntungan Order'],
          rows: rows, moneyCols: [3, 4, 5, 6, 7, 8], colWidths: [18, 10, 10, 17, 17, 17, 17, 16, 17],
          sheetName: 'Analitik 6 Bulan', headerHex: 'FF0B1F3A',
          filename: 'Diagram_Analitik_' + MONTHS[appState.month - 1] + '_' + appState.year + '.xlsx'
        });
      });
      diagExportPdfBtn.addEventListener('click', function () {
        const rows = [];
        for (let offset = -5; offset <= 0; offset++) {
          const ym = getMonthOffset(appState.year, appState.month, offset);
          const s = getMonthAllStats(ym.year, ym.month);
          rows.push([s.label, formatRupiah(s.komisi, false), formatRupiah(s.pencairan, false), formatRupiah(s.pengeluaran, false), formatRupiah(s.penjualan, false), formatRupiah(s.keuntungan, false)]);
        }
        exportSimplePdf({
          title: 'LAPORAN DIAGRAM & ANALITIK', subtitle: 'Pengguna: ' + appState.userName + '   |   6 Bulan Hingga ' + getPeriodLabel(appState.year, appState.month),
          cols: [{ title: 'Periode', w: 98.28, align: 'left' }, { title: 'Komisi', w: 85, align: 'right' }, { title: 'Pencairan', w: 85, align: 'right' }, { title: 'Pengeluaran', w: 85, align: 'right' }, { title: 'Penjualan', w: 85, align: 'right' }, { title: 'Keuntungan', w: 85, align: 'right' }],
          rows: rows, headerRgb: [0.043, 0.122, 0.227], accentRgb: [0.078, 0.722, 0.651],
          filename: 'Diagram_Analitik_' + MONTHS[appState.month - 1] + '_' + appState.year + '.pdf'
        });
      });

      /* =====================================================================
         16. DASHBOARD UTAMA
         ===================================================================== */
      function renderDashboard() {
        const scope = uiState.dashScope;
        let data;
        if (scope === 'month') {
          dashPeriodTitle.textContent = getPeriodLabel(appState.year, appState.month);
          data = getMonthAllStats(appState.year, appState.month);
        } else if (scope === 'year') {
          dashPeriodTitle.textContent = 'Tahun ' + appState.year;
          data = getYearAllStats(appState.year);
        } else {
          dashPeriodTitle.textContent = 'Semua Periode';
          const yrs = getAvailableYears().map(getYearAllStats);
          data = yrs.reduce(function (acc, y) {
            acc.klik += y.klik; acc.pesanan += y.pesanan; acc.komisi += y.komisi;
            acc.pencairan += y.pencairan; acc.pengeluaran += y.pengeluaran; acc.modalPengeluaran += y.modalPengeluaran;
            acc.ordCount += y.ordCount; acc.ordDone += y.ordDone; acc.ordCancel += y.ordCancel;
            acc.penjualan += y.penjualan; acc.modalOrderan += y.modalOrderan; acc.keuntungan += y.keuntungan;
            acc.saldoPencairan = y.saldoPencairan; acc.saldoPengeluaran = y.saldoPengeluaran; acc.saldoKas = y.saldoKas;
            return acc;
          }, { klik: 0, pesanan: 0, komisi: 0, pencairan: 0, pengeluaran: 0, modalPengeluaran: 0, ordCount: 0, ordDone: 0, ordCancel: 0, penjualan: 0, modalOrderan: 0, keuntungan: 0, saldoPencairan: 0, saldoPengeluaran: 0, saldoKas: 0 });
        }

        dashKomisi.textContent = formatRupiah(data.komisi, true);
        dashKomisiSub.textContent = formatIntID(data.klik) + ' klik • ' + formatIntID(data.pesanan) + ' pesanan';
        dashPencairan.textContent = formatRupiah(data.pencairan, true);
        dashPengeluaran.textContent = formatRupiah(data.pengeluaran, true);
        dashModalKelSub.textContent = 'Termasuk Modal: ' + formatRupiah(data.modalPengeluaran, true);
        dashSaldoCair.textContent = formatRupiah(data.saldoPencairan, true);
        dashSaldoKel.textContent = formatRupiah(data.saldoPengeluaran, true);
        dashSaldoKas.textContent = formatRupiah(data.saldoKas, true);
        dashOrdCount.textContent = data.ordCount + ' Order';
        dashOrdSub.textContent = data.ordDone + ' selesai • ' + data.ordCancel + ' batal';
        dashOrdSales.textContent = formatRupiah(data.penjualan, true);
        dashOrdModal.textContent = formatRupiah(data.modalOrderan, true);
        dashOrdProfit.textContent = formatRupiah(data.keuntungan, true);
        const margin = data.penjualan > 0 ? ((data.keuntungan / data.penjualan) * 100).toFixed(1) : '0';
        dashOrdMargin.textContent = 'Margin rata-rata: ' + margin + '%';
        dashGrossCombined.textContent = formatRupiah(data.komisi + data.penjualan, true);

        const sDefs = [
          { label: 'Komisi', color: '#0D9488', get: function (s) { return s.komisi; } },
          { label: 'Pencairan', color: '#0284C7', get: function (s) { return s.pencairan; } },
          { label: 'Pengeluaran', color: '#E11D48', get: function (s) { return s.pengeluaran; } },
          { label: 'Penjualan', color: '#EA580C', get: function (s) { return s.penjualan; } },
          { label: 'Keuntungan', color: '#059669', get: function (s) { return s.keuntungan; } }
        ];
        if (uiState.dashChartMode === 'yearly') {
          dashChartHeading.textContent = 'Perkembangan Usaha Tahunan';
          dashChartSvg.innerHTML = buildGroupedBarSvg(getAvailableYears().map(getYearAllStats), sDefs, 'Perkembangan Usaha Tahunan');
        } else {
          dashChartHeading.textContent = 'Perkembangan Usaha Bulanan (' + appState.year + ')';
          const months12 = [];
          for (let m = 1; m <= 12; m++) { const st = getMonthAllStats(appState.year, m); st.shortLabel = MONTH_SHORT[m - 1]; months12.push(st); }
          dashChartSvg.innerHTML = buildGroupedBarSvg(months12, sDefs, 'Perkembangan Usaha Bulanan');
        }
      }

      function refreshDashboardIfOpen() {
        if (!dashboardShell.classList.contains('hidden')) renderDashboard();
      }
      btnToggleDashboard.addEventListener('click', function () {
        const h = dashboardShell.classList.toggle('hidden');
        btnToggleDashboard.classList.toggle('active', !h);
        btnToggleDashboard.setAttribute('aria-expanded', String(!h));
        if (!h) renderDashboard();
      });
      dashScopeSelect.addEventListener('change', function () { uiState.dashScope = dashScopeSelect.value; renderDashboard(); });
      dashChartMode.addEventListener('change', function () { uiState.dashChartMode = dashChartMode.value; renderDashboard(); });

      /* =====================================================================
         17. PUSAT LAPORAN (HARIAN, BULANAN, TAHUNAN, RENTANG, KEUNTUNGAN, MODAL, ORDERAN)
         ===================================================================== */
      let currentReportData = { title: '', subtitle: '', headers: [], rows: [], moneyCols: [] };

      function computeRangeReport(startIso, endIso) {
        const inRange = function (d) { return d && d >= startIso && d <= endIso; };
        let klik = 0, pesanan = 0, komisi = 0, pencairan = 0, pengeluaran = 0, modalKel = 0, kasDeb = 0, kasKre = 0;
        let ordAct = 0, ordSales = 0, ordModal = 0, ordProfit = 0;

        perfState.records.forEach(function (r) { if (inRange(r.date)) { klik += safeNum(r.klik); pesanan += safeNum(r.pesanan); komisi += safeNum(r.komisi); } });
        Object.keys(cairState.periods).forEach(function (k) {
          (cairState.periods[k].transactions || []).forEach(function (t) { if (inRange(t.date)) pencairan += safeNum(t.kredit); });
        });
        Object.keys(kelState.periods).forEach(function (k) {
          (kelState.periods[k].transactions || []).forEach(function (t) {
            if (inRange(t.date)) {
              const kr = safeNum(t.kredit);
              pengeluaran += kr;
              if (kr > 0 && isModalText(t.desc)) modalKel += kr;
            }
          });
        });
        Object.keys(kasState.periods).forEach(function (k) {
          (kasState.periods[k].transactions || []).forEach(function (t) { if (inRange(t.date)) { kasDeb += safeNum(t.debet); kasKre += safeNum(t.kredit); } });
        });
        ordState.orders.forEach(function (o) {
          if (inRange(o.date) && o.status !== 'Dibatalkan') {
            ordAct++; ordSales += safeNum(o.totalBelanja); ordModal += safeNum(o.modal); ordProfit += (safeNum(o.totalBelanja) - safeNum(o.modal));
          }
        });
        return { klik, pesanan, komisi, pencairan, pengeluaran, modalKel, kasDeb, kasKre, ordAct, ordSales, ordModal, ordProfit };
      }

      function renderReportView() {
        const rt = uiState.reportType;
        const needSingleDate = rt === 'harian';
        const needRange = rt === 'rentang';
        reportDateControls.classList.toggle('hidden', !needSingleDate && !needRange);
        repStartLbl.textContent = needSingleDate ? 'Pilih Tanggal' : 'Dari Tanggal';
        repEndWrap.classList.toggle('hidden', needSingleDate);

        let title = '', subtitle = '', headers = [], rows = [], moneyCols = [];

        if (rt === 'harian' || rt === 'rentang') {
          const s = repStartDate.value || getDefaultDateForPeriod(appState.year, appState.month);
          const e = rt === 'harian' ? s : (repEndDate.value || s);
          const d = computeRangeReport(s, e);
          title = rt === 'harian' ? ('Laporan Harian — ' + formatSlashDate(s)) : ('Laporan Tanggal Pilihan (' + formatSlashDate(s) + ' s/d ' + formatSlashDate(e) + ')');
          subtitle = 'Pengguna: ' + appState.userName;
          headers = ['Kategori', 'Keterangan', 'Nilai'];
          moneyCols = [2];
          rows = [
            ['Performa', 'Total Klik / Pesanan: ' + formatIntID(d.klik) + ' / ' + formatIntID(d.pesanan), d.komisi],
            ['Pencairan', 'Total Dana Dicairkan (Kredit)', d.pencairan],
            ['Pengeluaran', 'Total Pengeluaran (Termasuk Modal ' + formatRupiah(d.modalKel, true) + ')', d.pengeluaran],
            ['Buku Kas', 'Debet: ' + formatRupiah(d.kasDeb, true) + ' | Kredit: ' + formatRupiah(d.kasKre, true), d.kasDeb - d.kasKre],
            ['Orderan', d.ordAct + ' order aktif | Modal: ' + formatRupiah(d.ordModal, true), d.ordSales],
            ['Keuntungan Orderan', 'Penjualan - Modal (Non-Batal)', d.ordProfit]
          ];
        } else if (rt === 'bulanan') {
          const s = getMonthAllStats(appState.year, appState.month);
          title = 'Laporan Bulanan — ' + s.label;
          subtitle = 'Pengguna: ' + appState.userName;
          headers = ['Modul', 'Ringkasan', 'Nominal (Rp)'];
          moneyCols = [2];
          rows = [
            ['Performa', formatIntID(s.klik) + ' klik • ' + formatIntID(s.pesanan) + ' pesanan', s.komisi],
            ['Pencairan', 'Sisa Saldo Pencairan: ' + formatRupiah(s.saldoPencairan, true), s.pencairan],
            ['Pengeluaran', 'Sisa Saldo Pengeluaran: ' + formatRupiah(s.saldoPengeluaran, true), s.pengeluaran],
            ['Buku Kas (Independen)', 'Debet: ' + formatRupiah(s.kasDebet, true) + ' | Kredit: ' + formatRupiah(s.kasKredit, true), s.saldoKas],
            ['Orderan (Penjualan)', s.ordCount + ' order aktif (' + s.ordDone + ' selesai, ' + s.ordCancel + ' batal)', s.penjualan],
            ['Orderan (Modal)', 'Total modal orderan aktif', s.modalOrderan],
            ['Orderan (Keuntungan)', 'Keuntungan bersih orderan aktif', s.keuntungan]
          ];
        } else if (rt === 'tahunan') {
          title = 'Laporan Tahunan — ' + appState.year;
          subtitle = 'Rekap 12 Bulan Pengguna: ' + appState.userName;
          headers = ['Bulan', 'Komisi', 'Pencairan', 'Pengeluaran', 'Penjualan', 'Keuntungan'];
          moneyCols = [1, 2, 3, 4, 5];
          for (let m = 1; m <= 12; m++) {
            const s = getMonthAllStats(appState.year, m);
            rows.push([MONTHS[m - 1], s.komisi, s.pencairan, s.pengeluaran, s.penjualan, s.keuntungan]);
          }
        } else if (rt === 'keuntungan') {
          title = 'Rekap Keuntungan — Tahun ' + appState.year;
          subtitle = 'Keuntungan Orderan & Komisi Performa (ditampilkan terpisah)';
          headers = ['Bulan', 'Komisi Performa', 'Penjualan Order', 'Modal Order', 'Keuntungan Order'];
          moneyCols = [1, 2, 3, 4];
          for (let m = 1; m <= 12; m++) {
            const s = getMonthAllStats(appState.year, m);
            rows.push([MONTHS[m - 1], s.komisi, s.penjualan, s.modalOrderan, s.keuntungan]);
          }
        } else if (rt === 'modal') {
          title = 'Rekap Modal — Tahun ' + appState.year;
          subtitle = 'Kategori Modal Pengeluaran & Modal Orderan';
          headers = ['Bulan', 'Modal di Pengeluaran', 'Modal Orderan', 'Total Modal'];
          moneyCols = [1, 2, 3];
          for (let m = 1; m <= 12; m++) {
            const s = getMonthAllStats(appState.year, m);
            rows.push([MONTHS[m - 1], s.modalPengeluaran, s.modalOrderan, s.totalModalGabungan]);
          }
        } else {
          const list = ordGetMonthOrders();
          const st = ordComputeStats(list);
          title = 'Rekap Orderan — ' + getPeriodLabel(appState.year, appState.month);
          subtitle = 'Aktif: ' + st.activeCount + ' | Selesai: ' + st.doneCount + ' | Belum Selesai: ' + st.pendingCount + ' | Dibatalkan: ' + st.cancelCount;
          headers = ['No Order', 'Tanggal', 'Pelanggan', 'Orderan', 'Status', 'Keuntungan'];
          moneyCols = [5];
          list.forEach(function (o) {
            rows.push([o.orderNo, formatSlashDate(o.date), o.nama, o.orderan, o.status, o.status === 'Dibatalkan' ? 0 : (safeNum(o.totalBelanja) - safeNum(o.modal))]);
          });
        }

        currentReportData = { title, subtitle, headers, rows, moneyCols };
        let html = '<div style="font-weight:800; color:#0B1F3A; font-size:14px;">' + escapeHtml(title) + '</div><div style="font-size:11.5px; color:#64748B; margin-bottom:10px;">' + escapeHtml(subtitle) + '</div>';
        html += '<div class="table-scroll"><table class="diag-table"><thead><tr>' + headers.map(function (h, i) { return '<th style="text-align:' + (moneyCols.indexOf(i) !== -1 ? 'right' : 'left') + ';">' + escapeHtml(h) + '</th>'; }).join('') + '</tr></thead><tbody>';
        if (rows.length === 0) html += '<tr><td colspan="' + headers.length + '" style="text-align:center; padding:14px; color:#64748B;">Belum ada data pada periode ini.</td></tr>';
        else rows.forEach(function (r) {
          html += '<tr>' + r.map(function (c, i) {
            const isM = moneyCols.indexOf(i) !== -1 && typeof c === 'number';
            return '<td style="text-align:' + (isM ? 'right' : 'left') + '; font-weight:' + (isM ? '700' : '500') + ';" class="tabular-nums">' + escapeHtml(isM ? formatRupiah(c, true) : String(c)) + '</td>';
          }).join('') + '</tr>';
        });
        html += '</tbody></table></div>';
        reportContentArea.innerHTML = html;
      }

      btnOpenReports.addEventListener('click', function () {
        const defDate = getDefaultDateForPeriod(appState.year, appState.month);
        if (!repStartDate.value) repStartDate.value = defDate;
        if (!repEndDate.value) repEndDate.value = defDate;
        renderReportView();
        reportModal.classList.add('open');
      });
      reportCloseBtn.addEventListener('click', function () { reportModal.classList.remove('open'); });
      repCloseFooterBtn.addEventListener('click', function () { reportModal.classList.remove('open'); });
      reportModal.addEventListener('click', function (e) { if (e.target === reportModal) reportModal.classList.remove('open'); });
      reportTypeTabs.addEventListener('click', function (e) {
        const b = e.target.closest('button[data-rtype]'); if (!b) return;
        uiState.reportType = b.getAttribute('data-rtype');
        reportTypeTabs.querySelectorAll('button').forEach(function (el) { el.classList.toggle('active', el === b); });
        renderReportView();
      });
      repStartDate.addEventListener('change', renderReportView);
      repEndDate.addEventListener('change', renderReportView);
      repPrintBtn.addEventListener('click', function () { window.print(); });
      repExportExcelBtn.addEventListener('click', function () {
        const d = currentReportData;
        exportSimpleXlsx({
          title: d.title, subtitle: d.subtitle, headers: d.headers, rows: d.rows, moneyCols: d.moneyCols,
          colWidths: d.headers.map(function () { return 20; }), sheetName: 'Laporan', headerHex: 'FF0B1F3A',
          filename: 'Laporan_' + uiState.reportType + '_' + getTodayIso() + '.xlsx'
        });
      });
      repExportPdfBtn.addEventListener('click', function () {
        const d = currentReportData;
        const colW = 523.28 / Math.max(1, d.headers.length);
        exportSimplePdf({
          title: d.title, subtitle: d.subtitle,
          cols: d.headers.map(function (h, i) { return { title: h, w: colW, align: d.moneyCols.indexOf(i) !== -1 ? 'right' : 'left' }; }),
          rows: d.rows.map(function (r) { return r.map(function (c, i) { return d.moneyCols.indexOf(i) !== -1 && typeof c === 'number' ? formatRupiah(c, true) : String(c); }); }),
          filename: 'Laporan_' + uiState.reportType + '_' + getTodayIso() + '.pdf'
        });
      });

      /* =====================================================================
         18. KEAMANAN DATA, BACKUP FULL, IMPOR APLIKASI LAMA & RIWAYAT
         ===================================================================== */
      function downloadFullAppBackup() {
        const payload = {
          app: 'DINARBABY_FINANCE_ORDER_MANAGEMENT',
          dbVersion: DB_VERSION,
          user: appState.userName,
          exportedAt: new Date().toISOString(),
          meta: appState,
          performa: perfState.records,
          pencairan: cairState.periods,
          pengeluaran: kelState.periods,
          bukukas: kasState.periods,
          orderan: ordState.orders
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        triggerDownload(blob, 'Backup_Lengkap_Dinarbaby_' + getTodayIso() + '.json');
        logHistory('Backup', 'Unduh backup seluruh aplikasi');
        showToast('Backup JSON seluruh aplikasi berhasil diunduh.');
      }

      function renderDataCenter() {
        const hasPreMig = Boolean(window.localStorage.getItem(KEY_PRE_MIG));
        dcRestorePreMigBtn.disabled = !hasPreMig;
        dcStatusInfo.innerHTML =
          '<div><strong>Versi Database:</strong> v' + DB_VERSION + ' (Validasi &amp; Auto-Save Aktif)</div>' +
          '<div><strong>Jumlah Data Saat Ini:</strong> ' + perfState.records.length + ' baris Performa • ' +
          Object.keys(cairState.periods).length + ' periode Pencairan • ' +
          Object.keys(kelState.periods).length + ' periode Pengeluaran • ' +
          Object.keys(kasState.periods).length + ' periode Buku Kas • ' +
          ordState.orders.length + ' Orderan</div>' +
          '<div><strong>Cadangan Pra-Migrasi:</strong> ' + (hasPreMig ? 'Tersedia di penyimpanan browser' : 'Belum diperlukan (belum ada migrasi lama di browser ini)') + '</div>';

        dcHistoryCount.textContent = changeHistory.length + ' catatan';
        dcHistoryList.innerHTML = '';
        if (changeHistory.length === 0) {
          dcHistoryList.innerHTML = '<div style="font-size:12px; color:#64748B;">Belum ada riwayat perubahan tercatat.</div>';
        } else {
          changeHistory.slice(0, 30).forEach(function (h) {
            const dt = new Date(h.at);
            const tStr = isNaN(dt.getTime()) ? h.at : (pad2(dt.getDate()) + '/' + pad2(dt.getMonth() + 1) + ' ' + pad2(dt.getHours()) + ':' + pad2(dt.getMinutes()));
            const div = document.createElement('div');
            div.className = 'history-item';
            div.innerHTML = '<span><strong>' + escapeHtml(h.action) + ':</strong> ' + escapeHtml(h.detail) + '</span><span style="color:#64748B; white-space:nowrap;">' + escapeHtml(tStr) + '</span>';
            dcHistoryList.appendChild(div);
          });
        }
      }

      btnOpenDataCenter.addEventListener('click', function () { renderDataCenter(); dataCenterModal.classList.add('open'); });
      dcCloseBtn.addEventListener('click', function () { dataCenterModal.classList.remove('open'); });
      dcCloseFooterBtn.addEventListener('click', function () { dataCenterModal.classList.remove('open'); });
      dataCenterModal.addEventListener('click', function (e) { if (e.target === dataCenterModal) dataCenterModal.classList.remove('open'); });
      dcFullBackupBtn.addEventListener('click', downloadFullAppBackup);
      dcFullRestoreBtn.addEventListener('click', function () { dcFullRestoreInput.value = ''; dcFullRestoreInput.click(); });
      dcImportLegacyBtn.addEventListener('click', function () { dcLegacyImportInput.value = ''; dcLegacyImportInput.click(); });

      dcFullRestoreInput.addEventListener('change', function () {
        const f = dcFullRestoreInput.files && dcFullRestoreInput.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = function (ev) {
          try {
            const p = JSON.parse(String(ev.target.result));
            if (!p || p.app !== 'DINARBABY_FINANCE_ORDER_MANAGEMENT') { showToast('Bukan file Backup Lengkap Dinarbaby. Gunakan tombol Impor Aplikasi Lama untuk backup per-sheet.', 'error'); return; }
            openConfirm({
              title: 'Restore Seluruh Aplikasi', danger: true, confirmText: 'Ya, Pulihkan Semua',
              html: 'Seluruh 6 modul akan dipulihkan dari file backup tanggal <strong>' + escapeHtml(p.exportedAt || '-') + '</strong>. Lanjutkan?',
              onConfirm: function () {
                if (p.meta) Object.assign(appState, p.meta);
                perfState.records = validatePerformaRecords(p.performa || []);
                cairState.periods = validateLedgerPeriods(p.pencairan || {}, true);
                kelState.periods = validateLedgerPeriods(p.pengeluaran || {}, false);
                kasState.periods = validateKasPeriods(p.bukukas || {});
                ordState.orders = validateOrders(p.orderan || []);
                savePerforma(false); savePencairan(false); savePengeluaran(false); saveBukuKas(false); saveOrderan(false);
                initGlobalSelectors(); logHistory('Restore', 'Restore seluruh aplikasi berhasil');
                renderAllModules(); renderDataCenter(); showToast('Seluruh data aplikasi berhasil dipulihkan!');
              }
            });
          } catch (err) { showToast('File JSON rusak atau tidak valid.', 'error'); }
        };
        r.readAsText(f);
      });

      dcLegacyImportInput.addEventListener('change', function () {
        const f = dcLegacyImportInput.files && dcLegacyImportInput.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = function (ev) {
          try {
            const p = JSON.parse(String(ev.target.result));
            if (p && p.app === 'TRACKER PERFORMA' && Array.isArray(p.records)) {
              openConfirm({
                title: 'Impor Backup Performa Lama', danger: false, confirmText: 'Impor Sekarang',
                html: 'Ditemukan <strong>' + p.records.length + ' catatan Performa</strong> dari aplikasi lama. Impor ke sheet Performa tanpa mengubah sheet lain?',
                onConfirm: function () {
                  perfState.records = validatePerformaRecords(p.records);
                  logHistory('Impor Lama', 'Impor ' + perfState.records.length + ' baris Performa');
                  savePerforma(false); renderAllModules(); renderDataCenter(); showToast('Data Performa lama berhasil diimpor!');
                }
              });
            } else if (p && p.app === 'ALUR PENCAIRAN' && p.periods) {
              openConfirm({
                title: 'Impor Backup Pencairan Lama', danger: false, confirmText: 'Impor Sekarang',
                html: 'Ditemukan <strong>' + Object.keys(p.periods).length + ' periode Pencairan</strong> dari aplikasi lama. Lanjutkan?',
                onConfirm: function () {
                  cairState.periods = validateLedgerPeriods(p.periods, true);
                  logHistory('Impor Lama', 'Impor data Pencairan lama');
                  savePencairan(false); renderAllModules(); renderDataCenter(); showToast('Data Pencairan lama berhasil diimpor!');
                }
              });
            } else if (p && p.app === 'RINCIAN PENGELUARAN' && p.periods) {
              openConfirm({
                title: 'Impor Backup Pengeluaran Lama', danger: false, confirmText: 'Impor Sekarang',
                html: 'Ditemukan <strong>' + Object.keys(p.periods).length + ' periode Pengeluaran</strong> dari aplikasi lama. Lanjutkan?',
                onConfirm: function () {
                  kelState.periods = validateLedgerPeriods(p.periods, false);
                  logHistory('Impor Lama', 'Impor data Pengeluaran lama');
                  savePengeluaran(false); renderAllModules(); renderDataCenter(); showToast('Data Pengeluaran lama berhasil diimpor!');
                }
              });
            } else {
              showToast('Format JSON aplikasi lama tidak dikenali.', 'error');
            }
          } catch (err) { showToast('Gagal membaca file JSON.', 'error'); }
        };
        r.readAsText(f);
      });

      dcRestorePreMigBtn.addEventListener('click', function () {
        const raw = window.localStorage.getItem(KEY_PRE_MIG);
        if (!raw) { showToast('Tidak ada cadangan pra-migrasi.', 'warn'); return; }
        openConfirm({
          title: 'Pulihkan Cadangan Pra-Migrasi', danger: true, confirmText: 'Ya, Pulihkan',
          html: 'Mengembalikan data Performa, Pencairan, dan Pengeluaran ke kondisi sebelum migrasi awal. Lanjutkan?',
          onConfirm: function () {
            try {
              const snap = JSON.parse(raw);
              if (snap.raw.performa) perfState.records = validatePerformaRecords(JSON.parse(snap.raw.performa));
              if (snap.raw.pencairan) cairState.periods = validateLedgerPeriods(JSON.parse(snap.raw.pencairan).periods, true);
              if (snap.raw.pengeluaran) kelState.periods = validateLedgerPeriods(JSON.parse(snap.raw.pengeluaran).periods, false);
              savePerforma(false); savePencairan(false); savePengeluaran(false);
              logHistory('Pemulihan', 'Pulihkan dari cadangan pra-migrasi');
              renderAllModules(); renderDataCenter(); showToast('Data pra-migrasi berhasil dipulihkan.');
            } catch (e) { showToast('Gagal memulihkan cadangan.', 'error'); }
          }
        });
      });

      /* =====================================================================
         19. POPOVER TULISAN LENGKAP KETERANGAN SAAT DIKLIK
         ===================================================================== */
      let activePopoverTarget = null;
      function extractKeteranganText(td) {
        if (!td) return '';
        const inp = td.querySelector('input');
        if (inp) return (inp.value || '').trim();
        const clone = td.cloneNode(true);
        clone.querySelectorAll('.sync-tag').forEach(function (el) { el.remove(); });
        return (clone.textContent || '').trim();
      }
      function hideDescPopover() {
        if (!descPopover) return;
        descPopover.classList.remove('show'); descPopover.classList.add('hidden'); activePopoverTarget = null;
      }
      function showDescPopover(td) {
        if (!descPopover || !td) return;
        const fullText = extractKeteranganText(td);
        if (!fullText) { hideDescPopover(); return; }
        activePopoverTarget = td;
        descPopover.innerHTML = '<div class="desc-popover-meta">Keterangan Lengkap</div><div>' + escapeHtml(fullText) + '</div>';
        descPopover.classList.remove('hidden');
        const rect = td.getBoundingClientRect();
        descPopover.style.maxWidth = Math.min(320, window.innerWidth - 24) + 'px';
        const popRect = descPopover.getBoundingClientRect();
        let left = rect.left;
        if (left + popRect.width > window.innerWidth - 12) left = window.innerWidth - popRect.width - 12;
        if (left < 12) left = 12;
        let top = rect.top - popRect.height - 8;
        if (top < 12) top = rect.bottom + 8;
        descPopover.style.left = left.toFixed(1) + 'px';
        descPopover.style.top = top.toFixed(1) + 'px';
        requestAnimationFrame(function () { descPopover.classList.add('show'); });
      }
      [cairTableBody, kelTableBody].forEach(function (tbody) {
        tbody.addEventListener('click', function (e) {
          const td = e.target.closest('td.col-keterangan'); if (!td) return;
          if (activePopoverTarget === td && !descPopover.classList.contains('hidden')) { if (!e.target.closest('input')) hideDescPopover(); return; }
          showDescPopover(td);
        });
        tbody.addEventListener('input', function (e) {
          const td = e.target.closest('td.col-keterangan'); if (td && activePopoverTarget === td) showDescPopover(td);
        });
      });
      document.addEventListener('click', function (e) { if (activePopoverTarget && !e.target.closest('td.col-keterangan') && !e.target.closest('#descPopover')) hideDescPopover(); });
      descPopover.addEventListener('click', hideDescPopover);
      window.addEventListener('scroll', hideDescPopover, true);
      window.addEventListener('resize', hideDescPopover);

      /* =====================================================================
         20. INIT, TURSO SYNC & SEED DATA ASLI (DIPERTAHANKAN 100% UTUH)
         ===================================================================== */
      function applySeedIfEmpty() {
        const SEED_NOV_2026 = [
          { date: '2026-11-19', klik: 2900, pesanan: 418, komisi: 4084600 },
          { date: '2026-11-20', klik: 2500, pesanan: 24,  komisi: 236200 },
          { date: '2026-11-21', klik: 2700, pesanan: 33,  komisi: 284300 },
          { date: '2026-11-22', klik: 2900, pesanan: 33,  komisi: 338500 },
          { date: '2026-11-23', klik: 2700, pesanan: 28,  komisi: 260200 },
          { date: '2026-11-24', klik: 3000, pesanan: 31,  komisi: 271000 },
          { date: '2026-11-25', klik: 2900, pesanan: 43,  komisi: 493700 },
          { date: '2026-11-26', klik: 2900, pesanan: 30,  komisi: 332900 },
          { date: '2026-11-27', klik: 2700, pesanan: 29,  komisi: 272100 },
          { date: '2026-11-28', klik: 2900, pesanan: 27,  komisi: 275200 },
          { date: '2026-11-29', klik: 3000, pesanan: 21,  komisi: 267800 },
          { date: '2026-11-30', klik: 2800, pesanan: 28,  komisi: 283500 }
        ];
        let seededAny = false;
        const existingDates = new Set(perfState.records.filter(function (r) { return Boolean(r.date); }).map(function (r) { return r.date; }));
        const seedBaseTime = Date.now();
        SEED_NOV_2026.forEach(function (item, idx) {
          if (!existingDates.has(item.date)) {
            perfState.records.push({
              id: 'seed_nov26_' + (idx + 1), monthKey: '2026-11', date: item.date,
              klik: item.klik, pesanan: item.pesanan, komisi: item.komisi, createdAt: seedBaseTime + idx
            });
            seededAny = true;
          }
        });
        if (seededAny) savePerforma(false);

        const novCair = cairGetPeriodByKey(2026, 11);
        if (novCair.transactions.length === 0) {
          novCair.saldoAwalDate = '2026-11-01';
          novCair.pendapatanDate = '2026-11-13';
          novCair.pendapatanDesc = 'Pencarian';
          novCair.pendapatanAmount = 0;
          novCair.transactions = [
            { id: 'seed_cair_nov26_1', date: '2026-11-13', desc: 'Pencairan dipotong komisi Oktober 4957', debit: 0, kredit: 341266 },
            { id: 'seed_cair_nov26_2', date: '2026-11-15', desc: 'PENCAIRAN', debit: 0, kredit: 358279 },
            { id: 'seed_cair_nov26_3', date: '2026-11-18', desc: 'Pencarian', debit: 0, kredit: 488351 },
            { id: 'seed_cair_nov26_4', date: '2026-11-20', desc: 'Pencarian', debit: 0, kredit: 465934 },
            { id: 'seed_cair_nov26_5', date: '2026-11-25', desc: 'Pencarian', debit: 0, kredit: 949000 }
          ];
        }
        syncPencairanToPengeluaran(2026, 11, false);
        savePencairan(false);
        kelGetPeriod();
        savePengeluaran(false);
        kasGetPeriod();
        refreshDescDatalists();
      }

      function pushAllLocalToTurso() {
        const keys = [KEY_APP, KEY_PERF, KEY_CAIR, KEY_KEL, KEY_KAS, KEY_ORD, KEY_DB_META, KEY_HISTORY];
        const batch = {};
        keys.forEach(function (k) {
          const v = window.localStorage.getItem(k);
          if (v !== null) batch[k] = v;
        });
        if (Object.keys(batch).length === 0) return;
        fetch('/api/store', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ batch: batch })
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (res && res.ok) {
              const t = new Date();
              saveStatusDot.classList.remove('warn');
              saveStatusText.textContent = 'Tersimpan (Turso) ' + pad2(t.getHours()) + ':' + pad2(t.getMinutes());
            }
          })
          .catch(function () {});
      }

      loadAllStorageWithMigration();
      initGlobalSelectors();
      applySeedIfEmpty();
      setActiveTab(appState.activeTab);

      // Sinkronisasi awal dari Turso (real-time lintas perangkat)
      saveStatusText.textContent = 'Sinkron Turso...';
      fetch('/api/store', { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.ok && res.data && Object.keys(res.data).length > 0) {
            tursoHydrating = true;
            try {
              Object.keys(res.data).forEach(function (k) {
                if (typeof res.data[k] === 'string') {
                  try { window.localStorage.setItem(k, res.data[k]); } catch (e) {}
                }
              });
              loadAllStorageWithMigration();
              initGlobalSelectors();
              refreshDescDatalists();
              setActiveTab(appState.activeTab);
              refreshDashboardIfOpen();
            } finally {
              tursoHydrating = false;
            }
            const t = new Date();
            saveStatusDot.classList.remove('warn');
            saveStatusText.textContent = 'Terhubung Turso ' + pad2(t.getHours()) + ':' + pad2(t.getMinutes());
          } else if (res && res.ok) {
            // Turso masih kosong: unggah data lokal/seed pertama kali ke Turso
            pushAllLocalToTurso();
          } else {
            saveStatusDot.classList.add('warn');
            saveStatusText.textContent = 'Mode Lokal';
          }
        })
        .catch(function () {
          saveStatusDot.classList.add('warn');
          saveStatusText.textContent = 'Mode Lokal (Offline)';
        });
    })();
  <\/script></body></html>`;
}, "/src/pages/index.astro", void 0);
var $$file = "D:/dinabeby/astro-turso-app/better-belt/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
