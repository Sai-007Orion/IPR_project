// ════════════════════════════════════════════════════════════
//  app.js — Main SignBridge application controller
// ════════════════════════════════════════════════════════════

import { SpeechToText }       from './speech-to-text.js';
import { TextToSpeech }       from './text-to-speech.js';
import { SignDisplay }         from './sign-display.js';
import { GestureRecognition }  from './gesture-recognition.js';
import { Transcript }          from './transcript.js';
import { ASL_GRID_LETTERS } from './asl-signs.js';

// ─── State ────────────────────────────────────────────────
const state = {
  mode: 'speech-to-sign',     // 'speech-to-sign' | 'sign-to-speech'
  micActive:    false,
  cameraActive: false,
  ttsEnabled:   true,
  signSpeed:    600,
  gestureWord:  '',
};

// ─── DOM References ───────────────────────────────────────
const $ = (id) => document.getElementById(id);

const dom = {
  // Status
  statusDot:        $('status-dot'),
  statusText:       $('status-text'),

  // Mode selector
  modeSpeechToSign: $('mode-speech-to-sign'),
  modeSignToSpeech: $('mode-sign-to-speech'),
  modeSlider:       $('mode-slider'),

  // Camera panel
  webcamVideo:      $('webcam-video'),
  handCanvas:       $('hand-canvas'),
  cameraOverlay:    $('camera-overlay'),
  cameraPlaceholder:$('camera-placeholder'),
  handStatus:       $('hand-status'),
  gestureLetter:    $('gesture-letter'),
  gestureWord:      $('gesture-word'),
  btnCommitWord:    $('btn-commit-word'),

  // Sign display panel
  signDisplayArea:  $('sign-display-area'),
  signIdleMessage:  $('sign-idle-message'),
  signActive:       $('sign-active'),
  signHandDisplay:  $('sign-hand-display'),
  signLetterLabel:  $('sign-letter-label'),
  signWordDisplay:  $('sign-word-display'),
  signProgressFill: $('sign-progress-fill'),
  signFullText:     $('sign-full-text'),
  signStatus:       $('sign-status'),

  // Transcript
  transcriptMessages: $('transcript-messages'),
  transcriptEmpty:    $('transcript-empty'),
  transcriptInput:    $('transcript-manual-input'),
  btnSendText:        $('btn-send-text'),
  btnClearTranscript: $('btn-clear-transcript'),

  // Controls
  btnMic:           $('btn-mic'),
  btnCamera:        $('btn-camera'),
  btnTts:           $('btn-tts'),
  micPulse:         $('mic-pulse'),
  interimDisplay:   $('interim-text-display'),
  interimText:      $('interim-text'),
  btnExport:        $('btn-export'),

  // Settings
  btnSettings:      $('btn-settings'),
  settingsOverlay:  $('settings-overlay'),
  btnCloseSettings: $('btn-close-settings'),
  voiceSelect:      $('voice-select'),
  speechRate:       $('speech-rate'),
  speechRateVal:    $('speech-rate-val'),
  signSpeedRange:   $('sign-speed'),
  signSpeedVal:     $('sign-speed-val'),
  langSelect:       $('lang-select'),

  // ASL modal
  btnShowChart:     $('btn-show-chart'),
  aslModalOverlay:  $('asl-modal-overlay'),
  btnCloseAslModal: $('btn-close-asl-modal'),
  aslGrid:          $('asl-grid'),

  // Toast
  toastContainer:   $('toast-container'),

  // Welcome overlay
  welcomeOverlay:   $('welcome-overlay'),
  btnStart:         $('btn-start'),
  chkSkip:          $('chk-skip-welcome'),

  // Waveform
  waveformContainer: $('waveform-container'),

  // Camera CTA
  camStartCta:      $('cam-start-cta'),

  // Backspace
  btnBackspace:     $('btn-backspace'),
};

