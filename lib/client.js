window.__ModuleLoader__.load({
  id: `dsh-touchstone`,
  factory: require => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: `Module` });
    if (typeof document !== 'undefined') {
  var style = document.getElementById('dsh-touchstone-style');
  if (!style) {
    style = document.createElement('style');
    style.id = 'dsh-touchstone-style';
    document.head.appendChild(style);
  }
  style.textContent = "/* src/client/style.css */\n.ts-app {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  box-sizing: border-box;\n  font-size: 13px;\n  color: var(--dsw-alias-label-primary);\n}\n.ts-header {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 24px;\n  border-bottom: 1px solid var(--dsw-alias-border-l3);\n  flex-wrap: wrap;\n}\n:root {\n  --ts-ink: #1F2937;\n  --ts-ink-soft: #2B3542;\n  --ts-gold: #C9A227;\n  --ts-gold-bright: #F2D57E;\n  --ts-gold-deep: #9A7B1F;\n  --ts-bg: #F6F5F2;\n  --ts-surface: #FAFAF9;\n  --ts-heading: #111827;\n  --ts-accent-text: #9A7B1F;\n  --ts-serif:\n    \"Noto Serif SC\",\n    \"Source Han Serif SC\",\n    \"Songti SC\",\n    \"STSong\",\n    \"SimSun\",\n    serif;\n}\nbody[data-ds-dark-theme] {\n  --ts-bg: #131416;\n  --ts-surface: #1B1C1F;\n  --ts-heading: #E8EAED;\n  --ts-accent-text: #F2D57E;\n}\n.ts-brand {\n  display: inline-flex;\n  align-items: center;\n  line-height: 1;\n  user-select: none;\n  white-space: nowrap;\n}\n.ts-brand-mark {\n  flex-shrink: 0;\n  display: block;\n}\n.ts-brand-stone {\n  fill: #1F2937;\n}\nbody[data-ds-dark-theme] .ts-brand-stone {\n  fill: #2B3542;\n}\n.ts-brand-text {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  line-height: 1.15;\n}\n.ts-brand-cn {\n  font-weight: 700;\n  letter-spacing: 1.5px;\n  color: #1F2937;\n}\nbody[data-ds-dark-theme] .ts-brand-cn {\n  color: #FAFAF9;\n}\n.ts-brand-en {\n  font-weight: 600;\n  letter-spacing: 2.8px;\n  margin-top: 2px;\n  color: #9A7B1F;\n}\nbody[data-ds-dark-theme] .ts-brand-en {\n  color: #C9A227;\n}\n.ts-slogan {\n  font-family: var(--ts-serif);\n  font-size: 13px;\n  font-weight: 600;\n  letter-spacing: 4px;\n  color: var(--ts-accent-text);\n  padding-left: 12px;\n  border-left: 1px solid color-mix(in srgb, var(--ts-gold) 50%, transparent);\n  white-space: nowrap;\n}\n.ts-header-space {\n  flex: 1;\n}\n.ts-select {\n  height: 32px;\n  padding: 0 8px;\n  border-radius: var(--dsw-radius-md, 12px);\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n  font-family: inherit;\n  max-width: 220px;\n}\n.ts-select:focus {\n  outline: none;\n  border-color: var(--ts-gold);\n}\n.ts-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 1px 8px;\n  border-radius: 999px;\n  font-size: 11px;\n  line-height: 17px;\n  font-weight: 500;\n  background: var(--dsw-alias-bg-module-platform);\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n}\n.ts-chip.ok {\n  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent);\n  color: var(--dsw-alias-state-success-primary);\n}\n.ts-chip.warn {\n  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent);\n  color: var(--dsw-alias-state-warn-primary);\n}\n.ts-chip.err {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n.ts-chip.info {\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);\n  color: var(--dsw-alias-state-business-primary);\n}\n.ts-tabs {\n  display: flex;\n  gap: 6px;\n  padding: 10px 24px 0;\n  border-bottom: 1px solid var(--dsw-alias-border-l3);\n}\n.ts-tab {\n  padding: 6px 12px 8px;\n  border: none;\n  border-bottom: 2px solid transparent;\n  border-radius: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  font-family: inherit;\n  font-size: 14px;\n  transition: color 180ms ease, border-bottom-color 180ms ease;\n}\n@media (hover: hover) {\n  .ts-tab:hover {\n    color: var(--dsw-alias-label-primary);\n  }\n}\n.ts-tab.active {\n  color: var(--ts-heading);\n  border-bottom-color: transparent;\n  background-image:\n    linear-gradient(\n      90deg,\n      var(--ts-gold-deep),\n      var(--ts-gold),\n      var(--ts-gold-bright));\n  background-repeat: no-repeat;\n  background-position: bottom;\n  background-size: 100% 2px;\n  font-weight: 600;\n}\n.ts-body {\n  flex: 1;\n  min-height: 0;\n  overflow: hidden;\n  display: flex;\n}\n.ts-pane {\n  flex: 1;\n  min-height: 0;\n  overflow: auto;\n  padding: 16px 24px 32px;\n}\n.ts-split {\n  display: flex;\n  min-height: 0;\n  height: 100%;\n  width: 100%;\n}\n.ts-sidebar {\n  width: 290px;\n  flex: none;\n  border-right: 1px solid var(--dsw-alias-border-l3);\n  overflow: auto;\n  padding: 12px;\n  box-sizing: border-box;\n}\n.ts-sidebar-full {\n  width: auto;\n  flex: 1;\n  min-width: 0;\n  border-right: none;\n  padding: 16px 24px 32px;\n}\n.ts-detail {\n  flex: 1;\n  min-width: 0;\n  overflow: auto;\n  padding: 16px 24px 36px;\n}\n.ts-muted {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n}\n.ts-small {\n  font-size: 12px;\n}\n.ts-mono {\n  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Consolas, monospace);\n}\n.ts-err {\n  color: var(--dsw-alias-state-error-primary);\n}\n.ts-ok {\n  color: var(--dsw-alias-state-success-primary);\n}\n.ts-warn {\n  color: var(--dsw-alias-state-warn-primary);\n}\n.ts-btn {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  height: 36px;\n  padding: 0 14px;\n  border: 0.5px solid transparent;\n  border-radius: var(--dsw-radius-md, 12px);\n  background: transparent;\n  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsh-button-outline-color, var(--dsw-alias-border-l3));\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n  font-family: inherit;\n  font-size: 14px;\n  line-height: 22px;\n  white-space: nowrap;\n  transition: background-color var(--ds-transition-duration-fast, 0.1s) ease;\n}\n@media (hover: hover) {\n  .ts-btn:not(.primary):hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.ts-btn:not(.primary):active:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-active);\n}\n.ts-btn:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.ts-btn.primary {\n  border: 1px solid rgba(201, 162, 39, 0.7);\n  background:\n    linear-gradient(\n      180deg,\n      var(--ts-ink-soft) 0%,\n      var(--ts-ink) 100%);\n  color: var(--ts-gold-bright);\n  font-weight: 600;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 2px rgba(31, 41, 55, 0.2);\n}\n@media (hover: hover) {\n  .ts-btn.primary:hover:not(:disabled) {\n    border-color: rgba(201, 162, 39, 0.9);\n    background:\n      linear-gradient(\n        180deg,\n        #34404F 0%,\n        #26313F 100%);\n    color: var(--ts-gold-bright);\n  }\n}\n.ts-btn.primary:active:not(:disabled) {\n  background:\n    linear-gradient(\n      180deg,\n      #1B2430 0%,\n      #141C26 100%);\n  color: var(--ts-gold-bright);\n}\n.ts-btn:focus-visible {\n  outline: 2px solid rgba(201, 162, 39, 0.55);\n  outline-offset: 1px;\n}\n.ts-btn.danger {\n  color: var(--dsw-alias-state-error-primary);\n  --dsh-button-outline-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent);\n  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);\n  --dsw-alias-interactive-bg-active: var(--dsw-alias-interactive-bg-hover-danger);\n}\n.ts-btn.small {\n  height: 28px;\n  padding: 0 10px;\n  border-radius: var(--dsw-radius-sm, 8px);\n  font-size: 12px;\n  line-height: 18px;\n}\n.ts-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.ts-col {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.ts-space-top {\n  margin-top: 12px;\n}\n.ts-card {\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 12px);\n  padding: 14px 16px;\n  margin-top: 12px;\n  background: var(--dsw-alias-bg-layer-1);\n}\n.ts-card-title {\n  margin: 0 0 6px;\n  font-size: 14px;\n  font-weight: 600;\n}\n.ts-domain-title {\n  margin: 12px 4px 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-secondary);\n}\n.ts-line-item {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px 14px;\n  margin-bottom: 8px;\n  cursor: pointer;\n  background: var(--dsw-alias-bg-layer-1);\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 12px);\n  transition: border-color 0.16s ease, box-shadow 0.16s ease;\n}\n.ts-line-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 12px;\n}\n.ts-line-grid .ts-line-item {\n  margin-bottom: 0;\n}\n.ts-line-item.is-pending,\n.ts-line-item.is-running,\n.ts-line-item.is-cancelling,\n.ts-line-item.is-cancelled {\n  border-left: 3px solid #d1d5db;\n}\n.ts-line-item.is-passed {\n  border-left: 3px solid #15803d;\n}\n.ts-line-item.is-failed {\n  border-left: 3px solid #b91c1c;\n}\n.ts-line-item.is-skipped {\n  border-left: 3px solid #d97706;\n}\n.ts-line-item:hover {\n  border-color: #cbd2dc;\n  box-shadow: 0 4px 14px rgba(16, 24, 40, 0.07);\n}\n.ts-line-item.selected {\n  border-color: var(--ts-gold);\n  background: var(--dsw-alias-bg-layer-3);\n  box-shadow: inset 0 0 0 1px rgba(201, 162, 39, 0.45);\n}\n.ts-lc-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.ts-lc-code {\n  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-tertiary);\n  letter-spacing: 0.3px;\n}\n.ts-lc-badges {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n.ts-lc-off-tag {\n  display: inline-flex;\n  align-items: center;\n  padding: 1px 7px;\n  border-radius: 999px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  background: rgba(107, 114, 128, 0.10);\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 17px;\n  white-space: nowrap;\n}\n.ts-lc-retest {\n  display: inline-flex;\n  align-items: center;\n  padding: 1px 7px;\n  border-radius: 999px;\n  border: 1px solid rgba(217, 119, 6, 0.45);\n  background: rgba(217, 119, 6, 0.12);\n  color: #b45309;\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 17px;\n  white-space: nowrap;\n}\n.ts-lc-name {\n  font-size: 14.5px;\n  font-weight: 600;\n  line-height: 1.4;\n  color: var(--dsw-alias-label-primary);\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  word-break: break-word;\n}\n.ts-lc-prog {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.ts-lc-prog-track {\n  flex: 1 1 auto;\n  min-width: 40px;\n  height: 5px;\n  border-radius: 999px;\n  background: var(--dsw-alias-bg-module-platform);\n  overflow: hidden;\n}\n.ts-lc-prog-fill {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: #9ca3af;\n  transition: width 0.2s ease;\n}\n.ts-line-item.is-passed .ts-lc-prog-fill {\n  background: #15803d;\n}\n.ts-line-item.is-failed .ts-lc-prog-fill {\n  background: #b91c1c;\n}\n.ts-line-item.is-skipped .ts-lc-prog-fill {\n  background: #d97706;\n}\n.ts-lc-prog-text {\n  flex: 0 0 auto;\n  font-size: 11.5px;\n  line-height: 1;\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.ts-lc-meta {\n  margin-top: auto;\n  font-size: 12px;\n  line-height: 1.4;\n  color: var(--dsw-alias-label-tertiary);\n  word-break: break-word;\n}\n.ts-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 1px 8px;\n  border-radius: 999px;\n  border: 1px solid transparent;\n  font-size: 11.5px;\n  line-height: 18px;\n  font-weight: 550;\n  white-space: nowrap;\n}\n.ts-status::before {\n  content: \"\";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.ts-status.is-passed {\n  color: #15803d;\n  background: #ecfdf5;\n  border-color: #86efac;\n}\n.ts-status.is-failed {\n  color: #b91c1c;\n  background: #fef2f2;\n  border-color: #fca5a5;\n}\n.ts-status.is-pending {\n  color: #6b7280;\n  background: #f3f4f6;\n  border-color: #d1d5db;\n}\n.ts-status.is-skipped {\n  color: #b45309;\n  background: #fffbeb;\n  border-color: #fcd34d;\n}\n.ts-status.is-running {\n  color: #1d4ed8;\n  background: #eff6ff;\n  border-color: #93c5fd;\n}\n.ts-status.is-running::before {\n  animation: ts-status-pulse 1.4s ease-in-out infinite;\n}\n.ts-status.is-cancelling {\n  color: #b45309;\n  background: #fffbeb;\n  border-color: #fcd34d;\n}\n.ts-status.is-cancelled {\n  color: #4b5563;\n  background: #f3f4f6;\n  border-color: #d1d5db;\n}\n@keyframes ts-status-pulse {\n  0%, 100% {\n    box-shadow: 0 0 0 0 rgba(29, 78, 216, 0.35);\n  }\n  50% {\n    box-shadow: 0 0 0 4px rgba(29, 78, 216, 0);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ts-status.is-running::before {\n    animation: none;\n  }\n}\n.ts-step {\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 12px);\n  padding: 12px 14px;\n  margin-top: 10px;\n}\n.ts-step-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.ts-step-title {\n  font-weight: 600;\n}\n.ts-step-grid {\n  display: grid;\n  grid-template-columns: 78px 1fr;\n  gap: 4px 10px;\n  margin-top: 8px;\n  font-size: 12px;\n}\n.ts-step-grid dt {\n  color: var(--dsw-alias-label-tertiary);\n  margin: 0;\n}\n.ts-step-grid dd {\n  margin: 0;\n  white-space: pre-wrap;\n}\n.ts-input,\n.ts-textarea {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 5px 8px;\n  border-radius: var(--dsw-radius-md, 12px);\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n  font-family: inherit;\n}\n.ts-input:focus,\n.ts-textarea:focus {\n  outline: none;\n  border-color: var(--ts-gold);\n}\n.ts-textarea {\n  min-height: 56px;\n  resize: vertical;\n}\n.ts-form-grid {\n  display: grid;\n  grid-template-columns: 90px 1fr;\n  gap: 8px 10px;\n  align-items: start;\n}\n.ts-form-grid label {\n  font-size: 12px;\n  color: var(--dsw-alias-label-secondary);\n  padding-top: 5px;\n}\n.ts-pre {\n  margin: 8px 0 0;\n  padding: 10px;\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: var(--dsw-alias-bg-module-platform);\n  overflow: auto;\n  font-size: 11px;\n  line-height: 1.5;\n  white-space: pre-wrap;\n  max-height: 260px;\n}\n.ts-banner {\n  border-radius: var(--dsw-radius-md, 12px);\n  padding: 10px 14px;\n  margin-bottom: 12px;\n  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 40%, transparent);\n  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 10%, transparent);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.ts-toast {\n  position: sticky;\n  top: 0;\n  z-index: 5;\n  margin: 8px 24px 0;\n  padding: 8px 12px;\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n  color: var(--dsw-alias-state-business-primary);\n  font-size: 12px;\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n}\n.ts-toast.error {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n.ts-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: var(--dsw-alias-bg-mask-1);\n  backdrop-filter: var(--dsw-mask-blur, none);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 80;\n  padding: 24px;\n}\n.ts-modal {\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  border-radius: var(--dsw-radius-lg, 16px);\n  width: min(920px, 100%);\n  max-height: 85vh;\n  overflow: auto;\n  padding: 18px 20px;\n  box-shadow: var(--dsw-elevation-prominent, 0 12px 40px rgba(0, 0, 0, 0.25));\n}\n.ts-drawer-root {\n  position: fixed;\n  inset: 0;\n  z-index: 60;\n}\n.ts-drawer-mask {\n  position: absolute;\n  inset: 0;\n  background: var(--dsw-alias-bg-mask-1);\n  backdrop-filter: var(--dsw-mask-blur, none);\n}\n.ts-drawer-panel {\n  position: absolute;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  width: min(980px, 94vw);\n  display: flex;\n  flex-direction: column;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  border-left: 0.5px solid var(--dsw-alias-border-l3);\n  box-shadow: var(--dsw-elevation-prominent, 0 12px 40px rgba(0, 0, 0, 0.25));\n  animation: ts-drawer-in var(--ds-transition-duration, 0.2s) var(--ds-ease-in-out, ease);\n}\n@keyframes ts-drawer-in {\n  from {\n    transform: translateX(32px);\n    opacity: 0;\n  }\n  to {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ts-drawer-panel {\n    animation: none;\n  }\n}\n.ts-drawer-head {\n  flex: none;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 14px 20px;\n  border-bottom: 1px solid var(--dsw-alias-border-l3);\n}\n.ts-drawer-title {\n  font-size: 15px;\n  font-weight: 600;\n}\n.ts-drawer-close {\n  flex: none;\n  width: 28px;\n  height: 28px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  font-size: 18px;\n  line-height: 1;\n}\n@media (hover: hover) {\n  .ts-drawer-close:hover {\n    background: var(--dsw-alias-interactive-bg-hover);\n    color: var(--dsw-alias-label-primary);\n  }\n}\n.ts-drawer-close:focus-visible {\n  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 1px;\n}\n.ts-drawer-body {\n  flex: 1;\n  min-height: 0;\n  overflow: auto;\n  padding: 16px 20px 32px;\n}\n.ts-drawer-body .ts-detail {\n  padding: 0;\n  overflow: visible;\n}\n.ts-diff-added {\n  color: var(--dsw-alias-state-success-primary);\n}\n.ts-diff-removed {\n  color: var(--dsw-alias-state-error-primary);\n}\n.ts-diff-modified {\n  color: var(--dsw-alias-state-warn-primary);\n}\n.ts-empty {\n  padding: 32px 12px;\n  text-align: center;\n  color: var(--dsw-alias-label-secondary);\n}\n.ts-tool-card {\n  border: 1px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 12px);\n  padding: 10px 12px;\n  margin: 6px 0;\n  font-size: 12px;\n  line-height: 1.5;\n}\n.ts-tool-card-title {\n  font-weight: 600;\n  margin-bottom: 4px;\n}\n.ts-tool-card-meta {\n  color: var(--dsw-alias-label-secondary);\n}\n.ts-tool-card-body {\n  margin-top: 4px;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n";
}
    var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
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

