// Confetti & Global config
const confettiConfig = {
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff6b81', '#ffffff', '#ffd700']
};

// Global State
let quizIndex = 0;
const firstMeetDate = new Date('2025-05-24T00:00:00');
const weddingDate = new Date('2026-05-10T00:00:00');

// Quiz Data
const quizQuestions = [
    {
        question: "Who fell in love first?",
        options: ["You did! 😉", "I did 😳", "It was simultaneous ✨", "The universe decided for us 🌌"],
        correct: 3,
        hint: "It feels like something bigger than just us... something written in the stars. Try again! 🌌"
    },
    {
        question: "When did I realize you were the one?",
        options: ["First date butterflies 🦋", "When we laughed for hours 😂", "The moment our eyes met 👀", "Every single day since May 24th ❤️"],
        correct: 3,
        hint: "Is it really just one moment? Or is it every single second since our first meet? 🥰"
    },
    {
        question: "What makes our love different from the world?",
        options: ["We are best friends 👯‍♂️", "We survive storms together ⛈️", "Our chemistry is electric ⚡", "Everything & our soul connection ∞"],
        correct: 3,
        hint: "It's more than just friendship or chemistry... it's a soul thing, isn't it? Try again! 💕"
    },
    {
        question: "What is my absolute favorite place to be?",
        options: ["The beach at sunset 🏖️", "A cozy cafe ☕", "In your arms ❤️", "Anywhere you are 📍"],
        correct: 3,
        hint: "Location doesn't matter as long as I'm with my favorite person... 📍"
    },
    {
        question: "Lastly... are you ready for our forever?",
        options: ["YES! 💍", "More than ready! 🏡", "I was born ready! ✨", "Take me to the aisle already! 👰‍♀️"],
        correct: 0,
        hint: "There is only one perfect answer for a lifetime of happiness... 💖"
    }
];

// Proposal Logic State
let noClickCount = 0;
const proposalReasons = [
    "You are my literal safe space. ❤️",
    "I love how your eyes spark when you're happy.",
    "The way you protect me without even trying.",
    "Your ambition inspires me to be better.",
    "You never make me feel like I'm 'too much'.",
    "How you notice the tiny details about my mood.",
    "The calm strength you bring into my life.",
    "Your voice is my favorite sound in the world.",
    "You make even the most boring days feel like an adventure.",
    "How you always respect my boundaries and thoughts.",
    "Your belief in us, even when things are hard.",
    "The way you support my career goals.",
    "You are the kindest soul I've ever met.",
    "I trust you with my whole life.",
    "You make me feel like the most beautiful girl.",
    "The way you handle my dramatic moments with a smile.",
    "Your patience is truly a superpower.",
    "How you make my family feel respected.",
    "You are my best friend and soulmate combined.",
    "The promise of 'forever' feels real because of you.",
    "I love our late-night deep conversations.",
    "You are my peace in a chaotic world.",
    "How you always choose us, every single day.",
    "I'll love you in every lifetime.",
    "You are my favorite chapter and my entire book.",
    "I love how you say my name.",
    "You've shown me what real love looks like.",
    "I want to build a home and a life with only you.",
    "Every day with you is a gift.",
    "You are the answer to every prayer I ever made.",
    "I love you more than words, time, or distance.",
    "1000 Virtual kisses just for you! 💋💋💋",
    "Infinite hugs for my favorite human! 🫂✨",
    "I'll never stop choosing you.",
    "You are my happy ending."
];
let currentReasonIndex = 0;

// audio handling
const audio = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicToggle');
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        audio.pause();
        musicBtn.textContent = '🎵 Play Music';
    } else {
        audio.play().catch(e => console.log("Audio play failed"));
        musicBtn.textContent = '⏸ Pause Music';
    }
    isPlaying = !isPlaying;
}

if (musicBtn) musicBtn.onclick = toggleMusic;

// Floating Hearts
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const heartSymbols = ['❤️', '💖', '💕', '💗', '💞'];
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 10000);
    }, 300);
}

// Quiz & Navigation
function startJourney() {
    document.getElementById('landingCallback').classList.add('hidden');
    document.getElementById('quizSection').classList.remove('hidden');
    document.getElementById('quizSection').classList.add('visible');
    loadQuestion();
    if (!isPlaying && audio) toggleMusic();
}

function loadQuestion() {
    const q = quizQuestions[quizIndex];
    document.getElementById('quizQuestion').innerText = q.question;
    const optionsDiv = document.getElementById('quizOptions');
    optionsDiv.innerHTML = '';
    const feedbackDiv = document.getElementById('quizFeedback');
    feedbackDiv.innerText = '';
    feedbackDiv.classList.remove('show');

    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.classList.add('quiz-option');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(idx);
        optionsDiv.appendChild(btn);
    });
    document.getElementById('progressBar').style.width = ((quizIndex) / quizQuestions.length) * 100 + '%';
}

