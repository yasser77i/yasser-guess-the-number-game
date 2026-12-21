let count = 0;
let secretNumber = Math.floor(Math.random() * 100) + 1;

 const guessInput = document.querySelector('input');
const guessButton = document.querySelector('button');
const resetButton = document.getElementById('reset-button'); // Make sure this matches your HTML id
const message = document.getElementById('message');
const attempts = document.getElementById('attempts');
 
function handleGuess() {
    const userGuess = Number(guessInput.value);
    
    count++;
    attempts.textContent = 'Attempts: ' + count;

    if (userGuess === secretNumber) {
        message.textContent = 'You win!';
        message.style.color = 'green';
        guessInput.disabled = true;
        guessButton.disabled = true;
    } else if (userGuess < secretNumber) {
        message.textContent = 'Higher';
        message.style.color = 'purple';
    } else {
        message.textContent = 'Lower';
        message.style.color = 'red';
    }

    guessInput.value = '';
}

function resetGame() {
    count = 0;
    secretNumber = Math.floor(Math.random() * 100) + 1;

    attempts.textContent = 'Attempts: 0';
    message.textContent = '';
    guessInput.value = '';
    guessInput.disabled = false;
    guessButton.disabled = false;
    guessInput.focus();
}

guessButton.onclick = handleGuess;
resetButton.onclick = resetGame;
