function Student(name, gender, age) {
  this.name = name;
  this.gender = gender;
  this.age = age;
  this.marks = [];
}

Student.prototype.setSubject = function (subjectName) {
  // Если студент исключён, менять предмет не нужно
  if (this.excluded !== undefined) {
    return;
  }
  this.subject = subjectName;
};

Student.prototype.addMarks = function (...marksToAdd) {
  // Нельзя добавлять оценки отчисленному студенту
  if (this.excluded !== undefined) {
    return;
  }

  // Добавляем только числа
  marksToAdd.forEach((mark) => {
    if (typeof mark === 'number') {
      this.marks.push(mark);
    }
  });
};

Student.prototype.getAverage = function () {
  if (!this.marks || this.marks.length === 0) {
    return 0;
  }

  const sum = this.marks.reduce((acc, mark) => acc + mark, 0);
  return sum / this.marks.length;
};

Student.prototype.exclude = function (reason) {
  delete this.subject;
  delete this.marks;
  this.excluded = reason;
};
