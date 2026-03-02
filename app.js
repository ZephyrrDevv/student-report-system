const studentName = document.getElementById("studentName");
const studentScore = document.getElementById("studentScore");
const studentList = document.getElementById("studentList");
const totalPassed = document.getElementById("passedCount");
const totalFailed = document.getElementById("failedCount");
const highestScore = document.getElementById("highestScore");
const lowestScore = document.getElementById("lowestScore");
const failedStudent = document.getElementById("failedList");
const addBtn = document.getElementById("addStudentBtn");

let student = [];

function studentReport() {
  nameValue = studentName.value;
  scoreInput = studentScore.value;

  let scoreValue = Number(scoreInput);

  if (nameValue.trim() === "" || scoreValue === 0) return;

  let studentObject = {
    name: nameValue,
    score: scoreValue,
  };

  student.push(studentObject);

  studentName.value = "";
  studentScore.value = "";

  let passedCount = 0;
  let failedCount = 0;
  let failedList = [];
  let sWithHighestScore = 0;
  let sWithLowestScore = Infinity;

  for (let i = 0; i < student.length; i++) {
    if (student[i].score >= 50) {
      passedCount++;
    } else {
      failedList.push(student[i]);
      failedCount++;
    }

    if (student[i].score < sWithLowestScore) {
      sWithLowestScore = student[i].score;
    }
    if (student[i].score > sWithHighestScore) {
      sWithHighestScore = student[i].score;
    }
  }

  renderList(
    passedCount,
    failedCount,
    sWithHighestScore,
    sWithLowestScore,
    failedList,
  );
}

function renderList(
  passedCount,
  failedCount,
  sWithHighestScore,
  sWithLowestScore,
  failedList,
) {
  studentList.innerHTML = "";
  for (let i = 0; i < student.length; i++) {
    const studentsList = student[i];
    const nameLi = document.createElement("li");
    nameLi.textContent = `${student[i].name}: ${student[i].score}`;

    studentList.appendChild(nameLi);
  }

  failedStudent.innerHTML = "";
  for (let i = 0; i < failedList.length; i++) {
    const failedStudentList = failedList[i];
    const failedNameLi = document.createElement("li");
    failedNameLi.textContent = `${failedList[i].name}: ${failedList[i].score}`;

    failedStudent.appendChild(failedNameLi);
  }
  totalPassed.textContent = passedCount;
  highestScore.textContent = sWithHighestScore;
  lowestScore.textContent = sWithLowestScore;
  totalFailed.textContent = failedCount;
}

addBtn.onclick = studentReport;

studentScore.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    studentReport();
  }
});
