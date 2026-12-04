const $ = (id) => document.getElementById(id);

const profileForm = $("profileForm");
const firstNameInput = $("firstName");
const lastNameInput = $("lastName");
const ageInput = $("age");
const gradeInput = $("grade");
const profileMessage = $("profileMessage");
const profileSummary = $("profileSummary");
const subjectsGrid = $("subjectsGrid");
const startButton = $("startButton");
const subjectMessage = $("subjectMessage");

const quizSection = $("quizSection");
const resultSection = $("resultSection");
const quizSubject = $("quizSubject");
const timerDisplay = $("timer");
const questionNumber = $("questionNumber");
const questionText = $("questionText");
const answersBox = $("answers");
const quizMessage = $("quizMessage");
const nextButton = $("nextButton");
const quitButton = $("quitButton");
const progressBar = $("progressBar");
const scorePreview = $("scorePreview");

const resultStudent = $("resultStudent");
const resultScore = $("resultScore");
const resultPercent = $("resultPercent");
const resultText = $("resultText");
const answerReview = $("answerReview");
const retryButton = $("retryButton");
const backButton = $("backButton");
const historyList = $("historyList");
const clearHistoryButton = $("clearHistoryButton");

let profile = null;
let selectedSubject = null;
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let secondsLeft = 20;
let timerId = null;
let hasAnswered = false;
let userAnswers = [];

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn("Saqlangan ma’lumotni o‘qib bo‘lmadi:", error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn("Ma’lumotni saqlab bo‘lmadi:", error);
    return false;
  }
}

function showMessage(element, message, type = "") {
  element.textContent = message;
  element.className = `message ${type}`.trim();
}

function isAgeGradeValid(age, grade) {
  // Taxminiy mezon: sinf raqami + 5 dan + 7 gacha.
  const minAge = grade + 5;
  const maxAge = grade + 7;
  return age >= minAge && age <= maxAge;
}

function loadProfile() {
  const saved = readStorage("globalTestUser", null);
  if (!saved) return;

  firstNameInput.value = saved.firstName || "";
  lastNameInput.value = saved.lastName || "";
  ageInput.value = saved.age || "";
  gradeInput.value = saved.grade || "";

  profile = saved;
  renderProfileSummary();
  renderSubjects();
}

function saveProfile(event) {
  event.preventDefault();

  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const age = Number(ageInput.value);
  const grade = Number(gradeInput.value);

  if (!firstName || !lastName || !age || !grade) {
    showMessage(profileMessage, "Barcha maydonlarni to‘ldiring.", "error");
    return;
  }

  if (!isAgeGradeValid(age, grade)) {
    showMessage(profileMessage, uiText.ageGradeMismatch, "error");
    return;
  }

  profile = { firstName, lastName, age, grade };
  writeStorage("globalTestUser", profile);
  showMessage(profileMessage, uiText.profileSaved, "success");
  renderProfileSummary();
  renderSubjects();
}

function renderProfileSummary() {
  if (!profile) {
    profileSummary.textContent = uiText.profileRequired;
    return;
  }
  profileSummary.textContent =
    `${profile.firstName} ${profile.lastName} · ${profile.age} yosh · ${profile.grade}-sinf`;
}

function renderSubjects() {
  subjectsGrid.innerHTML = "";
  subjects.forEach((subject) => {
    const availableCount = (questionBank[subject.id] || [])
      .filter(q => q.grade === profile.grade &&
        profile.age >= q.minAge && profile.age <= q.maxAge).length;

    const card = document.createElement("button");
    card.type = "button";
    card.className = "subject-card";
    card.dataset.subject = subject.id;
    card.disabled = !profile || availableCount === 0;
    card.innerHTML = `
      <span class="subject-icon" aria-hidden="true">${subject.icon}</span>
      <span>
        <span class="subject-name">${subject.name}</span>
        <span class="subject-count">${availableCount ? availableCount + " ta savol" : "Hozircha savol yo‘q"}</span>
      </span>
    `;

    card.addEventListener("click", () => selectSubject(subject.id));
    subjectsGrid.appendChild(card);
  });
}

function selectSubject(subjectId) {
  if (!profile) {
    showMessage(subjectMessage, uiText.profileRequired, "error");
    return;
  }

  selectedSubject = subjectId;
  document.querySelectorAll(".subject-card").forEach(card => {
    card.classList.toggle("selected", card.dataset.subject === subjectId);
  });

  const subject = subjects.find(item => item.id === subjectId);
  showMessage(subjectMessage, `${uiText.subjectSelected}: ${subject.name}`, "success");
  startButton.disabled = false;
}

function startQuiz() {
  if (!profile) {
    showMessage(subjectMessage, uiText.profileRequired, "error");
    return;
  }
  if (!selectedSubject) {
    showMessage(subjectMessage, uiText.chooseSubject, "error");
    return;
  }

  const available = (questionBank[selectedSubject] || []).filter(q =>
    q.grade === profile.grade &&
    profile.age >= q.minAge &&
    profile.age <= q.maxAge
  );

  if (available.length === 0) {
    showMessage(subjectMessage, uiText.noQuestions, "error");
    return;
  }

  currentQuestions = [...available];
  currentIndex = 0;
  score = 0;
  userAnswers = [];

  const subject = subjects.find(item => item.id === selectedSubject);
  quizSubject.textContent = subject.name;
  $("subjectsPanel").hidden = true;
  $("profilePanel").hidden = true;
  $("historyPanel")?.setAttribute("hidden", "");
  quizSection.hidden = false;
  resultSection.hidden = true;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  stopTimer();
  hasAnswered = false;
  secondsLeft = 20;
  timerDisplay.textContent = secondsLeft;
  quizMessage.textContent = "";
  nextButton.disabled = true;
  nextButton.hidden = false;
  nextButton.textContent = currentIndex === currentQuestions.length - 1
    ? "Natijani ko‘rish" : "Keyingi savol →";

  const question = currentQuestions[currentIndex];
  questionText.textContent = question.question;
  questionNumber.textContent = `${currentIndex + 1} / ${currentQuestions.length}-savol`;
  scorePreview.textContent = `Ball: ${score}`;
  progressBar.style.width = `${(currentIndex / currentQuestions.length) * 100}%`;

  answersBox.innerHTML = "";
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";

    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = ["A", "B", "C", "D"][index];

    const text = document.createElement("span");
    text.textContent = option;

    button.append(letter, text);
    button.addEventListener("click", () => chooseAnswer(index));
    answersBox.appendChild(button);
  });

  startTimer();
}

