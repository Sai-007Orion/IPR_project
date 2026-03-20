// ════════════════════════════════════════════════════════════
//  text-to-speech.js — Web Speech Synthesis module
// ════════════════════════════════════════════════════════════

export class TextToSpeech {
  constructor({ onStart, onEnd, onError } = {}) {
    this.synth    = window.speechSynthesis;
    this.onStart  = onStart  || (() => {});
    this.onEnd    = onEnd    || (() => {});
    this.onError  = onError  || (() => {});
    this.enabled  = true;
    this.rate     = 1.0;
    this.pitch    = 1.0;
    this.voice    = null;
    this._ready   = false;
    this._queue   = [];
    this._speaking = false;

    // Voices load asynchronously in many browsers
    this._loadVoices();
    window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
  }

  _loadVoices() {
    this.voices = this.synth.getVoices().filter(v => v.lang.startsWith('en'));
    this._ready = this.voices.length > 0;
  }

  getVoices() {
    return this.synth.getVoices();
  }

  setVoice(voiceURI) {
    const all = this.synth.getVoices();
    this.voice = all.find(v => v.voiceURI === voiceURI) || null;
  }

  setRate(rate) { this.rate = parseFloat(rate); }

  setEnabled(val) { this.enabled = val; }

  speak(text) {
    if (!text?.trim()) return;
    if (!this.enabled) return;
    this._queue.push(text);
    if (!this._speaking) this._processQueue();
  }

  _processQueue() {
    if (!this._queue.length) { this._speaking = false; return; }
    this._speaking = true;
    const text = this._queue.shift();

    const utter = new SpeechSynthesisUtterance(text);
    utter.rate  = this.rate;
    utter.pitch = this.pitch;
    if (this.voice) utter.voice = this.voice;

    utter.onstart = () => this.onStart();
    utter.onend   = () => { this.onEnd(); this._processQueue(); };
    utter.onerror = (e) => { console.warn('TTS error', e); this.onError(e); this._processQueue(); };

    this.synth.speak(utter);
  }

  cancelAll() {
    this.synth.cancel();
    this._queue = [];
    this._speaking = false;
  }
}
