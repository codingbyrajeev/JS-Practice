// ১. কুইজৰ প্ৰশ্ন আৰু উত্তৰৰ তালিকা (Array of Objects)
const quizData = [
  {
    question: "What is the capital of Assam?",
    options: ["Guwahati", "Dispur", "Jorhat", "Tezpur"],
    answer: "Dispur"
  },
  {
    question: "Which national park in Assam is famous for One-Horned Rhinos?",
    options: ["Manas", "Nameri", "Kaziranga", "Orang"],
    answer: "Kaziranga"
  },
  {
    question: "Who wrote the Assamese national anthem 'O Mur Apunar Desh'?",
    options: ["Jyotiprasad Agarwala", "Bishnuprasad Rabha", "Lakshminath Bezbaroa", "Bhupen Hazarika"],
    answer: "Lakshminath Bezbaroa"
  }
];

// ২. HTML উপাদানবোৰ ধৰি অনা হ'ল
const questionText = document.querySelector("#question");
const optionButtons = document.querySelectorAll(".option-btn");
const optionsContainer = document.querySelector("#options");
const scoreText = document.querySelector("#score");
const feedbackText = document.querySelector("#feedback");
const nextBtn = document.querySelector("#nextBtn");

let currentQuestion = 0;
let score = 0;

// ৩. স্ক্ৰীণত প্ৰশ্ন আৰু ৪টা বিকল্প দেখুওৱা ফাংচন
function loadQuestion() {
    const currentData = quizData[currentQuestion];
    questionText.textContent = currentData.question;

    optionButtons.forEach(function(btn, index) {
        btn.textContent = currentData.options[index];
        btn.disabled = false; // বাটনবোৰ ক্লিক কৰিব পৰাকৈ খোলা ৰখা হৈছে
    });

    feedbackText.textContent = "";
    nextBtn.style.display = "none"; // উত্তৰ নিদিয়ালৈকে Next বাটন লুকুৱাই ৰখা হৈছে
}

// ৪. ৪টা বাটনৰ যিকোনো এটাত ক্লিক কৰিলে উত্তৰ পৰীক্ষা কৰা
optionButtons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        const selectedAnswer = btn.textContent;
        const correctAnswer = quizData[currentQuestion].answer;

        if (selectedAnswer === correctAnswer) {
            score++;
            scoreText.textContent = score;
            feedbackText.textContent = "Correct! ✅";
            feedbackText.style.color = "green";
        } else {
            feedbackText.textContent = `Wrong! ❌ Correct answer is ${correctAnswer}`;
            feedbackText.style.color = "red";
        }

        // এবাৰ উত্তৰ দিয়াৰ পাছত সকলো বাটন লক (Disable) কৰি দিয়া হ'ল
        optionButtons.forEach(function(b) {
            b.disabled = true;
        });

        nextBtn.style.display = "inline-block"; // এতিয়া Next বাটনটো দেখুৱাব
    });
});

// ৫. Next Question বাটনত ক্লিক কৰিলে পৰৱৰ্তী প্ৰশ্নলৈ যোৱা
nextBtn.addEventListener("click", function() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        // আটাইকেইটা প্ৰশ্ন শেষ হ'লে চূড়ান্ত ফলাফল দেখুৱাব
        questionText.textContent = `Quiz Finished! 🎉 Your Final Score is ${score} out of ${quizData.length}`;
        optionsContainer.style.display = "none";
        feedbackText.textContent = "";
        nextBtn.style.display = "none";
    }
});

// ৬. প্ৰথমবাৰ পেজটো খোলোঁতে ১ম প্ৰশ্নটো লোড কৰা হ'ল
loadQuestion();
