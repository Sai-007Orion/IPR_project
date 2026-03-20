// ════════════════════════════════════════════════════════════
//  gesture-recognition.js — MediaPipe Hands + webcam module
//  Recognizes ASL finger-spelling gestures via hand landmarks
// ════════════════════════════════════════════════════════════

export class GestureRecognition {
  constructor({
    videoEl,
    canvasEl,
    onGestureLetter,
    onHandDetected,
    onHandLost,
    onError,
    onReady
  } = {}) {
    this.videoEl         = videoEl;
    this.canvasEl        = canvasEl;
    this.onGestureLetter = onGestureLetter || (() => {});
    this.onHandDetected  = onHandDetected  || (() => {});
    this.onHandLost      = onHandLost      || (() => {});
    this.onError         = onError         || (() => {});
    this.onReady         = onReady         || (() => {});

    this.ctx         = canvasEl?.getContext('2d');
    this.enabled     = false;
    this.stream      = null;
    this.hands       = null;
    this.camera      = null;
    this._hasHand    = false;
    this._lastLetter = null;
    this._letterCooldown = 1200; // ms between letter recognitions
    this._lastLetterTime = 0;
    this._holdDuration   = 800;  // ms to hold gesture before committing
    this._holdTimer      = null;
    this._pendingLetter  = null;
  }

  async start() {
    if (this.enabled) return;
    try {
      // Request camera permission
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' }
      });

      this.videoEl.srcObject = this.stream;
      await new Promise(res => this.videoEl.onloadedmetadata = res);
      await this.videoEl.play();

      // Resize canvas to match video
      this.canvasEl.width  = this.videoEl.videoWidth  || 640;
      this.canvasEl.height = this.videoEl.videoHeight || 480;

      this.enabled = true;
      this.onReady();