// ─── Module Instances ─────────────────────────────────────
const stt = new SpeechToText({
  onInterim: (text) => {
    dom.interimText.textContent = text;
    dom.interimDisplay.classList.add('active');
    dom.interimDisplay.style.display = 'flex';
    transcript.setInterim(text, 'speech');
  },
  onFinal: (text) => {
    dom.interimText.textContent = text;
    dom.interimDisplay.classList.remove('active');
    transcript.add(text, 'speech');
    signDisplay.displayText(text);
    setStatus('Signing…', 'active');
  },
  onStart: () => {
    setStatus('Listening…', 'active');
    dom.btnMic.classList.add('active-mic');
    dom.btnMic.classList.remove('inactive');
    dom.btnMic.querySelector('.icon-on').style.display = '';
    dom.btnMic.querySelector('.icon-off').style.display = 'none';
    // Show waveform & interim feedback
    dom.waveformContainer.style.display = 'flex';
    dom.interimDisplay.style.display = 'flex';
    dom.interimText.textContent = '…';
    dom.interimDisplay.classList.remove('active');
    // Highlight camera panel
    $('panel-sign-display').classList.add('panel-active');
  },
  onStop: () => {
    setStatus('Ready', 'ready');
    dom.btnMic.classList.remove('active-mic');
    dom.interimDisplay.classList.remove('active');
    dom.interimText.textContent = 'Press mic and start speaking…';
    // Hide waveform
    dom.waveformContainer.style.display = 'none';
    dom.interimDisplay.style.display = 'flex';
    transcript.clearInterim();
    $('panel-sign-display').classList.remove('panel-active');
  },
  onError: (err) => {
    showToast(err.message, 'error');
    setStatus('Error', 'error');

    state.micActive = false;
    dom.btnMic.classList.remove('active', 'active-mic');
    dom.btnMic.setAttribute('aria-pressed', 'false');
    dom.btnMic.querySelector('.icon-on').style.display = '';
    dom.btnMic.querySelector('.icon-off').style.display = 'none';
    dom.waveformContainer.style.display = 'none';
    dom.interimDisplay.style.display = 'flex';
    transcript.clearInterim();
  }
});

const tts = new TextToSpeech({
  onStart: () => {
    dom.handStatus.textContent = 'Speaking';
    dom.handStatus.className   = 'badge badge-speaking';
  },
  onEnd: () => {
    dom.handStatus.textContent = 'No Hand';
    dom.handStatus.className   = 'badge badge-hand';
  }
});

const signDisplay = new SignDisplay({
  handDisplayEl:  dom.signHandDisplay,
  letterLabelEl:  dom.signLetterLabel,
  wordDisplayEl:  dom.signWordDisplay,
  progressFillEl: dom.signProgressFill,
  fullTextEl:     dom.signFullText,
  activeEl:       dom.signActive,
  idleEl:         dom.signIdleMessage,
  signStatusEl:   dom.signStatus,
});

const gestureRecog = new GestureRecognition({
  videoEl:   dom.webcamVideo,
  canvasEl:  dom.handCanvas,

  onGestureLetter: (letter) => {
    // Update UI
    dom.gestureLetter.textContent = letter;
    state.gestureWord += letter;
    dom.gestureWord.textContent   = state.gestureWord;
    dom.btnCommitWord.style.display = '';
    dom.btnBackspace.style.display  = '';
    setStatus(`Detected: ${letter}`, 'active');
    // Flash the gesture letter box
    dom.gestureLetter.style.transform = 'scale(1.3)';
    setTimeout(() => dom.gestureLetter.style.transform = '', 250);
    // Highlight camera panel
    $('panel-camera').classList.add('panel-active');
  },

  onHandDetected: () => {
    dom.handStatus.textContent = 'Hand Detected';
    dom.handStatus.className   = 'badge badge-speaking';
  },

  onHandLost: () => {
    dom.handStatus.textContent = 'No Hand';
    dom.handStatus.className   = 'badge badge-hand';
    dom.gestureLetter.textContent = '—';
    dom.gestureLetter.style.transform = '';
    setStatus('Camera Active', 'ready');
    $('panel-camera').classList.remove('panel-active');
  },

  onReady: () => {
    showToast('Camera ready — show your hand!', 'success');
    setStatus('Camera Active', 'ready');
    dom.cameraOverlay.classList.add('hidden');
  },

  onError: (err) => {
    showToast(`Camera error: ${err.message}`, 'error');
    setStatus('Camera Error', 'error');
  }
});

