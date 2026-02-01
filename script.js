document.addEventListener('DOMContentLoaded', () => {
    // Game State
    let targetNumber;
    let attempts = 0;
    let isGameWon = false;

    // DOM Elements
    const guessInput = document.getElementById('userGuess');
    const messageEl = document.getElementById('message');
    const attemptsEl = document.getElementById('attempts');
    const guessBtn = document.getElementById('guessBtn');
    const restartBtn = document.getElementById('restartBtn');

    // Initialize Game
    function initGame() {
        targetNumber = Math.floor(Math.random() * 102); // 0 to 101 inclusive
        attempts = 0;
        isGameWon = false;
        
        // Reset UI with animation
        attemptsEl.textContent = '0';
        messageEl.className = '';
        messageEl.innerHTML = '';
        messageEl.classList.remove('show');
        
        guessInput.value = '';
        guessInput.disabled = false;
        guessInput.parentElement.classList.remove('locked');
        
        guessBtn.style.display = 'block';
        restartBtn.style.display = 'none';
        
        setTimeout(() => guessInput.focus(), 100);

        console.log("Debug: Target Number is", targetNumber);
    }

    // Check Logic
    function checkGuess() {
        if (isGameWon) return;

        const userValue = parseInt(guessInput.value);

        // Validation
        if (isNaN(userValue) || userValue < 0 || userValue > 101) {
            showMessage('⚠ Input must be 0-101', 'msg-error');
            shakeInput();
            return;
        }

        attempts++;
        attemptsEl.textContent = attempts;

        // Add float animation to numbers (optional enhancement placeholder)
        
        if (userValue === targetNumber) {
            handleWin();
        } else if (userValue > targetNumber) {
            showMessage('📉 Too High! Try lower.', 'msg-warning');
        } else {
            showMessage('📈 Too Low! Try higher.', 'msg-warning');
        }

        guessInput.value = '';
        guessInput.focus();
    }

    function handleWin() {
        isGameWon = true;
        showMessage(`🎉 Correct! The number was ${targetNumber}`, 'msg-success');
        guessInput.disabled = true;
        guessBtn.style.display = 'none';
        restartBtn.style.display = 'block';
        
        // Simple confetti effect via CSS class on body could be added here
    }

    function showMessage(text, type) {
        messageEl.textContent = text;
        messageEl.className = type;
        // Trigger reflow for animation
        void messageEl.offsetWidth; 
        messageEl.classList.add('show');
    }

    function shakeInput() {
        guessInput.style.transform = 'translateX(10px)';
        setTimeout(() => {
            guessInput.style.transform = 'translateX(-10px)';
            setTimeout(() => {
                guessInput.style.transform = 'translateX(0)';
            }, 100);
        }, 100);
    }

    // Event Listeners
    guessBtn.addEventListener('click', checkGuess);
    
    restartBtn.addEventListener('click', initGame);

    guessInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            if (isGameWon) {
                initGame();
            } else {
                checkGuess();
            }
        }
    });

    // Start
    initGame();
});
