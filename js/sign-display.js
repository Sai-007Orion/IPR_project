// ════════════════════════════════════════════════════════════
//  sign-display.js — ASL finger-spelling display module
//  Renders hand-sign images letter by letter from assets/
// ════════════════════════════════════════════════════════════

export class SignDisplay {
  constructor({
    handDisplayEl,
    letterLabelEl,
    wordDisplayEl,
    progressFillEl,
    fullTextEl,
    activeEl,
    idleEl,
    signStatusEl
  } = {}) {
    this.handDisplayEl = handDisplayEl;
    this.letterLabelEl = letterLabelEl;
    this.wordDisplayEl = wordDisplayEl;
    this.progressFillEl = progressFillEl;
    this.fullTextEl = fullTextEl;
    this.activeEl = activeEl;
    this.idleEl = idleEl;
    this.signStatusEl = signStatusEl;

    this.speed = 600;   // ms per letter
    this.queue = [];
    this._timer = null;
    this._running = false;
  }

  setSpeed(ms) { this.speed = parseInt(ms); }

  /**
   * Display text as a sequence of finger-spelled letters
   */
  displayText(text) {
    if (!text?.trim()) return;
    const words = text.trim().toUpperCase().replace(/[^A-Z0-9\s]/g, '').split(/\s+/).filter(Boolean);
    if (!words.length) return;

    // Queue up all letters + word boundaries
    words.forEach((word, wi) => {
      // Word break
      if (wi > 0) this.queue.push({ type: 'space', word });

      // Each letter
      [...word].forEach(char => {
        this.queue.push({ type: 'letter', char, word });
      });

      // Hold between words
      this.queue.push({ type: 'pause' });
    });

    this._updateFullText(text);

    if (!this._running) this._processQueue();
  }

  stop() {
    clearTimeout(this._timer);
    this.queue = [];
    this._running = false;
    this._showIdle();
  }

  _processQueue() {
    if (!this.queue.length) {
      this._running = false;
      this._showIdle();
      return;
    }

    this._running = true;
    this._showActive();

    const item = this.queue.shift();

    if (item.type === 'space' || item.type === 'pause') {
      this._showBreak(item.word);
      this._timer = setTimeout(() => this._processQueue(), this.speed * 0.6);
      return;
    }

    // Render letter
    this._renderLetter(item.char, item.word);
    this._timer = setTimeout(() => this._processQueue(), this.speed);
  }

  _renderLetter(char, word) {
    // Only A-Z are supported as image files
    if (this.handDisplayEl) {
      if (/^[A-Z]$/.test(char)) {
        this.handDisplayEl.innerHTML = '';
        const img = document.createElement('img');
        img.src = `assets/${char}.png`;
        img.alt = `ASL sign for ${char}`;
        img.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block;';
        this.handDisplayEl.appendChild(img);
      } else {
        // Fallback for digits / unsupported chars
        this.handDisplayEl.innerHTML = `
          <svg width="100%" height="100%" viewBox="0 0 100 100">
            <text x="50" y="65" text-anchor="middle" font-size="60"
                  fill="rgba(255,255,255,0.4)">${char}</text>
          </svg>`;
      }
    }

    if (this.letterLabelEl) this.letterLabelEl.textContent = char;
    if (this.wordDisplayEl) {
      // Show word with current letter highlighted
      const letters = [...word].map((l, i) =>
        l === char
          ? `<span style="color:var(--accent-cyan)">${l}</span>`
          : l
      ).join('');
      this.wordDisplayEl.innerHTML = letters;
    }

    // Update progress
    const total = [...word].length;
    const current = word.indexOf(char);
    const pct = total > 1 ? ((current + 1) / total) * 100 : 100;
    if (this.progressFillEl) this.progressFillEl.style.width = `${pct}%`;
  }

  _showBreak(word = '') {
    if (this.handDisplayEl) {
      this.handDisplayEl.innerHTML = `
        <svg width="80" height="80" viewBox="0 0 100 100">
          <rect x="20" y="48" width="60" height="4" rx="2" fill="rgba(0,0,0,0.3)" />
        </svg>`;
    }
    if (this.letterLabelEl) this.letterLabelEl.textContent = '—';
    if (this.wordDisplayEl) this.wordDisplayEl.textContent = word || '';
    if (this.progressFillEl) this.progressFillEl.style.width = '0%';
  }

  _showActive() {
    if (this.activeEl) this.activeEl.style.display = '';
    if (this.idleEl) this.idleEl.style.display = 'none';
    if (this.signStatusEl) {
      this.signStatusEl.textContent = 'Signing';
      this.signStatusEl.className = 'badge badge-speaking';
    }
  }

  _showIdle() {
    if (this.activeEl) this.activeEl.style.display = 'none';
    if (this.idleEl) this.idleEl.style.display = '';
    if (this.signStatusEl) {
      this.signStatusEl.textContent = 'Idle';
      this.signStatusEl.className = 'badge badge-active';
    }
  }

  _updateFullText(text) {
    if (this.fullTextEl) this.fullTextEl.textContent = text;
  }
}
