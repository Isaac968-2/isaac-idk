// --- Persistent Profile Logic ---
const nameEl = document.getElementById('userName');
const gradeEl = document.getElementById('userGrade');

// Load from LocalStorage
nameEl.innerText = localStorage.getItem('portfolioName') || "Isaac Palomino";
gradeEl.innerText = localStorage.getItem('portfolioGrade') || "12";

// Save on input
[nameEl, gradeEl].forEach(el => {
    el.addEventListener('input', () => {
        localStorage.setItem('portfolioName', nameEl.innerText);
        localStorage.setItem('portfolioGrade', gradeEl.innerText);
    });
});

// --- Fibonacci Logic ---
function runFibonacci() {
    const n = parseInt(document.getElementById('fibInput').value);
    const resultBox = document.getElementById('fibResult');
    
    if (isNaN(n) || n <= 0) {
        resultBox.innerText = "Error: Input positive integer.";
        return;
    }

    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    
    resultBox.innerText = `Result: ${sequence.slice(0, n).join(', ')}`;
}

// --- Subtle Particle Background ---
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.y > canvas.height) this.y = 0;
    }
    draw() {
        ctx.fillStyle = 'rgba(0, 242, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
animate();