      // Try to load MediaPipe Hands
      await this._initMediaPipe();

    } catch (err) {
      console.error('Gesture init error:', err);
      this.onError(err);
    }
  }

  async _initMediaPipe() {
    if (typeof Hands === 'undefined') {
      console.warn('MediaPipe Hands not loaded — falling back to demo mode');
      this._startDemoMode();
      return;
    }

    try {
      this.hands = new Hands({
        locateFile: (file) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
      });

      this.hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.6
      });

      this.hands.onResults((results) => this._onResults(results));

      if (typeof Camera !== 'undefined') {
        this.camera = new Camera(this.videoEl, {
          onFrame: async () => {
            if (this.enabled && this.hands) {
              await this.hands.send({ image: this.videoEl });
            }
          }
        });
        this.camera.start();
      } else {
        this._startManualCameraLoop();
      }
    } catch (err) {
      console.warn('MediaPipe init failed, using demo mode:', err);
      this._startDemoMode();
    }
  }

  _onResults(results) {
    const ctx = this.ctx;
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, this.canvasEl.width, this.canvasEl.height);

    if (!results.multiHandLandmarks?.length) {
      if (this._hasHand) {
        this._hasHand = false;
        this.onHandLost();
      }
      return;
    }

    if (!this._hasHand) {
      this._hasHand = true;
      this.onHandDetected();
    }

    const landmarks = results.multiHandLandmarks[0];

    // Draw hand skeleton
    this._drawHand(landmarks);

    // Classify gesture
    const letter = this._classifyGesture(landmarks);
    if (letter) {
      const now = Date.now();
      if (letter !== this._pendingLetter) {
        // New gesture detected — start hold timer
        this._pendingLetter = letter;
        clearTimeout(this._holdTimer);
        this._holdTimer = setTimeout(() => {
          if (Date.now() - this._lastLetterTime > this._letterCooldown) {
            this._lastLetterTime = Date.now();
            this._lastLetter     = letter;
            this.onGestureLetter(letter);
          }
        }, this._holdDuration);
      }
    }
  }

  _drawHand(landmarks) {
    const ctx = this.ctx;
    const w   = this.canvasEl.width;
    const h   = this.canvasEl.height;

    // Draw connections
    const connections = [
      [0,1],[1,2],[2,3],[3,4],         // thumb
      [0,5],[5,6],[6,7],[7,8],         // index
      [0,9],[9,10],[10,11],[11,12],    // middle
      [0,13],[13,14],[14,15],[15,16],  // ring
      [0,17],[17,18],[18,19],[19,20],  // pinky
      [5,9],[9,13],[13,17]             // palm arc
    ];

    ctx.strokeStyle = 'rgba(0, 240, 255, 0.6)';
    ctx.lineWidth   = 2;

    connections.forEach(([a, b]) => {
      const la = landmarks[a], lb = landmarks[b];
      ctx.beginPath();
      ctx.moveTo(la.x * w, la.y * h);
      ctx.lineTo(lb.x * w, lb.y * h);
      ctx.stroke();
    });

    // Draw landmark dots
    const colors = [
      '#ff006e',                                    // wrist
      '#7b2ff7','#7b2ff7','#7b2ff7','#ff4488',     // thumb
      '#00f0ff','#00f0ff','#00f0ff','#00e5a0',     // index
      '#00f0ff','#00f0ff','#00f0ff','#00e5a0',     // middle
      '#00f0ff','#00f0ff','#00f0ff','#00e5a0',     // ring
      '#00f0ff','#00f0ff','#00f0ff','#00e5a0'      // pinky
    ];

    landmarks.forEach((lm, i) => {
      ctx.beginPath();
      ctx.arc(lm.x * w, lm.y * h, i === 0 ? 6 : 4, 0, Math.PI * 2);
      ctx.fillStyle = colors[i] || '#00f0ff';
      ctx.fill();
      ctx.shadowBlur = 8;
      ctx.shadowColor = colors[i] || '#00f0ff';
    });
    ctx.shadowBlur = 0;
  }

  /**
   * Classifies hand landmarks into an ASL letter.
   * Uses relative finger extension & curl heuristics.
   */
  _classifyGesture(lm) {
    const isExtended = this._getExtensionState(lm);
    const [thumb, index, middle, ring, pinky] = isExtended;

    // Encode as bitmask for quick lookup
    const bits = (thumb ? 16 : 0) | (index ? 8 : 0) | (middle ? 4 : 0) | (ring ? 2 : 0) | (pinky ? 1 : 0);

    // Simple shape → letter matching
    const MAP = {
      0b00000: 'A', // fist (thumb tucked — approximate)
      0b11111: '5', // all fingers open
      0b01111: 'B', // index+middle+ring+pinky up
      0b00001: 'I', // only pinky
      0b11001: 'Y', // thumb + pinky
      0b01000: '1', // only index
      0b01100: 'V', // index + middle (V/2)
      0b01110: 'W', // index + middle + ring
      0b11000: 'L', // thumb + index (L)
      0b00111: null, // middle+ring+pinky (no direct match)
      0b01111: 'B',
    };

    const letter = MAP[bits];

    // Additional shape classifiers for curved letters
    if (!letter) {
      // O / C — fingers curve, check roundness
      if (this._isOShape(lm)) return 'O';
      if (this._isCShape(lm)) return 'C';
      if (this._isRShape(lm)) return 'R';
      if (this._isXShape(lm)) return 'X';
      if (this._isUShape(lm)) return 'U';
    }

    return letter;
  }

  _getExtensionState(lm) {
    // Check if each finger is extended by comparing tip y to MCP y
    const thumbTip  = lm[4],  thumbBase  = lm[2];
    const indexTip  = lm[8],  indexMCP   = lm[5];
    const middleTip = lm[12], middleMCP  = lm[9];
    const ringTip   = lm[16], ringMCP    = lm[13];
    const pinkyTip  = lm[20], pinkyMCP   = lm[17];

    const thumbExtended  = thumbTip.x < thumbBase.x - 0.04;  // thumb extends left (mirrored)
    const indexExtended  = indexTip.y  < indexMCP.y  - 0.05;
    const middleExtended = middleTip.y < middleMCP.y - 0.05;
    const ringExtended   = ringTip.y   < ringMCP.y   - 0.05;
    const pinkyExtended  = pinkyTip.y  < pinkyMCP.y  - 0.05;

    return [thumbExtended, indexExtended, middleExtended, ringExtended, pinkyExtended];
  }

  _isOShape(lm) {
    // Index tip close to thumb tip
    const d = this._dist(lm[4], lm[8]);
    const indexCurled  = lm[8].y  > lm[5].y - 0.02;
    const middleCurled = lm[12].y > lm[9].y - 0.02;
    return d < 0.06 && indexCurled && middleCurled;
  }

  _isCShape(lm) {
    // All fingers curled but not into fist — moderate extension
    const [t, i, m, r, p] = this._getExtensionState(lm);
    return !t && !i && !m && !r && !p &&
      lm[8].y < lm[5].y + 0.1 &&   // index not fully curled
      this._dist(lm[4], lm[8]) > 0.08; // thumb and index not touching
  }

  _isRShape(lm) {
    // Index and middle close and both extended but not spread
    const d = this._dist(lm[8], lm[12]);
    const [, i, m] = this._getExtensionState(lm);
    return i && m && d < 0.05;
  }

  _isXShape(lm) {
    // Index hooked
    const [, i, m, r, p] = this._getExtensionState(lm);
    return i && !m && !r && !p && lm[8].y > lm[7].y; // tip below DIP → hooked
  }

  _isUShape(lm) {
    // Index and middle both extended and fairly close (not spread)
    const d = this._dist(lm[8], lm[12]);
    const [, i, m, r, p] = this._getExtensionState(lm);
    return i && m && !r && !p && d < 0.08 && d > 0.03;
  }

  _dist(a, b) {
    return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
  }

  /**
   * Demo mode — cycles through letters to demonstrate the UI
   * when MediaPipe is unavailable
   */
  _startDemoMode() {
    const letters = 'HELLO'.split('');
    let i = 0;
    this.onReady();
    this._demoInterval = setInterval(() => {
      if (!this.enabled) return;
      this.onHandDetected();
      this.onGestureLetter(letters[i % letters.length]);
      i++;
    }, 2000);
  }

  stop() {
    this.enabled = false;
    clearTimeout(this._holdTimer);
    clearInterval(this._demoInterval);

    if (this.camera) {
      try { this.camera.stop(); } catch(e) {}
      this.camera = null;
    }

    if (this.stream) {
      this.stream.getTracks().forEach(t => t.stop());
      this.stream = null;
    }

    this.videoEl.srcObject = null;
    if (this.ctx) {
      this.ctx.clearRect(0, 0, this.canvasEl.width, this.canvasEl.height);
    }
    this._hasHand = false;
    this.onHandLost();
  }

  _startManualCameraLoop() {
    const loop = async () => {
      if (!this.enabled || !this.hands) return;
      try {
        await this.hands.send({ image: this.videoEl });
      } catch(e) {}
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}
