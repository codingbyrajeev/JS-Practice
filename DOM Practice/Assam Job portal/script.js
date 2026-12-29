const govtJobs = [
  { title: "Assam Police Constable Recruitment 2026", dept: "SLPRB Assam", lastDate: "15 Jan 2027" },
  { title: "ADRE Grade 3 & Grade 4 Direct Recruitment", dept: "Assam Govt", lastDate: "28 Jan 2027" },
  { title: "Assam TET Primary Teacher Vacancy", dept: "SSA Assam", lastDate: "10 Feb 2027" },
  { title: "APSC Combined Competitive Exam (CCE)", dept: "APSC", lastDate: "20 Feb 2027" }
];

const jobSearch = document.querySelector("#jobSearch");
const jobContainer = document.querySelector("#jobContainer");

// ১. চাকৰি দেখুওৱা এটা ফাংচন বনোৱা হ'ল যাতে পেজ খোলোঁতেও চলে আৰু চাৰ্চ কৰোঁতেও চলে
function displayJobs(searchText) {
    jobContainer.innerHTML = ""; // ওপৰত পুৰণি তালিকাখন চাফা কৰা হ'ল
    const ul = document.createElement("ul");

    govtJobs.forEach(function(jobs) {
        const jobsection = `Job name is ${jobs.title} | Department: ${jobs.dept} | Last date: ${jobs.lastDate}`;

        if (jobsection.toLowerCase().includes(searchText)) {
            const li = document.createElement("li");
            li.textContent = jobsection; // textContent ব্যৱহাৰ কৰা হৈছে
            ul.appendChild(li);
        }
    });

    jobContainer.appendChild(ul);
}

// ২. পেজটো খোলোঁতেই সকলো চাকৰি দেখুৱাবলৈ:
displayJobs("");

// ৩. ইউজাৰে টাইপ কৰিলে ফিল্টাৰ কৰিবলৈ:
jobSearch.addEventListener("input", function() {
    const searchValue = jobSearch.value.toLowerCase(); // আগতে .value তাৰ পাছত .toLowerCase()
    displayJobs(searchValue);
});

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

const quizSection = document.querySelector ("#quiz-section") 
const score = document.querySelector ("#score") 
const questionText = document.querySelector ("#questionText") 
const  optBtn = document.querySelectorAll (".opt-btn") 
const quizFeedback = document.querySelector ("#quizFeedback") 
const nextQuestionBtn = document.querySelector ("#nextQuestionBtn");
const optionBox = document.querySelector ("#optionBox");

let currentScore=0
let currentQuestion = 0;

function LoadQuestion(){
  const currentQuiz = quizData[currentQuestion];
  questionText.textContent= currentQuiz.question;

  optBtn.forEach(function(btn,index){
      btn.textContent=currentQuiz.options[index];
      btn.disabled = false;
  });
   quizFeedback.textContent = "";
}


optBtn.forEach(function(btn){
  btn.addEventListener("click", function(){
    const selected = btn.textContent;
    const correctAns = quizData[currentQuestion].answer
    if(selected===correctAns){
      quizFeedback.textContent= "you have selected right answer"
      currentScore++ ;
      score.textContent=currentScore;
      
    }else{
      quizFeedback.textContent ="you have selected wrong answer"
    };
    optBtn.forEach(function(b) { 
      b.disabled = true; 
    });

  })
});

nextQuestionBtn.addEventListener("click", function() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        LoadQuestion();
    } else {
        questionText.textContent = `Mock Test Completed! 🎉 Your Final Score: ${currentScore} / ${quizData.length}`;
        optionBox.style.display = "none";
        quizFeedback.textContent = "";
        nextQuestionBtn.style.display = "none";
    }
});
LoadQuestion();
