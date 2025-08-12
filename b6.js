"use strict";
class Student1 {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    toString() {
        return `${this.id} - ${this.name}`;
    }
}
let all = [];
class Classroom {
    constructor(className) {
        this.className = className;
        this.students = [];
    }
    showStudents() {
        if (this.students.length === 0) {
            console.log(`${this.className}: (không có học sinh)`);
            return;
        }
        console.log(`${this.className}:`);
        this.students.forEach(s => console.log(s.toString()));
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.find(s => s.getId() === id);
    }
    addStudentInClass(id, allStudentsArr) {
        let idx = allStudentsArr.findIndex(s => s.getId() === id);
        if (idx === -1)
            return false;
        let removed = allStudentsArr.splice(idx, 1);
        let student = removed[0];
        if (student) {
            this.addStudent(student);
            return true;
        }
        return false;
    }
}
all.push(new Student1(1, "Anh"));
all.push(new Student1(2, "Thành"));
all.push(new Student1(3, "Trung"));
all.push(new Student1(4, "Sơn"));
all.push(new Student1(5, "Huy"));
all.push(new Student1(6, "Nhi"));
let classA = new Classroom("Class A");
let classB = new Classroom("Class B");
classA.addStudentInClass(1, all);
classA.addStudentInClass(2, all);
classA.addStudentInClass(3, all);
classB.addStudentInClass(4, all);
classB.addStudentInClass(5, all);
classB.addStudentInClass(6, all);
classA.showStudents();
classB.showStudents();
