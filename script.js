/* ========================================================================
   PROJECTS & EXPERIENCE DATA
   ======================================================================== */

const projectsData = [
    {
        title: "Civic-Connect",
        desc: "An open-source civic engagement platform enabling citizens to report local infrastructure issues directly to authorities with real-time tracking.",
        role: "Project Admin for Winter of Code 2026 | Lead Dev",
        tags: ["React JS", "Vite", "Firebase Auth", "Firestore", "Tailwind CSS"],
        code: "https://github.com/chhavikant03/Civic-Connect.git",
        demo: "https://civic-connect-enim.vercel.app/"
    },
    {
        title: "Meeting Ops",
        desc: "Workflow automation platform reducing meeting follow-up fatigue by automatically extracting action items and decisions into a manager dashboard.",
        role: "Solo Hackathon Developer & Designer",
        tags: ["HTML", "CSS", "JavaScript", "Lemma SDK"],
        code: "https://github.com/chhavikant03/MeetingOps.git",
        demo: null
    },
    {
        title: "AI Trip Planner",
        desc: "AI travel platform solving trip planning decision fatigue. Generates custom itineraries matching budget, group size, and duration.",
        role: "Full-Stack Frontend & Integration",
        tags: ["React JS", "Tailwind CSS", "Firebase", "Gemini AI"],
        code: "https://github.com/chhavikant03/ai-trip-planner-.git",
        demo: "https://ai-trip-planner-two-gray.vercel.app/"
    },
    {
        title: "Quantum Guard",
        desc: "Hackathon project breaking into Top 40 in India. Interactive visual dashboard exploring RSA factorization limits against Shor's algorithm.",
        role: "Frontend Developer | Streamlit UI",
        tags: ["Python", "Streamlit", "Plotly", "Pandas"],
        code: "https://github.com/chhavikant03/Quantum_Guard.git",
        demo: null
    },
    {
        title: "Resume Generator",
        desc: "Web app helping users create formatted resumes quickly with real-time dynamic preview rendering.",
        role: "Developer",
        tags: ["HTML", "CSS", "JavaScript"],
        code: "https://github.com/chhavikant03/Resume_Generator.git",
        demo: "https://resume-generator-chhavi3.vercel.app/"
    },
    {
        title: "Air Canvas",
        desc: "Virtual drawing app built using computer vision. Allows drawing on a digital canvas via finger tracking on a live webcam feed.",
        role: "Python Developer",
        tags: ["Python", "OpenCV", "MediaPipe"],
        code: "https://github.com/chhavikant03/Air-Canvas.git",
        demo: null
    },
    {
        title: "Research Agent",
        desc: "An AI-powered research assistant that automates web research, extracts information from online sources, generates structured research reports, and evaluates report quality using a multi-agent workflow.",
        role: "Python Developer",
        tags: ["Python", "LangChain", "Streamlit"],
        code: "https://github.com/chhavikant03/Research-Agent",
        demo: "https://research-agent-ixmhsdszjh2we5qqqkdvsq.streamlit.app/"
    }
];

const experienceData = [
    {
        title: "Project Admin — Winter of Code 2026",
        category: "Open Source Leadership",
        desc: "Managing open-source development for Civic-Connect across GitHub and Discord. Setting repository architecture, reviewing PRs, and maintaining contributor workflows.",
        cert: null
    },
    {
        title: "GirlScript Summer of Code 2025",
        category: "Open Source Contributor",
        desc: "Participated as open-source contributor focusing on frontend performance, UI enhancements, and Git workflow best practices.",
        cert: "https://drive.google.com/file/d/1V98iIq06hqqxjaClBayxcld9HPhb5VAD/view?usp=sharing"
    },
    {
        title: "HackRust 1.0 — Top 40 Finalist",
        category: "National Hackathon",
        desc: "Selected among Top 40 teams out of 300+ teams in a 24-hour hackathon organized by GDG at DCRUST, Murthal.",
        cert: "https://drive.google.com/file/d/1E17gxEaUZQi6bCjfvytd5bNMUe0QLlTz/view?usp=sharing"
    },
    {
        title: "Technical Club Member (#Code)",
        category: "College Leadership",
        desc: "Organized departmental hackathons, coding contests, and community workshops, managing cross-functional event execution.",
        cert: null
    },
    {
        title: "Google Arcade Program 2024",
        category: "Cloud Challenges",
        desc: "Completed hands-on cloud challenge labs and technical infrastructure tasks within Google Cloud Platform.",
        cert: null
    }
];