function startTimer() {
  timerId = setInterval(() => {
    secondsLeft -= 1;
    timerDisplay.textContent = secondsLeft;

    if (secondsLeft <= 0) {
      stopTimer();
      if (!hasAnswered) {
        showMessage(quizMessage, uiText.timeUp, "error");
        chooseAnswer(-1, true);
      }
    }
  }, 1000);
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function chooseAnswer(selectedIndex, timedOut = false) {
  if (hasAnswered) return;

  hasAnswered = true;
  stopTimer();

  const question = currentQuestions[currentIndex];
  const isCorrect = selectedIndex === question.correct;

  if (isCorrect) score += 1;

  userAnswers.push({
    question: question.question,
    selected: selectedIndex,
    correct: question.correct,
    options: question.options,
    isCorrect
  });

  [...answersBox.children].forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("correct");
    if (index === selectedIndex && !isCorrect) button.classList.add("wrong");
  });

  if (timedOut) {
    showMessage(quizMessage, `${uiText.timeUp} To‘g‘ri javob: ${question.options[question.correct]}`, "error");
  } else if (isCorrect) {
    showMessage(quizMessage, uiText.correct, "success");
  } else {
    showMessage(quizMessage, `${uiText.incorrect} To‘g‘ri javob: ${question.options[question.correct]}`, "error");
  }

  scorePreview.textContent = `Ball: ${score}`;
  nextButton.disabled = false;
}

function goNext() {
  if (!hasAnswered) return;

  currentIndex += 1;
  if (currentIndex < currentQuestions.length) {
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  stopTimer();
  quizSection.hidden = true;
  resultSection.hidden = false;

  const total = currentQuestions.length;
  const percent = Math.round((score / total) * 100);
  const subject = subjects.find(item => item.id === selectedSubject);

  resultStudent.textContent = `${profile.firstName} ${profile.lastName} · ${profile.grade}-sinf`;
  resultScore.textContent = `${score}/${total}`;
  resultPercent.textContent = `${percent}%`;

  if (percent >= 80) resultText.textContent = uiText.resultExcellent;
  else if (percent >= 50) resultText.textContent = uiText.resultGood;
  else resultText.textContent = uiText.resultPractice;

  answerReview.innerHTML = "";
  userAnswers.forEach((answer, index) => {
    const item = document.createElement("div");
    item.className = "review-item";

    const title = document.createElement("strong");
    title.textContent = `${index + 1}. ${answer.question}`;

    const detail = document.createElement("span");
    detail.className = answer.isCorrect ? "review-correct" : "review-wrong";
    detail.textContent = answer.isCorrect
      ? `To‘g‘ri: ${answer.options[answer.correct]}`
      : `Sizning javobingiz: ${answer.selected === -1 ? "Vaqt tugadi" : answer.options[answer.selected]} · To‘g‘ri javob: ${answer.options[answer.correct]}`;

    item.append(title, detail);
    answerReview.appendChild(item);
  });

  const history = readStorage("globalTestHistory", []);
  history.unshift({
    subject: subject.name,
    grade: profile.grade,
    score,
    total,
    percent,
    date: new Date().toLocaleString("uz-UZ")
  });
  writeStorage("globalTestHistory", history.slice(0, 20));
  renderHistory();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showSubjectsAgain() {
  stopTimer();
  resultSection.hidden = true;
  quizSection.hidden = true;
  $("profilePanel").hidden = false;
  $("subjectsPanel").hidden = false;
  renderSubjects();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHistory() {
  const history = readStorage("globalTestHistory", []);
  historyList.innerHTML = "";

  if (!history.length) {
    historyList.innerHTML = `<p class="muted">${uiText.noHistory}</p>`;
    return;
  }

  history.slice(0, 10).forEach(item => {
    const row = document.createElement("div");
    row.className = "history-item";

    const info = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = `${item.subject} · ${item.grade}-sinf`;
    const date = document.createElement("small");
    date.textContent = item.date;
    info.append(name, date);

    const scoreLabel = document.createElement("span");
    scoreLabel.className = "history-score";
    scoreLabel.textContent = `${item.score}/${item.total} · ${item.percent}%`;

    row.append(info, scoreLabel);
    historyList.appendChild(row);
  });
}

function clearHistory() {
  const confirmed = confirm("Barcha test natijalari tarixini o‘chirmoqchimisiz?");
  if (!confirmed) return;
  localStorage.removeItem("globalTestHistory");
  renderHistory();
}

profileForm.addEventListener("submit", saveProfile);
startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", goNext);
quitButton.addEventListener("click", () => {
  const confirmed = confirm("Testni yakunlamoqchimisiz? Hozirgi natija saqlanadi.");
  if (confirmed) finishQuiz();
});
retryButton.addEventListener("click", startQuiz);
backButton.addEventListener("click", showSubjectsAgain);
clearHistoryButton.addEventListener("click", clearHistory);

loadProfile();
renderProfileSummary();
renderSubjects();
renderHistory();
