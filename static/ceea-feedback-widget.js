// ============================================================
// CEEA Feedback Widget v5 — poprawiony zrzut ekranu
// ============================================================

(function() {
    'use strict';

    const DEFAULT_CONFIG = {
      supabaseUrl: '',
      edgeFunctionUrl: '',
      anonKey: '',
      source: 'website',
      position: 'bottom-right',
      primaryColor: '#0ea5e9',
      lang: 'pl',
    };

    const config = Object.assign({}, DEFAULT_CONFIG, window.CEEA_FEEDBACK_CONFIG || {});
    if (!config.supabaseUrl || !config.edgeFunctionUrl) {
      console.warn('[CEEA Feedback] Brak konfiguracji!');
      return;
    }

    const I18N = {
      pl: {
        buttonLabel: 'Zgłoś błąd',
        buttonSub: 'lub pomysł',
        modalTitle: 'Zgłoś problem lub pomysł',
        typeLabel: 'Typ',
        typeBug: 'Błąd',
        typeFeature: 'Pomysł',
        typeContent: 'Treść',
        typeOther: 'Inne',
        titleLabel: 'Tytuł',
        titlePlaceholder: 'np. Nie działa przycisk rejestracji',
        descLabel: 'Opis',
        descPlaceholder: 'Opisz szczegółowo co się stało...',
        emailLabel: 'Email (opcjonalnie)',
        emailPlaceholder: 'ktoś@example.com',
        screenshotBtn: 'Zrób zrzut ekranu',
        screenshotHint: 'Kliknij, aby przechwycić stronę',
        screenshotRetry: 'Zrób zrzut ponownie',
        screenshotRemove: 'Usuń',
        screenshotDone: 'Zrzut gotowy',
        screenshotError: 'Nie udało się zrobić zrzutu',
        consentLabel: 'Zgadzam się na przetwarzanie',
        submitBtn: 'Wyślij zgłoszenie',
        sending: 'Wysyłanie...',
        successTitle: 'Dziękujemy!',
        successText: 'Twoje zgłoszenie zostało wysłane. Rozpatrzymy je najszybciej jak to możliwe.',
        closeBtn: 'Zamknij',
        errorTitle: 'Ups, coś poszło nie tak',
        errorText: 'Nie udało się wysłać zgłoszenia. Spróbuj ponownie.',
        required: 'To pole jest wymagane',
        consentRequired: 'Wymagana zgoda',
      }
    };

    const t = I18N[config.lang] || I18N.pl;
    const primary = config.primaryColor;
    const TYPE_OPTIONS = [
      { value: 'bug', label: t.typeBug },
      { value: 'feature_request', label: t.typeFeature },
      { value: 'content_error', label: t.typeContent },
      { value: 'other', label: t.typeOther },
    ];

    const styles = `
      :host {
        --fb-primary: ${primary};
        --fb-primary-light: color-mix(in srgb, ${primary}, white 85%);
        --fb-bg: #ffffff;
        --fb-surface: #f8fafc;
        --fb-text: #0f172a;
        --fb-text-secondary: #64748b;
        --fb-border: #D0D7E2;
        --fb-radius: 20px;
        --fb-shadow: 0 18px 40px -18px rgba(15, 23, 42, 0.35), 0 8px 16px -12px rgba(15, 23, 42, 0.18);
        --fb-success: #10b981;
        --fb-error: #ef4444;
        --fb-teal: #0F766E;
        --fb-teal-hover: #0D6B63;
        --fb-blue: #2563eb;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      }

      /* === TRIGGER === */
      .fb-trigger {
        position: fixed;
        ${config.position === 'bottom-left' ? 'left: 16px;' : 'right: 16px;'}
        bottom: 16px;
        z-index: 99999;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 16px;
        background: linear-gradient(135deg, var(--fb-primary) 0%, #0284c7 100%);
        color: white;
        border: none;
        border-radius: 50px;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(14,165,233,0.35), 0 0 0 0 rgba(14,165,233,0.4);
        animation: fb-pulse 3s ease-in-out infinite;
        transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        letter-spacing: -0.01em;
        line-height: 1.2;
      }
      .fb-trigger:hover {
        transform: translateY(-2px) scale(1.03);
        box-shadow: 0 6px 24px rgba(14,165,233,0.5);
        animation: none;
      }
      .fb-trigger:active { transform: scale(0.96); }
      .fb-trigger-icon { font-size: 18px; display: flex; align-items: center; }
      .fb-trigger-sub { font-size: 10px; font-weight: 500; opacity: 0.8; display: block; }

      @keyframes fb-pulse {
        0%, 100% { box-shadow: 0 4px 16px rgba(14,165,233,0.35), 0 0 0 0 rgba(14,165,233,0.4); }
        40% { box-shadow: 0 4px 16px rgba(14,165,233,0.35), 0 0 0 14px rgba(14,165,233,0); }
      }

      @media (min-width: 640px) {
        .fb-trigger { ${config.position === 'bottom-left' ? 'left: 24px;' : 'right: 24px;'} bottom: 24px; padding: 14px 22px; font-size: 15px; gap: 10px; }
        .fb-trigger-icon { font-size: 20px; }
        .fb-trigger-sub { font-size: 11px; }
      }
      @media (min-width: 1024px) {
        .fb-trigger { ${config.position === 'bottom-left' ? 'left: 32px;' : 'right: 32px;'} bottom: 32px; padding: 16px 26px; font-size: 16px; }
        .fb-trigger-icon { font-size: 22px; }
        .fb-trigger-sub { font-size: 12px; }
      }
      @media (max-width: 360px) {
        .fb-trigger { padding: 10px 14px; font-size: 12px; gap: 6px; }
        .fb-trigger-sub { display: none; }
        .fb-trigger-icon { font-size: 16px; }
      }
      @media (max-height: 500px) and (orientation: landscape) {
        .fb-trigger { padding: 8px 14px; font-size: 12px; ${config.position === 'bottom-left' ? 'left: 12px;' : 'right: 12px;'} bottom: 12px; }
        .fb-trigger-sub { display: none; }
      }

      /* === OVERLAY === */
      .fb-overlay {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.55);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        z-index: 100000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px));
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.2s ease, visibility 0.2s ease;
      }
      .fb-overlay.active { opacity: 1; visibility: visible; }

      /* === MODAL === */
      .fb-modal {
        position: relative;
        overflow: hidden;
        background:
          radial-gradient(120px 90px at 100% 0%, rgba(37, 99, 235, 0.08), transparent 70%),
          linear-gradient(180deg, #F4F7FB 0%, #FFFFFF 42%);
        border-radius: var(--fb-radius);
        box-shadow: var(--fb-shadow);
        width: 100%;
        max-width: 440px;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        transform: translateY(12px);
        opacity: 0;
        transition: transform 0.22s ease, opacity 0.22s ease;
      }
      .fb-overlay.active .fb-modal {
        transform: translateY(0);
        opacity: 1;
      }

      .fb-header {
        padding: 20px 24px 12px;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
      }
      .fb-header h2 {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
        color: var(--fb-text);
        letter-spacing: -0.02em;
      }
      .fb-header p {
        margin: 4px 0 0;
        font-size: 13px;
        color: var(--fb-text-secondary);
      }
      .fb-close {
        background: #fff;
        border: 1px solid var(--fb-border);
        width: 44px;
        height: 44px;
        border-radius: 10px;
        cursor: pointer;
        color: var(--fb-text-secondary);
        font-size: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .fb-close:hover { background: #F4F7FB; color: var(--fb-text); }
      .fb-close:focus-visible,
      .fb-chip:focus-visible,
      .fb-dropzone:focus-visible,
      .fb-ss-remove:focus-visible,
      .fb-submit:focus-visible,
      .fb-result button:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px var(--fb-teal);
      }

      .fb-body {
        padding: 0 24px 24px;
        overflow-y: auto;
        flex: 1;
      }

      .fb-field {
        margin-bottom: 14px;
      }
      .fb-field label,
      .fb-label {
        display: block;
        font-size: 13px;
        font-weight: 600;
        color: #334155;
        margin-bottom: 6px;
        text-transform: none;
        letter-spacing: 0;
      }
      .fb-field input,
      .fb-field textarea {
        width: 100%;
        min-height: 46px;
        padding: 12px 14px;
        border: 1px solid var(--fb-border);
        border-radius: 10px;
        font-size: 14px;
        font-family: inherit;
        color: var(--fb-text);
        background: #fff;
        box-sizing: border-box;
      }
      .fb-field input:focus,
      .fb-field textarea:focus {
        outline: none;
        border-color: var(--fb-teal);
        box-shadow: 0 0 0 2px rgba(15, 118, 110, 0.28);
      }
      .fb-field textarea {
        resize: vertical;
        min-height: 96px;
      }
      .fb-field .fb-error {
        color: var(--fb-error);
        font-size: 12px;
        margin-top: 4px;
        display: none;
        font-weight: 600;
      }
      .fb-field.invalid .fb-error { display: block; }
      .fb-field.invalid input,
      .fb-field.invalid textarea { border-color: var(--fb-error); }

      .fb-chips {
        display: flex;
        flex-wrap: nowrap;
        gap: 8px;
      }
      .fb-chip {
        flex: 1 1 0;
        min-width: 0;
        min-height: 44px;
        padding: 8px 6px;
        border: 1px solid var(--fb-border);
        border-radius: 10px;
        background: #fff;
        color: #334155;
        font-size: 13px;
        font-weight: 600;
        font-family: inherit;
        cursor: pointer;
      }
      .fb-chip[aria-checked="true"] {
        background: var(--fb-teal);
        color: #fff;
        border-color: var(--fb-blue);
        box-shadow: 0 0 0 1px var(--fb-blue);
      }

      .fb-checkbox {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        margin-bottom: 14px;
        cursor: pointer;
        width: 100%;
      }
      .fb-checkbox input {
        width: 18px;
        height: 18px;
        margin-top: 2px;
        accent-color: var(--fb-teal);
        flex-shrink: 0;
        cursor: pointer;
      }
      .fb-checkbox span {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 13px;
        line-height: 1.45;
        color: var(--fb-text);
        white-space: normal;
        overflow-wrap: anywhere;
      }

      .fb-screenshot-section { margin-bottom: 14px; }
      .fb-dropzone {
        width: 100%;
        min-height: 88px;
        padding: 16px 14px;
        background: #F8FAFC;
        border: 1.5px dashed #94A3B8;
        border-radius: 12px;
        color: #334155;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        font-family: inherit;
      }
      .fb-dropzone:hover { border-color: var(--fb-teal); background: #F0FDFA; }
      .fb-dropzone-title { font-size: 14px; font-weight: 650; }
      .fb-dropzone-hint { font-size: 12px; color: var(--fb-text-secondary); }
      .fb-screenshot-preview {
        position: relative;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid var(--fb-border);
        display: none;
        background: #fff;
      }
      .fb-screenshot-preview.active { display: block; }
      .fb-screenshot-preview img {
        width: 100%;
        display: block;
        max-height: 150px;
        object-fit: cover;
        object-position: top;
      }
      .fb-ss-remove {
        position: absolute;
        top: 8px;
        right: 8px;
        min-height: 36px;
        padding: 6px 12px;
        border: 0;
        border-radius: 8px;
        background: rgba(15, 23, 42, 0.82);
        color: #fff;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        font-family: inherit;
      }
      .fb-screenshot-status {
        font-size: 12px;
        font-weight: 600;
        margin-top: 6px;
        display: none;
      }
      .fb-screenshot-status.success { color: var(--fb-success); display: block; }
      .fb-screenshot-status.error { color: var(--fb-error); display: block; }
      .fb-screenshot-section.has-shot .fb-dropzone { display: none; }

      .fb-submit {
        width: 100%;
        min-height: 48px;
        padding: 13px;
        background: var(--fb-teal);
        color: white;
        border: none;
        border-radius: 12px;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        margin-top: 4px;
      }
      .fb-submit:hover:not(:disabled) { background: var(--fb-teal-hover); }
      .fb-submit:disabled { opacity: 0.6; cursor: not-allowed; }

      .fb-loader {
        width: 18px;
        height: 18px;
        border: 2px solid rgba(255,255,255,0.3);
        border-top-color: white;
        border-radius: 50%;
        animation: fb-spin 0.8s linear infinite;
      }
      .fb-dropzone .fb-loader {
        border-color: rgba(15, 118, 110, 0.25);
        border-top-color: var(--fb-teal);
      }
      @keyframes fb-spin { to { transform: rotate(360deg); } }

      .fb-result {
        text-align: center;
        padding: 40px 28px;
      }
      .fb-result-icon { font-size: 48px; margin-bottom: 12px; }
      .fb-result h3 { margin: 0 0 6px; font-size: 18px; font-weight: 700; }
      .fb-result p { margin: 0 0 20px; color: var(--fb-text-secondary); font-size: 14px; line-height: 1.5; }
      .fb-result button {
        min-height: 44px;
        padding: 11px 28px;
        background: var(--fb-teal);
        color: white;
        border: none;
        border-radius: 10px;
        font-size: 14px;
        font-weight: 700;
        cursor: pointer;
      }
      .fb-result button:hover { background: var(--fb-teal-hover); }

      @media (max-width: 480px) {
        .fb-modal { max-height: 95vh; border-radius: 16px; }
        .fb-body { padding: 0 16px 18px; }
        .fb-header { padding: 16px 16px 10px; }
        .fb-chip { font-size: 12px; padding: 8px 4px; }
      }

      @media (prefers-reduced-motion: reduce) {
        .fb-overlay,
        .fb-modal,
        .fb-trigger,
        .fb-loader {
          transition: none !important;
          animation: none !important;
        }
        .fb-modal { transform: none; }
        .fb-overlay.active .fb-modal { transform: none; }
      }
    `;

    class CeeaFeedbackWidget extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.screenshotBase64 = null;
        this.consoleLogs = [];
        this.lastFocus = null;
        this.render();
        this.bindEvents();
      }

      render() {
        const chips = TYPE_OPTIONS.map((opt, i) => `
          <button type="button" class="fb-chip" role="radio" data-value="${opt.value}" aria-checked="${i === 0 ? 'true' : 'false'}" tabindex="${i === 0 ? '0' : '-1'}">${opt.label}</button>
        `).join('');

        this.shadowRoot.innerHTML = `
          <style>${styles}</style>

          <button class="fb-trigger" title="${t.buttonLabel}" aria-label="${t.buttonLabel}">
            <span class="fb-trigger-icon">🐛</span>
            <span>
              ${t.buttonLabel}
              <span class="fb-trigger-sub">${t.buttonSub}</span>
            </span>
          </button>

          <div class="fb-overlay">
            <div class="fb-modal" role="dialog" aria-modal="true" aria-labelledby="fb-title-heading">
              <div class="fb-form-view">
                <div class="fb-header">
                  <div>
                    <h2 id="fb-title-heading">${t.modalTitle}</h2>
                    <p>Pomożemy Ci jak najszybciej</p>
                  </div>
                  <button type="button" class="fb-close" aria-label="${t.closeBtn}">&times;</button>
                </div>
                <div class="fb-body">
                  <form class="fb-form">
                    <div class="fb-field">
                      <span class="fb-label" id="fb-type-label">${t.typeLabel}</span>
                      <input type="hidden" id="fb-type" name="type" value="bug">
                      <div class="fb-chips" role="radiogroup" aria-labelledby="fb-type-label">
                        ${chips}
                      </div>
                      <div class="fb-error">${t.required}</div>
                    </div>

                    <div class="fb-field">
                      <label for="fb-title">${t.titleLabel}</label>
                      <input type="text" id="fb-title" name="title" placeholder="${t.titlePlaceholder}" required maxlength="200">
                      <div class="fb-error">${t.required}</div>
                    </div>

                    <div class="fb-field">
                      <label for="fb-desc">${t.descLabel}</label>
                      <textarea id="fb-desc" name="description" placeholder="${t.descPlaceholder}" maxlength="5000"></textarea>
                    </div>

                    <div class="fb-field">
                      <label for="fb-email">${t.emailLabel}</label>
                      <input type="email" id="fb-email" name="reporter_email" placeholder="${t.emailPlaceholder}">
                    </div>

                    <div class="fb-screenshot-section" id="fb-ss-section">
                      <span class="fb-label">Zrzut ekranu</span>
                      <button type="button" class="fb-dropzone" id="fb-screenshot-btn">
                        <span class="fb-dropzone-title">${t.screenshotBtn}</span>
                        <span class="fb-dropzone-hint">${t.screenshotHint}</span>
                      </button>
                      <div class="fb-screenshot-preview" id="fb-ss-preview">
                        <img id="fb-ss-img" src="" alt="Zrzut ekranu">
                        <button type="button" class="fb-ss-remove" id="fb-ss-remove">${t.screenshotRemove}</button>
                      </div>
                      <div class="fb-screenshot-status" id="fb-ss-status"></div>
                    </div>

                    <label class="fb-checkbox">
                      <input type="checkbox" id="fb-consent" required>
                      <span>${t.consentLabel}</span>
                    </label>

                    <button type="submit" class="fb-submit">
                      <span>${t.submitBtn}</span>
                    </button>
                  </form>
                </div>
              </div>

              <div class="fb-result-view" style="display:none;">
                <div class="fb-result">
                  <div class="fb-result-icon"></div>
                  <h3></h3>
                  <p></p>
                  <button type="button" class="fb-close-result">${t.closeBtn}</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      bindEvents() {
        this.trigger = this.shadowRoot.querySelector('.fb-trigger');
        this.overlay = this.shadowRoot.querySelector('.fb-overlay');
        this.modal = this.shadowRoot.querySelector('.fb-modal');
        this.closeBtn = this.shadowRoot.querySelector('.fb-close');
        this.form = this.shadowRoot.querySelector('.fb-form');
        this.formView = this.shadowRoot.querySelector('.fb-form-view');
        this.resultView = this.shadowRoot.querySelector('.fb-result-view');
        this.closeResultBtn = this.shadowRoot.querySelector('.fb-close-result');
        this.ssBtn = this.shadowRoot.getElementById('fb-screenshot-btn');
        this.ssSection = this.shadowRoot.getElementById('fb-ss-section');
        this.ssPreview = this.shadowRoot.getElementById('fb-ss-preview');
        this.ssImg = this.shadowRoot.getElementById('fb-ss-img');
        this.ssStatus = this.shadowRoot.getElementById('fb-ss-status');
        this.ssRemove = this.shadowRoot.getElementById('fb-ss-remove');
        this.typeInput = this.shadowRoot.getElementById('fb-type');
        this.chips = Array.from(this.shadowRoot.querySelectorAll('.fb-chip'));

        this.trigger.addEventListener('click', () => this.open());
        this.closeBtn.addEventListener('click', () => this.close());
        this.closeResultBtn.addEventListener('click', () => this.close());
        this.ssBtn.addEventListener('click', () => this.captureScreen());
        this.ssRemove.addEventListener('click', () => this.clearScreenshot());
        this.overlay.addEventListener('click', (e) => {
          if (e.target === this.overlay) this.close();
        });
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        this.chips.forEach((chip) => {
          chip.addEventListener('click', () => this.selectType(chip.dataset.value));
        });
        this.shadowRoot.querySelector('.fb-chips').addEventListener('keydown', (e) => this.onTypeKeydown(e));

        this._onKeyDown = (e) => this.onDialogKeydown(e);
        this._onPaste = (e) => this.onPaste(e);
        this.ssBtn.addEventListener('dragover', (e) => {
          e.preventDefault();
        });
        this.ssBtn.addEventListener('drop', (e) => this.onDrop(e));

        this._errorHandler = (msg, url, line, col, err) => {
          this.consoleLogs.push({ type: 'error', message: msg, url, line, col, time: new Date().toISOString() });
        };
        window.addEventListener('error', this._errorHandler);
      }

      selectType(value) {
        this.typeInput.value = value;
        this.chips.forEach((chip) => {
          const on = chip.dataset.value === value;
          chip.setAttribute('aria-checked', on ? 'true' : 'false');
          chip.tabIndex = on ? 0 : -1;
        });
      }

      onTypeKeydown(e) {
        const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
        if (!keys.includes(e.key)) return;
        e.preventDefault();
        const current = this.chips.findIndex((chip) => chip.getAttribute('aria-checked') === 'true');
        let next = current;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (current + 1) % this.chips.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (current - 1 + this.chips.length) % this.chips.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = this.chips.length - 1;
        this.selectType(this.chips[next].dataset.value);
        this.chips[next].focus();
      }

      focusable() {
        return Array.from(this.modal.querySelectorAll('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'))
          .filter((el) => !el.disabled && el.offsetParent !== null && el.tabIndex !== -1);
      }

      onDialogKeydown(e) {
        if (!this.overlay.classList.contains('active')) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          this.close();
          return;
        }
        if (e.key !== 'Tab') return;
        const nodes = this.focusable();
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const active = this.shadowRoot.activeElement;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }

      open() {
        this.lastFocus = document.activeElement;
        this.overlay.classList.add('active');
        this.formView.style.display = '';
        this.resultView.style.display = 'none';
        this.form.reset();
        this.selectType('bug');
        this.shadowRoot.querySelectorAll('.fb-field').forEach(f => f.classList.remove('invalid'));
        this.clearScreenshot();
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', this._onKeyDown);
        document.addEventListener('paste', this._onPaste);
        const firstChip = this.chips[0];
        if (firstChip) firstChip.focus();
      }

      close() {
        this.overlay.classList.remove('active');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', this._onKeyDown);
        document.removeEventListener('paste', this._onPaste);
        if (this.lastFocus && typeof this.lastFocus.focus === 'function') {
          this.lastFocus.focus();
        }
      }

      validate() {
        let valid = true;
        const title = this.shadowRoot.getElementById('fb-title');
        const consent = this.shadowRoot.getElementById('fb-consent');
        const type = this.shadowRoot.getElementById('fb-type');

        [title, type].forEach(el => {
          const field = el.closest('.fb-field');
          if (!el.value.trim()) {
            field.classList.add('invalid');
            valid = false;
          } else {
            field.classList.remove('invalid');
          }
        });

        const consentWrap = consent.closest('.fb-checkbox');
        if (!consent.checked) {
          consentWrap.style.color = 'var(--fb-error)';
          valid = false;
        } else {
          consentWrap.style.color = '';
        }

        return valid;
      }

      setDropzoneIdle(label) {
        this.ssBtn.disabled = false;
        this.ssBtn.innerHTML = `<span class="fb-dropzone-title">${label || t.screenshotBtn}</span><span class="fb-dropzone-hint">${t.screenshotHint}</span>`;
      }

      clearScreenshot() {
        this.screenshotBase64 = null;
        this.ssPreview.classList.remove('active');
        this.ssSection.classList.remove('has-shot');
        this.ssStatus.className = 'fb-screenshot-status';
        this.ssStatus.textContent = '';
        this.ssImg.src = '';
        this.setDropzoneIdle(t.screenshotBtn);
      }

      applyImageFile(file) {
        if (!file || !file.type || !file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            canvas.getContext('2d').drawImage(img, 0, 0);
            this.finishCapture(canvas);
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      }

      onDrop(e) {
        e.preventDefault();
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        this.applyImageFile(file);
      }

      onPaste(e) {
        if (!this.overlay.classList.contains('active')) return;
        const items = e.clipboardData && e.clipboardData.items;
        if (!items) return;
        for (const item of items) {
          if (item.type && item.type.startsWith('image/')) {
            e.preventDefault();
            this.applyImageFile(item.getAsFile());
            break;
          }
        }
      }

      // === NATYWNE API (getDisplayMedia) + fallback html2canvas ===
      async captureScreen() {
        this.ssBtn.disabled = true;
        this.ssBtn.innerHTML = `<div class="fb-loader" style="width:14px;height:14px;border-width:2px;"></div><span class="fb-dropzone-title">Robię zrzut...</span>`;

        try {
          const stream = await navigator.mediaDevices.getDisplayMedia({
            video: { displaySurface: 'browser' },
            preferCurrentTab: true,
            selfBrowserSurface: 'exclude',
          });

          const video = document.createElement('video');
          video.srcObject = stream;
          await video.play();
          await new Promise(r => setTimeout(r, 500));

          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          canvas.getContext('2d').drawImage(video, 0, 0);

          stream.getTracks().forEach(track => track.stop());
          this.finishCapture(canvas);
        } catch (err) {
          if (err && (err.name === 'NotAllowedError' || err.name === 'AbortError')) {
            console.log('[CEEA Feedback] User cancelled screen capture');
            this.setDropzoneIdle(t.screenshotBtn);
            return;
          }
          console.warn('[CEEA Feedback] getDisplayMedia failed, falling back:', err);
          await this.captureWithHtml2Canvas();
        } finally {
          this.ssBtn.disabled = false;
        }
      }

      async captureWithHtml2Canvas() {
        this.overlay.style.opacity = '0';
        window.scrollTo(0, 0);
        await new Promise(r => setTimeout(r, 300));
        try { await document.fonts.ready; } catch (_) {}

        try {
          if (!window.html2canvas) {
            await this.loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
          }

          const canvas = await window.html2canvas(document.documentElement, {
            scrollX: 0,
            scrollY: 0,
            windowWidth: document.documentElement.clientWidth,
            windowHeight: document.documentElement.clientHeight,
            scale: Math.min(window.devicePixelRatio, 2),
            backgroundColor: '#ffffff',
            useCORS: true,
            allowTaint: true,
            logging: false,
            imageTimeout: 15000,
            ignoreElements: (el) =>
              el.tagName === 'CEEA-FEEDBACK-WIDGET' ||
              el.tagName === 'IFRAME' ||
              el.tagName === 'VIDEO',
            onclone: (clonedDoc) => {
              const style = clonedDoc.createElement('style');
              style.textContent = `
                *, *::before, *::after {
                  animation: none !important;
                  transition: none !important;
                }
              `;
              clonedDoc.head.appendChild(style);

              clonedDoc.querySelectorAll('*').forEach(el => {
                const computed = window.getComputedStyle(el);
                if (computed.backdropFilter && computed.backdropFilter !== 'none') {
                  el.style.backdropFilter = 'none';
                }
                if (computed.filter && computed.filter !== 'none') {
                  el.style.filter = 'none';
                }
              });
            }
          });

          this.overlay.style.opacity = '';
          this.finishCapture(canvas);
        } catch (err) {
          this.overlay.style.opacity = '';
          console.error('[CEEA Feedback] html2canvas fallback failed:', err);
          this.ssStatus.className = 'fb-screenshot-status error';
          this.ssStatus.textContent = t.screenshotError;
          this.setDropzoneIdle(t.screenshotRetry);
        }
      }

      finishCapture(canvas) {
        const maxWidth = 1200;
        let finalCanvas = canvas;
        if (canvas.width > maxWidth) {
          const ratio = maxWidth / canvas.width;
          finalCanvas = document.createElement('canvas');
          finalCanvas.width = maxWidth;
          finalCanvas.height = canvas.height * ratio;
          finalCanvas.getContext('2d').drawImage(canvas, 0, 0, maxWidth, finalCanvas.height);
        }

        const dataUrl = finalCanvas.toDataURL('image/png', 0.8);
        console.log('[CEEA Feedback] Screenshot done, size:', Math.round(dataUrl.length / 1024), 'KB');

        this.screenshotBase64 = dataUrl;
        this.ssImg.src = dataUrl;
        this.ssPreview.classList.add('active');
        this.ssSection.classList.add('has-shot');
        this.ssStatus.className = 'fb-screenshot-status success';
        this.ssStatus.textContent = t.screenshotDone;
        this.setDropzoneIdle(t.screenshotRetry);
      }

      async handleSubmit(e) {
        e.preventDefault();
        if (!this.validate()) return;

        const submitBtn = this.shadowRoot.querySelector('.fb-submit');
        const originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = `<div class="fb-loader"></div><span>${t.sending}</span>`;

        try {
          const browserInfo = {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language,
            screen: `${screen.width}x${screen.height}`,
            viewport: `${window.innerWidth}x${window.innerHeight}`,
            devicePixelRatio: window.devicePixelRatio,
            url: window.location.href,
            title: document.title,
          };

          const payload = {
            type: this.shadowRoot.getElementById('fb-type').value,
            title: this.shadowRoot.getElementById('fb-title').value.trim(),
            description: this.shadowRoot.getElementById('fb-desc').value.trim(),
            page_url: window.location.href,
            source: config.source,
            screenshot_base64: this.screenshotBase64,
            browser_info: browserInfo,
            console_logs: this.consoleLogs.slice(-20),
            reporter_email: this.shadowRoot.getElementById('fb-email').value.trim() || null,
          };

          console.log('[CEEA Feedback] Submitting, screenshot:', !!this.screenshotBase64);

          const res = await fetch(config.edgeFunctionUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${config.anonKey}`,
            },
            body: JSON.stringify(payload),
          });

          const data = await res.json();

          if (!res.ok) {
            throw new Error(data.error || 'HTTP ' + res.status);
          }

          this.showResult(true);
        } catch (err) {
          console.error('[CEEA Feedback] Submit error:', err);
          this.showResult(false);
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }

      loadScript(src) {
        return new Promise((resolve, reject) => {
          if (document.querySelector(`script[src="${src}"]`)) {
            resolve();
            return;
          }
          const script = document.createElement('script');
          script.src = src;
          script.onload = resolve;
          script.onerror = () => reject(new Error('Failed to load ' + src));
          document.head.appendChild(script);
        });
      }

      showResult(success) {
        this.formView.style.display = 'none';
        this.resultView.style.display = '';

        const icon = this.resultView.querySelector('.fb-result-icon');
        const title = this.resultView.querySelector('h3');
        const text = this.resultView.querySelector('p');

        if (success) {
          icon.textContent = '✅';
          title.textContent = t.successTitle;
          text.textContent = t.successText;
          title.style.color = 'var(--fb-success)';
        } else {
          icon.textContent = '❌';
          title.textContent = t.errorTitle;
          text.textContent = t.errorText;
          title.style.color = 'var(--fb-error)';
        }
        this.closeResultBtn.focus();
      }

      disconnectedCallback() {
        window.removeEventListener('error', this._errorHandler);
        document.removeEventListener('keydown', this._onKeyDown);
        document.removeEventListener('paste', this._onPaste);
      }
    }

    if (!customElements.get('ceea-feedback-widget')) {
      customElements.define('ceea-feedback-widget', CeeaFeedbackWidget);
    }

    if (!document.querySelector('ceea-feedback-widget')) {
      const widget = document.createElement('ceea-feedback-widget');
      document.body.appendChild(widget);
    }
  })();
