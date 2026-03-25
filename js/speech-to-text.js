// ════════════════════════════════════════════════════════════
//  speech-to-text.js — Continuous speech recognition module
// ════════════════════════════════════════════════════════════

export class SpeechToText {
  constructor({ onInterim, onFinal, onStart, onStop, onError } = {}) {
    this.onInterim = onInterim || (() => {});
    this.onFinal   = onFinal   || (() => {});
    this.onStart   = onStart   || (() => {});
    this.onStop    = onStop    || (() => {});
    this.onError   = onError   || (() => {});

    this.lang      = 'en-US';
    this.isRunning = false;
    this._recognition = null;
    this._restartTimer = null;
    this._supported = ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
  }

  get supported() { return this._supported; }

  setLanguage(lang) {
    this.lang = lang;
    if (this._recognition) this._recognition.lang = lang;
  }

  start() {
    if (!this._supported) {
      this.onError(new Error('Speech Recognition not supported in this browser. Please use Chrome or Edge.'));
      return;
    }
    if (!window.isSecureContext) {
      this.onError(new Error('Speech recognition requires a secure context (localhost or HTTPS).'));
      return;
    }
    if (this.isRunning) return;
    this._createRecognition();
    try {
      this._recognition.start();
    } catch(e) {
      console.warn('Recognition start error:', e);
      this.onError(e);
    }
  }

  stop() {
    this.isRunning = false;
    clearTimeout(this._restartTimer);
    if (this._recognition) {
      try { this._recognition.stop(); } catch(e) {}
    }
    this.onStop();
  }

  _createRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const r  = new SR();

    r.lang           = this.lang;
    r.continuous     = true;
    r.interimResults = true;
    r.maxAlternatives = 1;

    r.onstart = () => {
      this.isRunning = true;
      this.onStart();
    };

    r.onresult = (event) => {
      let interim = '';
      let final   = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += transcript + ' ';
        } else {
          interim += transcript;
        }
      }

      if (interim) this.onInterim(interim.trim());
      if (final)   this.onFinal(final.trim());
    };

    r.onerror = (event) => {
      console.warn('STT error:', event.error);
      this.isRunning = false; // Stop trying to restart on critical errors
      if (event.error === 'no-speech') return; // benign — just restart
      if (event.error === 'aborted') return;

      let msg = `Speech recognition error: ${event.error}`;
      if (event.error === 'not-allowed') {
        msg = 'Microphone access denied. Please click the icon in the address bar to allow microphone access and ensure you are using localhost or HTTPS.';
      } else if (event.error === 'service-not-allowed') {
        msg = 'Speech recognition service is not allowed. Check your network or firewall.';
      }

      this.onError(new Error(msg));
    };

    r.onend = () => {
      // Auto-restart to keep continuous mode alive
      if (this.isRunning) {
        this._restartTimer = setTimeout(() => {
          if (this.isRunning) {
            try { this._recognition.start(); } catch(e) {}
          }
        }, 300);
      } else {
        this.onStop();
      }
    };

    this._recognition = r;
  }
}
