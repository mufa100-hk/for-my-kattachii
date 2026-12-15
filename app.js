// ==========================================
// 1. STARFIELD & AMBIENT PARTICLES
// ==========================================
(function createStars() {
  const bg = document.getElementById('ambientBg');
  for (let i = 0; i < 55; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    const size = (Math.random() * 2.4 + 1).toFixed(1);
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = (Math.random() * 100).toFixed(2) + '%';
    star.style.top = (Math.random() * 100).toFixed(2) + '%';
    star.style.setProperty('--dur', (Math.random() * 3.5 + 2).toFixed(1) + 's');
    star.style.setProperty('--max-o', (Math.random() * 0.65 + 0.3).toFixed(2));
    star.style.animationDelay = (Math.random() * 4).toFixed(1) + 's';
    bg.appendChild(star);
  }
})();

// ==========================================
// QUIZ SOUND EFFECTS (NO BACKGROUND AUDIO)
// ==========================================
let quizAudioContext = null;

function getQuizAudioContext() {
  try {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return null;

    if (!quizAudioContext) quizAudioContext = new AudioContextConstructor();
    if (quizAudioContext.state === 'suspended') {
      const resumeRequest = quizAudioContext.resume();
      if (resumeRequest && typeof resumeRequest.catch === 'function') {
        resumeRequest.catch((error) => console.warn('Could not resume quiz sound effects:', error));
      }
    }

    return quizAudioContext;
  } catch (error) {
    console.warn('Could not initialize quiz sound effects:', error);
    return null;
  }
}

function playQuizTone(context, frequency, startTime, duration, peakGain, waveform = 'sine', endFrequency = frequency) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  if (endFrequency !== frequency) {
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startTime + duration);
  }

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.01);
}

function playCorrectAnswerChime() {
  const context = getQuizAudioContext();
  if (!context) return;

  try {
    const now = context.currentTime;
    playQuizTone(context, 659.25, now, 0.17, 0.085);
    playQuizTone(context, 783.99, now + 0.13, 0.19, 0.09);
  } catch (error) {
    console.warn('Could not play the correct-answer chime:', error);
  }
}

function playWrongAnswerBonk() {
  const context = getQuizAudioContext();
  if (!context) return;

  try {
    playQuizTone(context, 390, context.currentTime, 0.3, 0.11, 'triangle', 120);
  } catch (error) {
    console.warn('Could not play the wrong-answer bonk:', error);
  }
}

// ==========================================
// 3. ACT 1: 4 EMOTIONAL "MISS YOU" LAYERS
// ==========================================
const layersData = [
  {
    greeting: "Oii Kattachii...",
    title: "Missing You So Much Tonight",
    text: "Even though we've only met a few times and hugged around three times, every single moment with you stays etched deep in my heart. I miss you more than words can ever explain.",
    emojis: "🌙 💙 ✨ 🥺"
  },
  {
    greeting: "Oii Kattachii...",
    title: "Your Hand & Your Lap",
    text: "Whenever I hold your hand, the whole world slows down and everything feels calm. Resting my head on your lap and talking to you is the most peaceful, relaxing feeling I have ever known.",
    emojis: "🤍 🫶 🌸 💫"
  },
  {
    greeting: "Oii Kattachii...",
    title: "No Matter What Comes Our Way",
    text: "No matter how big the problems get or how tough the days become, I will never let go of you. Promise me one thing—you won't let go of me either.",
    emojis: "🤞 🔒 💙 👑"
  },
  {
    greeting: "Oii Kattachii...",
    title: "A Royal Crown For My Queen",
    text: "Before I show you a magical surprise made just for you, unlock every letter of your name by answering 7 little questions about us!",
    emojis: "👑 ✨ 🦋 🐇",
    showCrownedName: true
  }
];

let currentLayer = 0;
let isSlidingLayer = false;
const layerContentEl = document.getElementById('layerContent');
const prevLayerBtn = document.getElementById('prevLayerBtn');
const nextLayerBtn = document.getElementById('nextLayerBtn');
const layerDots = Array.from(document.querySelectorAll('#layerDots .layer-dot'));

function fillLayerHtml(index) {
  const d = layersData[index];
  layerContentEl.innerHTML = `
    <div class="greeting-script">${d.greeting}</div>
    <div class="layer-title">${d.title}</div>
    <p class="layer-text">${d.text}</p>
    ${d.showCrownedName ? `
      <div class="crowned-name-box">
        <div class="crown-float">👑</div>
        <div class="crowned-word">NABEEHA</div>
        <div class="crowned-sub">My Kattachii • Forever &amp; Always</div>
      </div>
    ` : `<div class="emoji-burst">${d.emojis}</div>`}
  `;

  layerDots.forEach((dot, i) => {
    dot.classList.remove('active', 'done');
    if (i < index) dot.classList.add('done');
    if (i === index) dot.classList.add('active');
  });

  prevLayerBtn.style.display = index > 0 ? 'inline-flex' : 'none';
  nextLayerBtn.textContent = index === layersData.length - 1 ? 'Start 7-Question Quiz →' : 'Next Layer →';
}