// src/client/index.jsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);
var import_react2 = __toESM(require("react"), 1);

// src/client/api.js
async function apiGet(path, params = {}) {
  const url = new URL(path, window.location.origin);
  for (const [key, value] of Object.entries(params)) {
    if (value !== void 0 && value !== null && value !== "") url.searchParams.set(key, String(value));
  }
  const res = await fetch(url.pathname + url.search, { credentials: "same-origin" });
  const data = await res.json().catch(() => ({ ok: false, error: { message: `HTTP ${res.status}` } }));
  if (!res.ok || data.ok === false) throw new Error(data?.error?.message || `\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${res.status}\uFF09`);
  return data;
}
async function apiPost(path, payload = {}) {
  const res = await fetch(path, {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({ ok: false, error: { message: `HTTP ${res.status}` } }));
  if (!res.ok || data.ok === false) throw new Error(data?.error?.message || `\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${res.status}\uFF09`);
  return data;
}

// src/client/config.jsx
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
function Badge({ children, tone }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `ts-chip ${tone || ""}`, children });
}
function fmtTime(iso) {
  if (!iso) return "-";
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const idx = text.indexOf(",");
      resolve(idx >= 0 ? text.slice(idx + 1) : text);
    };
    reader.onerror = () => reject(new Error("\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25"));
    reader.readAsDataURL(file);
  });
}
function EnvironmentsTab({ wsId, notify, onChanged }) {
  const [items, setItems] = (0, import_react.useState)([]);
  const [form, setForm] = (0, import_react.useState)(null);
  const load = (0, import_react.useCallback)(async () => {
    try {
      const data = await apiGet("/api/touchstone/config/environments", { workspaceId: wsId });
      setItems(data.items || []);
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  }, [wsId, notify]);
  (0, import_react.useEffect)(() => {
    load();
  }, [load]);
  const save = async () => {
    if (!form) return;
    try {
      if (form.id) await apiPost("/api/touchstone/config/environments/update", { workspaceId: wsId, id: form.id, ...form });
      else await apiPost("/api/touchstone/config/environments", { workspaceId: wsId, ...form });
      setForm(null);
      await load();
      notify("\u88AB\u6D4B\u5730\u5740\u5DF2\u4FDD\u5B58");
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const toggle = async (item) => {
    try {
      await apiPost("/api/touchstone/config/environments/update", { workspaceId: wsId, id: item.id, isActive: !item.isActive });
      await load();
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const remove = async (item) => {
    if (!window.confirm(`\u5220\u9664\u88AB\u6D4B\u5730\u5740\u300C${item.name || item.baseUrl}\u300D\uFF1F`)) return;
    try {
      await apiPost("/api/touchstone/config/environments/delete", { workspaceId: wsId, id: item.id });
      await load();
      notify("\u5DF2\u5220\u9664\u88AB\u6D4B\u5730\u5740");
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", style: { marginBottom: 10 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary small", onClick: () => setForm({ name: "", kind: "pc", baseUrl: "", description: "", isActive: true }), children: "+ \u65B0\u589E\u88AB\u6D4B\u5730\u5740" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: load, children: "\u5237\u65B0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-muted ts-small", children: "\u8FD0\u884C\u4F1A\u8BDD\u6B65\u9AA4\u4F18\u5148\u4F7F\u7528\u542F\u7528\u7684 PC \u7AD9\u70B9\uFF1B\u672A\u914D\u7F6E\u542F\u7528\u7AD9\u70B9\u65F6\u7981\u6B62\u53D1\u8D77\u8FD0\u884C\u3002" })
    ] }),
    form ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "ts-card-title", children: form.id ? "\u7F16\u8F91\u88AB\u6D4B\u5730\u5740" : "\u65B0\u589E\u88AB\u6D4B\u5730\u5740" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-form-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u540D\u79F0" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", value: form.name || "", onChange: (e) => setForm({ ...form, name: e.target.value }), placeholder: "\u4F8B\u5982 \u6D4B\u8BD5\u73AF\u5883\uFF08PC\uFF09" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u7C7B\u578B" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", { className: "ts-select", value: form.kind || "pc", onChange: (e) => setForm({ ...form, kind: e.target.value }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "pc", children: "PC" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "h5", children: "H5 \u79FB\u52A8\u7AEF" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u7AD9\u70B9\u5730\u5740 *" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input ts-mono", value: form.baseUrl || "", onChange: (e) => setForm({ ...form, baseUrl: e.target.value }), placeholder: "https://example.com/" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u8BF4\u660E" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { className: "ts-textarea", value: form.description || "", onChange: (e) => setForm({ ...form, description: e.target.value }), placeholder: "\u767B\u5F55\u65B9\u5F0F\u3001\u63A5\u53E3\u524D\u7F00\u3001\u5199\u5E93\u8BB8\u53EF\u8BC1\u7B49\u73AF\u5883\u7EA6\u5B9A" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u542F\u7528" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", checked: form.isActive !== false, onChange: (e) => setForm({ ...form, isActive: e.target.checked }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary", onClick: save, children: "\u4FDD\u5B58" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn", onClick: () => setForm(null), children: "\u53D6\u6D88" })
      ] })
    ] }) : null,
    items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.name || item.baseUrl }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { tone: item.kind === "pc" ? "info" : "", children: item.kind.toUpperCase() }),
        item.isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { tone: "ok", children: "\u542F\u7528" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "\u505C\u7528" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "ts-small", href: item.baseUrl, target: "_blank", rel: "noreferrer", children: item.baseUrl }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flex: 1 } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => setForm({ ...item }), children: "\u7F16\u8F91" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => toggle(item), children: item.isActive ? "\u505C\u7528" : "\u542F\u7528" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small danger", onClick: () => remove(item), children: "\u5220\u9664" })
      ] }),
      item.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-muted ts-small ts-space-top", children: item.description }) : null
    ] }, item.id)),
    !items.length && !form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-empty", children: "\u8FD8\u6CA1\u6709\u88AB\u6D4B\u5730\u5740\uFF0C\u70B9\u51FB\u201C\u65B0\u589E\u88AB\u6D4B\u5730\u5740\u201D\u6DFB\u52A0\u3002" }) : null
  ] });
}
function AccountsTab({ wsId, notify, onChanged }) {
  const [items, setItems] = (0, import_react.useState)([]);
  const [form, setForm] = (0, import_react.useState)(null);
  const load = (0, import_react.useCallback)(async () => {
    try {
      const data = await apiGet("/api/touchstone/config/accounts", { workspaceId: wsId });
      setItems(data.items || []);
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  }, [wsId, notify]);
  (0, import_react.useEffect)(() => {
    load();
  }, [load]);
  const save = async () => {
    if (!form) return;
    const payload = {
      workspaceId: wsId,
      id: form.id,
      roleLabel: form.roleLabel,
      username: form.username,
      note: form.note,
      isActive: form.isActive !== false
    };
    if (form.password) payload.password = form.password;
    if (form.clearPassword) payload.clearPassword = true;
    try {
      if (form.id) await apiPost("/api/touchstone/config/accounts/update", payload);
      else await apiPost("/api/touchstone/config/accounts", payload);
      setForm(null);
      await load();
      notify("\u6D4B\u8BD5\u8D26\u53F7\u5DF2\u4FDD\u5B58");
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const toggle = async (item) => {
    try {
      await apiPost("/api/touchstone/config/accounts/update", { workspaceId: wsId, id: item.id, isActive: !item.isActive });
      await load();
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const remove = async (item) => {
    if (!window.confirm(`\u5220\u9664\u6D4B\u8BD5\u8D26\u53F7\u300C${item.roleLabel || item.username}\u300D\uFF1F`)) return;
    try {
      await apiPost("/api/touchstone/config/accounts/delete", { workspaceId: wsId, id: item.id });
      await load();
      notify("\u5DF2\u5220\u9664\u8D26\u53F7");
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", style: { marginBottom: 10 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary small", onClick: () => setForm({ roleLabel: "", username: "", password: "", note: "", isActive: true }), children: "+ \u65B0\u589E\u8D26\u53F7" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: load, children: "\u5237\u65B0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-muted ts-small", children: "\u5BC6\u7801\u53EA\u4FDD\u5B58\u5728\u5DE5\u4F5C\u533A\u672C\u5730 secrets.local.json\uFF08\u4E0D\u5165 Git\uFF09\uFF0C\u63A5\u53E3\u4E0D\u8FD4\u56DE\u5BC6\u7801\u660E\u6587\u3002" })
    ] }),
    form ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "ts-card-title", children: form.id ? "\u7F16\u8F91\u6D4B\u8BD5\u8D26\u53F7" : "\u65B0\u589E\u6D4B\u8BD5\u8D26\u53F7" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-form-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u89D2\u8272" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", value: form.roleLabel || "", onChange: (e) => setForm({ ...form, roleLabel: e.target.value }), placeholder: "\u4F8B\u5982 \u7BA1\u7406\u5458 / \u6863\u6848\u4E1A\u52A1\u5458" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u7528\u6237\u540D *" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", value: form.username || "", onChange: (e) => setForm({ ...form, username: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: form.id ? "\u5BC6\u7801\uFF08\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8\uFF09" : "\u5BC6\u7801" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", type: "password", value: form.password || "", onChange: (e) => setForm({ ...form, password: e.target.value, clearPassword: false }), placeholder: form.id && form.hasPassword ? "\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8" : "\u8F93\u5165\u5BC6\u7801", style: { flex: 1 } }),
          form.id && form.hasPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "ts-small ts-muted", style: { whiteSpace: "nowrap" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", checked: Boolean(form.clearPassword), onChange: (e) => setForm({ ...form, clearPassword: e.target.checked, password: "" }) }),
            " \u6E05\u7A7A\u5BC6\u7801"
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u5907\u6CE8" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { className: "ts-textarea", value: form.note || "", onChange: (e) => setForm({ ...form, note: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u542F\u7528" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", checked: form.isActive !== false, onChange: (e) => setForm({ ...form, isActive: e.target.checked }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary", onClick: save, children: "\u4FDD\u5B58" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn", onClick: () => setForm(null), children: "\u53D6\u6D88" })
      ] })
    ] }) : null,
    items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.roleLabel || "\u672A\u6807\u6CE8\u89D2\u8272" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-mono", children: item.username }),
        item.hasPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { tone: "ok", children: "\u5DF2\u8BBE\u5BC6\u7801" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { tone: "warn", children: "\u672A\u8BBE\u5BC6\u7801" }),
        item.isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { tone: "ok", children: "\u542F\u7528" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "\u505C\u7528" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flex: 1 } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => setForm({ ...item, password: "", clearPassword: false }), children: "\u7F16\u8F91" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => toggle(item), children: item.isActive ? "\u505C\u7528" : "\u542F\u7528" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small danger", onClick: () => remove(item), children: "\u5220\u9664" })
      ] }),
      item.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-muted ts-small ts-space-top", children: item.note }) : null
    ] }, item.id)),
    !items.length && !form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-empty", children: "\u8FD8\u6CA1\u6709\u6D4B\u8BD5\u8D26\u53F7\u3002" }) : null
  ] });
}
function MaterialsTab({ wsId, notify, onChanged }) {
  const [items, setItems] = (0, import_react.useState)([]);
  const [keyword, setKeyword] = (0, import_react.useState)("");
  const [form, setForm] = (0, import_react.useState)(null);
  const fileRef = (0, import_react.useRef)(null);
  const load = (0, import_react.useCallback)(async (kw = keyword) => {
    try {
      const data = await apiGet("/api/touchstone/config/materials", { workspaceId: wsId, keyword: kw });
      setItems(data.items || []);
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  }, [wsId, keyword, notify]);
  (0, import_react.useEffect)(() => {
    load("");
  }, [wsId]);
  const startUpload = () => {
    setForm({ name: "", usageDesc: "", uploadFileName: "", file: null });
  };
  const save = async () => {
    if (!form?.file) {
      notify("\u8BF7\u9009\u62E9\u8981\u4E0A\u4F20\u7684\u6587\u4EF6", "error");
      return;
    }
    try {
      const contentBase64 = await fileToBase64(form.file);
      await apiPost("/api/touchstone/config/materials", {
        workspaceId: wsId,
        name: form.name,
        usageDesc: form.usageDesc,
        uploadFileName: form.uploadFileName,
        fileName: form.file.name,
        mime: form.file.type || "application/octet-stream",
        contentBase64
      });
      setForm(null);
      if (fileRef.current) fileRef.current.value = "";
      await load(keyword);
      notify("\u7D20\u6750\u5DF2\u4E0A\u4F20");
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const remove = async (item, force = false) => {
    try {
      const res = await apiPost("/api/touchstone/config/materials/delete", { workspaceId: wsId, id: item.id, force });
      await load(keyword);
      notify("\u5DF2\u5220\u9664\u7D20\u6750");
      onChanged?.();
      return res;
    } catch (e) {
      const msg = String(e.message || e);
      if (!force && msg.includes("\u5F15\u7528")) {
        if (window.confirm(`${msg}

\u4ECD\u7136\u5F3A\u5236\u5220\u9664\u8BE5\u7D20\u6750\uFF1F\uFF08\u6B65\u9AA4\u91CC\u7684\u7ED1\u5B9A\u4E0D\u4F1A\u88AB\u81EA\u52A8\u79FB\u9664\uFF09`)) await remove(item, true);
      } else notify(msg, "error");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", style: { marginBottom: 10 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary small", onClick: startUpload, children: "+ \u4E0A\u4F20\u7D20\u6750" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", style: { width: 220 }, placeholder: "\u641C\u7D22\u540D\u79F0/\u7528\u9014/\u6587\u4EF6\u540D", value: keyword, onChange: (e) => setKeyword(e.target.value), onKeyDown: (e) => {
        if (e.key === "Enter") load(keyword);
      } }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => load(keyword), children: "\u641C\u7D22" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-muted ts-small", children: "\u7D20\u6750\u6587\u4EF6\u53EA\u4FDD\u5B58\u5728\u672C\u673A .dsh-touchstone/materials/\uFF08\u4E0D\u5165 Git\uFF09\uFF1B\u5143\u6570\u636E\u968F Git\u3002" })
    ] }),
    form ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "ts-card-title", children: "\u4E0A\u4F20\u6D4B\u8BD5\u7D20\u6750" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-form-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u6587\u4EF6 *" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref: fileRef, type: "file", onChange: (e) => setForm({ ...form, file: e.target.files?.[0] || null }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u7D20\u6750\u540D\u79F0" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", value: form.name || "", onChange: (e) => setForm({ ...form, name: e.target.value }), placeholder: "\u9ED8\u8BA4\u4F7F\u7528\u6587\u4EF6\u540D" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u7528\u9014\u8BF4\u660E" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { className: "ts-textarea", value: form.usageDesc || "", onChange: (e) => setForm({ ...form, usageDesc: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u4E0A\u4F20\u65F6\u6587\u4EF6\u540D" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", value: form.uploadFileName || "", onChange: (e) => setForm({ ...form, uploadFileName: e.target.value }), placeholder: "\u53EF\u9009\uFF1A\u9875\u9762\u8981\u6C42\u7684\u4E0A\u4F20\u6587\u4EF6\u540D" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary", onClick: save, children: "\u4E0A\u4F20" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn", onClick: () => setForm(null), children: "\u53D6\u6D88" })
      ] })
    ] }) : null,
    items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.name }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: item.fileName }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ts-muted ts-small", children: [
          (Number(item.size || 0) / 1024).toFixed(1),
          " KB \xB7 ",
          fmtTime(item.createdAt)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flex: 1 } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => {
          const url = `/api/touchstone/config/materials/file?workspaceId=${encodeURIComponent(wsId)}&id=${encodeURIComponent(item.id)}`;
          window.open(url, "_blank");
        }, children: "\u9884\u89C8/\u4E0B\u8F7D" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small danger", onClick: () => remove(item), children: "\u5220\u9664" })
      ] }),
      item.usageDesc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-muted ts-small ts-space-top", children: item.usageDesc }) : null
    ] }, item.id)),
    !items.length && !form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-empty", children: "\u7D20\u6750\u5E93\u4E3A\u7A7A\u3002" }) : null
  ] });
}
function DomainsTab({ wsId, notify, onChanged }) {
  const [items, setItems] = (0, import_react.useState)([]);
  const [form, setForm] = (0, import_react.useState)(null);
  const load = (0, import_react.useCallback)(async () => {
    try {
      const data = await apiGet("/api/touchstone/config/domains", { workspaceId: wsId });
      setItems(data.items || []);
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  }, [wsId, notify]);
  (0, import_react.useEffect)(() => {
    load();
  }, [load]);
  const save = async () => {
    if (!form) return;
    try {
      if (form.id) await apiPost("/api/touchstone/config/domains/update", { workspaceId: wsId, id: form.id, ...form });
      else await apiPost("/api/touchstone/config/domains", { workspaceId: wsId, ...form });
      setForm(null);
      await load();
      notify("\u4E1A\u52A1\u57DF\u5DF2\u4FDD\u5B58");
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const move = async (item, delta) => {
    try {
      await apiPost("/api/touchstone/config/domains/update", { workspaceId: wsId, id: item.id, sortOrder: Number(item.sortOrder || 0) + delta });
      await load();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const remove = async (item) => {
    if (!window.confirm(`\u5220\u9664\u4E1A\u52A1\u57DF\u300C${item.name}\u300D\uFF1F\uFF08\u4E0D\u4F1A\u5220\u9664\u4E1A\u52A1\u7EBF\uFF09`)) return;
    try {
      await apiPost("/api/touchstone/config/domains/delete", { workspaceId: wsId, id: item.id });
      await load();
      notify("\u5DF2\u5220\u9664\u4E1A\u52A1\u57DF");
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", style: { marginBottom: 10 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary small", onClick: () => setForm({ code: "", name: "", description: "" }), children: "+ \u65B0\u589E\u4E1A\u52A1\u57DF" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: load, children: "\u5237\u65B0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-muted ts-small", children: "\u4E1A\u52A1\u57DF\u7528\u4E8E\u4E1A\u52A1\u7EBF\u770B\u677F\u5206\u7EC4\u6392\u5E8F\uFF1B\u4E1A\u52A1\u7EBF\u540D\u79F0\u5B57\u7B26\u4E32\u4ECD\u4F5C\u4E3A\u5C55\u793A\u5B57\u6BB5\u4FDD\u7559\u3002" })
    ] }),
    form ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "ts-card-title", children: form.id ? "\u7F16\u8F91\u4E1A\u52A1\u57DF" : "\u65B0\u589E\u4E1A\u52A1\u57DF" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-form-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u7F16\u53F7" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", value: form.code || "", onChange: (e) => setForm({ ...form, code: e.target.value }), placeholder: "\u4F8B\u5982 A" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u540D\u79F0 *" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", value: form.name || "", onChange: (e) => setForm({ ...form, name: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u8BF4\u660E" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { className: "ts-textarea", value: form.description || "", onChange: (e) => setForm({ ...form, description: e.target.value }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary", onClick: save, children: "\u4FDD\u5B58" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn", onClick: () => setForm(null), children: "\u53D6\u6D88" })
      ] })
    ] }) : null,
    items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: item.code }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.name }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ts-muted ts-small", children: [
          "\u6392\u5E8F ",
          item.sortOrder
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flex: 1 } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => move(item, -1), children: "\u4E0A\u79FB" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => move(item, 1), children: "\u4E0B\u79FB" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => setForm({ ...item }), children: "\u7F16\u8F91" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small danger", onClick: () => remove(item), children: "\u5220\u9664" })
      ] }),
      item.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-muted ts-small ts-space-top", children: item.description }) : null
    ] }, item.id)),
    !items.length && !form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-empty", children: "\u8FD8\u6CA1\u6709\u4E1A\u52A1\u57DF\u3002" }) : null
  ] });
}
function RulesTab({ wsId, notify, onChanged }) {
  const [items, setItems] = (0, import_react.useState)([]);
  const [revisions, setRevisions] = (0, import_react.useState)([]);
  const [form, setForm] = (0, import_react.useState)(null);
  const [showRevisions, setShowRevisions] = (0, import_react.useState)(null);
  const load = (0, import_react.useCallback)(async () => {
    try {
      const data = await apiGet("/api/touchstone/config/rules", { workspaceId: wsId });
      setItems(data.items || []);
      setRevisions(data.revisions || []);
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  }, [wsId, notify]);
  (0, import_react.useEffect)(() => {
    load();
  }, [load]);
  const save = async () => {
    if (!form) return;
    const payload = {
      workspaceId: wsId,
      id: form.id,
      title: form.title,
      content: form.content,
      trigger: form.trigger,
      keywords: form.keywordsText ? form.keywordsText.split(/[\n,，]/).map((x) => x.trim()).filter(Boolean) : [],
      enabled: form.enabled !== false
    };
    try {
      if (form.id) await apiPost("/api/touchstone/config/rules/update", payload);
      else await apiPost("/api/touchstone/config/rules", payload);
      setForm(null);
      await load();
      notify("\u89C4\u5219\u5DF2\u4FDD\u5B58");
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const toggle = async (item) => {
    try {
      await apiPost("/api/touchstone/config/rules/update", { workspaceId: wsId, id: item.id, enabled: !item.enabled });
      await load();
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const remove = async (item) => {
    if (!window.confirm(`\u5220\u9664\u89C4\u5219\u300C${item.title}\u300D\uFF1F\u4FEE\u8BA2\u5386\u53F2\u4F1A\u4FDD\u7559\u3002`)) return;
    try {
      await apiPost("/api/touchstone/config/rules/delete", { workspaceId: wsId, id: item.id });
      await load();
      notify("\u5DF2\u5220\u9664\u89C4\u5219");
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", style: { marginBottom: 10 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary small", onClick: () => setForm({ title: "", content: "", trigger: "always_on", keywordsText: "", enabled: true }), children: "+ \u65B0\u589E\u89C4\u5219" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: load, children: "\u5237\u65B0" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-muted ts-small", children: "always_on \u6BCF\u6761\u6B65\u9AA4\u63D0\u793A\u8BCD\u90FD\u4F1A\u6CE8\u5165\uFF1Bkeywords \u4EC5\u5F53\u547D\u4E2D\u6B65\u9AA4\u6807\u9898/\u76EE\u6807/\u8BF4\u660E/\u83DC\u5355\u540D\u65F6\u6CE8\u5165\u3002" })
    ] }),
    form ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "ts-card-title", children: form.id ? "\u7F16\u8F91\u89C4\u5219" : "\u65B0\u589E\u89C4\u5219" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-form-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u6807\u9898 *" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", value: form.title || "", onChange: (e) => setForm({ ...form, title: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u89E6\u53D1\u65B9\u5F0F" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", { className: "ts-select", value: form.trigger || "always_on", onChange: (e) => setForm({ ...form, trigger: e.target.value }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "always_on", children: "always_on\uFF08\u5E38\u9A7B\u6CE8\u5165\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "keywords", children: "keywords\uFF08\u5173\u952E\u8BCD\u547D\u4E2D\u6CE8\u5165\uFF09" })
        ] }),
        (form.trigger || "always_on") === "keywords" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u5173\u952E\u8BCD\uFF08\u9017\u53F7\u6216\u6362\u884C\u5206\u9694\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", value: form.keywordsText || "", onChange: (e) => setForm({ ...form, keywordsText: e.target.value }) })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u5185\u5BB9 *" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { className: "ts-textarea", rows: 5, value: form.content || "", onChange: (e) => setForm({ ...form, content: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "\u542F\u7528" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", checked: form.enabled !== false, onChange: (e) => setForm({ ...form, enabled: e.target.checked }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary", onClick: save, children: "\u4FDD\u5B58" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn", onClick: () => setForm(null), children: "\u53D6\u6D88" })
      ] })
    ] }) : null,
    items.map((item) => {
      const revs = revisions.filter((r) => r.ruleId === item.id);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { tone: item.enabled ? "ok" : "", children: item.enabled ? "\u542F\u7528" : "\u505C\u7528" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: item.trigger === "keywords" ? `\u5173\u952E\u8BCD\uFF1A${(item.keywords || []).join("\u3001") || "\u672A\u8BBE\u7F6E"}` : "always_on" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ts-muted ts-small", children: [
            "\u4FEE\u8BA2 ",
            revs.length || item.revision || 1,
            " \xB7 ",
            fmtTime(item.updatedAt)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flex: 1 } }),
          revs.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => setShowRevisions(showRevisions === item.id ? null : item.id), children: showRevisions === item.id ? "\u6536\u8D77\u4FEE\u8BA2" : `\u4FEE\u8BA2\u5386\u53F2\uFF08${revs.length}\uFF09` }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => setForm({ ...item, keywordsText: (item.keywords || []).join(", ") }), children: "\u7F16\u8F91" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => toggle(item), children: item.enabled ? "\u505C\u7528" : "\u542F\u7528" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small danger", onClick: () => remove(item), children: "\u5220\u9664" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-small ts-space-top", style: { whiteSpace: "pre-wrap" }, children: item.content }),
        showRevisions === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-space-top", children: revs.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row ts-small", style: { alignItems: "flex-start" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: String(r.action || "").toUpperCase() }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ts-muted", children: [
            "v",
            r.version,
            " \xB7 ",
            fmtTime(r.createdAt),
            " \xB7 ",
            r.changedBy || "-"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flex: 1 } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { style: { maxWidth: "60%" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: r.title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { whiteSpace: "pre-wrap" }, children: r.content })
          ] })
        ] }, r.id)) }) : null
      ] }, item.id);
    }),
    !items.length && !form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-empty", children: "\u89C4\u5219\u5E93\u4E3A\u7A7A\u3002" }) : null
  ] });
}
function MenusTab({ wsId, notify, onChanged, accounts }) {
  const [data, setData] = (0, import_react.useState)(null);
  const [keyword, setKeyword] = (0, import_react.useState)("");
  const [page, setPage] = (0, import_react.useState)(1);
  const [apiPath, setApiPath] = (0, import_react.useState)("/prod-api/system/menu/list");
  const [accountId, setAccountId] = (0, import_react.useState)("");
  const [syncing, setSyncing] = (0, import_react.useState)(false);
  const load = (0, import_react.useCallback)(async (kw = keyword, p = page) => {
    try {
      const res = await apiGet("/api/touchstone/config/menus", { workspaceId: wsId, keyword: kw, page: p, pageSize: 50 });
      setData(res);
      setApiPath(res.apiPath || "/prod-api/system/menu/list");
      if (res.sync?.status === "syncing") {
        setSyncing(true);
        setTimeout(() => {
          load(kw, p);
          onChanged?.();
        }, 1500);
      } else setSyncing(false);
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  }, [wsId, keyword, page, notify, onChanged]);
  (0, import_react.useEffect)(() => {
    load("", 1);
  }, [wsId]);
  const activeAccounts = (accounts || []).filter((a) => a.isActive !== false);
  const startSync = async () => {
    try {
      await apiPost("/api/touchstone/config/menus/sync", { workspaceId: wsId, accountId: accountId || void 0, apiPath: apiPath.trim() || void 0 });
      setSyncing(true);
      notify("\u5DF2\u5F00\u59CB\u83DC\u5355\u540C\u6B65\uFF1Adsh \u4F1A\u8BDD\u767B\u5F55 \u2192 \u6293\u53D6\u83DC\u5355 \u2192 \u89C4\u5219/AI \u5339\u914D");
      setTimeout(() => load(keyword, page), 1e3);
      onChanged?.();
    } catch (e) {
      notify(String(e.message || e), "error");
      setSyncing(false);
    }
  };
  const sync = data?.sync || {};
  const summary = data?.summary || {};
  const totalPages = Math.max(1, Math.ceil((data?.total || 0) / (data?.pageSize || 50)));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "ts-card-title", children: "\u83DC\u5355\u540C\u6B65" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, { tone: sync.status === "done" ? "ok" : sync.status === "failed" ? "err" : sync.status === "syncing" ? "warn" : "", children: [
          sync.status || "idle",
          sync.stage ? ` \xB7 ${sync.stage}` : ""
        ] }),
        sync.message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-small", children: sync.message }) : null,
        sync.syncedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ts-muted ts-small", children: [
          "\u4E0A\u6B21\u540C\u6B65 ",
          fmtTime(sync.syncedAt),
          " \xB7 \u8D26\u53F7 ",
          sync.sourceAccount || "-"
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "ts-small", children: "\u767B\u5F55\u8D26\u53F7" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", { className: "ts-select", value: accountId, onChange: (e) => setAccountId(e.target.value), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "", children: "\u9ED8\u8BA4\u7B2C\u4E00\u4E2A\u542F\u7528\u8D26\u53F7" }),
          activeAccounts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", { value: a.id, children: [
            a.roleLabel || a.username,
            "\uFF08",
            a.username,
            "\uFF09"
          ] }, a.id))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "ts-small", children: "\u83DC\u5355\u63A5\u53E3\u8DEF\u5F84" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input ts-mono", style: { flex: 1, minWidth: 220 }, value: apiPath, onChange: (e) => setApiPath(e.target.value) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn primary small", disabled: syncing, onClick: startSync, children: syncing ? "\u540C\u6B65\u4E2D\u2026" : "\u540C\u6B65\u83DC\u5355" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => load(keyword, page), children: "\u5237\u65B0" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-muted ts-small ts-space-top", children: [
        "\u6D41\u7A0B\uFF1Adsh \u4F1A\u8BDD\uFF08CUA/\u6D4F\u89C8\u5668\u5DE5\u5177\uFF09\u767B\u5F55\u88AB\u6D4B\u7CFB\u7EDF\u5E76\u56DE\u4F20 token \u2192 \u63D2\u4EF6 HTTP \u6293\u53D6\u83DC\u5355\u63A5\u53E3 \u2192 \u89C4\u5219 + AI \u5339\u914D\u672A\u7ED1\u5B9A page_path \u7684\u6B65\u9AA4\u5E76\u76F4\u63A5\u5199\u56DE\u5F53\u524D\u751F\u6548\u7248\u672C\u3002\u89C4\u5219 ",
        sync.matchedRule ?? 0,
        " / AI ",
        sync.matchedAi ?? 0,
        " / \u83DC\u5355 ",
        sync.menuCount ?? (data?.items?.length || 0),
        "\uFF1B\u6B65\u9AA4\u7ED1\u5B9A ",
        summary.boundSteps ?? sync.boundSteps ?? 0,
        "/",
        summary.totalSteps ?? sync.totalSteps ?? 0,
        "\uFF0C\u8FC7\u671F ",
        summary.staleCount ?? 0,
        "\u3002"
      ] })
    ] }),
    summary.staleSteps?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "ts-card-title", children: "\u9875\u9762\u5730\u5740\u53EF\u80FD\u5DF2\u8FC7\u671F\uFF08\u4E0D\u5728\u83DC\u5355\u4E2D\uFF09" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-col", children: summary.staleSteps.slice(0, 20).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row ts-small", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, { children: [
          s.lineCode,
          " ",
          s.lineName
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-mono ts-muted", children: s.pagePath })
      ] }, `${s.bizlineId}-${s.stepId}`)) })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row", style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "ts-card-title", style: { margin: 0 }, children: [
          "\u83DC\u5355\u9875\uFF08",
          data?.total ?? 0,
          "\uFF09"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { className: "ts-input", style: { width: 240 }, placeholder: "\u641C\u7D22\u83DC\u5355\u94FE/\u540D\u79F0/\u8DEF\u7531/\u7EC4\u4EF6", value: keyword, onChange: (e) => setKeyword(e.target.value), onKeyDown: (e) => {
          if (e.key === "Enter") {
            setPage(1);
            load(keyword, 1);
          }
        } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", onClick: () => {
          setPage(1);
          load(keyword, 1);
        }, children: "\u641C\u7D22" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flex: 1 } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", disabled: page <= 1, onClick: () => {
          const p = page - 1;
          setPage(p);
          load(keyword, p);
        }, children: "\u4E0A\u4E00\u9875" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "ts-small", children: [
          page,
          "/",
          totalPages
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "ts-btn small", disabled: page >= totalPages, onClick: () => {
          const p = page + 1;
          setPage(p);
          load(keyword, p);
        }, children: "\u4E0B\u4E00\u9875" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-col", children: [
        (data?.items || []).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-row ts-small", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-mono", children: m.routePath }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: m.name }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-muted", children: m.menuChain }),
          m.isHidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "\u9690\u85CF" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ts-muted ts-mono", style: { marginLeft: "auto" }, children: m.component })
        ] }, m.id)),
        !(data?.items || []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-empty", children: "\u6682\u65E0\u83DC\u5355\u6570\u636E\uFF0C\u70B9\u51FB\u201C\u540C\u6B65\u83DC\u5355\u201D\u3002" }) : null
      ] })
    ] })
  ] });
}
function ConfigPanel({ wsId, notify, onChanged }) {
  const [sub, setSub] = (0, import_react.useState)("environments");
  const [accounts, setAccounts] = (0, import_react.useState)([]);
  const loadAccounts = (0, import_react.useCallback)(async () => {
    if (!wsId) return;
    try {
      const data = await apiGet("/api/touchstone/config/accounts", { workspaceId: wsId });
      setAccounts(data.items || []);
    } catch {
    }
  }, [wsId]);
  (0, import_react.useEffect)(() => {
    loadAccounts();
  }, [loadAccounts, sub]);
  if (!wsId) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-pane", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-empty", children: "\u8BF7\u5148\u9009\u62E9\u6216\u521B\u5EFA\u5DE5\u4F5C\u533A\u3002" }) });
  const tabs = [
    ["environments", "\u88AB\u6D4B\u5730\u5740"],
    ["accounts", "\u6D4B\u8BD5\u8D26\u53F7\u672C"],
    ["materials", "\u6D4B\u8BD5\u7D20\u6750\u5E93"],
    ["menus", "\u9879\u76EE\u83DC\u5355"],
    ["domains", "\u4E1A\u52A1\u57DF"],
    ["rules", "\u9879\u76EE\u89C4\u5219"]
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ts-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ts-row", style: { marginBottom: 10 }, children: tabs.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: `ts-btn small ${sub === key ? "primary" : ""}`, onClick: () => setSub(key), children: label }, key)) }),
    sub === "environments" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnvironmentsTab, { wsId, notify, onChanged }) : null,
    sub === "accounts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountsTab, { wsId, notify, onChanged }) : null,
    sub === "materials" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MaterialsTab, { wsId, notify, onChanged }) : null,
    sub === "menus" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenusTab, { wsId, notify, onChanged, accounts }) : null,
    sub === "domains" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DomainsTab, { wsId, notify, onChanged }) : null,
    sub === "rules" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RulesTab, { wsId, notify, onChanged }) : null
  ] });
}

