function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }
  if (login === "glinskiy" && password === "123123") {
    return "Добро пожаловать!";
  }
  return "Неверный логин или пароль";
}

const grades = [
  { subject: "Проектирование интерфейсов", semester: 2, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "ООП", semester: 4, grade: 5 },
  { subject: "Операционные системы", semester: 4, grade: 4 },
  { subject: "Математика", semester: 3, grade: 3 },
  { subject: "Физика", semester: 2, grade: 3 },
  { subject: "Компьютерные сети", semester: 3, grade: 4 },
  { subject: "Тестирование ПО", semester: 4, grade: 5 },
];

function getGradesBySemester(grades, semester) {
  return grades.filter(function (item) {
    return item.semester === semester;
  });
}

function getAverageGrade(grades) {
  if (grades.length === 0) {
    return 0;
  }
  const sum = grades.reduce(function (total, item) {
    return total + item.grade;
  }, 0);
  return sum / grades.length;
}

function getAverageGradeBySemester(grades, semester) {
  return getAverageGrade(getGradesBySemester(grades, semester));
}

function getBestSubject(grades) {
  return grades.reduce(function (best, item) {
    return item.grade > best.grade ? item : best;
  });
}

const getAverageGradeArrow = (grades) =>
  grades.length === 0
    ? 0
    : grades.reduce((total, item) => total + item.grade, 0) / grades.length;

function getYearGrade(grades, semesterA, semesterB) {
  const yearGrades = grades.filter(
    (item) => item.semester === semesterA || item.semester === semesterB
  );
  const average = getAverageGrade(yearGrades);
  return {
    average: Number(average.toFixed(2)),
    final: Math.round(average),
  };
}

console.log("validateLogin");
console.log(validateLogin("", ""));
console.log(validateLogin("glinskiy", "wrong"));
console.log(validateLogin("glinskiy", "123123"));

console.log("getGradesBySemester");
console.log("Семестр 3:", getGradesBySemester(grades, 3));
console.log("Семестр 4:", getGradesBySemester(grades, 4));

console.log("getAverageGrade");
console.log("Средний балл:", getAverageGrade(grades).toFixed(2));

console.log("getAverageGradeBySemester");
console.log("Семестр 2:", getAverageGradeBySemester(grades, 2).toFixed(2));
console.log("Семестр 3:", getAverageGradeBySemester(grades, 3).toFixed(2));
console.log("Семестр 4:", getAverageGradeBySemester(grades, 4).toFixed(2));

console.log("getBestSubject");
console.log(getBestSubject(grades));

console.log("getAverageGradeArrow");
console.log(getAverageGradeArrow(grades).toFixed(2));

console.log("Итоговая оценка за год");
console.log(getYearGrade(grades, 3, 4));