/* ========================================================================
   RENDER FUNCTIONS
   ======================================================================== */

function renderProjects() {
    const container = document.getElementById('projects-grid-container');
    if (!container) return;
    container.innerHTML = projectsData.map((p, idx) => `
        <div class="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/50 transition flex flex-col justify-between space-y-3">
            <div>
                <div class="flex items-center justify-between mb-1">
                    <span class="text-[10px] font-mono text-amber-400">PROJECT 0${idx + 1}</span>
                    <i data-lucide="folder" class="w-4 h-4 text-slate-400"></i>
                </div>
                <h4 class="text-sm font-bold text-slate-100">${p.title}</h4>
                <p class="text-xs text-slate-300 mt-2 line-clamp-3">${p.desc}</p>
            </div>
            <div>
                <p class="text-[10px] text-cyan-400 font-medium mb-2">${p.role}</p>
                <div class="flex flex-wrap gap-1 mb-3">
                    ${p.tags.map(t => `<span class="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[9px] text-slate-300">${t}</span>`).join('')}
                </div>
                <div class="flex gap-2">
                    ${p.code ? `<a href="${p.code}" target="_blank" class="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-center text-[10px] font-semibold text-slate-200 transition">Code</a>` : ''}
                    ${p.demo ? `<a href="${p.demo}" target="_blank" class="flex-1 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-center text-[10px] font-semibold text-amber-300 border border-amber-500/30 transition">Demo</a>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

function renderExperience() {
    const container = document.getElementById('experience-grid-container');
    if (!container) return;
    container.innerHTML = experienceData.map(e => `
        <div class="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition flex items-start justify-between gap-4">
            <div class="space-y-1">
                <span class="text-[10px] font-semibold text-purple-400 uppercase tracking-wider">${e.category}</span>
                <h4 class="text-sm font-bold text-slate-100">${e.title}</h4>
                <p class="text-xs text-slate-300 leading-relaxed">${e.desc}</p>
            </div>
            ${e.cert ? `<a href="${e.cert}" target="_blank" class="shrink-0 px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/30 text-[10px] font-semibold transition">Certificate</a>` : ''}
        </div>
    `).join('');
}

/* ========================================================================
   WINDOWS SYSTEM LOGIC
   ======================================================================== */

let zIndexCounter = 30;

function openWindow(id) {
    const win = document.getElementById(`win-${id}`);
    if (!win) return;
    win.classList.remove('hidden');
    win.style.zIndex = ++zIndexCounter;
    updateTaskbar();

    if (id === 'paint') initPaintCanvas();
    if (id === 'snake') startSnakeGame();
    if (id === 'tictactoe') resetTicTacToe();
}

function closeWindow(id) {
    const win = document.getElementById(`win-${id}`);
    if (!win) return;
    win.classList.add('hidden');
    updateTaskbar();
}

function minimizeWindow(id) {
    closeWindow(id);
}

function toggleStartMenu() {
    const menu = document.getElementById('start-menu');
    if (menu) menu.classList.toggle('hidden');
}

function setTheme(themeName) {
    const body = document.getElementById('os-body');
    body.className = `w-screen h-screen os-wallpaper theme-${themeName} text-slate-100 relative overflow-hidden`;
}

function updateTaskbar() {
    const container = document.getElementById('taskbar-apps');
    if (!container) return;

    const windows = ['about', 'projects', 'experience', 'resume', 'contact', 'paint', 'snake', 'tictactoe', 'worldclock', 'settings'];
    const icons = {
        about: 'user',
        projects: 'folder-git-2',
        experience: 'trophy',
        resume: 'file-text',
        contact: 'mail',
        paint: 'palette',
        snake: 'gamepad-2',
        tictactoe: 'grid-3x3',
        worldclock: 'clock',
        settings: 'settings'
    };

    container.innerHTML = windows.map(w => {
        const win = document.getElementById(`win-${w}`);
        const isOpen = win && !win.classList.contains('hidden');
        if (!isOpen) return '';
        return `
            <button onclick="openWindow('${w}')" class="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-cyan-400 transition">
                <i data-lucide="${icons[w]}" class="w-4 h-4"></i>
            </button>
        `;
    }).join('');
    
    if (window.lucide) lucide.createIcons();
}

// Dragging windows
document.querySelectorAll('.window').forEach(win => {
    const header = win.querySelector('.win-header');
    if (!header) return;

    let isDragging = false, startX, startY, initialLeft, initialTop;

    win.addEventListener('mousedown', () => {
        win.style.zIndex = ++zIndexCounter;
    });

    header.addEventListener('mousedown', (e) => {
        if (window.innerWidth <= 768) return;
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        initialLeft = win.offsetLeft;
        initialTop = win.offsetTop;
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging || window.innerWidth <= 768) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        win.style.left = `${initialLeft + dx}px`;
        win.style.top = `${initialTop + dy}px`;
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
    });
});

/* ========================================================================
   SINGLE LOFI CHILL AUDIO & AUTO-PLAY LOGIC
   ======================================================================== */
let isAudioPlaying = false;

function initAutoPlayAudio() {
    const audio = document.getElementById('bg-audio');
    if (!audio) return;

    audio.volume = 0.35;

    const playPromise = audio.play();

    if (playPromise !== undefined) {
        playPromise.then(() => {
            isAudioPlaying = true;
            updateAudioUI();
        }).catch(() => {
            const startOnInteraction = () => {
                audio.play().then(() => {
                    isAudioPlaying = true;
                    updateAudioUI();
                });
                document.removeEventListener('click', startOnInteraction);
                document.removeEventListener('keydown', startOnInteraction);
                document.removeEventListener('touchstart', startOnInteraction);
            };

            document.addEventListener('click', startOnInteraction);
            document.addEventListener('keydown', startOnInteraction);
            document.addEventListener('touchstart', startOnInteraction);
        });
    }
}

function toggleAudioPlay() {
    const audio = document.getElementById('bg-audio');
    if (!audio) return;

    if (isAudioPlaying) {
        audio.pause();
        isAudioPlaying = false;
    } else {
        audio.play().then(() => {
            isAudioPlaying = true;
        }).catch(err => console.log("Play error:", err));
    }
    updateAudioUI();
}

function toggleAudioMute() {
    const audio = document.getElementById('bg-audio');
    if (!audio) return;

    audio.muted = !audio.muted;
    updateAudioUI();
}

function updateAudioUI() {
    const audio = document.getElementById('bg-audio');
    const playIcon = document.getElementById('audio-play-icon');
    const muteIcon = document.getElementById('audio-mute-icon');
    if (!audio || !playIcon || !muteIcon) return;

    playIcon.setAttribute('data-lucide', isAudioPlaying ? 'pause' : 'play');
    muteIcon.setAttribute('data-lucide', audio.muted ? 'volume-x' : 'volume-2');
    
    if (window.lucide) lucide.createIcons();
}

/* ========================================================================
   PAINT APP LOGIC (TOUCH & MOUSE COMPATIBLE)
   ======================================================================== */
let paintCanvas, paintCtx, isDrawing = false;

function initPaintCanvas() {
    paintCanvas = document.getElementById('paint-canvas');
    if (!paintCanvas) return;
    paintCtx = paintCanvas.getContext('2d');
    
    paintCanvas.width = paintCanvas.parentElement.clientWidth;
    paintCanvas.height = paintCanvas.parentElement.clientHeight;

    function getPos(e) {
        const rect = paintCanvas.getBoundingClientRect();
        if (e.touches && e.touches.length > 0) {
            return {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top
            };
        }
        return {
            x: e.offsetX,
            y: e.offsetY
        };
    }

    function startDraw(e) {
        isDrawing = true;
        const pos = getPos(e);
        paintCtx.beginPath();
        paintCtx.moveTo(pos.x, pos.y);
    }

    function moveDraw(e) {
        if (!isDrawing) return;
        const pos = getPos(e);
        paintCtx.strokeStyle = document.getElementById('paint-color').value;
        paintCtx.lineWidth = document.getElementById('paint-size').value;
        paintCtx.lineCap = 'round';
        paintCtx.lineTo(pos.x, pos.y);
        paintCtx.stroke();
        e.preventDefault(); // Prevents touch drag from scrolling the window
    }

    function stopDraw() {
        isDrawing = false;
    }

    // Mouse Events
    paintCanvas.onmousedown = startDraw;
    paintCanvas.onmousemove = moveDraw;
    paintCanvas.onmouseup = stopDraw;

    // Touch Events for Mobile
    paintCanvas.addEventListener('touchstart', startDraw, { passive: false });
    paintCanvas.addEventListener('touchmove', moveDraw, { passive: false });
    paintCanvas.addEventListener('touchend', stopDraw, { passive: false });
}

function clearPaintCanvas() {
    if (paintCtx && paintCanvas) {
        paintCtx.clearRect(0, 0, paintCanvas.width, paintCanvas.height);
    }
}

/* ========================================================================
   SNAKE GAME LOGIC
   ======================================================================== */
let snakeInterval, snake = [{x: 10, y: 10}], food = {x: 5, y: 5}, dx = 1, dy = 0, score = 0, highScore = 0;

function handleSnakeTouch(dir) {
    if (dir === 'UP' && dy === 0) { dx = 0; dy = -1; }
    if (dir === 'DOWN' && dy === 0) { dx = 0; dy = 1; }
    if (dir === 'LEFT' && dx === 0) { dx = -1; dy = 0; }
    if (dir === 'RIGHT' && dx === 0) { dx = 1; dy = 0; }
}

function startSnakeGame() {
    const canvas = document.getElementById('snake-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    clearInterval(snakeInterval);
    snake = [{x: 10, y: 10}]; dx = 1; dy = 0; score = 0;
    document.getElementById('snake-score').innerText = score;

    window.onkeydown = (e) => {
        if (e.key === 'ArrowUp') handleSnakeTouch('UP');
        if (e.key === 'ArrowDown') handleSnakeTouch('DOWN');
        if (e.key === 'ArrowLeft') handleSnakeTouch('LEFT');
        if (e.key === 'ArrowRight') handleSnakeTouch('RIGHT');
    };

    snakeInterval = setInterval(() => {
        const head = {x: snake[0].x + dx, y: snake[0].y + dy};
        if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 16 || snake.some(s => s.x === head.x && s.y === head.y)) {
            clearInterval(snakeInterval);
            alert("Game Over! Final Score: " + score);
            return;
        }

        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
            score += 10;
            if (score > highScore) highScore = score;
            document.getElementById('snake-score').innerText = score;
            document.getElementById('snake-high').innerText = highScore;
            food = {x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 16)};
        } else {
            snake.pop();
        }

        ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, 280, 240);
        ctx.fillStyle = "#10b981"; snake.forEach(s => ctx.fillRect(s.x * 14, s.y * 15, 12, 13));
        ctx.fillStyle = "#f43f5e"; ctx.fillRect(food.x * 14, food.y * 15, 12, 13);
    }, 130);
}