function renderLayer(index, direction = 'next') {
  if (isSlidingLayer) return;
  isSlidingLayer = true;

  const outClass = direction === 'prev' ? 'slide-out-right' : 'slide-out-left';
  const prepClass = direction === 'prev' ? 'prep-left' : 'prep-right';

  layerContentEl.classList.add(outClass);

  setTimeout(() => {
    fillLayerHtml(index);
    layerContentEl.classList.remove('slide-out-left', 'slide-out-right');
    layerContentEl.classList.add(prepClass);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        layerContentEl.classList.remove('prep-left', 'prep-right');
        setTimeout(() => {
          isSlidingLayer = false;
        }, 420);
      });
    });
  }, 320);
}

function goNextLayer() {
  if (isSlidingLayer) return;
  if (currentLayer < layersData.length - 1) {
    currentLayer++;
    renderLayer(currentLayer, 'next');
  } else {
    switchScreen('screenLayers', 'screenQuiz', 'next', initQuiz);
  }
}

function goPrevLayer() {
  if (isSlidingLayer) return;
  if (currentLayer > 0) {
    currentLayer--;
    renderLayer(currentLayer, 'prev');
  }
}

prevLayerBtn.addEventListener('click', goPrevLayer);
nextLayerBtn.addEventListener('click', goNextLayer);

// Swipe Left / Right Support on Layer Content (Touch & Pointer Drag)
let swipeStartX = 0;
let swipeStartY = 0;
let isSwiping = false;

layerContentEl.addEventListener('pointerdown', (e) => {
  swipeStartX = e.clientX;
  swipeStartY = e.clientY;
  isSwiping = true;
});

layerContentEl.addEventListener('pointerup', (e) => {
  if (!isSwiping) return;
  isSwiping = false;
  const dx = e.clientX - swipeStartX;
  const dy = e.clientY - swipeStartY;

  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    if (dx < 0) {
      goNextLayer();
    } else {
      goPrevLayer();
    }
  }
});

fillLayerHtml(0);

// ==========================================
// 4. ACT 2: 7-QUESTION QUIZ (N-A-B-E-E-H-A)
// ==========================================
const TARGET_NAME = "NABEEHA";

const quizQuestions = [
  {
    letter: "N",
    question: "1. What is my Date of Birth?",
    options: ["June 6", "July 6", "August 6", "July 16"],
    correctIndex: 1
  },
  {
    letter: "A",
    question: "2. What is my favourite color?",
    options: ["Red", "Green", "Blue", "Yellow"],
    correctIndex: 2
  },
  {
    letter: "B",
    question: "3. When did we commit to each other?",
    options: ["Nov 7 Night", "Oct 7 Morning", "Dec 7 Night", "Nov 17 Night"],
    correctIndex: 0
  },
  {
    letter: "E",
    question: "4. What is your favourite color?",
    options: ["Pink", "White", "Purple", "Black"],
    correctIndex: 3
  },
  {
    letter: "E",
    question: "5. What do you like most about me?",
    options: [
      "My style",
      "My voice",
      "The way I talk with you",
      "All of them together"
    ],
    acceptAny: true,
    successMsg: "Whatever you choose is my favourite answer too, Kattachii! 💕"
  },
  {
    letter: "H",
    question: "6. What do I lovingly call you?",
    options: ["Buji", "Kattachii", "Cutie", "Angel"],
    correctIndex: 1
  },
  {
    letter: "A",
    question: "7. Do you miss me?",
    options: ["Yes", "No"],
    correctIndex: 0,
    dodgeNo: true
  }
];

let qIndex = 0;
let unlockedLetters = [];
let lockedInput = false;
let bonkTimer = null;

const lettersTrayEl = document.getElementById('lettersTray');
const qCounterEl = document.getElementById('qCounter');
const lettersEarnedCountEl = document.getElementById('lettersEarnedCount');
const progressFillEl = document.getElementById('progressFill');
const qLetterHintEl = document.getElementById('qLetterHint');
const qTextEl = document.getElementById('qText');
const optionsGridEl = document.getElementById('optionsGrid');
const feedbackMsgEl = document.getElementById('feedbackMsg');
const kittenBonkStageEl = document.getElementById('kittenBonkStage');
const kittenEmojiEl = document.getElementById('kittenEmoji');

function triggerKittenBonk(messageText) {
  playWrongAnswerBonk();
  feedbackMsgEl.textContent = messageText;

  // Restart CSS animation cleanly
  kittenBonkStageEl.classList.remove('active');
  kittenEmojiEl.textContent = '🐱';
  void kittenBonkStageEl.offsetWidth;
  kittenBonkStageEl.classList.add('active');

  setTimeout(() => {
    kittenEmojiEl.textContent = '😿';
  }, 290);

  if (bonkTimer) clearTimeout(bonkTimer);
  bonkTimer = setTimeout(() => {
    kittenBonkStageEl.classList.remove('active');
    kittenEmojiEl.textContent = '🐱';
  }, 1150);
}

