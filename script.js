// ==========================================
// 1. Countdown Timer Logic
// ==========================================
const endDate = new Date();
endDate.setDate(endDate.getDate() + 7); // Sets campaign end to 7 days from now

function updateTimer() {
    const now = new Date();
    const difference = endDate - now;

    if (difference <= 0) return;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    // Update the DOM elements
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    // Only update if elements exist on the page
    if (daysEl && hoursEl && minutesEl && secondsEl) {
        daysEl.innerText = days.toString().padStart(2, '0');
        hoursEl.innerText = hours.toString().padStart(2, '0');
        minutesEl.innerText = minutes.toString().padStart(2, '0');
        secondsEl.innerText = seconds.toString().padStart(2, '0');
    }
}

setInterval(updateTimer, 1000);
updateTimer();

// ==========================================
// 2. Interactive Giveaway Logic
// ==========================================
// Get all the elements from the HTML
const checkNowBtn = document.getElementById('checkNowBtn');
const resultSection = document.getElementById('resultSection');
const loadingState = document.getElementById('loadingState');
const finalResult = document.getElementById('finalResult');
const winMessage = document.getElementById('winMessage');
const loseMessage = document.getElementById('loseMessage');
const tryAgainBtn = document.getElementById('tryAgainBtn');
const goToRegisterBtn = document.getElementById('goToRegisterBtn');
const registrationSection = document.getElementById('registrationSection');

// When the user clicks "Check Now"
if (checkNowBtn) {
    checkNowBtn.addEventListener('click', () => {
        // Show the result section and smoothly scroll to it
        resultSection.classList.remove('hidden');
        resultSection.classList.add('flex');
        
        setTimeout(() => {
            resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 50);
        
        // Reset visibility states for a fresh check
        loadingState.classList.remove('hidden');
        finalResult.classList.add('hidden');
        winMessage.classList.add('hidden');
        loseMessage.classList.add('hidden');
        goToRegisterBtn.classList.add('hidden'); 

        // Simulate a 2.5-second loading wait to build suspense
        setTimeout(() => {
            loadingState.classList.add('hidden');
            finalResult.classList.remove('hidden');

            // EVERYONE WINS LOGIC
            // We removed the random chance, so this always triggers the win state!
            winMessage.classList.remove('hidden');
            goToRegisterBtn.classList.remove('hidden'); 
            
            // Fire Confetti!
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 150,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#0f172a', '#fbbf24', '#ffffff'] // Brand colors
                });
            }
            
        }, 2500);
    });
}

// ==========================================
// 3. Button Click Actions
// ==========================================

// Scroll to registration form when the user wins and clicks the new button
if (goToRegisterBtn) {
    goToRegisterBtn.addEventListener('click', () => {
        registrationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Slightly delay focusing the input field so the scroll finishes first
        setTimeout(() => {
            const nameInput = document.getElementById('fullName');
            if(nameInput) nameInput.focus();
        }, 800);
    });
}

// Reset Demo so you can test it again easily
if (tryAgainBtn) {
    tryAgainBtn.addEventListener('click', () => {
         resultSection.classList.add('hidden');
         resultSection.classList.remove('flex');
         window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}