/* ========================================================================
   TIC TAC TOE LOGIC
   ======================================================================== */
let tttBoard = Array(9).fill(null);
let tttWins = 0, tttLosses = 0, tttTies = 0;
let tttGameOver = false;

function resetTicTacToe() {
    tttBoard = Array(9).fill(null);
    tttGameOver = false;
    document.getElementById('ttt-status').innerText = "Your Turn (X)";
    renderTTT();
}

function playTTT(idx) {
    if (tttBoard[idx] || tttGameOver) return;
    
    tttBoard[idx] = 'X';
    renderTTT();

    if (checkTTTWinner('X')) {
        tttWins++;
        document.getElementById('ttt-wins').innerText = tttWins;
        document.getElementById('ttt-status').innerText = "You Won! 🎉";
        tttGameOver = true;
        return;
    }

    if (tttBoard.every(b => b !== null)) {
        tttTies++;
        document.getElementById('ttt-ties').innerText = tttTies;
        document.getElementById('ttt-status').innerText = "It's a Tie! 🤝";
        tttGameOver = true;
        return;
    }

    document.getElementById('ttt-status').innerText = "CPU is thinking...";
    setTimeout(computerMoveTTT, 300);
}

function computerMoveTTT() {
    if (tttGameOver) return;

    const emptyIndices = tttBoard.map((val, idx) => val === null ? idx : null).filter(val => val !== null);
    if (emptyIndices.length === 0) return;

    const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    tttBoard[randomIndex] = 'O';
    renderTTT();

    if (checkTTTWinner('O')) {
        tttLosses++;
        document.getElementById('ttt-losses').innerText = tttLosses;
        document.getElementById('ttt-status').innerText = "Computer Won! 💻";
        tttGameOver = true;
        return;
    }

    if (tttBoard.every(b => b !== null)) {
        tttTies++;
        document.getElementById('ttt-ties').innerText = tttTies;
        document.getElementById('ttt-status').innerText = "It's a Tie! 🤝";
        tttGameOver = true;
        return;
    }

    document.getElementById('ttt-status').innerText = "Your Turn (X)";
}