// src/client/index.jsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var PANEL_ID = "touchstone";
var WS_STORAGE_KEY = "dsh-touchstone.workspaceId";
var STATUS_LABEL = {
  pending: "\u5F85\u6267\u884C",
  running: "\u6267\u884C\u4E2D",
  passed: "\u901A\u8FC7",
  failed: "\u5931\u8D25",
  cancelled: "\u5DF2\u53D6\u6D88",
  error: "\u9519\u8BEF",
  skipped: "\u5DF2\u8DF3\u8FC7"
};
var VERSION_STATUS_LABEL = { active: "\u751F\u6548\u4E2D", proposed: "\u5F85\u542F\u7528", archived: "\u5DF2\u5F52\u6863", dismissed: "\u5DF2\u5FFD\u7565" };
var SOURCE_LABEL = { manual: "\u624B\u5DE5\u7F16\u8F91", chat: "\u804A\u5929\u4FEE\u6539", self_heal: "\u81EA\u6108\u5EFA\u8BAE", git: "Git \u5F71\u54CD\u8C03\u6574", import: "\u5BFC\u5165", menu_sync: "\u83DC\u5355\u540C\u6B65", ai_rewrite: "AI \u6539\u5199" };
var CHANNEL_LABEL = { session: "dsh \u4F1A\u8BDD", terminal: "dsh \u7EC8\u7AEF" };
var STAGE_LABEL = { prepare: "\u6570\u636E\u51C6\u5907", check: "\u524D\u7F6E\u68C0\u67E5", test: "\u4E1A\u52A1\u6D4B\u8BD5" };
var TOOL_TITLES = {
  touchstone_project_status: "\u8BD5\u91D1\u77F3 \xB7 \u9879\u76EE\u6982\u89C8",
  touchstone_bizline_list: "\u8BD5\u91D1\u77F3 \xB7 \u4E1A\u52A1\u7EBF\u5217\u8868",
  touchstone_bizline_get: "\u8BD5\u91D1\u77F3 \xB7 \u8BFB\u53D6\u4E1A\u52A1\u7EBF",
  touchstone_bizline_create: "\u8BD5\u91D1\u77F3 \xB7 \u65B0\u5EFA\u4E1A\u52A1\u7EBF",
  touchstone_bizline_apply_steps: "\u8BD5\u91D1\u77F3 \xB7 \u751F\u6210\u5F85\u542F\u7528\u7248\u672C",
  touchstone_bizline_versions: "\u8BD5\u91D1\u77F3 \xB7 \u7248\u672C\u5386\u53F2",
  touchstone_run_start: "\u8BD5\u91D1\u77F3 \xB7 \u53D1\u8D77\u8FD0\u884C",
  touchstone_run_get: "\u8BD5\u91D1\u77F3 \xB7 \u8FD0\u884C\u8BE6\u60C5",
  touchstone_run_list: "\u8BD5\u91D1\u77F3 \xB7 \u8FD0\u884C\u5217\u8868",
  touchstone_run_cancel: "\u8BD5\u91D1\u77F3 \xB7 \u53D6\u6D88\u8FD0\u884C",
  touchstone_run_wait: "\u8BD5\u91D1\u77F3 \xB7 \u7B49\u5F85\u8FD0\u884C",
  touchstone_heal_proposals: "\u8BD5\u91D1\u77F3 \xB7 \u5F85\u542F\u7528\u7248\u672C",
  touchstone_git_sync: "\u8BD5\u91D1\u77F3 \xB7 Git \u5F71\u54CD\u540C\u6B65",
  touchstone_config_summary: "\u8BD5\u91D1\u77F3 \xB7 \u9879\u76EE\u914D\u7F6E\u6982\u89C8",
  touchstone_environment_list: "\u8BD5\u91D1\u77F3 \xB7 \u88AB\u6D4B\u5730\u5740",
  touchstone_account_list: "\u8BD5\u91D1\u77F3 \xB7 \u6D4B\u8BD5\u8D26\u53F7\u672C",
  touchstone_material_list: "\u8BD5\u91D1\u77F3 \xB7 \u6D4B\u8BD5\u7D20\u6750\u5E93",
  touchstone_menu_list: "\u8BD5\u91D1\u77F3 \xB7 \u9879\u76EE\u83DC\u5355",
  touchstone_rule_list: "\u8BD5\u91D1\u77F3 \xB7 \u9879\u76EE\u89C4\u5219",
  touchstone_run_actions: "\u8BD5\u91D1\u77F3 \xB7 \u6267\u884C\u6B65\u9AA4\u52A8\u4F5C"
};
function statusClass(status) {
  if (status === "passed" || status === "active" || status === "ok") return "ok";
  if (status === "failed" || status === "error" || status === "rejected") return "err";
  if (status === "running" || status === "proposed" || status === "pending" || status === "skipped") return "warn";
  return "";
}
function fmtTime2(iso) {
  if (!iso) return "-";
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}
function fmtRate(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return "0";
  const r = Math.round(n * 1e3) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}