const transcript = new Transcript(dom.transcriptMessages, dom.transcriptEmpty);

// ─── Mode Slider Logic ────────────────────────────────────
function initModeSlider() {
  const updateSlider = (mode) => {
    const btnSpeech = dom.modeSpeechToSign;
    const btnSign   = dom.modeSignToSpeech;
    const slider    = dom.modeSlider;

    if (mode === 'speech-to-sign') {
      slider.style.left  = `${btnSpeech.offsetLeft}px`;
      slider.style.width = `${btnSpeech.offsetWidth}px`;
      btnSpeech.classList.add('active');
      btnSign.classList.remove('active');
    } else {
      slider.style.left  = `${btnSign.offsetLeft}px`;
      slider.style.width = `${btnSign.offsetWidth}px`;
      btnSign.classList.add('active');
      btnSpeech.classList.remove('active');
    }
  };

  // Initial position - wait slightly for rendering/fonts
  const initSlider = () => {
    updateSlider(state.mode);
    console.log("SignBridge: Slider initialized");
  };
  
  if (document.readyState === 'complete') {
    setTimeout(initSlider, 200);
  } else {
    window.addEventListener('load', () => setTimeout(initSlider, 500));
  }

  dom.modeSpeechToSign.addEventListener('click', () => {
    state.mode = 'speech-to-sign';
    updateSlider('speech-to-sign');
    dom.modeSpeechToSign.setAttribute('aria-pressed', 'true');
    dom.modeSignToSpeech.setAttribute('aria-pressed', 'false');
    showToast('Mode: Speech → Sign Language', 'info');

    // Stop gesture → speech if running
    if (!state.micActive && state.cameraActive) {
      // No auto-action needed, user controls each button
    }
  });

  dom.modeSignToSpeech.addEventListener('click', () => {
    state.mode = 'sign-to-speech';
    updateSlider('sign-to-speech');
    dom.modeSignToSpeech.setAttribute('aria-pressed', 'true');
    dom.modeSpeechToSign.setAttribute('aria-pressed', 'false');
    showToast('Mode: Sign Language → Speech', 'info');
  });
}

// ─── Microphone Button ────────────────────────────────────
dom.btnMic.addEventListener('click', () => {
  if (!state.micActive) {
    if (!stt.supported) {
      showToast('Speech recognition requires Chrome or Edge browser', 'warning');
      return;
    }
    state.micActive = true;
    stt.start();
    dom.btnMic.setAttribute('aria-pressed', 'true');
    dom.btnMic.classList.add('active');
  } else {
    state.micActive = false;
    stt.stop();
    dom.btnMic.setAttribute('aria-pressed', 'false');
    dom.btnMic.classList.remove('active', 'active-mic');
    dom.btnMic.querySelector('.icon-on').style.display = '';
    dom.btnMic.querySelector('.icon-off').style.display = 'none';
  }
});

// ─── Camera Button ────────────────────────────────────────
const toggleCamera = async () => {
  if (!state.cameraActive) {
    state.cameraActive = true;
    dom.btnCamera.classList.add('active');
    dom.btnCamera.setAttribute('aria-pressed', 'true');
    dom.btnCamera.querySelector('.icon-on').style.display = '';
    dom.btnCamera.querySelector('.icon-off').style.display = 'none';
    showToast('Starting camera…', 'info');
    await gestureRecog.start();
  } else {
    state.cameraActive = false;
    gestureRecog.stop();
    dom.btnCamera.classList.remove('active');
    dom.btnCamera.setAttribute('aria-pressed', 'false');
    dom.btnCamera.querySelector('.icon-on').style.display = '';
    dom.btnCamera.querySelector('.icon-off').style.display = 'none';
    dom.cameraOverlay.classList.remove('hidden');
    setStatus('Ready', 'ready');
    // Reset gesture word
    state.gestureWord = '';
    dom.gestureLetter.textContent = '—';
    dom.gestureWord.textContent   = '';
    dom.btnCommitWord.style.display = 'none';
    dom.btnBackspace.style.display  = 'none';
    $('panel-camera').classList.remove('panel-active');
  }
};

