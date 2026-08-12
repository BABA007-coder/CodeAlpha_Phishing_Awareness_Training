function checkAnswer(button, isCorrect) {
    const parent = button.parentElement;
    const buttons = parent.querySelectorAll('button');
    
    // Disable all buttons in this question
    buttons.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        button.classList.add('correct');
        button.innerText += "  Correct!";
    } else {
        button.classList.add('wrong');
        button.innerText += "  Incorrect!";
    }
}