function clearBonkStage() {
  if (bonkTimer) clearTimeout(bonkTimer);
  kittenBonkStageEl.classList.remove('active');
  kittenEmojiEl.textContent = '🐱';
}

function renderLettersTray() {
  lettersTrayEl.innerHTML = '';
  for (let i = 0; i < TARGET_NAME.length; i++) {
    const slot = document.createElement('div');
    slot.className = 'letter-slot' + (i < unlockedLetters.length ? ' unlocked' : '');
    slot.textContent = i < unlockedLetters.length ? TARGET_NAME[i] : '?';
    lettersTrayEl.appendChild(slot);
  }
  lettersEarnedCountEl.textContent = `Letters Unlocked: ${unlockedLetters.length} / 7`;
}

function initQuiz() {
  qIndex = 0;
  unlockedLetters = [];
  lockedInput = false;
  clearBonkStage();
  renderLettersTray();
  renderQuestion();
}

function renderQuestion() {
  lockedInput = false;
  feedbackMsgEl.textContent = '';
  const item = quizQuestions[qIndex];

  qCounterEl.textContent = `Question ${qIndex + 1} of ${quizQuestions.length}`;
  progressFillEl.style.width = `${(qIndex / quizQuestions.length) * 100}%`;
  qLetterHintEl.textContent = `Pass to unlock Letter #${qIndex + 1} ("${item.letter}")`;
  qTextEl.textContent = item.question;

  optionsGridEl.innerHTML = '';
  optionsGridEl.className = 'options-grid' + (item.options.length === 2 ? ' two-col' : '');

  item.options.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opt-btn';
    btn.textContent = optText;

    const isDodgingNo = item.dodgeNo && idx !== item.correctIndex;
    if (isDodgingNo) {
      btn.classList.add('dodging');
      const evade = () => {
        if (lockedInput) return;
        const dx = (Math.random() * 140 - 70).toFixed(0);
        const dy = (Math.random() * 50 - 25).toFixed(0);
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
        triggerKittenBonk("Thappu di Kattachii!");
      };
      btn.addEventListener('mouseenter', evade);
      btn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        evade();
      }, { passive: false });
    }

    btn.addEventListener('click', () => handleOptionClick(btn, idx, item));
    optionsGridEl.appendChild(btn);
  });
}

function handleOptionClick(btn, idx, item) {
  if (lockedInput) return;

  const isPass = item.acceptAny || idx === item.correctIndex;
  if (!isPass) {
    btn.classList.add('wrong-shake');
    triggerKittenBonk("Thappu di Kattachii!");
    setTimeout(() => btn.classList.remove('wrong-shake'), 450);
    return;
  }

  playCorrectAnswerChime();
  clearBonkStage();
  lockedInput = true;
  btn.classList.add('correct-flash');
  unlockedLetters.push(item.letter);
  renderLettersTray();

  feedbackMsgEl.textContent = item.successMsg
    ? `${item.successMsg} Unlocked "${item.letter}"!`
    : `Awesome! You unlocked letter "${item.letter}" ✨`;

  setTimeout(() => {
    qIndex++;
    if (qIndex < quizQuestions.length) {
      renderQuestion();
    } else {
      progressFillEl.style.width = '100%';
      feedbackMsgEl.textContent = "All 7 letters unlocked! Heading to the enchanted meadow...";
      setTimeout(() => {
        switchScreen('screenQuiz', 'screenFinale', 'next', NatureScene.start);
      }, 850);
    }
  }, 850);
}

// ==========================================
// 5. SCREEN TRANSITION HELPER & DOWNLOAD
// ==========================================
function switchScreen(fromId, toId, direction = 'next', onShown) {
  const fromEl = document.getElementById(fromId);
  const toEl = document.getElementById(toId);

  fromEl.classList.remove('visible');
  if (direction === 'prev') {
    fromEl.classList.add('slide-from-left');
  }

  setTimeout(() => {
    fromEl.classList.remove('active', 'slide-from-left');
    toEl.classList.remove('slide-from-left');
    if (direction === 'prev') {
      toEl.classList.add('slide-from-left');
    }
    toEl.classList.add('active');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toEl.classList.remove('slide-from-left');
        toEl.classList.add('visible');
        if (typeof onShown === 'function') onShown();
      });
    });
  }, 420);
}

document.getElementById('downloadBtn').addEventListener('click', () => {
  try {
    const link = document.createElement('a');
    link.download = 'I_Love_You_Nabeeha_Kattachii.png';
    link.href = NatureScene.toDataURL();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    alert('Long-press or right-click the picture to save it to your gallery!');
  }
});

document.getElementById('replayAnimBtn').addEventListener('click', NatureScene.start);

document.getElementById('restartAllBtn').addEventListener('click', () => {
  NatureScene.stop();
  currentLayer = 0;
  fillLayerHtml(0);
  switchScreen('screenFinale', 'screenLayers', 'prev');
});