dom.btnCamera.addEventListener('click', toggleCamera);
// Camera CTA in the video overlay
if (dom.camStartCta) dom.camStartCta.addEventListener('click', toggleCamera);

// ─── TTS Toggle Button ────────────────────────────────────
dom.btnTts.addEventListener('click', () => {
  state.ttsEnabled = !state.ttsEnabled;
  tts.setEnabled(state.ttsEnabled);
  dom.btnTts.setAttribute('aria-pressed', String(state.ttsEnabled));

  if (state.ttsEnabled) {
    dom.btnTts.classList.remove('inactive');
    dom.btnTts.querySelector('.icon-on').style.display = '';
    dom.btnTts.querySelector('.icon-off').style.display = 'none';
    showToast('Voice output enabled', 'success');
  } else {
    dom.btnTts.classList.add('inactive');
    dom.btnTts.querySelector('.icon-on').style.display = 'none';
    dom.btnTts.querySelector('.icon-off').style.display = '';
    tts.cancelAll();
    showToast('Voice output disabled', 'info');
  }
});

// ─── Commit Gesture Word → TTS ────────────────────────────
dom.btnCommitWord.addEventListener('click', () => {
  const word = state.gestureWord.trim();
  if (!word) return;

  transcript.add(word, 'sign');
  if (state.ttsEnabled) tts.speak(word);

  // Reset
  state.gestureWord = '';
  dom.gestureLetter.textContent = '—';
  dom.gestureWord.textContent   = '';
  dom.btnCommitWord.style.display = 'none';
  dom.btnBackspace.style.display  = 'none';
  showToast(`Speaking: "${word}"`, 'success');
});

// ─── Backspace last gesture letter ────────────────────────
if (dom.btnBackspace) {
  dom.btnBackspace.addEventListener('click', () => {
    if (!state.gestureWord.length) return;
    state.gestureWord = state.gestureWord.slice(0, -1);
    dom.gestureWord.textContent = state.gestureWord;
    dom.gestureLetter.textContent = state.gestureWord.slice(-1) || '—';
    if (!state.gestureWord.length) {
      dom.btnCommitWord.style.display = 'none';
      dom.btnBackspace.style.display  = 'none';
    }
  });
}

// ─── Manual Text Input ────────────────────────────────────
const sendManualText = () => {
  const text = dom.transcriptInput.value.trim();
  if (!text) return;

  transcript.add(text, 'manual');

  if (state.mode === 'speech-to-sign') {
    signDisplay.displayText(text);
  } else {
    if (state.ttsEnabled) tts.speak(text);
  }

  dom.transcriptInput.value = '';
};

dom.btnSendText.addEventListener('click', sendManualText);
dom.transcriptInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendManualText();
});

// ─── Clear Transcript ─────────────────────────────────────
dom.btnClearTranscript.addEventListener('click', () => {
  transcript.clear();
  showToast('Transcript cleared', 'info');
});

// ─── Export Transcript ────────────────────────────────────
dom.btnExport.addEventListener('click', () => transcript.export());

// ─── Settings Panel ───────────────────────────────────────
dom.btnSettings.addEventListener('click', () => {
  dom.settingsOverlay.classList.add('open');
  dom.settingsOverlay.setAttribute('aria-hidden', 'false');
  populateVoices();
});

dom.btnCloseSettings.addEventListener('click', () => {
  dom.settingsOverlay.classList.remove('open');
  dom.settingsOverlay.setAttribute('aria-hidden', 'true');
});

dom.settingsOverlay.addEventListener('click', (e) => {
  if (e.target === dom.settingsOverlay) {
    dom.settingsOverlay.classList.remove('open');
  }
});

