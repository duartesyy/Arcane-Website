
const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {
    question.addEventListener("click", () => {
        const item = question.parentElement;
        const answer = item.querySelector(".faq-answer");

        document.querySelectorAll(".faq-item").forEach(other => {
            if (other !== item) {
                other.classList.remove("active");
                other.querySelector(".faq-answer").style.maxHeight = null;
            }
        });

        item.classList.toggle("active");

        if (item.classList.contains("active")) {
            answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
            answer.style.maxHeight = null;
        }
    });
});

const form = document.getElementById("question-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("form-message").textContent =
        "Thank you! Your question has been received.";

    form.reset();
});
