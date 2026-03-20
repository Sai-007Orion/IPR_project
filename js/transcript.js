// ════════════════════════════════════════════════════════════
//  transcript.js — Chat/Conversation log module
// ════════════════════════════════════════════════════════════

export class Transcript {
  constructor(messagesEl, emptyEl) {
    this.messagesEl = messagesEl;
    this.emptyEl    = emptyEl;
    this.messages   = [];
  }

  add(text, source = 'speech') {
    if (!text?.trim()) return;
    const msg = { text: text.trim(), source, time: new Date() };
    this.messages.push(msg);

    // Hide empty state
    if (this.emptyEl) this.emptyEl.style.display = 'none';

    const el = document.createElement('div');
    el.className = `transcript-msg ${source}`;
    el.innerHTML = `
      <div class="transcript-msg-source">${this._sourceLabel(source)}</div>
      <div class="transcript-msg-content">${this._escHtml(msg.text)}</div>
      <div class="transcript-msg-time">${this._formatTime(msg.time)}</div>
    `;

    this.messagesEl.appendChild(el);
    this._scrollToBottom();
    return msg;
  }

  clear() {
    this.messages = [];
    this.messagesEl.innerHTML = '';
    if (this.emptyEl) this.emptyEl.style.display = '';
    this.messagesEl.appendChild(this.emptyEl);
  }

  export() {
    const lines = this.messages.map(m =>
      `[${this._formatTime(m.time)}] [${this._sourceLabel(m.source)}] ${m.text}`
    );
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `signbridge_transcript_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  _scrollToBottom() {
    this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
  }

  _sourceLabel(source) {
    return { speech: '🎤 Speech', sign: '🤚 Sign Language', manual: '⌨️ Manual' }[source] || source;
  }

  _formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  _escHtml(text) {
    return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }
}
