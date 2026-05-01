var secretNumber = Math.floor(Math.random() * 10) + 1;
var attempts = 0;

function checkGuess() {
    var userGuess = document.getElementById("userGuess").value;
    var messageDiv = document.getElementById("message");
    var attemptsSpan = document.getElementById("attempts");
    
    // Validation
    if (userGuess === "" || userGuess < 1 || userGuess > 10) {
        messageDiv.innerHTML = "⚠️ Enter number 1-10";
        messageDiv.className = "show wrong";
        return;
    }
    
    attempts++;
    attemptsSpan.textContent = attempts;
    
    // Check answer
    if (userGuess == secretNumber) {
        messageDiv.innerHTML = "🎉 Bingo! Correct Answer!";
        messageDiv.className = "show correct";
        document.getElementById("userGuess").disabled = true;
    } else if (userGuess < secretNumber) {
        messageDiv.innerHTML = "📈 Too Low! Try Higher";
        messageDiv.className = "show hint";
    } else {
        messageDiv.innerHTML = "📉 Too High! Try Lower";
        messageDiv.className = "show hint";
    }
    
    document.getElementById("userGuess").value = "";
}

function resetGame() {
    secretNumber = Math.floor(Math.random() * 10) + 1;
    attempts = 0;
    document.getElementById("attempts").textContent = "0";
    document.getElementById("message").innerHTML = "";
    document.getElementById("message").className = "";
    document.getElementById("userGuess").disabled = false;
    document.getElementById("userGuess").value = "";
}

// Enter key support
document.getElementById("userGuess").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});