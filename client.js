/* Built from src/client.jsx by scripts/build-client.mjs. Do not edit directly. */
window.__ModuleLoader__.load({
  id: "@local/dsh-usage-monitor",
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
    (function (require, module, exports) {
      var __create = Object.create;
      var __defProp = Object.defineProperty;
      var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
      var __getOwnPropNames = Object.getOwnPropertyNames;
      var __getProtoOf = Object.getPrototypeOf;
      var __hasOwnProp = Object.prototype.hasOwnProperty;
      var __export = (target, all) => {
        for (var name in all)
          __defProp(target, name, { get: all[name], enumerable: true });
      };
      var __copyProps = (to, from, except, desc) => {
        if (from && typeof from === "object" || typeof from === "function") {
          for (let key of __getOwnPropNames(from))
            if (!__hasOwnProp.call(to, key) && key !== except)
              __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
        }
        return to;
      };
      var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
        // If the importer is in node compatibility mode or this is not an ESM
        // file that has been converted to a CommonJS file using a Babel-
        // compatible transform (i.e. "__esModule" has not been set), then set
        // "default" to the CommonJS "module.exports" for node compatibility.
        isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
        mod
      ));
      var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
      
      // src/client.jsx
      var client_exports = {};
      __export(client_exports, {
        default: () => client_default
      });
      module.exports = __toCommonJS(client_exports);
      var React = __toESM(require("react"), 1);
      
      // src/styles.css
      var styles_default = "/* DSH Usage Monitor \u2014 all colors come from the live DSH alias tokens. */\n.du-root {\n  --du-series-cache: color-mix(in srgb, var(--dsw-alias-state-success-primary) 45%, var(--dsw-alias-brand-primary));\n  position: relative;\n  box-sizing: border-box;\n  height: 100%;\n  overflow: auto;\n  container-name: du;\n  container-type: inline-size;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-base);\n  scrollbar-color: color-mix(in srgb, var(--dsw-alias-label-primary) 22%, transparent) transparent;\n  -webkit-font-smoothing: antialiased;\n}\n.du-root *,\n.du-root *::before,\n.du-root *::after { box-sizing: border-box; }\n.du-root button,\n.du-root input,\n.du-root select { font: inherit; }\n.du-root button { -webkit-tap-highlight-color: transparent; }\n.du-root :focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }\n.du-backdrop {\n  position: absolute;\n  inset: 0 0 auto 0;\n  height: 360px;\n  pointer-events: none;\n  background:\n    radial-gradient(58% 100% at 88% -10%, color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent), transparent 70%),\n    radial-gradient(34% 74% at 20% 0%, color-mix(in srgb, var(--dsw-alias-state-success-primary) 5%, transparent), transparent 75%);\n}\n.du-shell {\n  position: relative;\n  max-width: 1320px;\n  margin: 0 auto;\n  padding: 30px clamp(18px, 3.4vw, 42px) 42px;\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.du-hero {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px 24px;\n  flex-wrap: wrap;\n}\n.du-hero-copy { min-width: 0; flex: 1 1 360px; }\n.du-eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  margin: 0 0 8px;\n  font-size: 10px;\n  line-height: 16px;\n  font-weight: 650;\n  letter-spacing: 0.125em;\n  color: var(--dsw-alias-label-secondary);\n}\n.du-pulse {\n  display: inline-block;\n  width: 6px;\n  height: 6px;\n  flex: none;\n  border-radius: 50%;\n  background: var(--dsw-alias-state-success-primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 20%, transparent);\n}\n.du-page-title {\n  margin: 0;\n  font-size: clamp(24px, 2.4vw, 31px);\n  line-height: 1.18;\n  font-weight: 660;\n  letter-spacing: -0.03em;\n  color: var(--dsw-alias-label-primary);\n}\n.du-page-subtitle {\n  margin: 7px 0 0;\n  max-width: 650px;\n  font-size: 13px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-secondary);\n}\n.du-hero-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 8px 10px;\n  padding-top: 6px;\n}\n.du-updated {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 2px;\n  font-size: 11px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-secondary);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.du-updated-main { display: inline-flex; align-items: center; gap: 6px; color: var(--dsw-alias-label-primary); font-weight: 500; }\n.du-updated-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-state-success-primary); flex: none; }\n.du-auto-note { opacity: 0.8; }\n.du-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 34px;\n  padding: 0 12px;\n  border: 0.5px solid transparent;\n  border-radius: 10px;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font-size: 12.5px;\n  font-weight: 550;\n  line-height: 1.2;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease;\n}\n.du-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); }\n.du-btn:disabled { cursor: not-allowed; opacity: 0.55; }\n.du-btn--secondary {\n  background: var(--dsw-alias-bg-layer-1);\n  border-color: var(--dsw-alias-border-l2);\n}\n.du-btn--secondary:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2); }\n.du-btn--primary {\n  color: var(--dsw-alias-bg-base);\n  background: var(--dsw-alias-brand-primary);\n  border-color: var(--dsw-alias-brand-primary);\n}\n.du-btn--primary:hover:not(:disabled) { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 86%, var(--dsw-alias-label-primary)); }\n.du-btn--ghost { color: var(--dsw-alias-label-secondary); }\n.du-btn--ghost:hover:not(:disabled) { color: var(--dsw-alias-label-primary); }\n.du-btn--sm { min-height: 28px; padding: 0 9px; font-size: 11.5px; border-radius: 8px; }\n.du-btn-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; }\n.du-spin { animation: du-spin 0.9s linear infinite; }\n@keyframes du-spin { to { transform: rotate(360deg); } }\n.du-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px 18px;\n  flex-wrap: wrap;\n  margin-top: 22px;\n  padding-bottom: 12px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l1);\n}\n.du-tabs,\n.du-range {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 3px;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4.5%, transparent);\n}\n.du-tab,\n.du-range-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background 140ms ease, color 140ms ease, box-shadow 140ms ease;\n}\n.du-tab { gap: 6px; height: 36px; padding: 0 13px; border-radius: 9px; font-size: 12.5px; font-weight: 550; }\n.du-tab:hover, .du-range-btn:hover { color: var(--dsw-alias-label-primary); }\n.du-tab[aria-selected='true'], .du-range-btn[aria-pressed='true'] {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l1), 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);\n}\n.du-tab-icon { display: inline-flex; color: var(--dsw-alias-label-secondary); }\n.du-tab[aria-selected='true'] .du-tab-icon { color: var(--dsw-alias-brand-primary); }\n.du-range-btn { height: 30px; padding: 0 11px; border-radius: 8px; font-size: 11.5px; font-weight: 550; font-variant-numeric: tabular-nums; }\n.du-banner {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-top: 12px;\n  padding: 9px 11px;\n  border-radius: 11px;\n  font-size: 12px;\n  line-height: 1.55;\n  color: var(--dsw-alias-label-primary);\n}\n.du-banner--error { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent); border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, transparent); }\n.du-banner--warn { background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, transparent); border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 27%, transparent); }\n.du-banner-icon { flex: none; margin-top: 1px; color: var(--dsw-alias-state-warn-primary); }\n.du-banner--error .du-banner-icon { color: var(--dsw-alias-state-error-primary); }\n.du-banner-text { flex: 1 1 220px; min-width: 0; overflow-wrap: anywhere; }\n.du-banner-hint { display: block; margin-top: 2px; color: var(--dsw-alias-label-secondary); }\n.du-banner-action { flex: none; }\n.du-panel { min-width: 0; padding-top: 18px; }\n.du-overview { display: flex; flex-direction: column; gap: 13px; }\n.du-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 11px; }\n.du-kpi {\n  --du-accent: var(--dsw-alias-brand-primary);\n  position: relative;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 16px 15px 14px 19px;\n  overflow: hidden;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 17px;\n  background:\n    linear-gradient(135deg, color-mix(in srgb, var(--du-accent) 6%, var(--dsw-alias-bg-layer-1)), var(--dsw-alias-bg-layer-1) 58%);\n}\n.du-kpi::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 19px;\n  bottom: 19px;\n  width: 3px;\n  border-radius: 0 3px 3px 0;\n  background: var(--du-accent);\n  opacity: 0.85;\n}\n.du-kpi--speed { --du-accent: var(--dsw-alias-state-success-primary); }\n.du-kpi--ttft { --du-accent: var(--dsw-alias-state-warn-primary); }\n.du-kpi--cache { --du-accent: var(--du-series-cache); }\n.du-kpi-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; min-width: 0; }\n.du-kpi-label { font-size: 12px; line-height: 1.4; font-weight: 550; color: var(--dsw-alias-label-secondary); }\n.du-kpi-icon {\n  width: 28px;\n  height: 28px;\n  flex: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 9px;\n  color: var(--du-accent);\n  background: color-mix(in srgb, var(--du-accent) 11%, transparent);\n}\n.du-kpi-value {\n  display: flex;\n  align-items: baseline;\n  gap: 5px;\n  min-width: 0;\n  font-size: clamp(26px, 2.3cqw + 10px, 34px);\n  line-height: 1.08;\n  font-weight: 660;\n  letter-spacing: -0.04em;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.du-kpi-unit { font-size: 11.5px; font-weight: 550; letter-spacing: 0; color: var(--dsw-alias-label-secondary); white-space: nowrap; }\n.du-kpi-foot { display: flex; flex-direction: column; align-items: flex-start; gap: 5px; min-width: 0; margin-top: auto; }\n.du-kpi-sub { font-size: 11.5px; line-height: 1.45; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }\n.du-delta {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 3px 5px;\n  max-width: 100%;\n  padding: 2px 7px;\n  border-radius: 999px;\n  font-size: 10.5px;\n  line-height: 1.4;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.du-delta[data-tone='good'] { color: var(--dsw-alias-state-success-primary); background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent); }\n.du-delta[data-tone='bad'] { color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent); }\n.du-delta[data-tone='neutral'] { color: var(--dsw-alias-label-secondary); background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); }\n.du-delta-label { font-weight: 450; opacity: 0.85; }\n.du-quickstats { display: flex; flex-wrap: wrap; gap: 6px; }\n.du-stat-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-height: 26px;\n  padding: 3px 10px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 75%, transparent);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 1.4;\n}\n.du-stat-pill strong { color: var(--dsw-alias-label-primary); font-weight: 600; font-variant-numeric: tabular-nums; }\n.du-stat-pill--error { color: var(--dsw-alias-state-error-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 22%, transparent); }\n.du-stat-pill--error strong { color: var(--dsw-alias-state-error-primary); }\n.du-grid-main { display: grid; grid-template-columns: minmax(0, 2.05fr) minmax(270px, 1fr); gap: 13px; align-items: stretch; }\n.du-grid-bottom { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 13px; align-items: stretch; }\n.du-card {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 17px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: 17px;\n  background: var(--dsw-alias-bg-layer-1);\n}\n.du-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }\n.du-card-title { margin: 0; font-size: 13px; line-height: 1.4; font-weight: 600; letter-spacing: -0.005em; color: var(--dsw-alias-label-primary); }\n.du-card-sub { margin: 4px 0 0; font-size: 11.5px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }\n.du-card-aside { flex: none; max-width: 48%; font-size: 10.5px; line-height: 1.5; text-align: right; color: var(--dsw-alias-label-secondary); }\n.du-chart-block { display: flex; flex-direction: column; gap: 8px; min-width: 0; flex: 1; }\n.du-chart-meta { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; min-height: 20px; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }\n.du-chart-meta-main { display: inline-flex; align-items: baseline; flex-wrap: wrap; gap: 5px; color: var(--dsw-alias-label-primary); font-weight: 550; }\n.du-chart-caption { color: var(--dsw-alias-label-secondary); font-weight: 450; }\n.du-chart-hint { color: var(--dsw-alias-label-secondary); opacity: 0.85; font-size: 11px; }\n.du-chart-plot { border-radius: 10px; }\n.du-trend-svg { display: block; width: 100%; height: auto; overflow: visible; }\n.du-grid-line { stroke: var(--dsw-alias-border-l1); stroke-width: 1; }\n.du-grid-line--base { stroke: var(--dsw-alias-border-l2); }\n.du-axis-text { fill: var(--dsw-alias-label-secondary); font-size: 10.5px; font-family: inherit; font-variant-numeric: tabular-nums; }\n.du-bar-group { transition: opacity 120ms ease; }\n.du-bar-hit { fill: transparent; }\n.du-trend-svg[data-hover='true'] .du-bar-group { opacity: 0.35; }\n.du-trend-svg[data-hover='true'] .du-bar-group[data-active='true'] { opacity: 1; }\n.du-bar-cache { fill: var(--du-series-cache); }\n.du-bar-input { fill: var(--dsw-alias-state-warn-primary); }\n.du-bar-output { fill: var(--dsw-alias-state-success-primary); }\n.du-bar-write { fill: var(--dsw-alias-state-idle-primary); }\n.du-chart-legend { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; margin-top: 1px; }\n.du-legend-item { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; line-height: 1.4; color: var(--dsw-alias-label-secondary); white-space: nowrap; }\n.du-swatch { display: inline-block; width: 8px; height: 8px; flex: none; border-radius: 3px; }\n.du-swatch--cacheRead { background: var(--du-series-cache); }\n.du-swatch--input { background: var(--dsw-alias-state-warn-primary); }\n.du-swatch--output { background: var(--dsw-alias-state-success-primary); }\n.du-swatch--cacheWrite { background: var(--dsw-alias-state-idle-primary); }\n.du-mix { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 16px; flex: 1; }\n.du-donut-wrap { position: relative; width: 138px; height: 138px; flex: none; margin: 0 auto; }\n.du-donut { display: block; width: 100%; height: 100%; }\n.du-donut-track { fill: none; stroke: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent); stroke-width: 15; }\n.du-donut-seg { fill: none; stroke-width: 15; stroke-linecap: butt; }\n.du-donut-seg--cacheRead { stroke: var(--du-series-cache); }\n.du-donut-seg--input { stroke: var(--dsw-alias-state-warn-primary); }\n.du-donut-seg--output { stroke: var(--dsw-alias-state-success-primary); }\n.du-donut-seg--cacheWrite { stroke: var(--dsw-alias-state-idle-primary); }\n.du-donut-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; text-align: center; pointer-events: none; }\n.du-donut-value { max-width: 90px; font-size: 21px; line-height: 1.1; font-weight: 660; letter-spacing: -0.035em; font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.du-donut-label { font-size: 10px; line-height: 1.4; color: var(--dsw-alias-label-secondary); }\n.du-mix-legend { min-width: 150px; flex: 1 1 150px; display: flex; flex-direction: column; gap: 8px; }\n.du-mix-row { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 7px; min-width: 0; font-size: 11.5px; line-height: 1.4; }\n.du-mix-name { color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.du-mix-val { display: flex; align-items: baseline; justify-content: flex-end; flex-wrap: wrap; gap: 4px; color: var(--dsw-alias-label-primary); font-weight: 550; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.du-mix-share { font-size: 10.5px; font-weight: 450; color: var(--dsw-alias-label-secondary); }\n.du-note-text { margin: 0; font-size: 11px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }\n.du-rank-list { display: flex; flex-direction: column; gap: 0; margin: 0; padding: 0; list-style: none; }\n.du-rank-row { display: grid; grid-template-columns: 22px minmax(0, 1fr) auto; align-items: center; gap: 9px; padding: 7px 0; border-bottom: 0.5px solid color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent); }\n.du-rank-row:first-child { padding-top: 2px; }\n.du-rank-row:last-child { border-bottom: 0; padding-bottom: 1px; }\n.du-rank-no { align-self: start; padding-top: 2px; font-size: 10px; font-weight: 550; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }\n.du-rank-main { min-width: 0; display: flex; flex-direction: column; gap: 4px; }\n.du-rank-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; min-width: 0; }\n.du-rank-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; line-height: 1.4; font-weight: 550; color: var(--dsw-alias-label-primary); }\n.du-rank-meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; line-height: 1.4; color: var(--dsw-alias-label-secondary); }\n.du-rank-bar { height: 4px; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent); overflow: hidden; }\n.du-rank-bar span { display: block; height: 100%; min-width: 0; border-radius: inherit; background: var(--dsw-alias-brand-primary); opacity: 0.85; }\n.du-rank-bar--success span { background: var(--dsw-alias-state-success-primary); }\n.du-rank-value { text-align: right; font-size: 11.5px; font-weight: 600; line-height: 1.4; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.du-rank-value small { display: block; font-size: 10.5px; font-weight: 450; color: var(--dsw-alias-label-secondary); }\n.du-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 54px 20px; text-align: center; border: 0.5px dashed var(--dsw-alias-border-l2); border-radius: 17px; background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 55%, transparent); }\n.du-empty-icon { display: inline-flex; align-items: center; justify-content: center; width: 42px; height: 42px; border-radius: 13px; color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent); }\n.du-empty h2 { margin: 3px 0 0; font-size: 15px; line-height: 1.4; font-weight: 600; }\n.du-empty p { margin: 0; max-width: 420px; font-size: 12px; line-height: 1.6; color: var(--dsw-alias-label-secondary); }\n.du-empty .du-btn { margin-top: 4px; }\n.du-loading { display: flex; flex-direction: column; gap: 12px; }\n.du-loading-copy { display: flex; align-items: center; gap: 9px; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }\n.du-spinner { width: 14px; height: 14px; flex: none; border: 2px solid color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent); border-top-color: var(--dsw-alias-brand-primary); border-radius: 50%; animation: du-spin 0.9s linear infinite; }\n.du-skeleton-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 11px; }\n.du-skeleton { min-height: 128px; border-radius: 17px; border: 0.5px solid var(--dsw-alias-border-l1); background: linear-gradient(100deg, var(--dsw-alias-bg-layer-1) 25%, var(--dsw-alias-bg-layer-2) 42%, var(--dsw-alias-bg-layer-1) 60%); background-size: 220% 100%; animation: du-shimmer 1.5s ease-in-out infinite; }\n.du-skeleton--wide { min-height: 245px; }\n.du-skeleton-row { display: grid; grid-template-columns: minmax(0, 2.05fr) minmax(270px, 1fr); gap: 13px; }\n.du-skeleton--side { min-height: 245px; }\n.du-skeleton--rank { min-height: 190px; }\n@keyframes du-shimmer { 0% { background-position: 120% 0; } 100% { background-position: -100% 0; } }\n.du-inline-error { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; padding: 9px 11px; border-radius: 11px; background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent); color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 1.55; }\n.du-inline-error > span { flex: 1 1 180px; min-width: 0; overflow-wrap: anywhere; }\n.du-inline-error .du-btn { min-height: 26px; }\n.du-list-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 10px; margin-bottom: 10px; }\n.du-search { position: relative; display: flex; align-items: center; flex: 1 1 230px; max-width: 430px; min-width: 180px; }\n.du-search-icon { position: absolute; left: 11px; color: var(--dsw-alias-label-secondary); display: inline-flex; pointer-events: none; }\n.du-input {\n  width: 100%;\n  height: 36px;\n  padding: 0 12px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-1);\n  font-size: 12.5px;\n  line-height: 1.4;\n}\n.du-search .du-input { padding-left: 34px; }\n.du-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.85; }\n.du-input:focus-visible { border-color: var(--dsw-alias-brand-primary); }\n.du-select {\n  height: 36px;\n  max-width: 100%;\n  padding: 0 10px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-1);\n  font-size: 12px;\n  line-height: 1.4;\n  cursor: pointer;\n}\n.du-select option { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-overlay); }\n.du-list-toolbar--end { margin-left: auto; }\n.du-toolbar-label { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }\n.du-list-hint { margin: 0 0 12px; font-size: 11.5px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }\n.du-session-list { display: flex; flex-direction: column; gap: 8px; }\n.du-session-card { border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 16px; background: var(--dsw-alias-bg-layer-1); overflow: hidden; transition: border-color 140ms ease; }\n.du-session-card:hover { border-color: var(--dsw-alias-border-l2); }\n.du-session-toggle {\n  display: grid;\n  grid-template-columns: 32px minmax(0, 1fr) auto auto auto 18px;\n  align-items: center;\n  gap: 11px;\n  width: 100%;\n  padding: 13px 15px;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  text-align: left;\n  cursor: pointer;\n  transition: background 120ms ease;\n}\n.du-session-toggle:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 3.2%, transparent); }\n.du-session-toggle:focus-visible { outline-offset: -2px; border-radius: 16px; }\n.du-session-avatar { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 10px; color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent); flex: none; }\n.du-session-main { min-width: 0; display: flex; flex-direction: column; gap: 4px; }\n.du-session-name { display: flex; align-items: center; gap: 6px; min-width: 0; flex-wrap: wrap; }\n.du-session-title { min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; line-height: 1.45; font-weight: 600; }\n.du-session-meta { display: flex; align-items: center; gap: 4px 6px; flex-wrap: wrap; min-width: 0; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }\n.du-meta-item { display: inline-flex; align-items: center; gap: 4px; min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.du-meta-sep { opacity: 0.55; }\n.du-tag { display: inline-flex; align-items: center; gap: 5px; flex: none; padding: 1px 7px; border-radius: 999px; font-size: 10px; line-height: 1.6; font-weight: 550; white-space: nowrap; border: 0.5px solid var(--dsw-alias-border-l2); color: var(--dsw-alias-label-secondary); }\n.du-tag--live { color: var(--dsw-alias-state-success-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 24%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 8%, transparent); }\n.du-tag--origin { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent); color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent); }\n.du-tag-dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; flex: none; }\n.du-session-col { min-width: 62px; display: flex; flex-direction: column; align-items: flex-end; gap: 2px; text-align: right; white-space: nowrap; }\n.du-session-col--requests { min-width: 46px; }\n.du-col-label { font-size: 10.5px; line-height: 1.4; color: var(--dsw-alias-label-secondary); }\n.du-col-value { font-size: 12px; line-height: 1.4; font-weight: 600; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary); }\n.du-col-sub { font-size: 10.5px; line-height: 1.4; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }\n.du-context-mini { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; }\n.du-context-mini-bar { width: 58px; height: 4px; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); overflow: hidden; }\n.du-context-mini-bar span { display: block; height: 100%; border-radius: inherit; background: var(--dsw-alias-brand-primary); }\n.du-context-fill--warn { background: var(--dsw-alias-state-warn-primary) !important; }\n.du-context-fill--high { background: var(--dsw-alias-state-error-primary) !important; }\n.du-chevron { display: inline-flex; color: var(--dsw-alias-label-secondary); transition: transform 160ms ease; justify-self: end; }\n.du-session-toggle[aria-expanded='true'] .du-chevron { transform: rotate(180deg); }\n.du-session-detail { border-top: 0.5px solid var(--dsw-alias-border-l1); padding: 14px 15px 15px; background: color-mix(in srgb, var(--dsw-alias-bg-base) 46%, transparent); }\n.du-detail-grid { display: grid; grid-template-columns: minmax(200px, 1.55fr) repeat(3, minmax(84px, 1fr)); gap: 8px; align-items: stretch; }\n.du-detail-context { grid-row: span 2; display: flex; flex-direction: column; gap: 6px; padding: 11px 13px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); min-width: 0; }\n.du-detail-eyebrow { font-size: 10.5px; line-height: 1.45; font-weight: 550; color: var(--dsw-alias-label-secondary); }\n.du-context-headline { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 8px; min-width: 0; }\n.du-context-percent { font-size: 24px; line-height: 1.1; font-weight: 660; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }\n.du-context-used { font-size: 11px; line-height: 1.4; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }\n.du-context-bar { height: 6px; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent); overflow: hidden; }\n.du-context-bar-fill { display: block; height: 100%; max-width: 100%; border-radius: inherit; background: var(--dsw-alias-brand-primary); transition: width 220ms ease; }\n.du-detail-stat { display: flex; flex-direction: column; justify-content: center; gap: 3px; min-width: 0; padding: 9px 11px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 70%, transparent); }\n.du-detail-stat-label { font-size: 10.5px; line-height: 1.4; color: var(--dsw-alias-label-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.du-detail-stat-value { font-size: 14px; line-height: 1.35; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.du-detail-stat-sub { font-size: 10.5px; line-height: 1.35; color: var(--dsw-alias-state-error-primary); }\n.du-detail-actions { grid-column: 1 / -1; display: flex; align-items: center; flex-wrap: wrap; justify-content: flex-end; gap: 7px; margin-top: 2px; }\n.du-session-open-error { flex: 1 1 180px; margin: 0; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-state-error-primary); }\n.du-detail-id { flex: 1 1 160px; margin: 0; min-width: 0; font-size: 10.5px; line-height: 1.5; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }\n.du-detail-id strong { font-weight: 500; color: var(--dsw-alias-label-primary); }\n.du-calls { display: flex; flex-direction: column; gap: 10px; }\n.du-calls-head { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 4px 12px; }\n.du-calls-title { margin: 0; font-size: 14px; line-height: 1.4; font-weight: 600; }\n.du-calls-count { margin: 0; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }\n.du-filters { display: flex; align-items: center; flex-wrap: wrap; gap: 7px 10px; }\n.du-filter { display: inline-flex; align-items: center; gap: 5px; min-width: 0; }\n.du-filter-label { font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }\n.du-filter .du-select { height: 32px; min-width: 105px; max-width: min(260px, 52vw); font-size: 12px; padding: 0 7px; border-radius: 9px; }\n.du-filter .du-select--session { max-width: min(280px, 56vw); }\n.du-filter .du-select--model { max-width: min(190px, 46vw); }\n.du-table-card { min-width: 0; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 16px; background: var(--dsw-alias-bg-layer-1); overflow: hidden; }\n.du-table-wrap { overflow-x: auto; }\n.du-table { width: 100%; min-width: 860px; border-collapse: collapse; font-size: 11.5px; line-height: 1.45; }\n.du-table th { padding: 10px 10px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 10.5px; font-weight: 550; text-align: left; white-space: nowrap; }\n.du-table th:first-child, .du-table td:first-child { padding-left: 15px; }\n.du-table th:last-child, .du-table td:last-child { padding-right: 15px; }\n.du-table td { padding: 10px 10px; border-bottom: 0.5px solid color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); vertical-align: middle; color: var(--dsw-alias-label-primary); }\n.du-table tbody tr:last-child td { border-bottom: 0; }\n.du-table tbody tr { transition: background 100ms ease; }\n.du-table tbody tr:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent); }\n.du-table .du-num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.du-cell-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-width: 0; }\n.du-cell-stack.du-num { align-items: flex-end; }\n.du-cell-strong { font-size: 12px; line-height: 1.45; font-weight: 550; color: var(--dsw-alias-label-primary); }\n.du-cell-sub { font-size: 10.5px; line-height: 1.45; color: var(--dsw-alias-label-secondary); white-space: nowrap; }\n.du-cell-date { min-width: 76px; }\n.du-cell-session { max-width: 235px; }\n.du-cell-model { max-width: 160px; }\n.du-link-btn { display: block; max-width: 100%; padding: 0; border: 0; background: transparent; color: var(--dsw-alias-label-primary); font-size: inherit; font-weight: 550; text-align: left; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.du-link-btn:hover { color: var(--dsw-alias-brand-primary); text-decoration: underline; text-underline-offset: 3px; }\n.du-token-total { font-weight: 600; }\n.du-tool-cell { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }\n.du-tool-pill { display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 5px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); color: var(--dsw-alias-label-secondary); font-size: 10.5px; line-height: 1.5; white-space: nowrap; }\n.du-tool-err { font-size: 10.5px; line-height: 1.4; color: var(--dsw-alias-state-error-primary); white-space: nowrap; }\n.du-flag { display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; margin-left: 3px; border-radius: 50%; font-size: 9px; font-weight: 700; line-height: 1; color: var(--dsw-alias-state-warn-primary); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 13%, transparent); vertical-align: middle; }\n.du-flag--warn { color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent); }\n.du-pagination { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding: 9px 13px; border-top: 0.5px solid var(--dsw-alias-border-l1); font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }\n.du-pagination-status { font-variant-numeric: tabular-nums; }\n.du-pagination-buttons { display: inline-flex; align-items: center; gap: 5px; }\n.du-table-state { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 160px; padding: 24px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.5; text-align: center; }\n.du-table-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 9px; min-height: 210px; padding: 24px; text-align: center; }\n.du-table-empty p { margin: 0; font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }\n.du-table-empty h3 { margin: 0; font-size: 13px; line-height: 1.4; font-weight: 600; }\n.du-footer { margin-top: 18px; padding-top: 13px; border-top: 0.5px solid var(--dsw-alias-border-l1); }\n.du-footer-main { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 4px 16px; font-size: 11px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }\n.du-footer-brand { display: inline-flex; align-items: center; gap: 6px; font-weight: 500; color: var(--dsw-alias-label-primary); }\n.du-footer-scan { font-variant-numeric: tabular-nums; }\n.du-details { margin-top: 7px; border-radius: 11px; }\n.du-details > summary { display: flex; align-items: center; gap: 6px; width: fit-content; max-width: 100%; padding: 4px 2px; border-radius: 6px; list-style: none; color: var(--dsw-alias-label-secondary); cursor: pointer; font-size: 11px; line-height: 1.55; }\n.du-details > summary::-webkit-details-marker { display: none; }\n.du-details > summary:hover { color: var(--dsw-alias-label-primary); }\n.du-details-chevron { display: inline-flex; margin-left: 2px; transition: transform 150ms ease; }\n.du-details[open] .du-details-chevron { transform: rotate(180deg); }\n.du-details-body { display: grid; gap: 8px; margin-top: 4px; padding: 11px 13px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 55%, transparent); }\n.du-metric-notes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px 18px; margin: 0; padding: 0; list-style: none; }\n.du-metric-notes li { position: relative; padding-left: 11px; font-size: 11px; line-height: 1.6; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }\n.du-metric-notes li::before { content: ''; position: absolute; left: 0; top: 7px; width: 3px; height: 3px; border-radius: 50%; background: var(--dsw-alias-label-secondary); opacity: 0.65; }\n.du-scan-details { margin: 0; font-size: 10.5px; line-height: 1.6; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }\n.du-scan-failures { margin: 0; padding-top: 5px; border-top: 0.5px solid var(--dsw-alias-border-l1); font-size: 10.5px; line-height: 1.6; color: var(--dsw-alias-label-secondary); }\n.du-scan-failures strong { display: block; margin-bottom: 2px; font-weight: 550; color: var(--dsw-alias-state-error-primary); }\n.du-scan-failures ul { margin: 0; padding-left: 16px; overflow-wrap: anywhere; }\n.du-sr-only { position: absolute !important; width: 1px !important; height: 1px !important; padding: 0 !important; margin: -1px !important; overflow: hidden !important; clip: rect(0, 0, 0, 0) !important; white-space: nowrap !important; border: 0 !important; }\n@container du (max-width: 1010px) {\n  .du-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .du-grid-main, .du-grid-bottom { grid-template-columns: minmax(0, 1fr); }\n  .du-skeleton-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .du-skeleton-row { grid-template-columns: minmax(0, 1fr); }\n  .du-grid-bottom .du-card { min-height: 0; }\n  .du-mix { gap: 12px 22px; }\n}\n@container du (max-width: 860px) {\n  .du-session-toggle { grid-template-columns: 32px minmax(0, 1fr) auto 18px; }\n  .du-session-col--requests, .du-session-col--context { display: none; }\n  .du-detail-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n  .du-detail-context { grid-row: auto; grid-column: 1 / -1; }\n  .du-metric-notes { grid-template-columns: minmax(0, 1fr); }\n}\n@container du (max-width: 640px) {\n  .du-shell { padding-top: 24px; }\n  .du-tabs { max-width: 100%; overflow-x: auto; }\n  .du-tab { flex: none; padding: 0 10px; }\n  .du-session-toggle { grid-template-columns: 32px minmax(0, 1fr) 18px; gap: 9px; padding: 12px 12px; }\n  .du-session-col--tokens { display: none; }\n  .du-session-detail { padding: 12px; }\n  .du-detail-actions { justify-content: flex-start; }\n  .du-detail-actions .du-btn { flex: 1 1 auto; }\n  .du-filter { flex: 1 1 190px; }\n  .du-filter .du-select { flex: 1; max-width: none; min-width: 0; }\n  .du-skeleton-grid { grid-template-columns: minmax(0, 1fr); }\n  .du-card { padding: 14px; }\n  .du-updated { align-items: flex-start; }\n  .du-hero-actions { width: 100%; justify-content: space-between; }\n}\n@container du (max-width: 480px) {\n  .du-session-toggle { grid-template-columns: minmax(0, 1fr) 18px; }\n  .du-session-avatar { display: none; }\n  .du-detail-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .du-detail-context { grid-column: 1 / -1; }\n  .du-donut-wrap { width: 124px; height: 124px; }\n  .du-donut-value { font-size: 19px; }\n  .du-toolbar { align-items: flex-start; }\n  .du-range { max-width: 100%; overflow-x: auto; }\n  .du-range-btn { flex: none; }\n  .du-chart-hint { display: none; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .du-root *, .du-root *::before, .du-root *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }\n}\n";
      
      // src/i18n.js
      var en = {
        localeName: "en",
        panelLabel: "Usage monitor",
        pageTitle: "Usage monitor",
        pageSubtitle: "Local session telemetry at a glance \u2014 tokens, speed, latency, and context.",
        eyebrowLocal: "LOCAL SESSIONS \xB7 READ ONLY",
        tabsLabel: "Usage monitor sections",
        tabOverview: "Overview",
        tabSessions: "Sessions",
        tabCalls: "Call details",
        rangeLabel: "Time range",
        range24h: "24 hours",
        range7d: "7 days",
        range30d: "30 days",
        rangeAll: "All time",
        refresh: "Refresh",
        refreshing: "Refreshing\u2026",
        updatedAt: "Updated {time}",
        autoRefresh: "Auto refresh every {seconds}s",
        manualRefresh: "Refresh now",
        scanSummary: "{sessions} sessions scanned \xB7 {failures} unreadable",
        scanSummaryOk: "{sessions} sessions scanned",
        scanWarning: "{count} session(s) could not be read and are excluded from these totals.",
        scanDetails: "Scan details",
        scanDetailBody: "Read {readNow} \xB7 reused {reused} \xB7 last scan {ms} ms \xB7 {live} loaded in memory",
        scanFailuresLabel: "Sessions that failed to read",
        loading: "Reading local session logs\u2026",
        loadingHint: "The first scan reads every session; later refreshes only re-read changed and live sessions.",
        loadError: "Could not load usage data.",
        refreshError: "Refresh failed; showing the last successful result.",
        retry: "Try again",
        noDataTitle: "No model calls in this period",
        noDataHint: "Try a wider time range, or start a conversation to generate usage.",
        emptySessions: "No sessions in this period",
        emptyCalls: "No calls in this period",
        emptyFiltered: "No calls match the current filters.",
        kpiTokens: "Total tokens",
        kpiTokensSub: "Input {input} \xB7 Cache read {cache} \xB7 Output {output}",
        kpiTokensSubWithWrite: "Input {input} \xB7 Cache read {cache} \xB7 Cache write {write} \xB7 Output {output}",
        kpiSpeed: "Average generation speed",
        kpiSpeedSub: "Output tokens per second \xB7 {count} timed calls",
        kpiTtft: "Time to first token (median)",
        kpiTtftSub: "P95 {p95} \xB7 average {avg}",
        kpiCache: "Cache hit rate",
        kpiCacheSub: "Cache-read {read} tokens",
        deltaVs: "vs previous period",
        noPrevious: "No previous-period data",
        tokensUnit: "tokens",
        requestsLabel: "Model calls",
        sessionsLabel: "Sessions",
        sessionCountShort: "{n} sessions",
        turnsLabel: "Turns",
        toolsLabel: "Tool calls",
        toolErrorsLabel: "Tool errors",
        quickStatsLabel: "Summary counters",
        trendTitle: "Usage trend",
        trendSubtitle: "Stacked token totals for each {unit} in the selected range.",
        hoverHint: "Hover a bar, or focus the chart and use \u2190 / \u2192 for details",
        bucketCalls: "{n} calls",
        unitHour: "hour",
        unitDay: "day",
        unitWeek: "week",
        unitMonth: "month",
        tokenCacheRead: "Cache read",
        tokenInput: "Input",
        tokenOutput: "Output",
        tokenCacheWrite: "Cache write",
        tokenMix: "Token mix",
        tokenMixHint: "Share of all tokens in the selected range.",
        totalTokens: "Total tokens",
        reasoningNote: "{tokens} reasoning tokens are already included in output.",
        rangeTotal: "Range total",
        modelRank: "Models",
        modelRankHint: "By total tokens",
        noModels: "No model data",
        workspaceRank: "Workspaces",
        workspaceRankHint: "By total tokens",
        unknownWorkspace: "No workspace",
        unknownModel: "Unknown model",
        dashboardRankHint: "Share of the range total",
        percentOfRange: "{pct}% of tokens",
        metricTitle: "Metric definitions and data source",
        metricTokensNote: "Total tokens = uncached input + cache read + cache write + output. Reasoning tokens are already inside output and are not added again.",
        metricSpeedNote: "Generation speed = output tokens \xF7 elapsed time between the first and last recorded stream chunks. Calls with a generation span under 50 ms are excluded from the average.",
        metricTtftNote: "TTFT = time from step/start to the first streamed token in the local session log.",
        metricCacheNote: "Cache hit rate = cache-read tokens \xF7 all prompt tokens (uncached input + cache read + cache write).",
        metricResponseNote: "Model response time = step/start \u2192 final assistant/message. It measures the model call only; tool time after the response is not included.",
        metricRangeNote: "7-day and 30-day ranges use local calendar days including today; 24 hours is a rolling window. Only events written by the session itself are counted; inherited fork history is excluded.",
        metricPrivacyNote: "Data comes from DSH\u2019s local session query service. The panel is read-only, sends no external requests, and keeps only an in-memory cache.",
        metricLimitNote: "Cost estimates and subscription quota pools are not shown: DSH does not expose a universal local quota API, so the panel does not invent one.",
        sessionSearchPlaceholder: "Search title, workspace, model, or ID",
        sessionSearchLabel: "Search sessions",
        sessionSortLabel: "Sort sessions",
        sessionSortRecent: "Recently active",
        sessionSortTokens: "Most tokens",
        sessionSortRequests: "Most calls",
        sessionSortContext: "Highest context use",
        sessionsInRange: "{count} sessions in range",
        liveTag: "In memory",
        liveTagHint: "This session is currently loaded in DSH memory. It does not mean a request is running.",
        originSubagent: "Subagent",
        originSide: "Side conversation",
        originRewind: "Rewind",
        contextLabel: "Context",
        contextGaugeLabel: "Latest request context usage",
        contextEmpty: "No context data",
        contextUnknownWindow: "{used} used \xB7 window not reported",
        sessionRequests: "Model calls",
        sessionAvgTps: "Avg speed",
        sessionTtft: "Median TTFT",
        sessionCache: "Cache hit",
        sessionTools: "Tool calls",
        sessionToolErrors: "Tool errors",
        sessionTurns: "Turns",
        openSession: "Open session",
        viewCalls: "View call details",
        sessionIdLabel: "Session ID",
        expandSession: "Show session details",
        collapseSession: "Hide session details",
        openSessionFailed: "Could not open this session from the current catalog.",
        sessionCatalogPending: "The session list is still loading. Try again in a moment.",
        sessionNotListed: "This session is not in the sidebar list yet.",
        noSessionsMatch: "No sessions match your search.",
        callsTitle: "Call details",
        callsCount: "{total} calls in this range",
        filterSession: "Session",
        allSessions: "All sessions",
        filterModel: "Model",
        allModels: "All models",
        sortCallsLabel: "Sort calls",
        sortTime: "Newest first",
        sortTokens: "Most tokens",
        sortTps: "Fastest generation",
        sortTtft: "Slowest TTFT",
        sortLatency: "Slowest response",
        callTime: "Time",
        callSession: "Session",
        callModel: "Model",
        callTokens: "Tokens",
        callTtft: "TTFT",
        callTps: "Speed",
        callLatency: "Model response time",
        callTools: "Tools",
        callTokenDetail: "in {input} \xB7 cached {cache} \xB7 out {output}",
        callTokenDetailWithWrite: "in {input} \xB7 cached {cache} \xB7 out {output} \xB7 write {write}",
        callToolCount: "{count} tools",
        callToolErrors: "{count} tools \xB7 {errors} failed",
        noToolCalls: "None",
        callInterrupted: "Interrupted",
        callUsageMissing: "No usage recorded",
        callStep: "Turn {turn} \xB7 step {step}",
        callSpeedHint: "Speed is omitted when the recorded generation span is under 50 ms.",
        countersHint: "Counts: a model call is one final assistant response; a turn is one distinct turn number in a session. One turn can contain many model calls.",
        callsMetricHint: "Definitions: TTFT = step/start \u2192 first streamed token; model response time = step/start \u2192 final assistant response (tool execution afterward is excluded).",
        pageStatus: "{from}\u2013{to} of {total}",
        prevPage: "Previous",
        nextPage: "Next",
        clearFilters: "Clear filters",
        loadingCalls: "Loading calls\u2026",
        callsLoadError: "Could not load call details.",
        resultsCount: "{count} results",
        sessionsTabHint: "Titles, usage, and context are read from each session\u2019s own log. Expand a session to see its details.",
        sessionNoActivity: "No activity recorded",
        untitledSession: "Untitled session",
        totalLabel: "Total"
      };
      var zh = {
        localeName: "zh",
        panelLabel: "\u7528\u91CF\u76D1\u63A7",
        pageTitle: "\u7528\u91CF\u76D1\u63A7",
        pageSubtitle: "\u672C\u673A\u4F1A\u8BDD\u9065\u6D4B\u4E00\u76EE\u4E86\u7136\uFF1AToken\u3001\u901F\u5EA6\u3001\u5EF6\u8FDF\u4E0E\u4E0A\u4E0B\u6587\u3002",
        eyebrowLocal: "\u672C\u673A\u4F1A\u8BDD \xB7 \u53EA\u8BFB\u7EDF\u8BA1",
        tabsLabel: "\u7528\u91CF\u76D1\u63A7\u5206\u533A",
        tabOverview: "\u603B\u89C8",
        tabSessions: "\u4F1A\u8BDD",
        tabCalls: "\u8C03\u7528\u660E\u7EC6",
        rangeLabel: "\u65F6\u95F4\u8303\u56F4",
        range24h: "24 \u5C0F\u65F6",
        range7d: "7 \u5929",
        range30d: "30 \u5929",
        rangeAll: "\u5168\u90E8",
        refresh: "\u5237\u65B0",
        refreshing: "\u5237\u65B0\u4E2D\u2026",
        updatedAt: "\u66F4\u65B0\u4E8E {time}",
        autoRefresh: "\u6BCF {seconds} \u79D2\u81EA\u52A8\u5237\u65B0",
        manualRefresh: "\u7ACB\u5373\u5237\u65B0",
        scanSummary: "\u5DF2\u626B\u63CF {sessions} \u4E2A\u4F1A\u8BDD \xB7 {failures} \u4E2A\u65E0\u6CD5\u8BFB\u53D6",
        scanSummaryOk: "\u5DF2\u626B\u63CF {sessions} \u4E2A\u4F1A\u8BDD",
        scanWarning: "\u6709 {count} \u4E2A\u4F1A\u8BDD\u8BFB\u53D6\u5931\u8D25\uFF0C\u672A\u8BA1\u5165\u5F53\u524D\u7EDF\u8BA1\u3002",
        scanDetails: "\u626B\u63CF\u8BE6\u60C5",
        scanDetailBody: "\u672C\u6B21\u8BFB\u53D6 {readNow} \u4E2A \xB7 \u590D\u7528\u7F13\u5B58 {reused} \u4E2A \xB7 \u8017\u65F6 {ms} \u6BEB\u79D2 \xB7 \u5185\u5B58\u4E2D {live} \u4E2A",
        scanFailuresLabel: "\u8BFB\u53D6\u5931\u8D25\u7684\u4F1A\u8BDD",
        loading: "\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u4F1A\u8BDD\u65E5\u5FD7\u2026",
        loadingHint: "\u9996\u6B21\u626B\u63CF\u4F1A\u8BFB\u53D6\u5168\u90E8\u4F1A\u8BDD\uFF0C\u4E4B\u540E\u7684\u5237\u65B0\u53EA\u91CD\u8BFB\u6709\u53D8\u5316\u6216\u6D3B\u8DC3\u7684\u4F1A\u8BDD\u3002",
        loadError: "\u65E0\u6CD5\u52A0\u8F7D\u7528\u91CF\u6570\u636E\u3002",
        refreshError: "\u5237\u65B0\u5931\u8D25\uFF0C\u5F53\u524D\u663E\u793A\u4E0A\u6B21\u6210\u529F\u7684\u6570\u636E\u3002",
        retry: "\u91CD\u8BD5",
        noDataTitle: "\u8FD9\u4E2A\u65F6\u95F4\u6BB5\u5185\u6CA1\u6709\u6A21\u578B\u8C03\u7528",
        noDataHint: "\u53EF\u4EE5\u5207\u6362\u5230\u66F4\u957F\u7684\u65F6\u95F4\u8303\u56F4\uFF0C\u6216\u5148\u5F00\u59CB\u4E00\u6BB5\u5BF9\u8BDD\u3002",
        emptySessions: "\u8FD9\u4E2A\u65F6\u95F4\u6BB5\u5185\u6CA1\u6709\u4F1A\u8BDD",
        emptyCalls: "\u8FD9\u4E2A\u65F6\u95F4\u6BB5\u5185\u6CA1\u6709\u8C03\u7528\u8BB0\u5F55",
        emptyFiltered: "\u6CA1\u6709\u7B26\u5408\u5F53\u524D\u7B5B\u9009\u7684\u8C03\u7528\u3002",
        kpiTokens: "\u603B Token",
        kpiTokensSub: "\u8F93\u5165 {input} \xB7 \u7F13\u5B58 {cache} \xB7 \u8F93\u51FA {output}",
        kpiTokensSubWithWrite: "\u8F93\u5165 {input} \xB7 \u7F13\u5B58 {cache} \xB7 \u5199\u5165 {write} \xB7 \u8F93\u51FA {output}",
        kpiSpeed: "\u5E73\u5747\u751F\u6210\u901F\u5EA6",
        kpiSpeedSub: "\u6BCF\u79D2\u8F93\u51FA Token \xB7 {count} \u6B21\u53EF\u8BA1\u65F6\u8C03\u7528",
        kpiTtft: "\u9996\u5B57\u5EF6\u8FDF\uFF08\u4E2D\u4F4D\u6570\uFF09",
        kpiTtftSub: "P95 {p95} \xB7 \u5E73\u5747 {avg}",
        kpiCache: "\u7F13\u5B58\u547D\u4E2D\u7387",
        kpiCacheSub: "\u7F13\u5B58\u8BFB\u53D6 {read} Token",
        deltaVs: "\u8F83\u4E0A\u4E00\u5468\u671F",
        noPrevious: "\u65E0\u4E0A\u671F\u6570\u636E",
        tokensUnit: "Token",
        requestsLabel: "\u6A21\u578B\u8C03\u7528",
        sessionsLabel: "\u4F1A\u8BDD",
        sessionCountShort: "{n} \u4E2A\u4F1A\u8BDD",
        turnsLabel: "\u8F6E\u6B21",
        toolsLabel: "\u5DE5\u5177\u8C03\u7528",
        toolErrorsLabel: "\u5DE5\u5177\u9519\u8BEF",
        quickStatsLabel: "\u6C47\u603B\u8BA1\u6570",
        trendTitle: "\u7528\u91CF\u8D8B\u52BF",
        trendSubtitle: "\u6309{unit}\u5806\u53E0\u663E\u793A\u6240\u9009\u8303\u56F4\u5185\u7684 Token \u603B\u91CF\u3002",
        hoverHint: "\u60AC\u505C\u67F1\u5F62\uFF0C\u6216\u805A\u7126\u56FE\u8868\u540E\u6309 \u2190 / \u2192 \u67E5\u770B\u660E\u7EC6",
        bucketCalls: "{n} \u6B21\u8C03\u7528",
        unitHour: "\u5C0F\u65F6",
        unitDay: "\u5929",
        unitWeek: "\u5468",
        unitMonth: "\u6708",
        tokenCacheRead: "\u7F13\u5B58\u8BFB\u53D6",
        tokenInput: "\u8F93\u5165",
        tokenOutput: "\u8F93\u51FA",
        tokenCacheWrite: "\u7F13\u5B58\u5199\u5165",
        tokenMix: "Token \u6784\u6210",
        tokenMixHint: "\u6240\u9009\u8303\u56F4\u5185\u5168\u90E8 Token \u7684\u5360\u6BD4\u3002",
        totalTokens: "\u603B Token",
        reasoningNote: "{tokens} \u4E2A\u63A8\u7406 Token \u5DF2\u5305\u542B\u5728\u8F93\u51FA\u4E2D\u3002",
        rangeTotal: "\u8303\u56F4\u5185\u5408\u8BA1",
        modelRank: "\u6A21\u578B\u7528\u91CF",
        modelRankHint: "\u6309 Token \u603B\u91CF\u6392\u5E8F",
        noModels: "\u6682\u65E0\u6A21\u578B\u6570\u636E",
        workspaceRank: "\u5DE5\u4F5C\u533A\u7528\u91CF",
        workspaceRankHint: "\u6309 Token \u603B\u91CF\u6392\u5E8F",
        unknownWorkspace: "\u65E0\u5DE5\u4F5C\u533A",
        unknownModel: "\u672A\u77E5\u6A21\u578B",
        dashboardRankHint: "\u5360\u6240\u9009\u8303\u56F4 Token \u7684\u6BD4\u4F8B",
        percentOfRange: "\u5360 {pct}% Token",
        metricTitle: "\u6307\u6807\u53E3\u5F84\u4E0E\u6570\u636E\u6765\u6E90",
        metricTokensNote: "\u603B Token = \u672A\u7F13\u5B58\u8F93\u5165 + \u7F13\u5B58\u8BFB\u53D6 + \u7F13\u5B58\u5199\u5165 + \u8F93\u51FA\u3002\u63A8\u7406 Token \u5DF2\u5305\u542B\u5728\u8F93\u51FA\u5185\uFF0C\u4E0D\u518D\u91CD\u590D\u76F8\u52A0\u3002",
        metricSpeedNote: "\u751F\u6210\u901F\u5EA6 = \u8F93\u51FA Token \xF7 \u9996\u5C3E\u6D41\u5F0F\u5206\u5757\u4E4B\u95F4\u7684\u8017\u65F6\u3002\u751F\u6210\u65F6\u95F4\u4E0D\u8DB3 50 \u6BEB\u79D2\u7684\u8C03\u7528\u4E0D\u8BA1\u5165\u5E73\u5747\u901F\u5EA6\u3002",
        metricTtftNote: "\u9996\u5B57\u5EF6\u8FDF = \u4ECE step/start \u5230\u4F1A\u8BDD\u65E5\u5FD7\u4E2D\u7B2C\u4E00\u4E2A\u6D41\u5F0F Token \u7684\u8017\u65F6\u3002",
        metricCacheNote: "\u7F13\u5B58\u547D\u4E2D\u7387 = \u7F13\u5B58\u8BFB\u53D6 Token \xF7 \u5168\u90E8\u63D0\u793A\u8BCD Token\uFF08\u672A\u7F13\u5B58\u8F93\u5165 + \u7F13\u5B58\u8BFB\u53D6 + \u7F13\u5B58\u5199\u5165\uFF09\u3002",
        metricResponseNote: "\u6A21\u578B\u54CD\u5E94\u8017\u65F6 = step/start \u2192 \u6700\u7EC8 assistant/message\uFF0C\u53EA\u8861\u91CF\u6A21\u578B\u8C03\u7528\uFF0C\u4E0D\u542B\u54CD\u5E94\u4E4B\u540E\u7684\u5DE5\u5177\u6267\u884C\u65F6\u95F4\u3002",
        metricRangeNote: "7 \u5929\u548C 30 \u5929\u6309\u672C\u5730\u81EA\u7136\u65E5\u8BA1\u7B97\u5E76\u5305\u542B\u4ECA\u5929\uFF1B24 \u5C0F\u65F6\u4E3A\u6EDA\u52A8\u7A97\u53E3\u3002\u4EC5\u7EDF\u8BA1\u4F1A\u8BDD\u81EA\u8EAB\u5199\u5165\u7684\u4E8B\u4EF6\uFF0C\u4E0D\u542B fork \u7EE7\u627F\u7684\u5386\u53F2\u3002",
        metricPrivacyNote: "\u6570\u636E\u6765\u81EA DSH \u7684\u672C\u5730\u4F1A\u8BDD\u67E5\u8BE2\u670D\u52A1\u3002\u9762\u677F\u53EA\u8BFB\u3001\u4E0D\u5411\u5916\u53D1\u9001\u8BF7\u6C42\uFF0C\u4EC5\u5728\u8FDB\u7A0B\u5185\u5B58\u4E2D\u7F13\u5B58\u6D3E\u751F\u7EDF\u8BA1\u3002",
        metricLimitNote: "\u9762\u677F\u4E0D\u4F30\u7B97\u8D39\u7528\uFF0C\u4E5F\u4E0D\u5C55\u793A\u8BA2\u9605\u914D\u989D\u6C60\uFF1ADSH \u6CA1\u6709\u7EDF\u4E00\u7684\u672C\u5730\u914D\u989D\u63A5\u53E3\uFF0C\u56E0\u6B64\u8FD9\u91CC\u4E0D\u7F16\u9020\u8FD9\u7C7B\u6570\u5B57\u3002",
        sessionSearchPlaceholder: "\u641C\u7D22\u6807\u9898\u3001\u5DE5\u4F5C\u533A\u3001\u6A21\u578B\u6216 ID",
        sessionSearchLabel: "\u641C\u7D22\u4F1A\u8BDD",
        sessionSortLabel: "\u4F1A\u8BDD\u6392\u5E8F",
        sessionSortRecent: "\u6700\u8FD1\u6D3B\u52A8",
        sessionSortTokens: "Token \u6700\u591A",
        sessionSortRequests: "\u8C03\u7528\u6700\u591A",
        sessionSortContext: "\u4E0A\u4E0B\u6587\u5360\u7528\u6700\u9AD8",
        sessionsInRange: "\u8303\u56F4\u5185 {count} \u4E2A\u4F1A\u8BDD",
        liveTag: "\u5185\u5B58\u4E2D",
        liveTagHint: "\u8BE5\u4F1A\u8BDD\u5F53\u524D\u8F7D\u5165\u5728 DSH \u5185\u5B58\u4E2D\uFF0C\u4E0D\u4EE3\u8868\u6B63\u5728\u6267\u884C\u3002",
        originSubagent: "\u5B50\u4EE3\u7406",
        originSide: "\u65C1\u652F\u4F1A\u8BDD",
        originRewind: "\u56DE\u9000",
        contextLabel: "\u4E0A\u4E0B\u6587",
        contextGaugeLabel: "\u6700\u8FD1\u4E00\u6B21\u8BF7\u6C42\u7684\u4E0A\u4E0B\u6587\u5360\u7528",
        contextEmpty: "\u6682\u65E0\u4E0A\u4E0B\u6587\u6570\u636E",
        contextUnknownWindow: "\u5DF2\u7528 {used} \xB7 \u672A\u62A5\u544A\u7A97\u53E3\u5927\u5C0F",
        sessionRequests: "\u6A21\u578B\u8C03\u7528",
        sessionAvgTps: "\u5E73\u5747\u901F\u5EA6",
        sessionTtft: "\u9996\u5B57\u4E2D\u4F4D\u6570",
        sessionCache: "\u7F13\u5B58\u547D\u4E2D",
        sessionTools: "\u5DE5\u5177\u8C03\u7528",
        sessionToolErrors: "\u5DE5\u5177\u9519\u8BEF",
        sessionTurns: "\u8F6E\u6B21",
        openSession: "\u6253\u5F00\u4F1A\u8BDD",
        viewCalls: "\u67E5\u770B\u8C03\u7528\u660E\u7EC6",
        sessionIdLabel: "\u4F1A\u8BDD ID",
        expandSession: "\u5C55\u5F00\u4F1A\u8BDD\u8BE6\u60C5",
        collapseSession: "\u6536\u8D77\u4F1A\u8BDD\u8BE6\u60C5",
        openSessionFailed: "\u65E0\u6CD5\u4ECE\u5F53\u524D\u4F1A\u8BDD\u76EE\u5F55\u6253\u5F00\u8FD9\u4E2A\u4F1A\u8BDD\u3002",
        sessionCatalogPending: "\u4F1A\u8BDD\u5217\u8868\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002",
        sessionNotListed: "\u8FD9\u4E2A\u4F1A\u8BDD\u8FD8\u6CA1\u6709\u51FA\u73B0\u5728\u4FA7\u680F\u4F1A\u8BDD\u5217\u8868\u4E2D\u3002",
        noSessionsMatch: "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u4F1A\u8BDD\u3002",
        callsTitle: "\u8C03\u7528\u660E\u7EC6",
        callsCount: "\u8303\u56F4\u5185\u5171 {total} \u6B21\u8C03\u7528",
        filterSession: "\u4F1A\u8BDD",
        allSessions: "\u5168\u90E8\u4F1A\u8BDD",
        filterModel: "\u6A21\u578B",
        allModels: "\u5168\u90E8\u6A21\u578B",
        sortCallsLabel: "\u8C03\u7528\u6392\u5E8F",
        sortTime: "\u6700\u65B0\u4F18\u5148",
        sortTokens: "Token \u6700\u591A",
        sortTps: "\u901F\u5EA6\u6700\u5FEB",
        sortTtft: "\u9996\u5B57\u6700\u6162",
        sortLatency: "\u54CD\u5E94\u6700\u6162",
        callTime: "\u65F6\u95F4",
        callSession: "\u4F1A\u8BDD",
        callModel: "\u6A21\u578B",
        callTokens: "Token",
        callTtft: "\u9996\u5B57",
        callTps: "\u901F\u5EA6",
        callLatency: "\u6A21\u578B\u54CD\u5E94\u8017\u65F6",
        callTools: "\u5DE5\u5177",
        callTokenDetail: "\u8F93\u5165 {input} \xB7 \u7F13\u5B58 {cache} \xB7 \u8F93\u51FA {output}",
        callTokenDetailWithWrite: "\u8F93\u5165 {input} \xB7 \u7F13\u5B58 {cache} \xB7 \u8F93\u51FA {output} \xB7 \u5199\u5165 {write}",
        callToolCount: "{count} \u4E2A\u5DE5\u5177",
        callToolErrors: "{count} \u4E2A\u5DE5\u5177 \xB7 \u5931\u8D25 {errors}",
        noToolCalls: "\u65E0",
        callInterrupted: "\u5DF2\u4E2D\u65AD",
        callUsageMissing: "\u672A\u8BB0\u5F55\u7528\u91CF",
        callStep: "\u7B2C {turn} \u8F6E \xB7 \u7B2C {step} \u6B65",
        callSpeedHint: "\u751F\u6210\u65F6\u95F4\u4E0D\u8DB3 50 \u6BEB\u79D2\u65F6\u4E0D\u8BA1\u7B97\u901F\u5EA6\u3002",
        countersHint: "\u8BA1\u6570\u53E3\u5F84\uFF1A\u6A21\u578B\u8C03\u7528 = \u4E00\u6B21\u6700\u7EC8\u6A21\u578B\u54CD\u5E94\uFF1B\u8F6E\u6B21 = \u540C\u4E00\u4F1A\u8BDD\u4E2D\u53BB\u91CD\u540E\u7684 turn \u7F16\u53F7\uFF0C\u4E00\u8F6E\u53EF\u4EE5\u5305\u542B\u591A\u6B21\u8C03\u7528\u3002",
        callsMetricHint: "\u53E3\u5F84\uFF1A\u9996\u5B57 = step/start \u2192 \u9996\u4E2A\u6D41\u5F0F Token\uFF1B\u6A21\u578B\u54CD\u5E94\u8017\u65F6 = step/start \u2192 \u6700\u7EC8\u6A21\u578B\u54CD\u5E94\uFF08\u4E0D\u542B\u4E4B\u540E\u7684\u5DE5\u5177\u6267\u884C\uFF09\u3002",
        pageStatus: "\u7B2C {from}\u2013{to} \u6761\uFF0C\u5171 {total} \u6761",
        prevPage: "\u4E0A\u4E00\u9875",
        nextPage: "\u4E0B\u4E00\u9875",
        clearFilters: "\u6E05\u9664\u7B5B\u9009",
        loadingCalls: "\u6B63\u5728\u52A0\u8F7D\u8C03\u7528\u8BB0\u5F55\u2026",
        callsLoadError: "\u65E0\u6CD5\u52A0\u8F7D\u8C03\u7528\u660E\u7EC6\u3002",
        resultsCount: "{count} \u6761\u7ED3\u679C",
        sessionsTabHint: "\u6807\u9898\u3001\u7528\u91CF\u4E0E\u4E0A\u4E0B\u6587\u5747\u8BFB\u53D6\u81EA\u5404\u4F1A\u8BDD\u81EA\u8EAB\u65E5\u5FD7\u3002\u5C55\u5F00\u4F1A\u8BDD\u53EF\u4EE5\u67E5\u770B\u8BE6\u60C5\u3002",
        sessionNoActivity: "\u6682\u65E0\u6D3B\u52A8\u8BB0\u5F55",
        untitledSession: "\u672A\u547D\u540D\u4F1A\u8BDD",
        totalLabel: "\u5408\u8BA1"
      };
      
      // src/client.jsx
      var { useCallback, useContext, useEffect, useId, useMemo, useState } = React;
      var NS = "dshUsageMonitor";
      var PANEL_ID = "dsh-usage-monitor";
      var API_BASE = "/dsh-usage-monitor/api";
      var PAGE_SIZE = 25;
      var RANGES = ["24h", "7d", "30d", "all"];
      var RANGE_KEYS = { "24h": "range24h", "7d": "range7d", "30d": "range30d", all: "rangeAll" };
      var SORTS = ["time", "tokens", "tps", "ttft", "latency"];
      var SORT_KEYS = { time: "sortTime", tokens: "sortTokens", tps: "sortTps", ttft: "sortTtft", latency: "sortLatency" };
      var UNIT_KEYS = { hour: "unitHour", day: "unitDay", week: "unitWeek", month: "unitMonth" };
      var TOKEN_ITEMS = [
        { key: "cacheRead", label: "tokenCacheRead", className: "du-swatch--cacheRead" },
        { key: "input", label: "tokenInput", className: "du-swatch--input" },
        { key: "output", label: "tokenOutput", className: "du-swatch--output" },
        { key: "cacheWrite", label: "tokenCacheWrite", className: "du-swatch--cacheWrite" }
      ];
      var I18nContext = React.createContext(null);
      function useT() {
        return useContext(I18nContext) || ((key) => key);
      }
      function Icon({ name, size = 18, strokeWidth = 1.8, className }) {
        const common = {
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true",
          className
        };
        switch (name) {
          case "tokens":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("ellipse", { cx: "12", cy: "5.5", rx: "6.5", ry: "2.8" }), /* @__PURE__ */ React.createElement("path", { d: "M5.5 5.5v5c0 1.55 2.9 2.8 6.5 2.8s6.5-1.25 6.5-2.8v-5" }), /* @__PURE__ */ React.createElement("path", { d: "M5.5 10.5v5c0 1.55 2.9 2.8 6.5 2.8s6.5-1.25 6.5-2.8v-5" }), /* @__PURE__ */ React.createElement("path", { d: "M5.5 15.5v2.7c0 1.55 2.9 2.8 6.5 2.8s6.5-1.25 6.5-2.8v-2.7" }));
          case "speed":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M13 2.5 4.8 13.6h6.4L10 21.5l8.6-11.7h-6.4L13 2.5z" }));
          case "clock":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8.5" }), /* @__PURE__ */ React.createElement("path", { d: "M12 7.2v5.2l3.4 2" }), /* @__PURE__ */ React.createElement("path", { d: "M9 2.8h6" }));
          case "cache":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8.2" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "3.1" }), /* @__PURE__ */ React.createElement("path", { d: "M12 3.8v2.6M12 17.6v2.6M3.8 12h2.6M17.6 12h2.6" }));
          case "refresh":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M20 11a8 8 0 0 0-14.6-3.5L4 9.3" }), /* @__PURE__ */ React.createElement("path", { d: "M4 4.5v4.8h4.8" }), /* @__PURE__ */ React.createElement("path", { d: "M4 13a8 8 0 0 0 14.6 3.5L20 14.7" }), /* @__PURE__ */ React.createElement("path", { d: "M20 19.5v-4.8h-4.8" }));
          case "chart":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M4 19.5h16" }), /* @__PURE__ */ React.createElement("path", { d: "M5.5 16.5v-4M10 16.5V9M14.5 16.5V5.5M19 16.5V8" }));
          case "chat":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M5.2 4.5h13.6a1.7 1.7 0 0 1 1.7 1.7v8.2a1.7 1.7 0 0 1-1.7 1.7H10l-4.5 3.2v-3.2H5.2a1.7 1.7 0 0 1-1.7-1.7V6.2a1.7 1.7 0 0 1 1.7-1.7z" }), /* @__PURE__ */ React.createElement("path", { d: "M7.5 8.5h9M7.5 12h5.5" }));
          case "list":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M8.5 6.5h11M8.5 12h11M8.5 17.5h11" }), /* @__PURE__ */ React.createElement("circle", { cx: "4.5", cy: "6.5", r: "1", fill: "currentColor", stroke: "none" }), /* @__PURE__ */ React.createElement("circle", { cx: "4.5", cy: "12", r: "1", fill: "currentColor", stroke: "none" }), /* @__PURE__ */ React.createElement("circle", { cx: "4.5", cy: "17.5", r: "1", fill: "currentColor", stroke: "none" }));
          case "search":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("circle", { cx: "10.8", cy: "10.8", r: "6.3" }), /* @__PURE__ */ React.createElement("path", { d: "m15.5 15.5 4.2 4.2" }));
          case "info":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8.5" }), /* @__PURE__ */ React.createElement("path", { d: "M12 10.5v5" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "7.6", r: ".9", fill: "currentColor", stroke: "none" }));
          case "alert":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M12 3.8 21 19.5H3L12 3.8z" }), /* @__PURE__ */ React.createElement("path", { d: "M12 9v4.5" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "16.4", r: ".9", fill: "currentColor", stroke: "none" }));
          case "chevron":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "m6.5 9.5 5.5 5.5 5.5-5.5" }));
          case "arrow":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M4.5 12h14.5M13 6l6 6-6 6" }));
          case "folder":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M3.5 7.2a1.8 1.8 0 0 1 1.8-1.8h4l2 2h7.4a1.8 1.8 0 0 1 1.8 1.8v7.6a1.8 1.8 0 0 1-1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8V7.2z" }));
          case "close":
            return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "m6.5 6.5 11 11M17.5 6.5l-11 11" }));
          default:
            return null;
        }
      }
      function PanelIcon({ size = 18 }) {
        return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", style: { display: "block" } }, /* @__PURE__ */ React.createElement("path", { d: "M4.5 19.5v-4.2M9.8 19.5V10M15.1 19.5V6.2M20.4 19.5V3.8", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M4.2 11.2c3-.2 4.8-1.6 6.3-3.5 1.4-1.8 3.2-3 5.2-3.1", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", opacity: ".55" }), /* @__PURE__ */ React.createElement("circle", { cx: "16.7", cy: "4.3", r: "1.1", fill: "currentColor" }));
      }
      function localeTag(lang) {
        return lang === "zh" ? "zh-CN" : "en-US";
      }
      function trimZeros(value) {
        return value.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
      }
      function formatInteger(value, lang) {
        if (value === null || value === void 0 || !Number.isFinite(Number(value))) return "\u2014";
        return new Intl.NumberFormat(localeTag(lang), { maximumFractionDigits: 0 }).format(Math.round(Number(value)));
      }
      function formatCompact(value, lang) {
        if (value === null || value === void 0 || !Number.isFinite(Number(value))) return "\u2014";
        const number = Number(value);
        if (number === 0) return "0";
        const sign = number < 0 ? "-" : "";
        const abs = Math.abs(number);
        if (lang === "zh") {
          if (abs >= 1e8) return sign + trimZeros((abs / 1e8).toFixed(abs >= 1e10 ? 1 : 2)) + "\u4EBF";
          if (abs >= 1e7) return sign + formatInteger(Math.round(abs / 1e4), lang) + "\u4E07";
          if (abs >= 1e4) return sign + trimZeros((abs / 1e4).toFixed(abs >= 1e6 ? 1 : 2)) + "\u4E07";
          return sign + formatInteger(abs, lang);
        }
        if (abs >= 1e9) return sign + trimZeros((abs / 1e9).toFixed(2)) + "B";
        if (abs >= 1e6) return sign + trimZeros((abs / 1e6).toFixed(1)) + "M";
        if (abs >= 1e3) return sign + trimZeros((abs / 1e3).toFixed(abs >= 1e5 ? 0 : 1)) + "K";
        return sign + formatInteger(abs, lang);
      }
      function formatPct(ratio, digits = 1) {
        if (ratio === null || ratio === void 0 || !Number.isFinite(Number(ratio))) return "\u2014";
        return `${(Number(ratio) * 100).toFixed(digits)}%`;
      }
      function formatMs(ms) {
        if (ms === null || ms === void 0 || !Number.isFinite(Number(ms))) return "\u2014";
        const value = Math.max(0, Number(ms));
        if (value < 1e3) return `${Math.round(value)} ms`;
        if (value < 1e4) return `${(value / 1e3).toFixed(2)} s`;
        return `${(value / 1e3).toFixed(1)} s`;
      }
      function formatTpsNumber(tps, lang) {
        if (tps === null || tps === void 0 || !Number.isFinite(Number(tps))) return "\u2014";
        const value = Number(tps);
        if (value >= 100) return formatInteger(value, lang);
        if (value >= 10) return value.toFixed(1);
        return value.toFixed(2);
      }
      function shortId(id) {
        return String(id || "").replace(/^session-/, "").slice(0, 8);
      }
      function truncate(text, max = 44) {
        const value = String(text ?? "");
        return value.length > max ? `${value.slice(0, max - 1)}\u2026` : value;
      }
      function formatClock(timestamp, lang) {
        const date = new Date(timestamp);
        if (!Number.isFinite(date.getTime())) return "\u2014";
        return new Intl.DateTimeFormat(localeTag(lang), { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(date);
      }
      function formatListingTime(timestamp, lang) {
        if (!timestamp) return "\u2014";
        const date = new Date(timestamp);
        if (!Number.isFinite(date.getTime())) return "\u2014";
        const sameYear = date.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear();
        return new Intl.DateTimeFormat(localeTag(lang), {
          ...sameYear ? {} : { year: "numeric" },
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(date);
      }
      function formatCallTime(timestamp, lang) {
        const date = new Date(timestamp);
        if (!Number.isFinite(date.getTime())) return { date: "\u2014", time: "\u2014" };
        const sameYear = date.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear();
        return {
          date: new Intl.DateTimeFormat(localeTag(lang), { ...sameYear ? {} : { year: "numeric" }, month: "short", day: "numeric" }).format(date),
          time: new Intl.DateTimeFormat(localeTag(lang), { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(date)
        };
      }
      function formatBucketLabel(timestamp, unit, lang) {
        const date = new Date(timestamp);
        if (unit === "hour") {
          return new Intl.DateTimeFormat(localeTag(lang), { hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
        }
        if (unit === "month") {
          return new Intl.DateTimeFormat(localeTag(lang), { year: "numeric", month: "short" }).format(date);
        }
        return new Intl.DateTimeFormat(localeTag(lang), { month: "numeric", day: "numeric" }).format(date);
      }
      function formatBucketLong(timestamp, unit, lang) {
        const date = new Date(timestamp);
        if (unit === "hour") {
          return new Intl.DateTimeFormat(localeTag(lang), { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
        }
        if (unit === "month") return new Intl.DateTimeFormat(localeTag(lang), { year: "numeric", month: "long" }).format(date);
        return new Intl.DateTimeFormat(localeTag(lang), { month: "short", day: "numeric" }).format(date);
      }
      function niceMax(value) {
        if (!(value > 0)) return 1;
        const power = 10 ** Math.floor(Math.log10(value));
        const fraction = value / power;
        const steps = [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
        return (steps.find((step) => fraction <= step + 1e-9) || 10) * power;
      }
      function contextLevel(ratio) {
        if (ratio === null || ratio === void 0) return "normal";
        if (ratio >= 0.85) return "high";
        if (ratio >= 0.7) return "warn";
        return "normal";
      }
      function contextFillClass(level) {
        return level === "high" ? "du-context-fill--high" : level === "warn" ? "du-context-fill--warn" : void 0;
      }
      function originKey(origin) {
        if (origin === "subagent") return "originSubagent";
        if (origin === "side") return "originSide";
        if (origin === "rewind") return "originRewind";
        return null;
      }
      function errorText(error) {
        if (!error) return "";
        return error.message || String(error);
      }
      function makeOpenError(message, code) {
        const error = new Error(message);
        error.code = code;
        return error;
      }
      async function openSessionFromCatalog(ctx, id) {
        if (!ctx.sessions || !ctx.uiWorkspace) throw makeOpenError("Session navigation is unavailable", "failed");
        let snapshot = ctx.sessions.list?.getSnapshot?.();
        if (!snapshot || snapshot.phase !== "ready" || !snapshot.byId?.[id]) {
          await ctx.sessions.refresh();
          snapshot = ctx.sessions.list?.getSnapshot?.();
        }
        if (!snapshot || snapshot.phase !== "ready") throw makeOpenError("Session catalog is not ready", "pending");
        if (!snapshot.byId?.[id]) throw makeOpenError("Session is not listed", "not-listed");
        ctx.uiWorkspace.openSession(id);
      }
      function useSnapshot() {
        const [nonce, setNonce] = useState(0);
        const [state, setState] = useState({ data: null, error: null, loading: true, refreshing: false });
        useEffect(() => {
          let active = true;
          let timer = null;
          let controller = null;
          let delayMs = 15e3;
          const arm = (delay = delayMs) => {
            clearTimeout(timer);
            timer = setTimeout(() => {
              if (document.hidden) {
                arm(Math.max(delay, 3e4));
                return;
              }
              void run();
            }, delay);
          };
          async function run() {
            if (!active) return;
            if (controller) controller.abort();
            const own = new AbortController();
            controller = own;
            setState((previous) => ({
              ...previous,
              loading: previous.data === null,
              refreshing: previous.data !== null,
              error: null
            }));
            try {
              const response = await fetch(`${API_BASE}/snapshot`, {
                signal: own.signal,
                cache: "no-store",
                credentials: "same-origin",
                headers: { Accept: "application/json" }
              });
              if (!response.ok) {
                let detail = "";
                try {
                  const body = await response.json();
                  detail = typeof body?.error === "string" ? body.error : body?.error?.message || "";
                } catch {
                }
                throw new Error(detail || `HTTP ${response.status}`);
              }
              const data = await response.json();
              if (!active || own.signal.aborted) return;
              const seconds = Math.max(5, Math.min(300, Math.round(Number(data.refreshSeconds) || 15)));
              delayMs = seconds * 1e3;
              setState({ data, error: null, loading: false, refreshing: false });
            } catch (error) {
              if (!active || error?.name === "AbortError") return;
              setState((previous) => ({
                ...previous,
                loading: false,
                refreshing: false,
                error: { message: errorText(error) }
              }));
            } finally {
              if (active && controller === own) arm();
            }
          }
          const onVisibility = () => {
            if (!document.hidden) {
              clearTimeout(timer);
              void run();
            }
          };
          void run();
          document.addEventListener("visibilitychange", onVisibility);
          return () => {
            active = false;
            clearTimeout(timer);
            if (controller) controller.abort();
            document.removeEventListener("visibilitychange", onVisibility);
          };
        }, [nonce]);
        const refresh = useCallback(() => setNonce((n) => n + 1), []);
        return { ...state, refresh };
      }
      function useCalls(queryKey, queryString, generatedAt) {
        const [retryNonce, setRetryNonce] = useState(0);
        const [state, setState] = useState({ key: null, items: null, total: 0, offset: 0, limit: PAGE_SIZE, loading: true, error: null });
        useEffect(() => {
          const controller = new AbortController();
          let active = true;
          setState((previous) => previous.key === queryKey ? { ...previous, loading: true, error: null } : { key: queryKey, items: null, total: 0, offset: 0, limit: PAGE_SIZE, loading: true, error: null });
          (async () => {
            try {
              const response = await fetch(`${API_BASE}/calls?${queryString}`, {
                signal: controller.signal,
                cache: "no-store",
                credentials: "same-origin",
                headers: { Accept: "application/json" }
              });
              if (!response.ok) {
                let detail = "";
                try {
                  const body = await response.json();
                  detail = typeof body?.error === "string" ? body.error : body?.error?.message || "";
                } catch {
                }
                throw new Error(detail || `HTTP ${response.status}`);
              }
              const data = await response.json();
              if (!active) return;
              setState({
                key: queryKey,
                items: data.items,
                total: data.total,
                offset: data.offset,
                limit: data.limit,
                loading: false,
                error: null
              });
            } catch (error) {
              if (!active || error?.name === "AbortError") return;
              setState((previous) => ({ ...previous, key: queryKey, loading: false, error: errorText(error) }));
            }
          })();
          return () => {
            active = false;
            controller.abort();
          };
        }, [queryKey, queryString, generatedAt, retryNonce]);
        const retry = useCallback(() => setRetryNonce((value) => value + 1), []);
        return { ...state, retry };
      }
      function DeltaBadge({ delta, goodWhen, suffix = "%", digits = 1 }) {
        const t = useT();
        if (delta === null || delta === void 0 || !Number.isFinite(delta)) return null;
        const rounded = Math.abs(delta) < 0.05 ? 0 : delta;
        let tone = "neutral";
        if (Math.abs(rounded) >= 0.05 && goodWhen) {
          const favorable = goodWhen === "up" ? rounded > 0 : rounded < 0;
          tone = favorable ? "good" : "bad";
        }
        const sign = rounded > 0 ? "+" : rounded < 0 ? "\u2212" : "";
        const text = `${sign}${Math.abs(rounded).toFixed(digits)}${suffix}`;
        return /* @__PURE__ */ React.createElement("span", { className: "du-delta", "data-tone": tone, title: t("deltaVs") }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, rounded > 0 ? "\u25B2" : rounded < 0 ? "\u25BC" : "\u2022"), /* @__PURE__ */ React.createElement("span", null, text), /* @__PURE__ */ React.createElement("span", { className: "du-delta-label" }, t("deltaVs")));
      }
      function EmptyState({ title, hint, icon = "chart", action }) {
        return /* @__PURE__ */ React.createElement("div", { className: "du-empty", role: "status" }, /* @__PURE__ */ React.createElement("span", { className: "du-empty-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: icon, size: 21 })), /* @__PURE__ */ React.createElement("h2", null, title), hint ? /* @__PURE__ */ React.createElement("p", null, hint) : null, action || null);
      }
      function LoadingView() {
        const t = useT();
        return /* @__PURE__ */ React.createElement("div", { className: "du-loading", "aria-busy": "true", "aria-live": "polite" }, /* @__PURE__ */ React.createElement("div", { className: "du-loading-copy" }, /* @__PURE__ */ React.createElement("span", { className: "du-spinner", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("span", null, t("loading"))), /* @__PURE__ */ React.createElement("p", { className: "du-note-text" }, t("loadingHint")), /* @__PURE__ */ React.createElement("div", { className: "du-skeleton-grid", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("div", { className: "du-skeleton" }), /* @__PURE__ */ React.createElement("div", { className: "du-skeleton" }), /* @__PURE__ */ React.createElement("div", { className: "du-skeleton" }), /* @__PURE__ */ React.createElement("div", { className: "du-skeleton" })), /* @__PURE__ */ React.createElement("div", { className: "du-skeleton-row", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("div", { className: "du-skeleton du-skeleton--wide" }), /* @__PURE__ */ React.createElement("div", { className: "du-skeleton du-skeleton--side" })), /* @__PURE__ */ React.createElement("div", { className: "du-skeleton-row", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("div", { className: "du-skeleton du-skeleton--rank" }), /* @__PURE__ */ React.createElement("div", { className: "du-skeleton du-skeleton--rank" })));
      }
      function ErrorView({ message, onRetry }) {
        const t = useT();
        return /* @__PURE__ */ React.createElement("div", { className: "du-empty", role: "alert" }, /* @__PURE__ */ React.createElement("span", { className: "du-empty-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "alert", size: 21 })), /* @__PURE__ */ React.createElement("h2", null, t("loadError")), /* @__PURE__ */ React.createElement("p", null, message || t("loadError")), /* @__PURE__ */ React.createElement("button", { type: "button", className: "du-btn du-btn--secondary", onClick: onRetry }, /* @__PURE__ */ React.createElement("span", { className: "du-btn-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 14 })), t("retry")));
      }
      function ScanWarning({ failures }) {
        const t = useT();
        if (!failures?.length) return null;
        return /* @__PURE__ */ React.createElement("div", { className: "du-banner du-banner--warn", role: "status" }, /* @__PURE__ */ React.createElement("span", { className: "du-banner-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "alert", size: 15 })), /* @__PURE__ */ React.createElement("span", { className: "du-banner-text" }, t("scanWarning", { count: failures.length })));
      }
      function QuickStats({ summary }) {
        const t = useT();
        const lang = t("localeName");
        const items = [
          { label: t("requestsLabel"), value: formatInteger(summary.requests, lang) },
          { label: t("sessionsLabel"), value: formatInteger(summary.sessions, lang) },
          { label: t("turnsLabel"), value: formatInteger(summary.turns, lang) },
          { label: t("toolsLabel"), value: formatInteger(summary.toolCalls, lang) },
          { label: t("toolErrorsLabel"), value: formatInteger(summary.toolErrors, lang), error: summary.toolErrors > 0 }
        ];
        return /* @__PURE__ */ React.createElement("div", { className: "du-quickstats", role: "group", "aria-label": t("quickStatsLabel") }, items.map((item) => /* @__PURE__ */ React.createElement("span", { key: item.label, className: `du-stat-pill${item.error ? " du-stat-pill--error" : ""}` }, item.label, " ", /* @__PURE__ */ React.createElement("strong", null, item.value))));
      }
      function KpiCard({ tone, icon, label, value, unit, sub, delta, goodWhen, hint, valueTitle, deltaSuffix }) {
        return /* @__PURE__ */ React.createElement("article", { className: `du-kpi du-kpi--${tone}` }, /* @__PURE__ */ React.createElement("div", { className: "du-kpi-head" }, /* @__PURE__ */ React.createElement("span", { className: "du-kpi-label", title: hint }, label), /* @__PURE__ */ React.createElement("span", { className: "du-kpi-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: icon, size: 16 }))), /* @__PURE__ */ React.createElement("div", { className: "du-kpi-value", title: valueTitle || hint }, /* @__PURE__ */ React.createElement("span", null, value), unit ? /* @__PURE__ */ React.createElement("span", { className: "du-kpi-unit" }, unit) : null), /* @__PURE__ */ React.createElement("div", { className: "du-kpi-foot" }, /* @__PURE__ */ React.createElement("span", { className: "du-kpi-sub" }, sub), /* @__PURE__ */ React.createElement(DeltaBadge, { delta, goodWhen, suffix: deltaSuffix || "%" })));
      }
      function UsageTrend({ data }) {
        const t = useT();
        const lang = t("localeName");
        const [hover, setHover] = useState(-1);
        useEffect(() => setHover(-1), [data.id]);
        const { series, summary, seriesUnit } = data;
        const total = summary.tokens.total;
        const yMax = niceMax(Math.max(1, ...series.map((point) => point.tokens.total)));
        const hovered = hover >= 0 && hover < series.length ? series[hover] : null;
        const width = 760;
        const height = 248;
        const pad = { top: 13, right: 11, bottom: 27, left: 48 };
        const plotWidth = width - pad.left - pad.right;
        const plotHeight = height - pad.top - pad.bottom;
        const slot = plotWidth / series.length;
        const barWidth = Math.max(3, Math.min(24, slot * 0.54));
        const bottom = pad.top + plotHeight;
        const ticks = [0, 0.25, 0.5, 0.75, 1];
        const labelStep = Math.max(1, Math.ceil(series.length / (series.length <= 7 ? series.length : 7)));
        const segments = [
          ["cacheRead", "du-bar-cache"],
          ["input", "du-bar-input"],
          ["output", "du-bar-output"],
          ["cacheWrite", "du-bar-write"]
        ];
        const unitLabel = t(UNIT_KEYS[seriesUnit] || "unitDay");
        const ariaLabel = `${t("trendTitle")}: ${formatCompact(total, lang)} ${t("tokensUnit")}`;
        return /* @__PURE__ */ React.createElement("section", { className: "du-card", "aria-label": t("trendTitle") }, /* @__PURE__ */ React.createElement("div", { className: "du-card-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "du-card-title" }, t("trendTitle")), /* @__PURE__ */ React.createElement("p", { className: "du-card-sub" }, t("trendSubtitle", { unit: unitLabel })))), /* @__PURE__ */ React.createElement("div", { className: "du-chart-block" }, /* @__PURE__ */ React.createElement("div", { className: "du-chart-meta" }, /* @__PURE__ */ React.createElement("div", { className: "du-chart-meta-main", "aria-live": "polite", "aria-atomic": "true" }, hovered ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "du-chart-caption" }, formatBucketLong(hovered.start, seriesUnit, lang)), /* @__PURE__ */ React.createElement("span", null, formatCompact(hovered.tokens.total, lang), " ", t("tokensUnit")), /* @__PURE__ */ React.createElement("span", { className: "du-chart-caption" }, "\xB7 ", t("bucketCalls", { n: formatInteger(hovered.requests, lang) }))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "du-chart-caption" }, t("rangeTotal")), /* @__PURE__ */ React.createElement("span", null, formatCompact(total, lang), " ", t("tokensUnit")))), /* @__PURE__ */ React.createElement("span", { className: "du-chart-hint" }, t("hoverHint"))), /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "du-chart-plot",
            tabIndex: 0,
            role: "group",
            "aria-label": `${ariaLabel}. ${t("hoverHint")}`,
            onKeyDown: (event) => {
              if (event.key === "Escape") {
                setHover(-1);
                return;
              }
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key) || series.length === 0) return;
              event.preventDefault();
              if (event.key === "Home") setHover(0);
              else if (event.key === "End") setHover(series.length - 1);
              else if (event.key === "ArrowLeft") setHover(Math.max(0, hover < 0 ? series.length - 1 : hover - 1));
              else setHover(Math.min(series.length - 1, hover < 0 ? 0 : hover + 1));
            },
            onBlur: (event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setHover(-1);
            }
          },
          /* @__PURE__ */ React.createElement(
            "svg",
            {
              className: "du-trend-svg",
              viewBox: `0 0 ${width} ${height}`,
              "aria-hidden": "true",
              "data-hover": hovered ? "true" : "false",
              onPointerLeave: (event) => {
                if (!event.currentTarget.parentElement?.contains(document.activeElement)) setHover(-1);
              }
            },
            ticks.map((fraction) => {
              const y = pad.top + plotHeight * (1 - fraction);
              return /* @__PURE__ */ React.createElement("g", { key: fraction, "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("line", { x1: pad.left, x2: width - pad.right, y1: y, y2: y, className: `du-grid-line${fraction === 0 ? " du-grid-line--base" : ""}` }), /* @__PURE__ */ React.createElement("text", { x: pad.left - 9, y: y + 3.5, textAnchor: "end", className: "du-axis-text" }, formatCompact(yMax * fraction, lang)));
            }),
            series.map((point, index) => {
              const slotX = pad.left + slot * index;
              const x = slotX + (slot - barWidth) / 2;
              let accumulated = 0;
              return /* @__PURE__ */ React.createElement("g", { key: point.start, className: "du-bar-group", "data-active": hover === index ? "true" : void 0, "aria-hidden": "true" }, segments.map(([key, className]) => {
                const value = point.tokens[key];
                if (!value) return null;
                const barHeight = value / yMax * plotHeight;
                const y = bottom - accumulated - barHeight;
                accumulated += barHeight;
                return /* @__PURE__ */ React.createElement("rect", { key, x, y, width: barWidth, height: Math.max(0, barHeight), rx: Math.min(2.5, barWidth / 2), className });
              }));
            }),
            series.map((point, index) => {
              const label = `${formatBucketLong(point.start, seriesUnit, lang)} \xB7 ${formatCompact(point.tokens.total, lang)} ${t("tokensUnit")} \xB7 ${t("bucketCalls", { n: formatInteger(point.requests, lang) })}`;
              return /* @__PURE__ */ React.createElement(
                "rect",
                {
                  key: `hit-${point.start}`,
                  className: "du-bar-hit",
                  x: pad.left + slot * index,
                  y: pad.top,
                  width: slot,
                  height: plotHeight,
                  onPointerEnter: () => setHover(index),
                  onPointerDown: () => setHover(index)
                },
                /* @__PURE__ */ React.createElement("title", null, label)
              );
            }),
            series.map((point, index) => {
              if (index % labelStep !== 0) return null;
              return /* @__PURE__ */ React.createElement("text", { key: `label-${point.start}`, x: pad.left + slot * index + slot / 2, y: height - 7, textAnchor: "middle", className: "du-axis-text", "aria-hidden": "true" }, formatBucketLabel(point.start, seriesUnit, lang));
            })
          )
        ), /* @__PURE__ */ React.createElement("table", { className: "du-sr-only" }, /* @__PURE__ */ React.createElement("caption", null, t("trendTitle")), /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { scope: "col" }, t("callTime")), /* @__PURE__ */ React.createElement("th", { scope: "col" }, t("callTokens")), /* @__PURE__ */ React.createElement("th", { scope: "col" }, t("requestsLabel")))), /* @__PURE__ */ React.createElement("tbody", null, series.map((point) => /* @__PURE__ */ React.createElement("tr", { key: `row-${point.start}` }, /* @__PURE__ */ React.createElement("td", null, formatBucketLong(point.start, seriesUnit, lang)), /* @__PURE__ */ React.createElement("td", null, formatInteger(point.tokens.total, lang)), /* @__PURE__ */ React.createElement("td", null, formatInteger(point.requests, lang)))))), /* @__PURE__ */ React.createElement("div", { className: "du-chart-legend", "aria-label": t("tokenMix") }, TOKEN_ITEMS.map((item) => /* @__PURE__ */ React.createElement("span", { key: item.key, className: "du-legend-item" }, /* @__PURE__ */ React.createElement("span", { className: `du-swatch ${item.className}` }), t(item.label))))));
      }
      function TokenMixCard({ data }) {
        const t = useT();
        const lang = t("localeName");
        const tokens = data.summary.tokens;
        const total = tokens.total;
        const radius = 46;
        const circumference = 2 * Math.PI * radius;
        const nonZero = TOKEN_ITEMS.filter((item) => tokens[item.key] > 0).length;
        let offset = 0;
        const segments = TOKEN_ITEMS.map((item) => {
          const raw = total > 0 ? circumference * (tokens[item.key] / total) : 0;
          const visible = nonZero > 1 && raw > 0 ? Math.max(0, raw - 1.6) : raw;
          const segment = { ...item, raw, visible, offset };
          offset += raw;
          return segment;
        });
        const ariaLabel = `${t("tokenMix")}: ${TOKEN_ITEMS.map((item) => `${t(item.label)} ${formatPct(total > 0 ? tokens[item.key] / total : 0)}`).join(", ")}`;
        return /* @__PURE__ */ React.createElement("section", { className: "du-card", "aria-label": t("tokenMix") }, /* @__PURE__ */ React.createElement("div", { className: "du-card-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "du-card-title" }, t("tokenMix")), /* @__PURE__ */ React.createElement("p", { className: "du-card-sub" }, t("tokenMixHint")))), /* @__PURE__ */ React.createElement("div", { className: "du-mix" }, /* @__PURE__ */ React.createElement("div", { className: "du-donut-wrap" }, /* @__PURE__ */ React.createElement("svg", { className: "du-donut", viewBox: "0 0 120 120", role: "img", "aria-label": ariaLabel }, /* @__PURE__ */ React.createElement("title", null, ariaLabel), /* @__PURE__ */ React.createElement("circle", { cx: "60", cy: "60", r: radius, className: "du-donut-track" }), /* @__PURE__ */ React.createElement("g", { transform: "rotate(-90 60 60)" }, segments.filter((segment) => segment.visible > 0).map((segment) => /* @__PURE__ */ React.createElement(
          "circle",
          {
            key: segment.key,
            cx: "60",
            cy: "60",
            r: radius,
            className: `du-donut-seg du-donut-seg--${segment.key}`,
            strokeDasharray: `${segment.visible} ${Math.max(0, circumference - segment.visible)}`,
            strokeDashoffset: -segment.offset
          }
        )))), /* @__PURE__ */ React.createElement("div", { className: "du-donut-center" }, /* @__PURE__ */ React.createElement("span", { className: "du-donut-value" }, formatCompact(total, lang)), /* @__PURE__ */ React.createElement("span", { className: "du-donut-label" }, t("totalTokens")))), /* @__PURE__ */ React.createElement("div", { className: "du-mix-legend" }, TOKEN_ITEMS.map((item) => /* @__PURE__ */ React.createElement("div", { className: "du-mix-row", key: item.key }, /* @__PURE__ */ React.createElement("span", { className: `du-swatch ${item.className}` }), /* @__PURE__ */ React.createElement("span", { className: "du-mix-name" }, t(item.label)), /* @__PURE__ */ React.createElement("span", { className: "du-mix-val" }, formatCompact(tokens[item.key], lang), /* @__PURE__ */ React.createElement("span", { className: "du-mix-share" }, formatPct(total > 0 ? tokens[item.key] / total : 0))))))), tokens.reasoning > 0 ? /* @__PURE__ */ React.createElement("p", { className: "du-note-text" }, t("reasoningNote", { tokens: formatInteger(tokens.reasoning, lang) })) : null);
      }
      function ModelRankCard({ data }) {
        const t = useT();
        const lang = t("localeName");
        const total = data.summary.tokens.total;
        const models = data.models.slice(0, 6);
        return /* @__PURE__ */ React.createElement("section", { className: "du-card", "aria-label": t("modelRank") }, /* @__PURE__ */ React.createElement("div", { className: "du-card-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "du-card-title" }, t("modelRank")), /* @__PURE__ */ React.createElement("p", { className: "du-card-sub" }, t("modelRankHint"))), /* @__PURE__ */ React.createElement("span", { className: "du-card-aside" }, t("dashboardRankHint"))), models.length === 0 ? /* @__PURE__ */ React.createElement("p", { className: "du-note-text" }, t("noModels")) : /* @__PURE__ */ React.createElement("ol", { className: "du-rank-list" }, models.map((item, index) => {
          const share = total > 0 ? item.tokens.total / total : 0;
          const modelName = item.model || t("unknownModel");
          const metaParts = [item.provider || "\u2014", t("bucketCalls", { n: formatInteger(item.requests, lang) })];
          if (Number.isFinite(item.avgTps)) metaParts.push(`${formatTpsNumber(item.avgTps, lang)} tok/s`);
          return /* @__PURE__ */ React.createElement("li", { className: "du-rank-row", key: item.key || index }, /* @__PURE__ */ React.createElement("span", { className: "du-rank-no" }, String(index + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("div", { className: "du-rank-main" }, /* @__PURE__ */ React.createElement("span", { className: "du-rank-name", title: modelName }, modelName), /* @__PURE__ */ React.createElement("span", { className: "du-rank-meta", title: metaParts.join(" \xB7 ") }, metaParts.join(" \xB7 ")), /* @__PURE__ */ React.createElement("div", { className: "du-rank-bar", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", { style: { width: `${Math.max(0, Math.min(100, share * 100))}%` } }))), /* @__PURE__ */ React.createElement("span", { className: "du-rank-value" }, formatCompact(item.tokens.total, lang), /* @__PURE__ */ React.createElement("small", null, formatPct(share))));
        })));
      }
      function WorkspaceRankCard({ data }) {
        const t = useT();
        const lang = t("localeName");
        const total = data.summary.tokens.total;
        const workspaces = data.workspaces.slice(0, 6);
        return /* @__PURE__ */ React.createElement("section", { className: "du-card", "aria-label": t("workspaceRank") }, /* @__PURE__ */ React.createElement("div", { className: "du-card-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "du-card-title" }, t("workspaceRank")), /* @__PURE__ */ React.createElement("p", { className: "du-card-sub" }, t("workspaceRankHint"))), /* @__PURE__ */ React.createElement("span", { className: "du-card-aside" }, t("dashboardRankHint"))), workspaces.length === 0 ? /* @__PURE__ */ React.createElement("p", { className: "du-note-text" }, t("emptySessions")) : /* @__PURE__ */ React.createElement("ol", { className: "du-rank-list" }, workspaces.map((item, index) => {
          const share = total > 0 ? item.tokens.total / total : 0;
          const display = item.cwd || t("unknownWorkspace");
          return /* @__PURE__ */ React.createElement("li", { className: "du-rank-row", key: item.key || index }, /* @__PURE__ */ React.createElement("span", { className: "du-rank-no" }, String(index + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("div", { className: "du-rank-main" }, /* @__PURE__ */ React.createElement("span", { className: "du-rank-name", title: display }, display), /* @__PURE__ */ React.createElement("span", { className: "du-rank-meta" }, t("sessionCountShort", { n: formatInteger(item.sessions, lang) }), " \xB7 ", t("bucketCalls", { n: formatInteger(item.requests, lang) })), /* @__PURE__ */ React.createElement("div", { className: "du-rank-bar du-rank-bar--success", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", { style: { width: `${Math.max(0, Math.min(100, share * 100))}%` } }))), /* @__PURE__ */ React.createElement("span", { className: "du-rank-value" }, formatCompact(item.tokens.total, lang), /* @__PURE__ */ React.createElement("small", null, formatPct(share))));
        })));
      }
      function Overview({ data }) {
        const t = useT();
        const lang = t("localeName");
        const s = data.summary;
        const previous = data.previous;
        if (s.requests === 0) {
          return /* @__PURE__ */ React.createElement(EmptyState, { title: t("noDataTitle"), hint: t("noDataHint"), icon: "chart" });
        }
        const relative = (current, prior) => previous && Number.isFinite(current) && Number.isFinite(prior) && prior > 0 ? (current - prior) / prior * 100 : null;
        const tokensDelta = previous ? relative(s.tokens.total, previous.tokens.total) : null;
        const speedDelta = previous && Number.isFinite(s.avgTps) && Number.isFinite(previous.avgTps) && previous.avgTps > 0 ? (s.avgTps - previous.avgTps) / previous.avgTps * 100 : null;
        const ttftDelta = previous && Number.isFinite(s.ttftP50Ms) && Number.isFinite(previous.ttftP50Ms) && previous.ttftP50Ms > 0 ? (s.ttftP50Ms - previous.ttftP50Ms) / previous.ttftP50Ms * 100 : null;
        const cacheDelta = previous && Number.isFinite(s.cacheHitRate) && Number.isFinite(previous.cacheHitRate) ? (s.cacheHitRate - previous.cacheHitRate) * 100 : null;
        const tokensTitle = `${formatInteger(s.tokens.total, lang)} ${t("tokensUnit")}`;
        const tokensSub = s.tokens.cacheWrite > 0 ? t("kpiTokensSubWithWrite", {
          input: formatCompact(s.tokens.input, lang),
          cache: formatCompact(s.tokens.cacheRead, lang),
          write: formatCompact(s.tokens.cacheWrite, lang),
          output: formatCompact(s.tokens.output, lang)
        }) : t("kpiTokensSub", {
          input: formatCompact(s.tokens.input, lang),
          cache: formatCompact(s.tokens.cacheRead, lang),
          output: formatCompact(s.tokens.output, lang)
        });
        return /* @__PURE__ */ React.createElement("div", { className: "du-overview" }, /* @__PURE__ */ React.createElement("div", { className: "du-kpis" }, /* @__PURE__ */ React.createElement(
          KpiCard,
          {
            tone: "tokens",
            icon: "tokens",
            label: t("kpiTokens"),
            value: formatCompact(s.tokens.total, lang),
            unit: t("tokensUnit"),
            sub: tokensSub,
            delta: tokensDelta,
            goodWhen: null,
            hint: t("metricTokensNote"),
            valueTitle: tokensTitle
          }
        ), /* @__PURE__ */ React.createElement(
          KpiCard,
          {
            tone: "speed",
            icon: "speed",
            label: t("kpiSpeed"),
            value: Number.isFinite(s.avgTps) ? formatTpsNumber(s.avgTps, lang) : "\u2014",
            unit: "tok/s",
            sub: t("kpiSpeedSub", { count: formatInteger(s.timedCalls, lang) }),
            delta: speedDelta,
            goodWhen: "up",
            hint: t("metricSpeedNote")
          }
        ), /* @__PURE__ */ React.createElement(
          KpiCard,
          {
            tone: "ttft",
            icon: "clock",
            label: t("kpiTtft"),
            value: formatMs(s.ttftP50Ms),
            sub: t("kpiTtftSub", { p95: formatMs(s.ttftP95Ms), avg: formatMs(s.avgTtftMs) }),
            delta: ttftDelta,
            goodWhen: "down",
            hint: t("metricTtftNote")
          }
        ), /* @__PURE__ */ React.createElement(
          KpiCard,
          {
            tone: "cache",
            icon: "cache",
            label: t("kpiCache"),
            value: formatPct(s.cacheHitRate),
            sub: t("kpiCacheSub", { read: formatCompact(s.tokens.cacheRead, lang) }),
            delta: cacheDelta,
            goodWhen: "up",
            deltaSuffix: " pp",
            hint: t("metricCacheNote")
          }
        )), /* @__PURE__ */ React.createElement(QuickStats, { summary: s }), /* @__PURE__ */ React.createElement("p", { className: "du-note-text" }, t("countersHint")), /* @__PURE__ */ React.createElement("div", { className: "du-grid-main" }, /* @__PURE__ */ React.createElement(UsageTrend, { data }), /* @__PURE__ */ React.createElement(TokenMixCard, { data })), /* @__PURE__ */ React.createElement("div", { className: "du-grid-bottom" }, /* @__PURE__ */ React.createElement(ModelRankCard, { data }), /* @__PURE__ */ React.createElement(WorkspaceRankCard, { data })));
      }
      function SessionCard({ session, expanded, onToggle, onViewCalls, onOpen, opening, openError }) {
        const t = useT();
        const lang = t("localeName");
        const title = session.title || t("untitledSession");
        const detailId = `du-session-detail-${String(session.id).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
        const context = session.context;
        const ratio = context?.ratio;
        const level = contextLevel(ratio);
        const origin = originKey(session.origin);
        return /* @__PURE__ */ React.createElement("section", { className: "du-session-card" }, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "du-session-toggle",
            "aria-expanded": expanded,
            "aria-controls": detailId,
            "aria-label": `${expanded ? t("collapseSession") : t("expandSession")}: ${title}`,
            onClick: onToggle
          },
          /* @__PURE__ */ React.createElement("span", { className: "du-session-avatar", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement(Icon, { name: "chat", size: 15 })),
          /* @__PURE__ */ React.createElement("span", { className: "du-session-main" }, /* @__PURE__ */ React.createElement("span", { className: "du-session-name" }, /* @__PURE__ */ React.createElement("span", { className: "du-session-title", title }, title), session.live ? /* @__PURE__ */ React.createElement("span", { className: "du-tag du-tag--live", title: t("liveTagHint") }, /* @__PURE__ */ React.createElement("span", { className: "du-tag-dot" }), t("liveTag")) : null, origin ? /* @__PURE__ */ React.createElement("span", { className: "du-tag du-tag--origin" }, t(origin)) : null), /* @__PURE__ */ React.createElement("span", { className: "du-session-meta" }, /* @__PURE__ */ React.createElement("span", { className: "du-meta-item", title: session.cwd || t("unknownWorkspace") }, session.cwd || t("unknownWorkspace")), /* @__PURE__ */ React.createElement("span", { className: "du-meta-sep", "aria-hidden": "true" }, "\xB7"), /* @__PURE__ */ React.createElement("span", { className: "du-meta-item" }, session.lastModel || t("unknownModel")), /* @__PURE__ */ React.createElement("span", { className: "du-meta-sep", "aria-hidden": "true" }, "\xB7"), /* @__PURE__ */ React.createElement("span", { className: "du-meta-item" }, formatListingTime(session.lastActivityAt, lang)))),
          /* @__PURE__ */ React.createElement("span", { className: "du-session-col du-session-col--requests" }, /* @__PURE__ */ React.createElement("span", { className: "du-col-label" }, t("sessionRequests")), /* @__PURE__ */ React.createElement("span", { className: "du-col-value" }, formatInteger(session.requests, lang))),
          /* @__PURE__ */ React.createElement("span", { className: "du-session-col du-session-col--tokens" }, /* @__PURE__ */ React.createElement("span", { className: "du-col-label" }, t("totalTokens")), /* @__PURE__ */ React.createElement("span", { className: "du-col-value" }, formatCompact(session.tokens.total, lang))),
          /* @__PURE__ */ React.createElement("span", { className: "du-session-col du-session-col--context" }, /* @__PURE__ */ React.createElement("span", { className: "du-col-label" }, t("contextLabel")), /* @__PURE__ */ React.createElement("span", { className: "du-context-mini" }, /* @__PURE__ */ React.createElement("span", { className: "du-col-value" }, ratio !== null && ratio !== void 0 ? formatPct(ratio) : context?.used ? formatCompact(context.used, lang) : "\u2014"), /* @__PURE__ */ React.createElement("span", { className: "du-context-mini-bar", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", { className: contextFillClass(level), style: { width: `${ratio ? Math.max(0, Math.min(100, ratio * 100)) : 0}%` } })))),
          /* @__PURE__ */ React.createElement("span", { className: "du-chevron", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement(Icon, { name: "chevron", size: 16 }))
        ), expanded ? /* @__PURE__ */ React.createElement("div", { className: "du-session-detail", id: detailId }, /* @__PURE__ */ React.createElement("div", { className: "du-detail-grid" }, /* @__PURE__ */ React.createElement("div", { className: "du-detail-context" }, /* @__PURE__ */ React.createElement("span", { className: "du-detail-eyebrow" }, t("contextGaugeLabel")), context ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "du-context-headline" }, /* @__PURE__ */ React.createElement("span", { className: "du-context-percent" }, ratio !== null && ratio !== void 0 ? formatPct(ratio) : "\u2014"), /* @__PURE__ */ React.createElement("span", { className: "du-context-used" }, context.window ? `${formatCompact(context.used, lang)} / ${formatCompact(context.window, lang)} ${t("tokensUnit")}` : t("contextUnknownWindow", { used: formatCompact(context.used, lang) }))), context.window ? /* @__PURE__ */ React.createElement("div", { className: "du-context-bar", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", { className: `du-context-bar-fill${contextFillClass(level) ? ` ${contextFillClass(level)}` : ""}`, style: { width: `${ratio ? Math.max(0, Math.min(100, ratio * 100)) : 0}%` } })) : null, context.model ? /* @__PURE__ */ React.createElement("span", { className: "du-note-text" }, context.model) : null) : /* @__PURE__ */ React.createElement("p", { className: "du-note-text" }, t("contextEmpty"))), /* @__PURE__ */ React.createElement("div", { className: "du-detail-stat" }, /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-label" }, t("sessionRequests")), /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-value" }, formatInteger(session.requests, lang))), /* @__PURE__ */ React.createElement("div", { className: "du-detail-stat" }, /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-label" }, t("sessionTurns")), /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-value" }, formatInteger(session.turns, lang))), /* @__PURE__ */ React.createElement("div", { className: "du-detail-stat" }, /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-label" }, t("sessionAvgTps")), /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-value" }, formatTpsNumber(session.avgTps, lang), " tok/s")), /* @__PURE__ */ React.createElement("div", { className: "du-detail-stat" }, /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-label" }, t("sessionTtft")), /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-value" }, formatMs(session.ttftP50Ms))), /* @__PURE__ */ React.createElement("div", { className: "du-detail-stat" }, /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-label" }, t("sessionCache")), /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-value" }, formatPct(session.cacheHitRate))), /* @__PURE__ */ React.createElement("div", { className: "du-detail-stat" }, /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-label" }, t("sessionTools")), /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-value" }, formatInteger(session.toolCalls, lang)), session.toolErrors > 0 ? /* @__PURE__ */ React.createElement("span", { className: "du-detail-stat-sub" }, t("toolErrorsLabel"), " ", formatInteger(session.toolErrors, lang)) : null), /* @__PURE__ */ React.createElement("div", { className: "du-detail-actions" }, openError ? /* @__PURE__ */ React.createElement("p", { className: "du-session-open-error", role: "alert" }, openError) : /* @__PURE__ */ React.createElement("p", { className: "du-detail-id" }, /* @__PURE__ */ React.createElement("strong", null, t("sessionIdLabel")), " ", session.id), /* @__PURE__ */ React.createElement("button", { type: "button", className: "du-btn du-btn--ghost du-btn--sm", onClick: () => onViewCalls(session.id) }, t("viewCalls"), /* @__PURE__ */ React.createElement("span", { className: "du-btn-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "arrow", size: 13 }))), /* @__PURE__ */ React.createElement("button", { type: "button", className: "du-btn du-btn--secondary du-btn--sm", disabled: opening, onClick: () => onOpen(session.id) }, /* @__PURE__ */ React.createElement("span", { className: `du-btn-icon${opening ? " du-spin" : ""}` }, /* @__PURE__ */ React.createElement(Icon, { name: opening ? "refresh" : "chat", size: 13 })), t("openSession"))))) : null);
      }
      function SessionsPage({ data, onViewCalls, openSession }) {
        const t = useT();
        const lang = t("localeName");
        const [query, setQuery] = useState("");
        const [sort, setSort] = useState("recent");
        const [expanded, setExpanded] = useState(null);
        const [opening, setOpening] = useState(null);
        const [openError, setOpenError] = useState(null);
        const sessions = data.sessions;
        useEffect(() => {
          if (expanded && !sessions.some((session) => session.id === expanded)) {
            setExpanded(null);
            setOpenError(null);
          }
        }, [sessions, expanded]);
        const visible = useMemo(() => {
          const needle = query.trim().toLowerCase();
          const filtered = needle ? sessions.filter((session) => {
            const haystack = [
              session.title || "",
              session.cwd || "",
              session.id,
              session.lastModel || "",
              ...(session.models || []).map((model) => `${model.provider} ${model.model}`)
            ].join(" ").toLowerCase();
            return haystack.includes(needle);
          }) : sessions.slice();
          const sorted = filtered.slice();
          if (sort === "tokens") sorted.sort((a, b) => b.tokens.total - a.tokens.total);
          else if (sort === "requests") sorted.sort((a, b) => b.requests - a.requests);
          else if (sort === "context") sorted.sort((a, b) => (b.context?.ratio ?? -1) - (a.context?.ratio ?? -1));
          else sorted.sort((a, b) => (b.lastActivityAt || 0) - (a.lastActivityAt || 0) || b.tokens.total - a.tokens.total);
          return sorted;
        }, [sessions, query, sort]);
        const toggle = (id) => {
          setOpenError(null);
          setExpanded((current) => current === id ? null : id);
        };
        const open = async (id) => {
          setOpening(id);
          setOpenError(null);
          try {
            await openSession(id);
          } catch (error) {
            const key = error?.code === "pending" ? "sessionCatalogPending" : error?.code === "not-listed" ? "sessionNotListed" : "openSessionFailed";
            setOpenError(t(key));
          } finally {
            setOpening((current) => current === id ? null : current);
          }
        };
        return /* @__PURE__ */ React.createElement("div", { className: "du-sessions" }, /* @__PURE__ */ React.createElement("div", { className: "du-list-toolbar" }, /* @__PURE__ */ React.createElement("label", { className: "du-search" }, /* @__PURE__ */ React.createElement("span", { className: "du-sr-only" }, t("sessionSearchLabel")), /* @__PURE__ */ React.createElement("span", { className: "du-search-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "search", size: 15 })), /* @__PURE__ */ React.createElement(
          "input",
          {
            className: "du-input",
            type: "search",
            value: query,
            onChange: (event) => setQuery(event.target.value),
            placeholder: t("sessionSearchPlaceholder"),
            "aria-label": t("sessionSearchLabel"),
            autoComplete: "off",
            spellCheck: false
          }
        )), /* @__PURE__ */ React.createElement("label", { className: "du-toolbar-label du-list-toolbar--end" }, t("sessionSortLabel"), /* @__PURE__ */ React.createElement("select", { className: "du-select", value: sort, onChange: (event) => setSort(event.target.value), "aria-label": t("sessionSortLabel") }, /* @__PURE__ */ React.createElement("option", { value: "recent" }, t("sessionSortRecent")), /* @__PURE__ */ React.createElement("option", { value: "tokens" }, t("sessionSortTokens")), /* @__PURE__ */ React.createElement("option", { value: "requests" }, t("sessionSortRequests")), /* @__PURE__ */ React.createElement("option", { value: "context" }, t("sessionSortContext"))))), /* @__PURE__ */ React.createElement("p", { className: "du-list-hint" }, t("sessionsTabHint"), " ", t("resultsCount", { count: formatInteger(visible.length, lang) })), sessions.length === 0 ? /* @__PURE__ */ React.createElement(EmptyState, { title: t("emptySessions"), hint: t("noDataHint"), icon: "chat" }) : visible.length === 0 ? /* @__PURE__ */ React.createElement(EmptyState, { title: t("noSessionsMatch"), icon: "search" }) : /* @__PURE__ */ React.createElement("div", { className: "du-session-list" }, visible.map((session) => /* @__PURE__ */ React.createElement(
          SessionCard,
          {
            key: session.id,
            session,
            expanded: expanded === session.id,
            onToggle: () => toggle(session.id),
            onViewCalls,
            onOpen: open,
            opening: opening === session.id,
            openError: expanded === session.id ? openError : null
          }
        ))));
      }
      function CallsPage({ data, range, generatedAt, view, onViewChange, onClearFilters }) {
        const t = useT();
        const lang = t("localeName");
        const sessionKnown = !view.sessionId || data.sessions.some((session) => session.id === view.sessionId);
        const modelKnown = !view.modelKey || data.models.some((model) => model.key === view.modelKey);
        const sessionId = sessionKnown ? view.sessionId : "";
        const modelKey = modelKnown ? view.modelKey : "";
        useEffect(() => {
          if (!sessionKnown || !modelKnown) {
            onViewChange({ ...view, sessionId, modelKey, page: 0 });
          }
        }, [sessionKnown, modelKnown]);
        const queryString = useMemo(() => {
          const params = new URLSearchParams();
          params.set("range", range);
          params.set("sort", view.sort);
          params.set("order", "desc");
          params.set("offset", String(view.page * PAGE_SIZE));
          params.set("limit", String(PAGE_SIZE));
          if (sessionId) params.set("sessionId", sessionId);
          if (modelKey) params.set("modelKey", modelKey);
          return params.toString();
        }, [range, sessionId, modelKey, view.sort, view.page]);
        const queryKey = `${range}|${sessionId}|${modelKey}|${view.sort}|${view.page}`;
        const result = useCalls(queryKey, queryString, generatedAt);
        const hasFilters = Boolean(sessionId || modelKey);
        const items = result.items;
        const totalForHeader = items ? result.total : data.summary.requests;
        useEffect(() => {
          if (items && view.page > 0 && view.page * PAGE_SIZE >= result.total) {
            onViewChange({ ...view, page: Math.max(0, Math.ceil(result.total / PAGE_SIZE) - 1) });
          }
        }, [items, result.total, view, onViewChange]);
        const update = (patch) => onViewChange({ ...view, ...patch, page: 0 });
        const page = view.page;
        const tableRows = items && items.length > 0 ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "du-table-wrap" }, /* @__PURE__ */ React.createElement("table", { className: "du-table" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { scope: "col" }, t("callTime")), /* @__PURE__ */ React.createElement("th", { scope: "col" }, t("callSession")), /* @__PURE__ */ React.createElement("th", { scope: "col" }, t("callModel")), /* @__PURE__ */ React.createElement("th", { scope: "col", className: "du-num" }, t("callTokens")), /* @__PURE__ */ React.createElement("th", { scope: "col", className: "du-num" }, t("callTtft")), /* @__PURE__ */ React.createElement("th", { scope: "col", className: "du-num" }, t("callTps")), /* @__PURE__ */ React.createElement("th", { scope: "col", className: "du-num" }, t("callLatency")), /* @__PURE__ */ React.createElement("th", { scope: "col" }, t("callTools")))), /* @__PURE__ */ React.createElement("tbody", null, items.map((call) => {
          const when = formatCallTime(call.time, lang);
          const sessionTitle = call.sessionTitle || t("untitledSession");
          const tokenTitle = `${formatInteger(call.tokens.total, lang)} ${t("tokensUnit")}`;
          const tokenDetail = call.tokens.cacheWrite > 0 ? t("callTokenDetailWithWrite", {
            input: formatCompact(call.tokens.input, lang),
            cache: formatCompact(call.tokens.cacheRead, lang),
            output: formatCompact(call.tokens.output, lang),
            write: formatCompact(call.tokens.cacheWrite, lang)
          }) : t("callTokenDetail", {
            input: formatCompact(call.tokens.input, lang),
            cache: formatCompact(call.tokens.cacheRead, lang),
            output: formatCompact(call.tokens.output, lang)
          });
          const toolSummary = call.tools?.length ? call.tools.join(", ") : "";
          const toolTitle = call.toolCalls > 0 ? `${toolSummary || t("callTools")}${call.toolErrors > 0 ? ` \xB7 ${t("toolErrorsLabel")} ${call.toolErrors}` : ""}` : void 0;
          return /* @__PURE__ */ React.createElement("tr", { key: call.id }, /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("div", { className: "du-cell-stack du-cell-date" }, /* @__PURE__ */ React.createElement("time", { className: "du-cell-strong", dateTime: new Date(call.time).toISOString() }, when.time), /* @__PURE__ */ React.createElement("span", { className: "du-cell-sub" }, when.date))), /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("div", { className: "du-cell-stack du-cell-session" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "du-link-btn", title: sessionTitle, onClick: () => update({ sessionId: call.sessionId }) }, truncate(sessionTitle, 48)), /* @__PURE__ */ React.createElement("span", { className: "du-cell-sub" }, shortId(call.sessionId), call.usageMissing ? /* @__PURE__ */ React.createElement("span", { className: "du-flag", title: t("callUsageMissing"), "aria-label": t("callUsageMissing") }, "?") : null, call.interrupted ? /* @__PURE__ */ React.createElement("span", { className: "du-flag du-flag--warn", title: t("callInterrupted"), "aria-label": t("callInterrupted") }, "!") : null))), /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("div", { className: "du-cell-stack du-cell-model" }, /* @__PURE__ */ React.createElement("span", { className: "du-cell-strong", title: call.model || t("unknownModel") }, call.model || t("unknownModel")), /* @__PURE__ */ React.createElement("span", { className: "du-cell-sub" }, call.provider || "\u2014"))), /* @__PURE__ */ React.createElement("td", { className: "du-num" }, /* @__PURE__ */ React.createElement("div", { className: "du-cell-stack du-num" }, /* @__PURE__ */ React.createElement("span", { className: "du-cell-strong du-token-total", title: tokenTitle }, formatCompact(call.tokens.total, lang)), /* @__PURE__ */ React.createElement("span", { className: "du-cell-sub", title: `${formatInteger(call.tokens.input, lang)} / ${formatInteger(call.tokens.cacheRead, lang)} / ${formatInteger(call.tokens.cacheWrite, lang)} / ${formatInteger(call.tokens.output, lang)}` }, tokenDetail))), /* @__PURE__ */ React.createElement("td", { className: "du-num" }, /* @__PURE__ */ React.createElement("span", { className: "du-cell-strong" }, formatMs(call.ttftMs))), /* @__PURE__ */ React.createElement("td", { className: "du-num" }, /* @__PURE__ */ React.createElement("span", { className: "du-cell-strong", title: Number.isFinite(call.tps) ? void 0 : t("callSpeedHint") }, Number.isFinite(call.tps) ? `${formatTpsNumber(call.tps, lang)} tok/s` : "\u2014")), /* @__PURE__ */ React.createElement("td", { className: "du-num" }, /* @__PURE__ */ React.createElement("span", { className: "du-cell-strong", title: t("callStep", { turn: call.turn ?? "\u2014", step: call.step ?? "\u2014" }) }, formatMs(call.latencyMs))), /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("div", { className: "du-tool-cell", title: toolTitle }, call.toolCalls > 0 ? /* @__PURE__ */ React.createElement("span", { className: "du-tool-pill" }, t("callToolCount", { count: formatInteger(call.toolCalls, lang) })) : /* @__PURE__ */ React.createElement("span", { className: "du-cell-sub" }, t("noToolCalls")), call.toolErrors > 0 ? /* @__PURE__ */ React.createElement("span", { className: "du-tool-err" }, t("toolErrorsLabel"), " ", formatInteger(call.toolErrors, lang)) : null)));
        })))), /* @__PURE__ */ React.createElement("div", { className: "du-pagination" }, /* @__PURE__ */ React.createElement("span", { className: "du-pagination-status" }, t("pageStatus", { from: formatInteger(result.offset + 1, lang), to: formatInteger(result.offset + items.length, lang), total: formatInteger(result.total, lang) }), result.loading ? /* @__PURE__ */ React.createElement("span", { className: "du-spinner", style: { display: "inline-block", width: 11, height: 11, marginLeft: 7, verticalAlign: "-1px" }, "aria-hidden": "true" }) : null), /* @__PURE__ */ React.createElement("span", { className: "du-pagination-buttons" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "du-btn du-btn--secondary du-btn--sm", disabled: page <= 0 || result.loading, onClick: () => onViewChange({ ...view, page: page - 1 }) }, t("prevPage")), /* @__PURE__ */ React.createElement("button", { type: "button", className: "du-btn du-btn--secondary du-btn--sm", disabled: (page + 1) * PAGE_SIZE >= result.total || result.loading, onClick: () => onViewChange({ ...view, page: page + 1 }) }, t("nextPage"))))) : null;
        return /* @__PURE__ */ React.createElement("div", { className: "du-calls" }, /* @__PURE__ */ React.createElement("div", { className: "du-calls-head" }, /* @__PURE__ */ React.createElement("h2", { className: "du-calls-title" }, t("callsTitle")), /* @__PURE__ */ React.createElement("p", { className: "du-calls-count" }, t("callsCount", { total: formatInteger(totalForHeader, lang) }))), /* @__PURE__ */ React.createElement("p", { className: "du-list-hint" }, t("callsMetricHint")), /* @__PURE__ */ React.createElement("div", { className: "du-filters" }, /* @__PURE__ */ React.createElement("label", { className: "du-filter" }, /* @__PURE__ */ React.createElement("span", { className: "du-filter-label" }, t("filterSession")), /* @__PURE__ */ React.createElement("select", { className: "du-select du-select--session", value: sessionId, onChange: (event) => update({ sessionId: event.target.value }) }, /* @__PURE__ */ React.createElement("option", { value: "" }, t("allSessions")), data.sessions.map((session) => /* @__PURE__ */ React.createElement("option", { key: session.id, value: session.id }, truncate(session.title || t("untitledSession"), 56))))), /* @__PURE__ */ React.createElement("label", { className: "du-filter" }, /* @__PURE__ */ React.createElement("span", { className: "du-filter-label" }, t("filterModel")), /* @__PURE__ */ React.createElement("select", { className: "du-select du-select--model", value: modelKey, onChange: (event) => update({ modelKey: event.target.value }) }, /* @__PURE__ */ React.createElement("option", { value: "" }, t("allModels")), data.models.map((model) => /* @__PURE__ */ React.createElement("option", { key: model.key, value: model.key }, model.model || t("unknownModel"), model.provider ? ` \xB7 ${model.provider}` : "")))), /* @__PURE__ */ React.createElement("label", { className: "du-filter" }, /* @__PURE__ */ React.createElement("span", { className: "du-filter-label" }, t("sortCallsLabel")), /* @__PURE__ */ React.createElement("select", { className: "du-select", value: view.sort, onChange: (event) => update({ sort: event.target.value }) }, SORTS.map((sort) => /* @__PURE__ */ React.createElement("option", { key: sort, value: sort }, t(SORT_KEYS[sort]))))), hasFilters ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "du-btn du-btn--ghost du-btn--sm", onClick: onClearFilters }, /* @__PURE__ */ React.createElement("span", { className: "du-btn-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "close", size: 12 })), t("clearFilters")) : null), /* @__PURE__ */ React.createElement("div", { className: "du-table-card", "aria-busy": result.loading ? "true" : "false" }, result.error ? /* @__PURE__ */ React.createElement("div", { className: "du-inline-error", role: "alert" }, /* @__PURE__ */ React.createElement(Icon, { name: "alert", size: 15 }), /* @__PURE__ */ React.createElement("span", null, t("callsLoadError"), " ", result.error), /* @__PURE__ */ React.createElement("button", { type: "button", className: "du-btn du-btn--ghost du-btn--sm", onClick: result.retry }, t("retry"))) : null, !items && result.loading ? /* @__PURE__ */ React.createElement("div", { className: "du-table-state", role: "status" }, /* @__PURE__ */ React.createElement("span", { className: "du-spinner", "aria-hidden": "true" }), t("loadingCalls")) : items && items.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "du-table-empty" }, /* @__PURE__ */ React.createElement("h3", null, hasFilters ? t("emptyFiltered") : t("emptyCalls")), !hasFilters ? /* @__PURE__ */ React.createElement("p", null, t("noDataHint")) : null, hasFilters ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "du-btn du-btn--secondary du-btn--sm", onClick: onClearFilters }, t("clearFilters")) : null) : items ? tableRows : null));
      }
      function MetricDetails({ snapshot }) {
        const t = useT();
        const lang = t("localeName");
        const scan = snapshot.scan || {};
        const failures = snapshot.failures || [];
        const notes = [
          "metricTokensNote",
          "metricSpeedNote",
          "metricTtftNote",
          "metricCacheNote",
          "metricResponseNote",
          "metricRangeNote",
          "metricPrivacyNote",
          "metricLimitNote"
        ];
        return /* @__PURE__ */ React.createElement("details", { className: "du-details" }, /* @__PURE__ */ React.createElement("summary", null, /* @__PURE__ */ React.createElement(Icon, { name: "info", size: 13 }), /* @__PURE__ */ React.createElement("span", null, t("metricTitle")), /* @__PURE__ */ React.createElement("span", { className: "du-details-chevron", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement(Icon, { name: "chevron", size: 13 }))), /* @__PURE__ */ React.createElement("div", { className: "du-details-body" }, /* @__PURE__ */ React.createElement("ul", { className: "du-metric-notes" }, notes.map((key) => /* @__PURE__ */ React.createElement("li", { key }, t(key)))), /* @__PURE__ */ React.createElement("p", { className: "du-scan-details" }, t("scanDetailBody", {
          readNow: formatInteger(scan.readNow ?? 0, lang),
          reused: formatInteger(scan.reused ?? 0, lang),
          ms: formatInteger(scan.durationMs ?? 0, lang),
          live: formatInteger(scan.live ?? 0, lang)
        })), failures.length > 0 ? /* @__PURE__ */ React.createElement("div", { className: "du-scan-failures" }, /* @__PURE__ */ React.createElement("strong", null, t("scanFailuresLabel")), /* @__PURE__ */ React.createElement("ul", null, failures.map((failure) => /* @__PURE__ */ React.createElement("li", { key: failure.sessionId }, failure.sessionId, ": ", failure.message)))) : null));
      }
      function MonitorView({ openSession }) {
        const t = useT();
        const lang = t("localeName");
        const panelKey = useId().replace(/:/g, "");
        const [tab, setTab] = useState("overview");
        const [range, setRange] = useState("7d");
        const [callsView, setCallsView] = useState({ sessionId: "", modelKey: "", sort: "time", page: 0 });
        const { data: snapshot, error, loading, refreshing, refresh } = useSnapshot();
        const rangeData = snapshot?.ranges?.[range] || null;
        const tabs = [
          { id: "overview", label: t("tabOverview"), icon: "chart" },
          { id: "sessions", label: t("tabSessions"), icon: "chat" },
          { id: "calls", label: t("tabCalls"), icon: "list" }
        ];
        const busy = refreshing || loading && Boolean(snapshot);
        const onTabKeyDown = (event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
          event.preventDefault();
          const current = tabs.findIndex((item) => item.id === tab);
          const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (current + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
          setTab(tabs[next].id);
          document.getElementById(`${panelKey}-tab-${tabs[next].id}`)?.focus();
        };
        const updateCallsView = useCallback((next) => setCallsView(next), []);
        const clearCallFilters = useCallback(() => setCallsView((current) => ({ ...current, sessionId: "", modelKey: "", page: 0 })), []);
        const viewSessionCalls = useCallback((id) => {
          setCallsView((current) => ({ ...current, sessionId: id, modelKey: "", page: 0 }));
          setTab("calls");
        }, []);
        const changeRange = useCallback((next) => {
          setRange(next);
          setCallsView((current) => ({ ...current, sessionId: "", modelKey: "", page: 0 }));
        }, []);
        return /* @__PURE__ */ React.createElement("div", { className: "du-root" }, /* @__PURE__ */ React.createElement("style", null, styles_default), /* @__PURE__ */ React.createElement("div", { className: "du-backdrop", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("div", { className: "du-shell" }, /* @__PURE__ */ React.createElement("header", { className: "du-hero" }, /* @__PURE__ */ React.createElement("div", { className: "du-hero-copy" }, /* @__PURE__ */ React.createElement("div", { className: "du-eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "du-pulse" }), t("eyebrowLocal")), /* @__PURE__ */ React.createElement("h1", { className: "du-page-title" }, t("pageTitle")), /* @__PURE__ */ React.createElement("p", { className: "du-page-subtitle" }, t("pageSubtitle"))), /* @__PURE__ */ React.createElement("div", { className: "du-hero-actions" }, snapshot ? /* @__PURE__ */ React.createElement("div", { className: "du-updated" }, /* @__PURE__ */ React.createElement("span", { className: "du-updated-main" }, /* @__PURE__ */ React.createElement("span", { className: "du-updated-dot" }), t("updatedAt", { time: formatClock(snapshot.generatedAt, lang) })), /* @__PURE__ */ React.createElement("span", { className: "du-auto-note" }, t("autoRefresh", { seconds: snapshot.refreshSeconds }))) : null, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "du-btn du-btn--secondary",
            onClick: refresh,
            disabled: busy,
            "aria-label": t("manualRefresh"),
            title: t("manualRefresh")
          },
          /* @__PURE__ */ React.createElement("span", { className: `du-btn-icon${busy ? " du-spin" : ""}` }, /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 14 })),
          busy ? t("refreshing") : t("refresh")
        ))), error && snapshot ? /* @__PURE__ */ React.createElement("div", { className: "du-banner du-banner--error", role: "alert" }, /* @__PURE__ */ React.createElement("span", { className: "du-banner-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "alert", size: 15 })), /* @__PURE__ */ React.createElement("span", { className: "du-banner-text" }, t("refreshError"), /* @__PURE__ */ React.createElement("span", { className: "du-banner-hint" }, error.message)), /* @__PURE__ */ React.createElement("span", { className: "du-banner-action" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "du-btn du-btn--ghost du-btn--sm", onClick: refresh }, t("retry")))) : null, /* @__PURE__ */ React.createElement("div", { className: "du-toolbar" }, /* @__PURE__ */ React.createElement("div", { className: "du-tabs", role: "tablist", "aria-label": t("tabsLabel"), onKeyDown: onTabKeyDown }, tabs.map((item) => /* @__PURE__ */ React.createElement(
          "button",
          {
            key: item.id,
            id: `${panelKey}-tab-${item.id}`,
            type: "button",
            role: "tab",
            className: "du-tab",
            "aria-selected": tab === item.id,
            "aria-controls": `${panelKey}-panel`,
            tabIndex: tab === item.id ? 0 : -1,
            onClick: () => setTab(item.id)
          },
          /* @__PURE__ */ React.createElement("span", { className: "du-tab-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: item.icon, size: 15 })),
          item.label
        ))), /* @__PURE__ */ React.createElement("div", { className: "du-range", role: "group", "aria-label": t("rangeLabel") }, RANGES.map((id) => /* @__PURE__ */ React.createElement(
          "button",
          {
            key: id,
            type: "button",
            className: "du-range-btn",
            "aria-pressed": range === id,
            onClick: () => changeRange(id)
          },
          t(RANGE_KEYS[id])
        )))), snapshot ? /* @__PURE__ */ React.createElement(ScanWarning, { failures: snapshot.failures }) : null, /* @__PURE__ */ React.createElement(
          "div",
          {
            id: `${panelKey}-panel`,
            className: "du-panel",
            role: "tabpanel",
            "aria-labelledby": `${panelKey}-tab-${tab}`,
            tabIndex: -1
          },
          !snapshot && loading ? /* @__PURE__ */ React.createElement(LoadingView, null) : null,
          !snapshot && !loading && error ? /* @__PURE__ */ React.createElement(ErrorView, { message: error.message, onRetry: refresh }) : null,
          snapshot && !rangeData ? /* @__PURE__ */ React.createElement(ErrorView, { message: t("loadError"), onRetry: refresh }) : null,
          snapshot && rangeData && tab === "overview" ? /* @__PURE__ */ React.createElement(Overview, { data: rangeData }) : null,
          snapshot && rangeData && tab === "sessions" ? /* @__PURE__ */ React.createElement(SessionsPage, { data: rangeData, onViewCalls: viewSessionCalls, openSession }) : null,
          snapshot && rangeData && tab === "calls" ? /* @__PURE__ */ React.createElement(
            CallsPage,
            {
              data: rangeData,
              range,
              generatedAt: snapshot.generatedAt,
              view: callsView,
              onViewChange: updateCallsView,
              onClearFilters: clearCallFilters
            }
          ) : null
        ), snapshot ? /* @__PURE__ */ React.createElement("footer", { className: "du-footer" }, /* @__PURE__ */ React.createElement("div", { className: "du-footer-main" }, /* @__PURE__ */ React.createElement("span", { className: "du-footer-brand" }, /* @__PURE__ */ React.createElement(Icon, { name: "chart", size: 13 }), "DSH Usage Monitor"), /* @__PURE__ */ React.createElement("span", { className: "du-footer-scan" }, snapshot.failures?.length ? t("scanSummary", { sessions: formatInteger(snapshot.scan.sessions, lang), failures: formatInteger(snapshot.failures.length, lang) }) : t("scanSummaryOk", { sessions: formatInteger(snapshot.scan.sessions, lang) }))), /* @__PURE__ */ React.createElement(MetricDetails, { snapshot })) : null));
      }
      function UsagePanel({ t, openSession }) {
        return /* @__PURE__ */ React.createElement(I18nContext.Provider, { value: t }, /* @__PURE__ */ React.createElement(MonitorView, { openSession }));
      }
      var client_default = {
        inject: ["slots", "locale", "sessions", "uiWorkspace"],
        apply(ctx) {
          ctx.effect(() => ctx.locale.register(NS, { en, zh }), "dsh-usage-monitor: dictionaries");
          const t = ctx.locale.bind(NS);
          ctx.slots.inject("main", () => ctx.slots.register(
            { name: "main", key: PANEL_ID, locale: NS },
            (props) => /* @__PURE__ */ React.createElement(UsagePanel, { t: props.t || t, openSession: (id) => openSessionFromCatalog(ctx, id) })
          ));
          ctx.slots.inject("sidebar.panellist", () => ctx.slots.register(
            { name: "sidebar.panellist", id: PANEL_ID, order: 30, label: () => t("panelLabel"), locale: NS },
            PanelIcon
          ));
        }
      };
    })(require, module, module.exports);
    return module.exports.default;
  },
});
