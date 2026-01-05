const correctAnswers = {
    q1: "var",
    q2: "//",
    q3: "String",
    q4: "+",
    q5: "function",
    q6: "null",
    q7: "print",
    q8: "{",
    q9: "for",
    q10: ".js"
};

function submitQuiz() {
    let score = 0;
    for (let i = 1; i <= 10; i++) {
        const answer = document.querySelector(`input[name="q${i}"]:checked`);
        const result = document.getElementById(`result${i}`);
        if (answer) {
            if (answer.value === correctAnswers[`q${i}`]) {
                result.textContent = "Correct! The answer is " + correctAnswers[`q${i}`];
                result.className = "result";
                score++;
            } else {
                result.textContent = "Wrong! The correct answer is " + correctAnswers[`q${i}`];
                result.className = "result wrong";
            }
        } else {
            result.textContent = "No answer selected. The correct answer is " + correctAnswers[`q${i}`];
            result.className = "result wrong";
        }
    }
    document.getElementById("score").textContent = `Total Score: ${score}/10`;
}