function checkAnswer(selectedIndex) {
    const q = quizQuestions[quizIndex];
    const feedbackDiv = document.getElementById('quizFeedback');
    if (selectedIndex === q.correct) {
        showHeartPulse();
        feedbackDiv.innerText = "Exactly... ❤️";
        feedbackDiv.classList.add('show');
        setTimeout(nextQuestion, 1000);
    } else {
        feedbackDiv.innerText = q.hint;
        feedbackDiv.classList.add('show');
    }
}

function showHeartPulse() {
    const heart = document.getElementById('heartOverlay');
    heart.classList.add('animate');
    setTimeout(() => heart.classList.remove('animate'), 800);
}

function nextQuestion() {
    quizIndex++;
    if (quizIndex < quizQuestions.length) loadQuestion();
    else {
        document.getElementById('quizSection').classList.add('hidden');
        document.getElementById('quizResult').classList.remove('hidden');
        document.getElementById('quizResult').classList.add('visible');
        confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
    }
}

function showMainContent() {
    document.getElementById('quizResult').classList.add('hidden');
    document.getElementById('mainContent').classList.remove('hidden');
    document.getElementById('mainContent').classList.add('visible');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    startTimer();
}

function startTimer() {
    const update = () => {
        const now = new Date();
        const diff = Math.max(0, now - firstMeetDate);
        document.getElementById('days').innerText = Math.floor(diff / 86400000);
        document.getElementById('hours').innerText = Math.floor((diff % 86400000) / 3600000);
        document.getElementById('minutes').innerText = Math.floor((diff % 3600000) / 60000);
        document.getElementById('seconds').innerText = Math.floor((diff % 60000) / 1000);

        const w_diff = weddingDate - now;
        if (w_diff > 0) {
            document.getElementById('w_days').innerText = Math.floor(w_diff / 86400000);
            document.getElementById('w_hours').innerText = Math.floor((w_diff % 86400000) / 3600000);
            document.getElementById('w_minutes').innerText = Math.floor((w_diff % 3600000) / 60000);
            document.getElementById('w_seconds').innerText = Math.floor((w_diff % 60000) / 1000);
        }
    };
    setInterval(update, 1000);
    update();
}

// PROPOSAL FLOW LOGIC
function handleNoClick() {
    noClickCount++;
    const giftSection = document.getElementById('giftSection');
    giftSection.classList.remove('hidden');

    // Close gift if it was open to reset it
    giftSection.classList.remove('open');
    document.getElementById('giftReason').classList.add('hidden');

    if (noClickCount === 1) {
        document.querySelector('.question-text').innerText = "Am I not good enough? Or do I need to love you more? 🥺";
    } else if (noClickCount === 2) {
        document.querySelector('.question-text').innerText = "I have so much to give you... will you let me? ❤️";
    }
}

function openGift() {
    const giftSection = document.getElementById('giftSection');
    const giftReason = document.getElementById('giftReason');

    if (!giftSection.classList.contains('open')) {
        giftSection.classList.add('open');
        giftReason.innerText = proposalReasons[currentReasonIndex % proposalReasons.length];
        currentReasonIndex++;
        giftReason.classList.remove('hidden');

        // Confetti burst on open
        confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#ff4d6d', '#ffd700']
        });
    }
}

function showFinalPage() {
    const finalPage = document.getElementById('finalAestheticPage');
    finalPage.classList.remove('hidden');
    finalPage.classList.add('visible');

    // 1. Initial Heart Confetti Burst
    const count = 200;
    const defaults = { origin: { y: 0.7 }, zIndex: 9999 };

    function fire(particleRatio, opts) {
        confetti({
            ...defaults,
            ...opts,
            particleCount: Math.floor(count * particleRatio),
            shapes: ['circle', 'heart'],
            colors: ['#ff6b81', '#ffd700', '#ffffff']
        });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });

    // 2. Continuous Heart Rain
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const heartDefaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 6000 };

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...heartDefaults, particleCount, origin: { x: Math.random() * 0.2 + 0.1, y: Math.random() - 0.2 } });
        confetti({ ...heartDefaults, particleCount, origin: { x: Math.random() * 0.2 + 0.7, y: Math.random() - 0.2 } });
    }, 250);

    // 3. Intensive Background Hearts
    // Speed up floating hearts for the finale
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerText = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
        heart.style.fontSize = (Math.random() * 30 + 15) + 'px';
        heart.style.opacity = '0.6';
        document.getElementById('floatingHearts').appendChild(heart);
        setTimeout(() => heart.remove(), 4000);
    }, 150);

    if (!isPlaying && audio) toggleMusic();
}

window.onload = () => createFloatingHearts();