function populateVoices() {
  const voices = tts.getVoices();
  dom.voiceSelect.innerHTML = voices.map(v =>
    `<option value="${v.voiceURI}">${v.name} (${v.lang})</option>`
  ).join('');
}

dom.voiceSelect.addEventListener('change', (e) => {
  tts.setVoice(e.target.value);
});

dom.speechRate.addEventListener('input', (e) => {
  const val = parseFloat(e.target.value).toFixed(1);
  dom.speechRateVal.textContent = `${val}x`;
  tts.setRate(val);
});

dom.signSpeedRange.addEventListener('input', (e) => {
  dom.signSpeedVal.textContent = `${e.target.value}ms`;
  signDisplay.setSpeed(e.target.value);
  state.signSpeed = parseInt(e.target.value);
});

dom.langSelect.addEventListener('change', (e) => {
  stt.setLanguage(e.target.value);
  showToast(`Language set to ${e.target.options[e.target.selectedIndex].text}`, 'info');
});

// ─── ASL Reference Chart Modal ────────────────────────────
dom.btnShowChart.addEventListener('click', () => {
  buildAslGrid();
  dom.aslModalOverlay.style.display = '';
  dom.btnShowChart.setAttribute('aria-expanded', 'true');
});

dom.btnCloseAslModal.addEventListener('click', () => {
  dom.aslModalOverlay.style.display = 'none';
  dom.btnShowChart.setAttribute('aria-expanded', 'false');
});

dom.aslModalOverlay.addEventListener('click', (e) => {
  if (e.target === dom.aslModalOverlay) {
    dom.aslModalOverlay.style.display = 'none';
  }
});

function buildAslGrid() {
  if (dom.aslGrid.childElementCount > 0) return; // already built

  ASL_GRID_LETTERS.forEach(letter => {
    const cell = document.createElement('div');
    cell.className = 'asl-cell';

    cell.innerHTML = `
      <div class="asl-cell-sign">
        <img src="assets/${letter}.png" alt="ASL sign for ${letter}" />
      </div>
      <span class="asl-cell-label">${letter}</span>
    `;

    cell.addEventListener('click', () => {
      signDisplay.displayText(letter);
      showToast(`Showing sign for "${letter}"`, 'info');
    });
    dom.aslGrid.appendChild(cell);
  });
}

// ─── Status Helper ────────────────────────────────────────
function setStatus(text, type = 'ready') {
  dom.statusText.textContent = text;
  dom.statusDot.className    = `status-dot ${type}`;
}

// ─── Toast Notification ───────────────────────────────────
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  dom.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

// ─── Initialize ───────────────────────────────────────────
function init() {
  initModeSlider();
  setStatus('Ready', 'ready');
  setTimeout(populateVoices, 500);

  // ─ Welcome overlay logic
  const skipWelcome = localStorage.getItem('signbridge_skip_welcome') === 'true';
  if (skipWelcome) {
    dom.welcomeOverlay.classList.add('hidden');
  }
  dom.btnStart.addEventListener('click', () => {
    if (dom.chkSkip.checked) {
      localStorage.setItem('signbridge_skip_welcome', 'true');
    }
    dom.welcomeOverlay.classList.add('hidden');
    showToast('Welcome! Click Mic or Camera to get started.', 'success');
  });

  // ─ Ripple effect on control buttons
  document.querySelectorAll('.ctrl-btn, .btn-start, .btn-commit, .btn-primary').forEach(btn => {
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', (e) => {
      const r = document.createElement('span');
      r.className = 'ripple';
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
      btn.appendChild(r);
      r.addEventListener('animationend', () => r.remove());
    });
  });

  // ─ Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.key === ' ') { e.preventDefault(); dom.btnMic.click(); }
    if (e.key === 'c' || e.key === 'C') dom.btnCamera.click();
    if (e.key === 'v' || e.key === 'V') dom.btnTts.click();
    if (e.key === 'Backspace' && state.gestureWord.length) {
      dom.btnBackspace && dom.btnBackspace.click();
    }
  });
}

init();
