const questions = [
  {
    id: 1,
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["int", "var", "string", "float"],
    answer: "var",
  },
  {
    id: 2,
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["&lt;!-- --&gt;", "/* */", "//", "#"],
    answer: "//",
  },
  {
    id: 3,
    question: "What is the output of typeof 'Hello'?",
    options: ["number", "boolean", "string", "object"],
    answer: "string",
  },
  {
    id: 4,
    question: "Which method is used to add an element at the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()",
  },
  {
    id: 5,
    question: "Which operator is used to compare both value and data type?",
    options: ["==", "=", "===", "!="],
    answer: "===",
  },
  {
    id: 6,
    question: "Which keyword is used to declare a constant variable?",
    options: ["var", "let", "const", "static"],
    answer: "const",
  },
  {
    id: 7,
    question: "What is the output of typeof 100?",
    options: ["string", "number", "boolean", "object"],
    answer: "number",
  },
  {
    id: 8,
    question: "Which method removes the last element from an array?",
    options: ["push()", "shift()", "pop()", "unshift()"],
    answer: "pop()",
  },
  {
    id: 9,
    question: "Which operator is used for logical AND?",
    options: ["||", "&&", "!", "&"],
    answer: "&&",
  },
  {
    id: 10,
    question: "Which loop executes at least once?",
    options: ["for", "while", "do...while", "for...of"],
    answer: "do...while",
  },
  {
    id: 11,
    question: "Which function is used to display output in the console?",
    options: ["document.write()", "console.log()", "alert()", "prompt()"],
    answer: "console.log()",
  },
  {
    id: 12,
    question: "Which method converts a JSON string into a JavaScript object?",
    options: [
      "JSON.stringify()",
      "JSON.parse()",
      "JSON.convert()",
      "JSON.object()",
    ],
    answer: "JSON.parse()",
  },
  {
    id: 13,
    question: "Which method converts a JavaScript object into a JSON string?",
    options: [
      "JSON.parse()",
      "JSON.stringify()",
      "JSON.convert()",
      "JSON.object()",
    ],
    answer: "JSON.stringify()",
  },
  {
    id: 14,
    question: "Which method is used to select an element by its ID?",
    options: [
      "document.querySelectorAll()",
      "document.getElementById()",
      "document.getElementsByClassName()",
      "document.createElement()",
    ],
    answer: "document.getElementById()",
  },
  {
    id: 15,
    question: "Which event occurs when a user clicks an element?",
    options: ["mouseover", "change", "click", "keydown"],
    answer: "click",
  },
  {
    id: 16,
    question: "Which keyword is used to define a function?",
    options: ["function", "method", "define", "fun"],
    answer: "function",
  },
  {
    id: 17,
    question: "Which statement is used to stop a loop?",
    options: ["stop", "exit", "break", "return"],
    answer: "break",
  },
  {
    id: 18,
    question: "What does the length property return for an array?",
    options: [
      "Last element",
      "Total number of elements",
      "First element",
      "Array index",
    ],
    answer: "Total number of elements",
  },
  {
    id: 19,
    question: "Which method is used to execute a function after a delay?",
    options: ["setInterval()", "setTimeout()", "clearInterval()", "forEach()"],
    answer: "setTimeout()",
  },
  {
    id: 20,
    question: "Where does localStorage store data?",
    options: [
      "Only in a JavaScript variable",
      "In the browser",
      "In an HTML element",
      "In a CSS file",
    ],
    answer: "In the browser",
  },
];

let currentQus = 0;

const displayQuestion = document.getElementById("question");
const answers = document.getElementById("answers");


const displayQuestions = () => {
  displayQuestion.textContent = questions[currentQus].question;

  const optionArr = questions[currentQus].options;

  answers.innerHTML = "";

  optionArr.forEach((option) => {
    answers.innerHTML += `
      <label class="answer-option">
        <input
          type="radio"
          name="answer"
          value="${option}"
        >
        ${option}
      </label>
    `;
  });

  const optionInputs = document.querySelectorAll('input[name="answer"]');

  optionInputs.forEach((input) => {
    input.addEventListener("change", function () {
      questions[currentQus].yourans = this.value;
    });
  });
};

const nextQuestion = () => {
  if (currentQus < questions.length - 1) {
    currentQus++;
    displayQuestions();
  } else {
    quizResult();
  }
};

displayQuestions();

const resultModal = document.getElementById("resultModal");
const modalContent = resultModal.querySelector(".modal-content");
const totalQuestions = document.getElementById("totalQuestions");
const correctAnswers = document.getElementById("correctAnswers");
const wrongAnswers = document.getElementById("wrongAnswers");
const percentage = document.getElementById("percentage");
const resultMessage = document.getElementById("resultMessage");

const quizResult = () => {
  let finalResult = questions.reduce((result, val) => {
    if (val.answer === val.yourans) {
      return (result += 1);
    }

    return result;
  }, 0);

  let score = Math.round((finalResult / questions.length) * 100);

  totalQuestions.textContent = questions.length;
  correctAnswers.textContent = finalResult;
  wrongAnswers.textContent = questions.length - finalResult;
  percentage.textContent = score + "%";

  modalContent.classList.remove("result-good", "result-average", "result-fail");

  if (score >= 80) {
    modalContent.classList.add("result-good");

    resultMessage.textContent = "Excellent! Great Job! 🎉";
  } else if (score >= 50) {
    modalContent.classList.add("result-average");

    resultMessage.textContent = "Good Try! Keep Practicing! 👍";
  } else {
    modalContent.classList.add("result-fail");

    resultMessage.textContent = "Don't Give Up! Try Again! 💪";
  }

  const modal = bootstrap.Modal.getOrCreateInstance(resultModal);

  modal.show();
};