function clone(value) {
  return typeof structuredClone === "function" ? structuredClone(value) : JSON.parse(JSON.stringify(value));
}
function Badge2({ children, tone }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `ts-chip ${tone || ""}`, children });
}
var RUN_STATUS_LABELS = { passed: "\u901A\u8FC7", failed: "\u5931\u8D25", pending: "\u5F85\u6D4B", skipped: "\u8DF3\u8FC7", running: "\u6267\u884C\u4E2D", cancelling: "\u4E2D\u65AD\u4E2D", cancelled: "\u5DF2\u4E2D\u65AD" };
function runStatusTone(status) {
  const s = String(status || "").toLowerCase();
  if (["passed", "pass", "success", "ok"].includes(s)) return "passed";
  if (["failed", "fail", "error"].includes(s)) return "failed";
  if (["skipped", "skip"].includes(s)) return "skipped";
  if (s === "running") return "running";
  if (s === "cancelling") return "cancelling";
  if (s === "cancelled" || s === "canceled") return "cancelled";
  return "pending";
}
function cardBorderTone(status) {
  const tone = runStatusTone(status);
  return tone === "passed" || tone === "failed" || tone === "skipped" ? tone : "pending";
}
function StatusPill({ status }) {
  if (String(status || "").toLowerCase() === "waiting_relay") {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-status is-running", children: "\u7B49\u5F85\u53D1\u9001" });
  }
  const tone = runStatusTone(status);
  const label = tone === "cancelling" ? "\u4E2D\u65AD\u4E2D" : RUN_STATUS_LABELS[tone] || tone;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `ts-status is-${tone}`, children: label });
}
function ToolCard(props) {
  const block = props.block || {};
  let argsText = "";
  try {
    argsText = block.argsRaw || block.call && block.call.argsRaw || "";
  } catch {
    argsText = "";
  }
  const parts = [];
  for (const item of block.content || []) {
    if (item && item.type === "text") parts.push(item.text);
    else parts.push(JSON.stringify(item));
  }
  const resultText = parts.join("\n");
  const title = TOOL_TITLES[props.toolName] || `\u8BD5\u91D1\u77F3\u5DE5\u5177 \xB7 ${props.toolName || ""}`;
  let summary = "";
  if (props.toolName === "touchstone_bizline_apply_steps" && resultText) {
    try {
      const parsed = JSON.parse(resultText);
      summary = parsed.message || parsed.diffSummary || "";
    } catch {
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-tool-card", "data-touchstone-card": "tool", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-tool-card-title", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-tool-card-meta", children: [
      "\u9636\u6BB5\uFF1A",
      props.phase || "unknown",
      summary ? ` \xB7 ${summary}` : ""
    ] }),
    argsText ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-tool-card-body", children: [
      "\u5165\u53C2\uFF1A",
      argsText.length > 500 ? `${argsText.slice(0, 500)}\u2026` : argsText
    ] }) : null,
    resultText ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("pre", { className: "ts-pre", children: resultText.length > 4e3 ? `${resultText.slice(0, 4e3)}\u2026` : resultText }) : null
  ] });
}
function DiffView({ diff, summary }) {
  if (!diff) return null;
  const unchanged = !diff.changed;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-small", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "\u5DEE\u5F02\u6458\u8981\uFF1A" }),
      summary || (unchanged ? "\u65E0\u6B65\u9AA4\u53D8\u5316" : "")
    ] }),
    diff.added?.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-diff-added", children: [
      "\u65B0\u589E\uFF1A",
      diff.added.map((s) => s.title).join("\u3001")
    ] }) : null,
    diff.removed?.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-diff-removed", children: [
      "\u5220\u9664\uFF1A",
      diff.removed.map((s) => s.title).join("\u3001")
    ] }) : null,
    diff.modified?.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-diff-modified", children: [
      "\u4FEE\u6539\uFF1A",
      diff.modified.map((s) => `${s.title}\uFF08${s.fields.join("\u3001")}\uFF09`).join("\uFF1B")
    ] }) : null,
    diff.reordered ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-warn", children: "\u8C03\u6574\u4E86\u6B65\u9AA4\u987A\u5E8F" }) : null
  ] });
}
function StepList({ steps, materials = [] }) {
  if (!steps?.length) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-empty", children: "\u6682\u65E0\u6B65\u9AA4" });
  const matName = (id) => materials.find((m) => m.id === id)?.name || id;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-step", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-step-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-step-title", children: [
        index + 1,
        ". ",
        step.title
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { children: CHANNEL_LABEL[step.exec?.kind] || "dsh \u4F1A\u8BDD" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { children: STAGE_LABEL[step.stage] || step.stage || "\u4E1A\u52A1\u6D4B\u8BD5" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-muted ts-mono", children: step.id })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dl", { className: "ts-step-grid", children: [
      step.goal ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "\u76EE\u6807" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: step.goal })
      ] }) : null,
      step.description ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "\u64CD\u4F5C\u8BF4\u660E" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: step.description })
      ] }) : null,
      step.expected ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "\u9A8C\u6536\u6807\u51C6" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: step.expected })
      ] }) : null,
      step.menu_name || step.entry_name || step.button_name ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "\u5165\u53E3\u7EBF\u7D22" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: [step.menu_name && `\u83DC\u5355\uFF1A${step.menu_name}`, step.entry_name && `\u5165\u53E3\uFF1A${step.entry_name}`, step.button_name && `\u6309\u94AE\uFF1A${step.button_name}`].filter(Boolean).join("\uFF1B") })
      ] }) : null,
      step.page_path ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "\u9875\u9762\u5730\u5740" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { className: "ts-mono", children: step.page_path })
      ] }) : null,
      step.material_ids?.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "\u7ED1\u5B9A\u7D20\u6750" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: step.material_ids.map(matName).join("\u3001") })
      ] }) : null,
      step.exec?.kind === "terminal" || step.exec?.command ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "\u7EC8\u7AEF\u547D\u4EE4" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { className: "ts-mono", children: step.exec.command || "\uFF08\u672A\u586B\u5199\uFF09" })
      ] }) : null
    ] })
  ] }, step.id || index)) });
}
function StepEditor({ steps, onChange, materials = [], menuItems = [] }) {
  const patchStep = (index, patch) => {
    const next = clone(steps);
    next[index] = { ...next[index], ...patch };
    onChange(next);
  };
  const patchExec = (index, patch) => {
    const next = clone(steps);
    const current = next[index].exec && typeof next[index].exec === "object" ? next[index].exec : { kind: "session" };
    next[index].exec = { ...current, ...patch };
    onChange(next);
  };
  const move = (index, delta) => {
    const target = index + delta;
    if (target < 0 || target >= steps.length) return;
    const next = clone(steps);
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    onChange(next);
  };
  const remove = (index) => {
    const next = clone(steps);
    next.splice(index, 1);
    onChange(next);
  };
  const add = () => onChange([...clone(steps), { title: `\u6B65\u9AA4 ${steps.length + 1}`, goal: "", description: "", expected: "", stage: "test", page_path: "", material_ids: [], exec: { kind: "session" } }]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
    steps.map((step, index) => {
      const kind = step.exec?.kind === "terminal" ? "terminal" : "session";
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-step", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-step-head", style: { marginBottom: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-step-title", children: [
            "\u6B65\u9AA4 ",
            index + 1
          ] }),
          step.id ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-muted ts-mono", children: step.id }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: "info", children: "\u65B0\u589E\u6B65\u9AA4" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => move(index, -1), disabled: index === 0, children: "\u4E0A\u79FB" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => move(index, 1), disabled: index === steps.length - 1, children: "\u4E0B\u79FB" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small danger", onClick: () => remove(index), disabled: steps.length <= 1, children: "\u5220\u9664" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-form-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u6807\u9898" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", value: step.title || "", onChange: (e) => patchStep(index, { title: e.target.value }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u76EE\u6807" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { className: "ts-textarea", value: step.goal || "", onChange: (e) => patchStep(index, { goal: e.target.value }), placeholder: "\u8FD9\u4E00\u6B65\u8981\u5B8C\u6210/\u9A8C\u8BC1\u4EC0\u4E48\uFF08\u4E1A\u52A1\u8BED\u8A00\uFF09" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u64CD\u4F5C\u8BF4\u660E" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { className: "ts-textarea", value: step.description || "", onChange: (e) => patchStep(index, { description: e.target.value }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u9A8C\u6536\u6807\u51C6" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { className: "ts-textarea", value: step.expected || "", onChange: (e) => patchStep(index, { expected: e.target.value }), placeholder: "\u53EF\u89C2\u5BDF\u7684\u4E1A\u52A1\u7ED3\u679C\uFF0C\u4E0D\u8981\u5199\u6B7B\u63D0\u793A\u539F\u6587" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u9636\u6BB5" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: "ts-select", value: step.stage || "test", onChange: (e) => patchStep(index, { stage: e.target.value }), children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "prepare", children: "\u6570\u636E\u51C6\u5907\uFF08prepare\uFF09" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "check", children: "\u524D\u7F6E\u68C0\u67E5\uFF08check\uFF09" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "test", children: "\u4E1A\u52A1\u6D4B\u8BD5\uFF08test\uFF09" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u6267\u884C\u901A\u9053" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: "ts-select", value: kind, onChange: (e) => patchExec(index, { kind: e.target.value }), children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "session", children: "dsh \u4F1A\u8BDD" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "terminal", children: "dsh \u7EC8\u7AEF" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: kind === "terminal" ? "\u6267\u884C\u547D\u4EE4 *" : "\u53C2\u8003\u547D\u4EE4" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input ts-mono", value: step.exec?.command || "", onChange: (e) => patchExec(index, { command: e.target.value }), placeholder: kind === "terminal" ? "\u4F8B\u5982 npm test \u6216 echo ok" : "\u53EF\u9009\uFF1B\u7EC8\u7AEF\u6B65\u9AA4\u5FC5\u586B" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u83DC\u5355 / \u5165\u53E3 / \u6309\u94AE" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", style: { flex: 1, minWidth: 90 }, placeholder: "\u83DC\u5355\u540D", value: step.menu_name || "", onChange: (e) => patchStep(index, { menu_name: e.target.value }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", style: { flex: 1, minWidth: 90 }, placeholder: "\u5165\u53E3\u540D", value: step.entry_name || "", onChange: (e) => patchStep(index, { entry_name: e.target.value }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", style: { flex: 1, minWidth: 90 }, placeholder: "\u6309\u94AE\u540D", value: step.button_name || "", onChange: (e) => patchStep(index, { button_name: e.target.value }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u9875\u9762\u5730\u5740" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input ts-mono", style: { flex: 1, minWidth: 140 }, placeholder: "/system/auth/dept", value: step.page_path || "", onChange: (e) => patchStep(index, { page_path: e.target.value }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: "ts-select", style: { maxWidth: 320 }, value: "", onChange: (e) => {
              if (e.target.value) patchStep(index, { page_path: e.target.value });
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "", children: "\u4ECE\u9879\u76EE\u83DC\u5355\u9009\u62E9\u2026" }),
              menuItems.map((m) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: m.routePath, children: [
                m.menuChain || m.name,
                " \u2192 ",
                m.routePath
              ] }, m.id))
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u7ED1\u5B9A\u7D20\u6750" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("select", { className: "ts-select", multiple: true, size: Math.min(6, Math.max(2, materials.length || 2)), value: step.material_ids || [], onChange: (e) => patchStep(index, { material_ids: [...e.target.selectedOptions].map((o) => o.value) }), children: materials.map((m) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: m.id, children: [
            m.name,
            "\uFF08",
            m.fileName,
            "\uFF09"
          ] }, m.id)) })
        ] })
      ] }, step.id || index);
    }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-space-top", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn", onClick: add, children: "+ \u6DFB\u52A0\u6B65\u9AA4" }) })
  ] });
}
function NewBizlineForm({ onSubmit, onCancel, busy }) {
  const [name2, setName] = (0, import_react2.useState)("");
  const [domain, setDomain] = (0, import_react2.useState)("");
  const [description, setDescription] = (0, import_react2.useState)("");
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-card", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "ts-card-title", children: "\u65B0\u5EFA\u4E1A\u52A1\u7EBF" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-form-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u540D\u79F0 *" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", value: name2, onChange: (e) => setName(e.target.value), placeholder: "\u4F8B\u5982 \u8BA2\u5355\u7BA1\u7406" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u6240\u5C5E\u57DF" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", value: domain, onChange: (e) => setDomain(e.target.value), placeholder: "\u9ED8\u8BA4\uFF1A\u672A\u5206\u7EC4" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u8BF4\u660E" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { className: "ts-textarea", value: description, onChange: (e) => setDescription(e.target.value) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row ts-space-top", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn primary", disabled: busy || !name2.trim(), onClick: () => onSubmit({ name: name2.trim(), domain: domain.trim(), description: description.trim() }), children: "\u521B\u5EFA" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn", onClick: onCancel, children: "\u53D6\u6D88" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-muted", children: "\u521B\u5EFA\u540E\u4F1A\u751F\u6210\u521D\u59CB\u7248\u672C v1\uFF08\u76F4\u63A5\u751F\u6548\uFF09\uFF0C\u968F\u540E\u53EF\u7F16\u8F91\u6B65\u9AA4\u6216\u8BA9 AI \u4FEE\u6539\u3002" })
    ] })
  ] });
}
function MetaEditor({ meta, domains = [], busyKey, onSave, onCancel }) {
  const [draft, setDraft] = (0, import_react2.useState)(null);
  (0, import_react2.useEffect)(() => {
    setDraft({
      code: meta?.code || "",
      name: meta?.name || "",
      domain: meta?.domain || "",
      domainCode: meta?.domainCode || "",
      description: meta?.description || "",
      dependencies: meta?.dependencies || "",
      criteria: meta?.criteria || "",
      cleanup: meta?.cleanup || "",
      enabled: meta?.enabled !== false,
      sortOrder: meta?.sortOrder ?? 0,
      prerequisites: Array.isArray(meta?.prerequisites) ? clone(meta.prerequisites) : []
    });
  }, [meta?.id]);
  if (!draft) return null;
  const setPrereq = (idx, patch) => {
    const next = clone(draft.prerequisites);
    next[idx] = { ...next[idx], ...patch };
    setDraft({ ...draft, prerequisites: next });
  };
  const setWhere = (idx, patch) => {
    const next = clone(draft.prerequisites);
    next[idx] = { ...next[idx], where_to_add: { ...next[idx].where_to_add || {}, ...patch } };
    setDraft({ ...draft, prerequisites: next });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-detail", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("h2", { style: { margin: 0, fontSize: 17 }, children: [
      "\u7F16\u8F91\u4E1A\u52A1\u7EBF\u5143\u4FE1\u606F \xB7 ",
      draft.name
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-form-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u7F16\u53F7" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", value: draft.code, onChange: (e) => setDraft({ ...draft, code: e.target.value }), placeholder: "\u4F8B\u5982 R01" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u540D\u79F0 *" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", value: draft.name, onChange: (e) => setDraft({ ...draft, name: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u6240\u5C5E\u57DF" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", style: { flex: 1 }, value: draft.domain, onChange: (e) => setDraft({ ...draft, domain: e.target.value }), placeholder: "\u4F8B\u5982 \u7528\u6237\u4E0E\u6743\u9650\uFF08\u7CFB\u7EDF\u7BA1\u7406\uFF09" }),
          domains.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: "ts-select", value: draft.domainCode || "", onChange: (e) => {
            const d = domains.find((x) => x.code === e.target.value);
            setDraft({ ...draft, domainCode: e.target.value, ...d ? { domain: d.name } : {} });
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "", children: "\u9009\u62E9\u4E1A\u52A1\u57DF\u2026" }),
            domains.map((d) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: d.code, children: [
              d.code,
              " ",
              d.name
            ] }, d.id))
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u6392\u5E8F" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", type: "number", value: draft.sortOrder, onChange: (e) => setDraft({ ...draft, sortOrder: Number(e.target.value) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u542F\u7528" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: draft.enabled, onChange: (e) => setDraft({ ...draft, enabled: e.target.checked }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u8BF4\u660E" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { className: "ts-textarea", value: draft.description, onChange: (e) => setDraft({ ...draft, description: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u8D70\u901A\u5224\u636E" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { className: "ts-textarea", value: draft.criteria, onChange: (e) => setDraft({ ...draft, criteria: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u524D\u7F6E\u4F9D\u8D56" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { className: "ts-textarea", value: draft.dependencies, onChange: (e) => setDraft({ ...draft, dependencies: e.target.value }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { children: "\u6E05\u7406\u7EA6\u5B9A" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { className: "ts-textarea", value: draft.cleanup, onChange: (e) => setDraft({ ...draft, cleanup: e.target.value }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "\u524D\u7F6E\u6570\u636E\u58F0\u660E" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => setDraft({ ...draft, prerequisites: [...draft.prerequisites, { key: "", label: "", kind: "data", strategy: "check", required: true, where_to_add: { page_path: "", menu_name: "", hint: "" } }] }), children: "+ \u6DFB\u52A0\u524D\u7F6E\u6570\u636E" })
        ] }),
        draft.prerequisites.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row ts-space-top", style: { alignItems: "flex-start" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", style: { width: 110 }, placeholder: "key", value: p.key || "", onChange: (e) => setPrereq(idx, { key: e.target.value }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", style: { flex: 1, minWidth: 160 }, placeholder: "label\uFF08\u4E1A\u52A1\u63CF\u8FF0\uFF09", value: p.label || "", onChange: (e) => setPrereq(idx, { label: e.target.value }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { className: "ts-select", style: { width: 100 }, value: p.strategy || "check", onChange: (e) => setPrereq(idx, { strategy: e.target.value }), children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "check", children: "\u68C0\u67E5" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "prepare", children: "\u51C6\u5907" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", style: { width: 120 }, placeholder: "\u4F4D\u7F6E page_path", value: p.where_to_add?.page_path || "", onChange: (e) => setWhere(idx, { page_path: e.target.value }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", style: { width: 120 }, placeholder: "\u83DC\u5355\u540D", value: p.where_to_add?.menu_name || "", onChange: (e) => setWhere(idx, { menu_name: e.target.value }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "ts-small", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "checkbox", checked: p.required !== false, onChange: (e) => setPrereq(idx, { required: e.target.checked }) }),
            " \u5FC5\u987B"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small danger", onClick: () => setDraft({ ...draft, prerequisites: draft.prerequisites.filter((_, i) => i !== idx) }), children: "\u5220\u9664" })
        ] }, idx)),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-muted ts-small ts-space-top", children: "\u6570\u636E\u51C6\u5907/\u524D\u7F6E\u68C0\u67E5\u6B65\u9AA4\u7684 data_meta.provides/checks \u5F15\u7528\u7684 key \u5FC5\u987B\u5728\u6B64\u58F0\u660E\u3002" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn primary", disabled: busyKey === "save-meta", onClick: () => onSave(draft), children: "\u4FDD\u5B58" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn", onClick: onCancel, children: "\u53D6\u6D88" })
      ] })
    ] })
  ] });
}
function RunDetailModal({ workspaceId, runId, onClose, onCancel, onActivate }) {
  const [run, setRun] = (0, import_react2.useState)(null);
  const [error, setError] = (0, import_react2.useState)("");
  const load = (0, import_react2.useCallback)(async () => {
    try {
      const data = await apiGet("/api/touchstone/run", { workspaceId, id: runId });
      setRun(data.run);
      setError("");
    } catch (e) {
      setError(String(e.message || e));
    }
  }, [workspaceId, runId]);
  (0, import_react2.useEffect)(() => {
    load();
    const timer = setInterval(() => {
      if (!run || ["running"].includes(run.status)) load();
    }, 1500);
    return () => clearInterval(timer);
  }, [load, run?.status]);
  if (!run) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-modal-backdrop", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-modal", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "\u8FD0\u884C\u8BE6\u60C5" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn", onClick: onClose, children: "\u5173\u95ED" })
      ] }),
      error ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-err ts-space-top", children: error }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-muted ts-space-top", children: "\u52A0\u8F7D\u4E2D\u2026" })
    ] }) });
  }
  const heal = run.heal;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-modal-backdrop", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-modal", onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("strong", { children: [
        run.bizlineName,
        " \xB7 v",
        run.version
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: statusClass(run.status), children: STATUS_LABEL[run.status] || run.status }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-muted", children: [
        fmtTime2(run.startedAt),
        " \u2192 ",
        fmtTime2(run.finishedAt)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
      run.status === "running" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn danger small", onClick: () => onCancel(run.id), children: "\u53D6\u6D88\u8FD0\u884C" }) : null,
      run.reportPath ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => window.open(`/api/touchstone/run/report?workspaceId=${encodeURIComponent(workspaceId)}&id=${encodeURIComponent(run.id)}`, "_blank"), children: "\u6253\u5F00\u62A5\u544A" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: onClose, children: "\u5173\u95ED" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-muted ts-space-top", children: [
      "\u8FD0\u884C ID\uFF1A",
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-mono", children: run.id }),
      run.summary ? ` \xB7 ${run.summary}` : ""
    ] }),
    error ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-err", children: error }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-space-top", children: run.steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-step", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-step-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-step-title", children: [
          index + 1,
          ". ",
          step.title
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { children: CHANNEL_LABEL[step.channel] || step.channel }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: statusClass(step.status), children: STATUS_LABEL[step.status] || step.status }),
        step.durationMs != null ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-muted", children: [
          step.durationMs,
          " ms"
        ] }) : null,
        step.exitCode != null ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-muted", children: [
          "\u9000\u51FA\u7801 ",
          step.exitCode
        ] }) : null
      ] }),
      step.error ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-err ts-space-top", children: step.error }) : null,
      step.output ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { className: "ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("summary", { className: "ts-small", children: "\u67E5\u770B\u8F93\u51FA / \u8BC1\u636E" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("pre", { className: "ts-pre", children: step.output })
      ] }) : null
    ] }, step.stepId || index)) }),
    heal ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "ts-card-title", children: "\u5931\u8D25\u5206\u6790\u4E0E\u81EA\u6108" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: statusClass(heal.status), children: heal.status }),
        heal.verdict ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { children: heal.verdict }) : null,
        heal.proposalVersion ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Badge2, { tone: "info", children: [
          "\u5DF2\u751F\u6210\u5F85\u542F\u7528\u7248\u672C v",
          heal.proposalVersion
        ] }) : null
      ] }),
      heal.summary ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-space-top", children: heal.summary }) : null,
      heal.rationale ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-muted ts-space-top", children: [
        "\u4F9D\u636E\uFF1A",
        heal.rationale
      ] }) : null,
      heal.reason ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-muted ts-space-top", children: heal.reason }) : null,
      heal.error ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-err ts-space-top", children: heal.error }) : null,
      heal.proposalVersion ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-row ts-space-top", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "ts-btn primary small", onClick: () => onActivate(run.bizlineId, heal.proposalVersion), children: [
        "\u8BBE\u4E3A\u751F\u6548 v",
        heal.proposalVersion
      ] }) }) : null
    ] }) : null
  ] }) });
}
function DetailDrawer({ title, onClose, children }) {
  (0, import_react2.useEffect)(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-drawer-root", role: "dialog", "aria-modal": "true", "aria-label": title, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-drawer-mask", onClick: onClose }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-drawer-panel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-drawer-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { className: "ts-drawer-title", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-drawer-close", "aria-label": "\u5173\u95ED", onClick: onClose, children: "\xD7" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-drawer-body", children })
    ] })
  ] });
}
function BizlineDetail(props) {
  const {
    detail,
    viewedVersion,
    editing,
    draftSteps,
    editNote,
    busyKey,
    materials = [],
    menuItems = [],
    rewritePreview = null,
    onRefresh,
    onEditStart,
    onEditCancel,
    onDraftChange,
    onNoteChange,
    onSaveSteps,
    onActivate,
    onDismiss,
    onRun,
    onViewVersion,
    onViewActive,
    onOpenRun,
    onOpenChat,
    onClearImpact,
    onToggleEnabled,
    onDeleteBizline,
    onEditMeta,
    onStartRewrite,
    onApplyRewrite,
    onCancelRewrite
  } = props;
  if (!detail) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-detail", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-empty", children: "\u52A0\u8F7D\u4E1A\u52A1\u7EBF\u8BE6\u60C5\u4E2D\u2026" }) });
  }
  const { bizline, activeVersionData, latestVersionData, versions, runs } = detail;
  const hasProposed = latestVersionData && latestVersionData.version !== bizline.activeVersion && latestVersionData.status === "proposed";
  const viewing = viewedVersion?.version || activeVersionData;
  const viewingIsActive = viewing && viewing.version === bizline.activeVersion;
  const displaySteps = editing ? draftSteps : viewing?.steps || [];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-detail", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { style: { margin: 0, fontSize: 17 }, children: bizline.name }),
      bizline.code ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { children: bizline.code }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { children: bizline.domain || "\u672A\u5206\u7EC4" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Badge2, { tone: "ok", children: [
        "\u751F\u6548 v",
        bizline.activeVersion
      ] }),
      bizline.latestVersion !== bizline.activeVersion ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Badge2, { tone: "warn", children: [
        "\u6700\u65B0 v",
        bizline.latestVersion
      ] }) : null,
      bizline.enabled === false ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: "warn", children: "\u5DF2\u505C\u7528" }) : null,
      bizline.impacted ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: "warn", children: "\u6709\u4EE3\u7801\u6539\u52A8" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "ts-btn primary small", disabled: busyKey === "run" || bizline.enabled === false, onClick: () => onRun(bizline.id, bizline.activeVersion), children: [
        "\u53D1\u8D77\u8FD0\u884C\uFF08\u751F\u6548 v",
        bizline.activeVersion,
        "\uFF09"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onOpenChat(bizline), children: "\u8BA9 AI \u4FEE\u6539" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", disabled: busyKey === `rewrite-${bizline.id}`, onClick: () => onStartRewrite?.(bizline), children: busyKey === `rewrite-${bizline.id}` ? "\u6539\u5199\u4E2D\u2026" : "AI \u6539\u5199\u6B65\u9AA4" }),
      !editing ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: onEditStart, children: "\u7F16\u8F91\u6B65\u9AA4" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onEditMeta?.(bizline), children: "\u7F16\u8F91\u5143\u4FE1\u606F" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onToggleEnabled?.(bizline), children: bizline.enabled === false ? "\u542F\u7528" : "\u505C\u7528" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small danger", onClick: () => onDeleteBizline?.(bizline), children: "\u79FB\u5165\u56DE\u6536\u7AD9" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: onRefresh, children: "\u5237\u65B0" })
    ] }),
    bizline.description ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-muted ts-space-top", children: bizline.description }) : null,
    bizline.prerequisites?.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-muted ts-small ts-space-top", children: [
      "\u524D\u7F6E\u6570\u636E\uFF1A",
      bizline.prerequisites.map((p) => `${p.key}\uFF08${p.label}\uFF09`).join("\uFF1B")
    ] }) : null,
    rewritePreview && rewritePreview.bizlineId === bizline.id ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-card", style: { borderColor: "var(--dsw-alias-state-warn-primary)" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "ts-card-title", children: "AI \u6539\u5199\u9884\u89C8\uFF08\u5C06\u751F\u6210\u5F85\u542F\u7528\u7248\u672C\uFF0C\u4E0D\u81EA\u52A8\u751F\u6548\uFF09" }),
      rewritePreview.summary ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-small", children: rewritePreview.summary }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-muted ts-small ts-space-top", children: [
        "\u5DEE\u5F02\u6458\u8981\uFF1A",
        rewritePreview.diffSummary || "\u65E0\u6B65\u9AA4\u53D8\u5316"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-small ts-space-top", children: [
        "\u6539\u5199\u540E\u6B65\u9AA4\uFF08",
        rewritePreview.steps?.length || 0,
        " \u6B65\uFF09\uFF1A",
        rewritePreview.steps?.map((s, i) => `${i + 1}. ${s.title}`).join("\uFF1B")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn primary small", disabled: busyKey === "apply-rewrite", onClick: () => onApplyRewrite?.(), children: "\u786E\u8BA4\u5E76\u751F\u6210\u5F85\u542F\u7528\u7248\u672C" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onCancelRewrite?.(), children: "\u53D6\u6D88" })
      ] })
    ] }) : null,
    bizline.impacted ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-banner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
        "Git \u6539\u52A8\u5F71\u54CD\uFF1A",
        bizline.impacted.reason || bizline.impacted.summary || "\u4EE3\u7801\u53D8\u66F4\u53EF\u80FD\u5F71\u54CD\u672C\u6761\u4E1A\u52A1\u7EBF",
        "\uFF08",
        String(bizline.impacted.commit || "").slice(0, 7),
        "\uFF09"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onClearImpact(bizline.id), children: "\u6E05\u9664\u6807\u8BB0" })
    ] }) : null,
    hasProposed && !editing ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-banner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
        "\u5B58\u5728\u5F85\u542F\u7528\u7248\u672C v",
        latestVersionData.version,
        "\uFF08",
        SOURCE_LABEL[latestVersionData.source] || latestVersionData.source,
        "\uFF09\uFF1A",
        latestVersionData.note
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onViewVersion(bizline.id, latestVersionData.version), children: "\u67E5\u770B\u5DEE\u5F02" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn primary small", disabled: busyKey === `activate-${latestVersionData.version}`, onClick: () => onActivate(bizline.id, latestVersionData.version), children: "\u8BBE\u4E3A\u751F\u6548" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", disabled: busyKey === "run", onClick: () => onRun(bizline.id, latestVersionData.version), children: "\u7528\u6B64\u7248\u672C\u8FD0\u884C" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onDismiss(bizline.id, latestVersionData.version), children: "\u5FFD\u7565" })
    ] }) : null,
    editing ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("h3", { className: "ts-card-title", children: [
        "\u7F16\u8F91\u6B65\u9AA4\uFF08\u57FA\u4E8E\u6700\u65B0\u7248\u672C v",
        bizline.latestVersion,
        "\uFF0C\u4FDD\u5B58\u540E\u751F\u6210\u5F85\u542F\u7528\u7248\u672C\uFF09"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StepEditor, { steps: draftSteps, onChange: onDraftChange, materials, menuItems }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "ts-muted", children: "\u4FEE\u6539\u8BF4\u660E\uFF1A" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { className: "ts-input", value: editNote, onChange: (e) => onNoteChange(e.target.value), placeholder: "\u4F8B\u5982\uFF1A\u8C03\u6574\u7B2C\u4E8C\u6B65\u9A8C\u6536\u6807\u51C6" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn primary", disabled: busyKey === "save-steps", onClick: onSaveSteps, children: "\u4FDD\u5B58\u4E3A\u65B0\u7248\u672C\uFF08\u5F85\u542F\u7528\uFF09" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn", onClick: onEditCancel, children: "\u53D6\u6D88" })
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("h3", { className: "ts-card-title", style: { margin: 0 }, children: [
          "\u6B65\u9AA4 \xB7 \u6B63\u5728\u67E5\u770B v",
          viewing?.version,
          viewing ? `\uFF08${VERSION_STATUS_LABEL[viewing.status] || viewing.status}\uFF09` : ""
        ] }),
        !viewingIsActive ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: onViewActive, children: "\u56DE\u5230\u751F\u6548\u7248\u672C" }) : null,
        viewing && viewing.version !== bizline.activeVersion && viewing.status !== "dismissed" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small primary", disabled: busyKey === `activate-${viewing.version}`, onClick: () => onActivate(bizline.id, viewing.version), children: viewing.status === "archived" ? "\u6062\u590D\u4E3A\u751F\u6548" : "\u8BBE\u4E3A\u751F\u6548" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", disabled: busyKey === "run", onClick: () => onRun(bizline.id, viewing.version), children: "\u7528\u6B64\u7248\u672C\u8FD0\u884C" })
        ] }) : null
      ] }),
      viewedVersion?.diff ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-space-top", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DiffView, { diff: viewedVersion.diff, summary: viewedVersion.diffSummary }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StepList, { steps: displaySteps, materials })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "ts-card-title", children: "\u7248\u672C\u5386\u53F2" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-col", children: versions.map((v) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: statusClass(v.status), children: VERSION_STATUS_LABEL[v.status] || v.status }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("strong", { children: [
          "v",
          v.version
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { children: SOURCE_LABEL[v.source] || v.source }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-small", children: v.note }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-muted ts-small", children: fmtTime2(v.createdAt) }),
        v.analysis?.summary ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-muted ts-small", children: [
          "\xB7 ",
          v.analysis.summary
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onViewVersion(bizline.id, v.version), children: "\u67E5\u770B" }),
        v.status === "proposed" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small primary", disabled: busyKey === `activate-${v.version}`, onClick: () => onActivate(bizline.id, v.version), children: "\u8BBE\u4E3A\u751F\u6548" }) : null,
        v.status === "proposed" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", disabled: busyKey === "run", onClick: () => onRun(bizline.id, v.version), children: "\u8FD0\u884C\u4E00\u6B21" }) : null,
        v.status === "proposed" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onDismiss(bizline.id, v.version), children: "\u5FFD\u7565" }) : null,
        v.status !== "proposed" && v.status !== "dismissed" && v.version !== bizline.activeVersion ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", disabled: busyKey === `activate-${v.version}`, onClick: () => onActivate(bizline.id, v.version), children: "\u6062\u590D\u4E3A\u751F\u6548" }) : null
      ] }, v.version)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "ts-card-title", children: "\u6700\u8FD1\u8FD0\u884C" }),
      runs?.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-col", children: runs.map((r) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: statusClass(r.status), children: STATUS_LABEL[r.status] || r.status }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-small", children: [
          "v",
          r.version
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-muted ts-small", children: fmtTime2(r.startedAt) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-small", children: r.summary || "" }),
        r.healStatus === "proposed" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Badge2, { tone: "info", children: [
          "\u81EA\u6108\u5EFA\u8BAE v",
          r.healProposalVersion
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onOpenRun(r.id), children: "\u8BE6\u60C5" })
      ] }, r.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-muted", children: "\u6682\u65E0\u8FD0\u884C\u8BB0\u5F55" })
    ] })
  ] });
}
function ProposalsTab({ proposals, busyKey, onActivate, onDismiss, onRun, onOpenBizline }) {
  if (!proposals?.length) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-pane", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-empty", children: "\u6682\u65E0\u5F85\u542F\u7528\u7248\u672C\u3002\u804A\u5929\u4FEE\u6539\u3001\u81EA\u6108\u5EFA\u8BAE\u3001Git \u5F71\u54CD\u8C03\u6574\u548C\u624B\u5DE5\u7F16\u8F91\u90FD\u4F1A\u751F\u6210\u5F85\u542F\u7528\u7248\u672C\uFF0C\u786E\u8BA4\u540E\u624D\u4F1A\u751F\u6548\u3002" }) });
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-pane", children: proposals.map((p) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-card", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: p.bizlineName }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Badge2, { tone: "warn", children: [
        "\u5F85\u542F\u7528 v",
        p.version
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { children: SOURCE_LABEL[p.source] || p.source }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-muted ts-small", children: fmtTime2(p.createdAt) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onOpenBizline(p.bizlineId), children: "\u67E5\u770B\u4E1A\u52A1\u7EBF" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn primary small", disabled: busyKey === `activate-${p.bizlineId}-${p.version}`, onClick: () => onActivate(p.bizlineId, p.version), children: "\u8BBE\u4E3A\u751F\u6548" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", disabled: busyKey === "run", onClick: () => onRun(p.bizlineId, p.version), children: "\u7528\u6B64\u7248\u672C\u8FD0\u884C" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onDismiss(p.bizlineId, p.version), children: "\u5FFD\u7565" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-space-top", children: p.note }),
    p.analysis?.summary ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-muted ts-space-top", children: [
      "\u5206\u6790\u7ED3\u8BBA\uFF1A",
      p.analysis.summary
    ] }) : null,
    p.analysis?.rationale ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-muted", children: [
      "\u4F9D\u636E\uFF1A",
      p.analysis.rationale
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-space-top", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DiffView, { diff: p.diff, summary: p.diffSummary }) })
  ] }, `${p.bizlineId}-${p.version}`)) });
}
function RunsTab({ runs, activeRunId, onOpenRun, onCancel, onRefresh, onShowBizline }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: onRefresh, children: "\u5237\u65B0" }),
      activeRunId ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Badge2, { tone: "warn", children: [
        "\u6B63\u5728\u8FD0\u884C\uFF1A",
        activeRunId
      ] }) : null
    ] }),
    !runs?.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-empty", children: "\u6682\u65E0\u8FD0\u884C\u8BB0\u5F55" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-col", children: runs.map((r) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-card", style: { marginTop: 0 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: statusClass(r.status), children: STATUS_LABEL[r.status] || r.status }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: r.bizlineName }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-small", children: [
          "v",
          r.version
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-muted ts-small", children: [
          fmtTime2(r.startedAt),
          " \u2192 ",
          fmtTime2(r.finishedAt)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onShowBizline(r.bizlineId), children: "\u4E1A\u52A1\u7EBF" }),
        r.status === "running" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small danger", onClick: () => onCancel(r.id), children: "\u53D6\u6D88" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => onOpenRun(r.id), children: "\u8BE6\u60C5" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-small ts-space-top", children: r.summary || "" }),
      r.heal?.status ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row ts-space-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Badge2, { tone: statusClass(r.heal.status), children: [
          "\u81EA\u6108\uFF1A",
          r.heal.status
        ] }),
        r.heal.verdict ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { children: r.heal.verdict }) : null,
        r.heal.proposalVersion ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Badge2, { tone: "info", children: [
          "\u5F85\u542F\u7528 v",
          r.heal.proposalVersion
        ] }) : null
      ] }) : null
    ] }, r.id)) })
  ] });
}
function TouchstoneApp(props) {
  const { onOpenChat, onInitWorkspace } = props;
  const [workspaces, setWorkspaces] = (0, import_react2.useState)([]);
  const [wsId, setWsId] = (0, import_react2.useState)(() => {
    try {
      return localStorage.getItem(WS_STORAGE_KEY) || "";
    } catch {
      return "";
    }
  });
  const [overview, setOverview] = (0, import_react2.useState)(null);
  const [runs, setRuns] = (0, import_react2.useState)([]);
  const [tab, setTab] = (0, import_react2.useState)("bizlines");
  const [selectedId, setSelectedId] = (0, import_react2.useState)(null);
  const [detail, setDetail] = (0, import_react2.useState)(null);
  const [viewedVersion, setViewedVersion] = (0, import_react2.useState)(null);
  const [editing, setEditing] = (0, import_react2.useState)(false);
  const [draftSteps, setDraftSteps] = (0, import_react2.useState)([]);
  const [editNote, setEditNote] = (0, import_react2.useState)("");
  const [newOpen, setNewOpen] = (0, import_react2.useState)(false);
  const [busyKey, setBusyKey] = (0, import_react2.useState)("");
  const [toast, setToast] = (0, import_react2.useState)(null);
  const [runModalId, setRunModalId] = (0, import_react2.useState)(null);
  const [fatal, setFatal] = (0, import_react2.useState)("");
  const [materials, setMaterials] = (0, import_react2.useState)([]);
  const [menuItems, setMenuItems] = (0, import_react2.useState)([]);
  const [domains, setDomains] = (0, import_react2.useState)([]);
  const [metaEditor, setMetaEditor] = (0, import_react2.useState)(null);
  const [rewritePreview, setRewritePreview] = (0, import_react2.useState)(null);
  const [recycleOpen, setRecycleOpen] = (0, import_react2.useState)(false);
  const [recycleItems, setRecycleItems] = (0, import_react2.useState)([]);
  const toastTimer = (0, import_react2.useRef)(null);
  const polling = (0, import_react2.useRef)(false);
  const selectedRef = (0, import_react2.useRef)(null);
  selectedRef.current = selectedId;
  const notify = (0, import_react2.useCallback)((text, type = "info") => {
    setToast({ text, type });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4500);
  }, []);
  const loadWorkspaces = (0, import_react2.useCallback)(async () => {
    try {
      const data = await apiGet("/api/touchstone/workspaces");
      const list = data.workspaces || [];
      setWorkspaces(list);
      setFatal("");
      setWsId((prev) => {
        if (prev && list.some((w) => w.workspaceId === prev)) return prev;
        const next = list[0]?.workspaceId || "";
        try {
          if (next) localStorage.setItem(WS_STORAGE_KEY, next);
        } catch {
        }
        return next;
      });
    } catch (e) {
      setFatal(String(e.message || e));
    }
  }, []);
  const loadOverview = (0, import_react2.useCallback)(async (workspaceId) => {
    const id = workspaceId || wsId;
    if (!id) return;
    try {
      const data = await apiGet("/api/touchstone/overview", { workspaceId: id });
      setOverview(data);
      setFatal("");
    } catch (e) {
      setFatal(String(e.message || e));
    }
  }, [wsId]);
  const loadRuns = (0, import_react2.useCallback)(async (workspaceId) => {
    const id = workspaceId || wsId;
    if (!id) return;
    try {
      const data = await apiGet("/api/touchstone/runs", { workspaceId: id });
      setRuns(data.runs || []);
    } catch {
    }
  }, [wsId]);
  const loadDetail = (0, import_react2.useCallback)(async (bizlineId) => {
    const id = bizlineId || selectedRef.current;
    if (!wsId || !id) {
      setDetail(null);
      return;
    }
    try {
      const data = await apiGet("/api/touchstone/bizline", { workspaceId: wsId, id });
      setDetail(data);
    } catch (e) {
      setDetail(null);
    }
  }, [wsId]);
  const loadAux = (0, import_react2.useCallback)(async (workspaceId) => {
    const id = workspaceId || wsId;
    if (!id) {
      setMaterials([]);
      setMenuItems([]);
      setDomains([]);
      return;
    }
    try {
      const [mat, dom, menu] = await Promise.all([
        apiGet("/api/touchstone/config/materials", { workspaceId: id }),
        apiGet("/api/touchstone/config/domains", { workspaceId: id }),
        apiGet("/api/touchstone/config/menus", { workspaceId: id, pageSize: 200 })
      ]);
      setMaterials(mat.items || []);
      setDomains(dom.items || []);
      setMenuItems(menu.items || []);
    } catch {
    }
  }, [wsId]);
  (0, import_react2.useEffect)(() => {
    loadWorkspaces();
  }, [loadWorkspaces]);
  (0, import_react2.useEffect)(() => {
    if (!wsId) {
      setOverview(null);
      setRuns([]);
      return;
    }
    loadOverview(wsId);
    loadRuns(wsId);
    loadAux(wsId);
    if (selectedRef.current) loadDetail(selectedRef.current);
  }, [wsId, loadOverview, loadRuns, loadDetail, loadAux]);
  (0, import_react2.useEffect)(() => {
    if (!wsId) return void 0;
    const timer = setInterval(() => {
      if (polling.current) return;
      polling.current = true;
      Promise.all([
        loadOverview(wsId),
        tab === "runs" ? loadRuns(wsId) : Promise.resolve()
      ]).finally(() => {
        polling.current = false;
      });
    }, 2500);
    return () => clearInterval(timer);
  }, [wsId, tab, loadOverview, loadRuns]);
  (0, import_react2.useEffect)(() => {
    if (tab === "runs" && wsId) loadRuns(wsId);
  }, [tab, wsId, loadRuns]);
  const withBusy = async (key, fn) => {
    setBusyKey(key);
    try {
      await fn();
    } catch (e) {
      notify(String(e.message || e), "error");
    } finally {
      setBusyKey("");
    }
  };
  const selectWorkspace = (event) => {
    const next = event.target.value;
    setWsId(next);
    try {
      localStorage.setItem(WS_STORAGE_KEY, next);
    } catch {
    }
    setSelectedId(null);
    setDetail(null);
    setViewedVersion(null);
    setEditing(false);
    setOverview(null);
  };
  const selectBizline = (id) => {
    setTab("bizlines");
    setSelectedId(id);
    setViewedVersion(null);
    setEditing(false);
    loadDetail(id);
  };
  const clearSelection = () => {
    setSelectedId(null);
    setDetail(null);
    setViewedVersion(null);
    setEditing(false);
    setRewritePreview(null);
    setMetaEditor(null);
  };
  const switchTab = (next) => {
    setTab(next);
    if (next !== "bizlines" && selectedRef.current) clearSelection();
  };
  const refreshAll = async () => {
    await loadWorkspaces();
    if (wsId) {
      await loadOverview(wsId);
      await loadRuns(wsId);
      await loadAux(wsId);
      if (selectedId) await loadDetail(selectedId);
    }
  };
  const handleConfigChanged = async () => {
    if (!wsId) return;
    await loadOverview(wsId);
    await loadAux(wsId);
  };
  const handleSaveMeta = (patch) => withBusy("save-meta", async () => {
    if (!metaEditor) return;
    const meta = metaEditor;
    await apiPost("/api/touchstone/bizline/meta", { workspaceId: wsId, bizlineId: meta.id, patch });
    setMetaEditor(null);
    notify("\u4E1A\u52A1\u7EBF\u5143\u4FE1\u606F\u5DF2\u4FDD\u5B58");
    await loadOverview(wsId);
    if (selectedRef.current === meta.id) await loadDetail(meta.id);
  });
  const handleToggleEnabled = (bizline) => withBusy(`enable-${bizline.id}`, async () => {
    await apiPost("/api/touchstone/bizline/enable", { workspaceId: wsId, bizlineId: bizline.id, enabled: bizline.enabled === false });
    notify(bizline.enabled === false ? `\u5DF2\u542F\u7528\u300C${bizline.name}\u300D` : `\u5DF2\u505C\u7528\u300C${bizline.name}\u300D`);
    await loadOverview(wsId);
    if (selectedRef.current === bizline.id) await loadDetail(bizline.id);
  });
  const handleDeleteBizline = (bizline) => withBusy(`delete-${bizline.id}`, async () => {
    if (!window.confirm(`\u628A\u300C${bizline.name}\u300D\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F\u4E4B\u540E\u53EF\u4ECE\u56DE\u6536\u7AD9\u6062\u590D\u3002`)) return;
    await apiPost("/api/touchstone/bizline/delete", { workspaceId: wsId, bizlineId: bizline.id });
    notify(`\u5DF2\u5C06\u300C${bizline.name}\u300D\u79FB\u5165\u56DE\u6536\u7AD9`);
    setSelectedId(null);
    setDetail(null);
    setViewedVersion(null);
    setEditing(false);
    await loadOverview(wsId);
    if (recycleOpen) await loadRecycle();
  });
  const loadRecycle = async () => {
    try {
      const data = await apiGet("/api/touchstone/bizlines/recycle", { workspaceId: wsId });
      setRecycleItems(data.items || []);
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const toggleRecycle = async () => {
    const next = !recycleOpen;
    setRecycleOpen(next);
    if (next) await loadRecycle();
  };
  const handleRestoreBizline = (item) => withBusy(`restore-${item.id}`, async () => {
    await apiPost("/api/touchstone/bizline/restore", { workspaceId: wsId, bizlineId: item.id });
    notify(`\u5DF2\u6062\u590D\u300C${item.name}\u300D`);
    await loadRecycle();
    await loadOverview(wsId);
    selectBizline(item.id);
  });
  const handleStartRewrite = (bizline) => withBusy(`rewrite-${bizline.id}`, async () => {
    const data = await apiPost("/api/touchstone/bizline/rewrite-steps", { workspaceId: wsId, bizlineId: bizline.id });
    setRewritePreview({ bizlineId: bizline.id, baseVersion: data.baseVersion, summary: data.summary, steps: data.steps, diff: data.diff, diffSummary: data.diffSummary });
    setEditing(false);
    notify(`AI \u6539\u5199\u5B8C\u6210\uFF1A${data.diffSummary || "\u65E0\u5DEE\u5F02"}\uFF0C\u8BF7\u9884\u89C8\u540E\u786E\u8BA4`);
  });
  const handleApplyRewrite = () => withBusy("apply-rewrite", async () => {
    if (!rewritePreview) return;
    const data = await apiPost("/api/touchstone/bizline/steps", {
      workspaceId: wsId,
      bizlineId: rewritePreview.bizlineId,
      baseVersion: rewritePreview.baseVersion,
      steps: rewritePreview.steps,
      note: `AI \u6539\u5199\uFF1A${rewritePreview.summary || "\u6B65\u9AA4\u4F18\u5316"}`,
      source: "ai_rewrite"
    });
    const bizlineId = rewritePreview.bizlineId;
    setRewritePreview(null);
    notify(`\u5DF2\u751F\u6210\u5F85\u542F\u7528\u7248\u672C v${data.version.version}\uFF08${data.diffSummary}\uFF09\uFF0C\u5C1A\u672A\u751F\u6548`);
    await loadOverview(wsId);
    if (selectedRef.current === bizlineId) await loadDetail(bizlineId);
  });
  const handleCreateBizline = (payload) => withBusy("create", async () => {
    const data = await apiPost("/api/touchstone/bizlines", { workspaceId: wsId, ...payload });
    setNewOpen(false);
    notify(`\u5DF2\u521B\u5EFA\u4E1A\u52A1\u7EBF\u300C${data.bizline.name}\u300D\uFF08v1 \u5DF2\u751F\u6548\uFF09`);
    await loadOverview(wsId);
    selectBizline(data.bizline.id);
  });
  const handleEditStart = () => {
    if (!detail) return;
    const latest = detail.latestVersionData || detail.activeVersionData;
    setDraftSteps(clone(latest?.steps || []));
    setEditNote("");
    setEditing(true);
    setViewedVersion(null);
  };
  const handleSaveSteps = () => withBusy("save-steps", async () => {
    if (!detail) return;
    const data = await apiPost("/api/touchstone/bizline/steps", {
      workspaceId: wsId,
      bizlineId: detail.bizline.id,
      baseVersion: detail.bizline.latestVersion,
      steps: draftSteps,
      note: editNote
    });
    setEditing(false);
    notify(`\u5DF2\u751F\u6210\u5F85\u542F\u7528\u7248\u672C v${data.version.version}\uFF08${data.diffSummary}\uFF09\uFF0C\u5C1A\u672A\u751F\u6548`);
    await loadDetail(detail.bizline.id);
    await loadOverview(wsId);
  });
  const handleActivate = (bizlineId, version) => withBusy(`activate-${bizlineId}-${version}`, async () => {
    await apiPost("/api/touchstone/bizline/activate", { workspaceId: wsId, bizlineId, version });
    notify(`\u5DF2\u5C06 v${version} \u8BBE\u4E3A\u751F\u6548\u7248\u672C`);
    await loadOverview(wsId);
    if (selectedRef.current === bizlineId) await loadDetail(bizlineId);
  });
  const handleDismiss = (bizlineId, version) => withBusy(`dismiss-${bizlineId}-${version}`, async () => {
    await apiPost("/api/touchstone/bizline/dismiss", { workspaceId: wsId, bizlineId, version });
    notify(`\u5DF2\u5FFD\u7565\u5F85\u542F\u7528\u7248\u672C v${version}`);
    await loadOverview(wsId);
    if (selectedRef.current === bizlineId) await loadDetail(bizlineId);
  });
  const handleClearImpact = (bizlineId) => withBusy(`impact-${bizlineId}`, async () => {
    await apiPost("/api/touchstone/bizline/clear-impacted", { workspaceId: wsId, bizlineId });
    notify("\u5DF2\u6E05\u9664\u4EE3\u7801\u6539\u52A8\u6807\u8BB0");
    await loadOverview(wsId);
    if (selectedRef.current === bizlineId) await loadDetail(bizlineId);
  });
  const handleRun = (bizlineId, version) => withBusy("run", async () => {
    const data = await apiPost("/api/touchstone/run/start", { workspaceId: wsId, bizlineId, version });
    notify(`\u5DF2\u53D1\u8D77\u8FD0\u884C ${data.run.id}\uFF08v${data.run.version}\uFF09`);
    setRunModalId(data.run.id);
    await loadOverview(wsId);
    await loadRuns(wsId);
    if (selectedRef.current === bizlineId) await loadDetail(bizlineId);
  });
  const handleCancelRun = async (runId) => {
    try {
      await apiPost("/api/touchstone/run/cancel", { workspaceId: wsId, runId });
      notify("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u8FD0\u884C");
      await loadOverview(wsId);
      await loadRuns(wsId);
    } catch (e) {
      notify(String(e.message || e), "error");
    }
  };
  const handleGitSync = () => withBusy("git", async () => {
    const result = await apiPost("/api/touchstone/git/sync", { workspaceId: wsId });
    if (result.upToDate) notify(result.summary || "\u6CA1\u6709\u65B0\u7684\u4EE3\u7801\u63D0\u4EA4");
    else {
      const affected = (result.affected || []).map((a) => `${a.name}${a.proposalVersion ? `\uFF08\u5F85\u542F\u7528 v${a.proposalVersion}\uFF09` : ""}`).join("\u3001");
      notify(`Git \u540C\u6B65\u5B8C\u6210\uFF1A${result.summary || ""}${affected ? ` \xB7 \u53D7\u5F71\u54CD\uFF1A${affected}` : " \xB7 \u6CA1\u6709\u53D7\u5F71\u54CD\u7684\u4E1A\u52A1\u7EBF"}`);
    }
    await loadOverview(wsId);
    await loadRuns(wsId);
    if (selectedRef.current) await loadDetail(selectedRef.current);
  });
  const handleOpenChat = (bizline) => {
    if (!wsId) {
      notify("\u8BF7\u5148\u521B\u5EFA\u6216\u9009\u62E9\u5DE5\u4F5C\u533A", "error");
      return;
    }
    const prompt = `\u8BF7\u8BFB\u53D6\u8BD5\u91D1\u77F3\u4E1A\u52A1\u7EBF\u300C${bizline.name}\u300D\uFF08ID\uFF1A${bizline.id}\uFF09\u7684\u5F53\u524D\u6700\u65B0\u7248\u672C\u6B65\u9AA4\uFF0C\u7136\u540E\u6309\u6211\u7684\u8981\u6C42\u4FEE\u6539\uFF1A`;
    if (onOpenChat) onOpenChat(prompt, wsId);
    else notify("\u5B98\u65B9\u804A\u5929\u5165\u53E3\u4E0D\u53EF\u7528", "error");
  };
  const viewVersion = (bizlineId, version) => withBusy(`view-${version}`, async () => {
    const data = await apiGet("/api/touchstone/version", { workspaceId: wsId, bizlineId, version });
    setViewedVersion({ version: data.version, diff: data.diff, diffSummary: data.diffSummary });
    setEditing(false);
  });
  const grouped = (0, import_react2.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const bizline of overview?.bizlines || []) {
      const domain = bizline.domain || "\u672A\u5206\u7EC4";
      if (!map.has(domain)) map.set(domain, []);
      map.get(domain).push(bizline);
    }
    const order = new Map(domains.map((d, i) => [d.name, Number(d.sortOrder ?? i)]));
    return [...map.entries()].sort((a, b) => (order.get(a[0]) ?? 9999) - (order.get(b[0]) ?? 9999));
  }, [overview, domains]);
  const selectedWorkspace = workspaces.find((w) => w.workspaceId === wsId);
  const git = overview?.git;
  const activeRun = overview?.activeRun;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-app", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BrandLogo, { size: 34 }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-slogan", children: "\u5343\u9524\u767E\u6D4B \xB7 \u771F\u91D1\u81EA\u73B0" }),
      workspaces.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("select", { className: "ts-select", value: wsId, onChange: selectWorkspace, title: "\u5F53\u524D\u6D4B\u8BD5\u9879\u76EE\uFF08dsh \u5DE5\u4F5C\u533A\uFF09", children: workspaces.map((w) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: w.workspaceId, children: [
        w.title,
        "\uFF08",
        w.path,
        "\uFF09"
      ] }, w.workspaceId)) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: async () => {
        try {
          if (onInitWorkspace) await onInitWorkspace();
          await loadWorkspaces();
        } catch (e) {
          notify(String(e.message || e), "error");
        }
      }, children: "\u521D\u59CB\u5316\u9ED8\u8BA4\u5DE5\u4F5C\u533A" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-header-space" }),
      overview && !overview.modelAvailable ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: "warn", children: "\u672A\u914D\u7F6E\u9ED8\u8BA4\u6A21\u578B\uFF1A\u4F1A\u8BDD\u901A\u9053\u6B65\u9AA4\u9700\u5148\u8BBE\u7F6E\u6A21\u578B" }) : null,
      git?.isGit ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Badge2, { tone: git.pending ? "warn" : "ok", children: [
          "Git ",
          git.branch || "",
          " ",
          git.pending ? `\xB7 ${git.commitCount} \u4E2A\u65B0\u63D0\u4EA4\u5F85\u5206\u6790` : "\xB7 \u5DF2\u540C\u6B65"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", disabled: busyKey === "git" || git.syncing || !git.pending, onClick: handleGitSync, children: busyKey === "git" || git.syncing ? "\u5206\u6790\u4E2D\u2026" : "\u540C\u6B65\u4EE3\u7801\u53D8\u66F4" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { children: "\u975E Git \u4ED3\u5E93" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: refreshAll, children: "\u5237\u65B0" })
    ] }),
    toast ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `ts-toast ${toast.type === "error" ? "error" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: toast.text }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => setToast(null), children: "\xD7" })
    ] }) : null,
    fatal ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-banner", style: { margin: "12px 24px 0" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-err", children: fatal }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: refreshAll, children: "\u91CD\u8BD5" })
    ] }) : null,
    overview?.runReady && !overview.runReady.ok ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-banner", style: { margin: "12px 24px 0" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: "warn", children: "\u8FD0\u884C\u672A\u5C31\u7EEA" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: overview.runReady.issues.join("\uFF1B") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => setTab("config"), children: "\u53BB\u914D\u7F6E" })
    ] }) : null,
    overview?.runReady?.warnings?.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-muted ts-small", style: { margin: "6px 24px 0" }, children: [
      "\u914D\u7F6E\u63D0\u793A\uFF1A",
      overview.runReady.warnings.join("\uFF1B")
    ] }) : null,
    !wsId ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-pane", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-empty", children: "\u8FD8\u6CA1\u6709\u53EF\u7528\u7684 dsh \u5DE5\u4F5C\u533A\u3002\u8BF7\u5148\u5728 dsh \u4E2D\u65B0\u5EFA\u6216\u9009\u62E9\u5DE5\u4F5C\u533A\uFF0C\u518D\u56DE\u5230\u8FD9\u91CC\u3002" }) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-tabs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: `ts-tab ${tab === "bizlines" ? "active" : ""}`, onClick: () => switchTab("bizlines"), children: [
          "\u4E1A\u52A1\u7EBF\uFF08",
          overview?.bizlines?.length ?? 0,
          "\uFF09"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: `ts-tab ${tab === "proposals" ? "active" : ""}`, onClick: () => switchTab("proposals"), children: [
          "\u5F85\u542F\u7528\u7248\u672C\uFF08",
          overview?.proposals?.length ?? 0,
          "\uFF09"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: `ts-tab ${tab === "runs" ? "active" : ""}`, onClick: () => switchTab("runs"), children: "\u8FD0\u884C\u8BB0\u5F55" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: `ts-tab ${tab === "config" ? "active" : ""}`, onClick: () => switchTab("config"), children: "\u9879\u76EE\u914D\u7F6E" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
        selectedWorkspace ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-muted ts-small", style: { alignSelf: "center" }, children: selectedWorkspace.path }) : null
      ] }),
      activeRun ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-banner", style: { margin: "10px 24px 0" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Badge2, { tone: "warn", children: "\u8FD0\u884C\u4E2D" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
          activeRun.bizlineName,
          " v",
          activeRun.version,
          " \xB7 \u6B65\u9AA4 ",
          Math.min(activeRun.currentStepIndex + 1, activeRun.steps.length),
          "/",
          activeRun.steps.length
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", onClick: () => setRunModalId(activeRun.id), children: "\u67E5\u770B" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small danger", onClick: () => handleCancelRun(activeRun.id), children: "\u53D6\u6D88\u8FD0\u884C" })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-body", children: [
        tab === "config" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ConfigPanel, { wsId, notify, onChanged: handleConfigChanged }) : null,
        tab === "bizlines" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-split", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-sidebar ts-sidebar-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row", style: { marginBottom: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn primary small", onClick: () => setNewOpen((v) => !v), children: newOpen ? "\u6536\u8D77" : "+ \u65B0\u5EFA\u4E1A\u52A1\u7EBF" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-muted ts-small", children: [
              overview?.bizlines?.length ?? 0,
              " \u6761\u4E1A\u52A1\u7EBF"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { className: "ts-btn small", onClick: toggleRecycle, children: [
              "\u56DE\u6536\u7AD9",
              recycleItems.length ? `\uFF08${recycleItems.length}\uFF09` : ""
            ] })
          ] }),
          newOpen ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(NewBizlineForm, { busy: busyKey === "create", onSubmit: handleCreateBizline, onCancel: () => setNewOpen(false) }) : null,
          recycleOpen ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-card", style: { marginTop: 0 }, children: recycleItems.length ? recycleItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-row ts-small", style: { marginBottom: 4 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
              item.code,
              " ",
              item.name
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { flex: 1 } }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "ts-btn small", disabled: busyKey === `restore-${item.id}`, onClick: () => handleRestoreBizline(item), children: "\u6062\u590D" })
          ] }, item.id)) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-muted ts-small", children: "\u56DE\u6536\u7AD9\u4E3A\u7A7A" }) }) : null,
          grouped.length === 0 && !newOpen ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-empty", children: "\u8FD8\u6CA1\u6709\u4E1A\u52A1\u7EBF\u3002\u70B9\u51FB\u201C\u65B0\u5EFA\u4E1A\u52A1\u7EBF\u201D\u6216\u5728\u5B98\u65B9\u804A\u5929\u91CC\u8BA9 AI \u521B\u5EFA\u4E00\u6761\u3002" }) : null,
          grouped.map(([domain, list]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-domain-title", children: domain }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ts-line-grid", children: list.map((b) => {
              const activeForLine = activeRun && activeRun.bizlineId === b.id ? activeRun : null;
              const cardStatus = activeForLine ? activeForLine.status : b.lastRun?.status || "pending";
              const totalSteps = Number(b.stepCount) || 0;
              const activeDone = activeForLine ? activeForLine.steps.filter((s) => s.status === "passed" || s.status === "failed" || s.status === "skipped").length : Number(b.doneSteps) || 0;
              const doneSteps = Math.min(Math.max(activeDone, 0), totalSteps);
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `ts-line-item is-${cardBorderTone(cardStatus)} ${selectedId === b.id ? "selected" : ""}`, title: b.description || b.name, onClick: () => selectBizline(b.id), children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-lc-top", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-lc-code", children: b.code }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-lc-badges", children: [
                    b.enabled === false ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-lc-off-tag", children: "\u672A\u542F\u7528" }) : null,
                    b.impacted ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-lc-retest", children: "\u9700\u91CD\u6D4B" }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StatusPill, { status: cardStatus })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-lc-name", children: b.name }),
                totalSteps > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-lc-prog", title: `\u5DF2\u6267\u884C ${doneSteps} \u6B65\uFF0C\u5171 ${totalSteps} \u6B65`, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-lc-prog-track", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-lc-prog-fill", style: { width: `${Math.round(doneSteps / totalSteps * 100)}%` } }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-lc-prog-text", children: [
                    doneSteps,
                    " / ",
                    totalSteps,
                    " \u6B65"
                  ] })
                ] }) : null,
                Number(b.testCount) > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ts-lc-meta", children: [
                  "\u6D4B\u8BD5 ",
                  b.testCount,
                  " \u6B21 \xB7 \u6210\u529F\u7387 ",
                  fmtRate(b.successRate),
                  "%"
                ] }) : null
              ] }, b.id);
            }) })
          ] }, domain))
        ] }) }) : null,
        tab === "proposals" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          ProposalsTab,
          {
            proposals: overview?.proposals || [],
            busyKey,
            onActivate: handleActivate,
            onDismiss: handleDismiss,
            onRun: handleRun,
            onOpenBizline: selectBizline
          }
        ) : null,
        tab === "runs" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          RunsTab,
          {
            runs,
            activeRunId: overview?.activeRun?.id || null,
            onOpenRun: (id) => setRunModalId(id),
            onCancel: handleCancelRun,
            onRefresh: () => loadRuns(wsId),
            onShowBizline: selectBizline
          }
        ) : null
      ] })
    ] }),
    tab === "bizlines" && selectedId ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      DetailDrawer,
      {
        title: metaEditor && detail?.bizline?.id === metaEditor.id ? "\u7F16\u8F91\u5143\u4FE1\u606F" : "\u4E1A\u52A1\u7EBF\u8BE6\u60C5",
        onClose: clearSelection,
        children: metaEditor && detail?.bizline?.id === metaEditor.id ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(MetaEditor, { meta: metaEditor, domains, busyKey, onSave: handleSaveMeta, onCancel: () => setMetaEditor(null) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          BizlineDetail,
          {
            detail,
            viewedVersion,
            editing,
            draftSteps,
            editNote,
            busyKey,
            materials,
            menuItems,
            rewritePreview,
            onRefresh: () => loadDetail(selectedId),
            onEditStart: handleEditStart,
            onEditCancel: () => setEditing(false),
            onDraftChange: setDraftSteps,
            onNoteChange: setEditNote,
            onSaveSteps: handleSaveSteps,
            onActivate: handleActivate,
            onDismiss: handleDismiss,
            onRun: handleRun,
            onViewVersion: viewVersion,
            onViewActive: () => setViewedVersion(null),
            onOpenRun: (id) => setRunModalId(id),
            onOpenChat: handleOpenChat,
            onClearImpact: handleClearImpact,
            onToggleEnabled: handleToggleEnabled,
            onDeleteBizline: handleDeleteBizline,
            onEditMeta: (bizline) => setMetaEditor(bizline),
            onStartRewrite: handleStartRewrite,
            onApplyRewrite: handleApplyRewrite,
            onCancelRewrite: () => setRewritePreview(null)
          }
        )
      }
    ) : null,
    runModalId ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      RunDetailModal,
      {
        workspaceId: wsId,
        runId: runModalId,
        onClose: () => setRunModalId(null),
        onCancel: handleCancelRun,
        onActivate: handleActivate
      }
    ) : null
  ] });
}
function BrandMark({ size = 34, className = "" }) {
  const gradId = (0, import_react2.useMemo)(() => `ts-gold-grad-${Math.random().toString(36).slice(2, 8)}`, []);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { className, width: size, height: size, viewBox: "0 0 96 96", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("linearGradient", { id: gradId, x1: "0", y1: "0", x2: "1", y2: "1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("stop", { offset: "0", stopColor: "#F2D57E" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("stop", { offset: "1", stopColor: "#C9A227" })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("polygon", { className: "ts-brand-stone", points: "48,10 82,29 82,67 48,86 14,67 14,29" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("polygon", { points: "48,10 82,29 82,67 48,86 14,67 14,29", fill: "none", stroke: `url(#${gradId})`, strokeWidth: "5", strokeLinejoin: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M48 48 L48 31 M48 48 L64 58 M48 48 L32 58", fill: "none", stroke: `url(#${gradId})`, strokeWidth: "4.5", strokeLinecap: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "48", cy: "28", r: "5", fill: "#F2D57E" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "66", cy: "59", r: "5", fill: "#C9A227" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "30", cy: "59", r: "5", fill: "#C9A227" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "48", cy: "48", r: "4", fill: "#F2D57E" })
  ] });
}
function BrandLogo({ size = 34 }) {
  const cnSize = Math.max(14, Math.round(size * 0.47));
  const enSize = Math.min(10, Math.max(8, Math.round(size * 0.2)));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-brand", style: { gap: `${Math.round(size * 0.28)}px` }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BrandMark, { size, className: "ts-brand-mark" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ts-brand-text", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-brand-cn", style: { fontSize: `${cnSize}px` }, children: "\u8BD5\u91D1\u77F3" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ts-brand-en", style: { fontSize: `${enSize}px` }, children: "TOUCHSTONE" })
    ] })
  ] });
}
function TouchstoneIcon({ size = 16 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BrandMark, { size });
}
var name = "dsh-touchstone-client";
var inject = ["slots", "uiWorkspace", "workspaces"];
function apply(ctx) {
  if (!ctx.slots?.inject) return;
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_ID,
    order: 50,
    label: "\u8BD5\u91D1\u77F3"
  }, TouchstoneIcon));
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ID,
    inject: () => ({
      onOpenChat: (prompt, workspaceId) => ctx.uiWorkspace.startSession(workspaceId, {
        prompt,
        whenDraftExists: "append"
      }),
      onInitWorkspace: async () => {
        const workspaces = ctx.get?.("workspaces") ?? ctx.workspaces;
        if (workspaces?.initializeDefault) await workspaces.initializeDefault();
      }
    })
  }, TouchstoneApp));
  for (const toolName of Object.keys(TOOL_TITLES)) {
    ctx.slots.inject("tool.call.toolview", () => ctx.slots.register({
      name: "tool.call.toolview",
      key: toolName
    }, ToolCard));
  }
}

    return module.exports;
  },
});
