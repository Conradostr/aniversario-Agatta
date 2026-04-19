// Mensagens para efeito typewriter
const messages = [
    "Parabéns, pequena ARMY! que seu dia seja tão especial quanto você é!",
    "Que neste novo ciclo que se inicia, você encontre muita alegria, amor e sucesso!",
    "Que todos os seus sonhos se tornem realidade e que este ano traga muita felicidade!",
    "Que Deus lhe abençoe muito e lhe de vários motivos de alegria.",
    "Saiba que você é muito especial para mim.",
    "Lhe desejo um feliz aniversário cheio de amor e alegria!"
];

// Typewriter effect
let messageIndex = 0;
let charIndex = 0;
const typewriterDiv = document.getElementById('typewriter');

function typeWriter() {
    if (messageIndex < messages.length) {
        if (charIndex === 0) {
            const p = document.createElement('p');
            typewriterDiv.appendChild(p);
        }
        
        if (charIndex < messages[messageIndex].length) {
            typewriterDiv.lastElementChild.textContent += messages[messageIndex].charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50);
        } else {
            messageIndex++;
            charIndex = 0;
            setTimeout(typeWriter, 500);
        }
    }
}

// Iniciar typewriter após 1 segundo
setTimeout(typeWriter, 1000);

// Corações caindo
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💜';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    document.getElementById('heartsContainer').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Criar corações continuamente
setInterval(createHeart, 500);

// Quiz
const correctAnswer = 0;
let answered = false;

function checkAnswer(answer) {
    if (answered) return;
    answered = true;
    
    const buttons = document.querySelectorAll('.quiz-btn');
    buttons[answer].classList.add(answer === correctAnswer ? 'correct' : 'wrong');
    buttons[correctAnswer].classList.add('correct');
    
    if (answer === correctAnswer) {
        document.getElementById('result').style.display = 'block';
    }
}

// Celebrar com confetes
function celebrate() {
    const colors = ['#7851A9', '#9B59B6', '#ff5f56', '#ffbd2e', '#27ca40', '#00ff88'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

// Galeria com mensagens ocultas
function showMessage(index) {
    document.getElementById('msg' + index).classList.add('show');
}

function hideMessage(index) {
    document.getElementById('msg' + index).classList.remove('show');
}

// Animação de Lírios
const lilyEmojis = ['🌸', '🌺', '🌼', '💮', '🌷', '🌹', '❀'];
let liliesActive = false;

function growLilies() {
    if (liliesActive) return;
    liliesActive = true;
    
    const container = document.getElementById('liliesContainer');
    const btn = document.getElementById('liliesBtn');
    btn.textContent = '🌸 Brotando...';
    btn.disabled = true;
    
    // Criar 15 lírios
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const lily = document.createElement('div');
            lily.className = 'lily';
            lily.innerHTML = lilyEmojis[Math.floor(Math.random() * lilyEmojis.length)];
            lily.style.left = Math.random() * 90 + 5 + '%';
            lily.style.animationDelay = Math.random() * 0.5 + 's';
            container.appendChild(lily);
            
            // Remover após 5 segundos
            setTimeout(() => {
                lily.classList.add('fadeOut');
                setTimeout(() => lily.remove(), 3000);
            }, 5000);
        }, i * 200);
    }
    
    // Reativar botão após 8 segundos
    setTimeout(() => {
        btn.textContent = '🌸 Plantar Mais Lírios';
        btn.disabled = false;
        liliesActive = false;
    }, 8000);
}