function renderTTT() {
    const grid = document.getElementById('ttt-grid');
    if (!grid) return;
    grid.innerHTML = tttBoard.map((val, i) => `
        <button onclick="playTTT(${i})" class="w-16 h-16 rounded-xl bg-white/5 border border-white/10 text-xl font-bold ${val === 'X' ? 'text-cyan-400' : 'text-rose-400'} flex items-center justify-center hover:bg-white/10 transition">${val || ''}</button>
    `).join('');
}

function checkTTTWinner(player) {
    const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    return wins.some(([a,b,c]) => tttBoard[a] === player && tttBoard[b] === player && tttBoard[c] === player);
}

/* ========================================================================
   SYSTEM CLOCK & WORLD CLOCKS
   ======================================================================== */
function updateClocks() {
    const now = new Date();
    const clockEl = document.getElementById('sys-clock');
    const dateEl = document.getElementById('sys-date');
    
    if (clockEl && dateEl) {
        clockEl.innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        dateEl.innerText = now.toLocaleDateString();
    }

    const formatTZ = (tz) => new Date().toLocaleTimeString('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: true });

    if (document.getElementById('wc-delhi')) document.getElementById('wc-delhi').innerText = formatTZ('Asia/Kolkata');
    if (document.getElementById('wc-london')) document.getElementById('wc-london').innerText = formatTZ('Europe/London');
    if (document.getElementById('wc-ny')) document.getElementById('wc-ny').innerText = formatTZ('America/New_York');
    if (document.getElementById('wc-tokyo')) document.getElementById('wc-tokyo').innerText = formatTZ('Asia/Tokyo');
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    renderExperience();
    initAutoPlayAudio();
    if (window.lucide) lucide.createIcons();
    
    setInterval(updateClocks, 1000);
    updateClocks();
    
    openWindow('about');
});