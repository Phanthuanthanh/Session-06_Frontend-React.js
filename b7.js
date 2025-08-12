"use strict";
class StudentV2 {
    constructor(studentId, studentName) {
        this.studentId = studentId;
        this.studentName = studentName;
    }
    getId() {
        return this.studentId;
    }
    getName() {
        return this.studentName;
    }
    setName(newName) {
        this.studentName = newName;
    }
    toString() {
        return `${this.studentId} - ${this.studentName}`;
    }
}
let allStudentPoolV2 = [];
class ClassroomV2 {
    constructor(roomNameV2) {
        this.roomNameV2 = roomNameV2;
        this.studentListV2 = [];
    }
    showStudents() {
        if (this.studentListV2.length === 0) {
            console.log(`${this.roomNameV2}: (không có học sinh)`);
            return;
        }
        console.log(`${this.roomNameV2}:`);
        this.studentListV2.forEach(s => console.log(s.toString()));
    }
    addStudent(studentObj) {
        this.studentListV2.push(studentObj);
    }
    filterStudent(studentId) {
        return this.studentListV2.find(s => s.getId() === studentId);
    }
    addStudentInClass(studentId, pool) {
        let idx = pool.findIndex(s => s.getId() === studentId);
        if (idx === -1)
            return false;
        let studentObj = pool.splice(idx, 1)[0];
        if (studentObj) {
            this.addStudent(studentObj);
            return true;
        }
        return false;
    }
    removeStudent(studentId, pool) {
        let idx = this.studentListV2.findIndex(s => s.getId() === studentId);
        if (idx === -1)
            return false;
        let studentObj = this.studentListV2.splice(idx, 1)[0];
        if (studentObj) {
            pool.push(studentObj);
            return true;
        }
        return false;
    }
    editStudent(studentId, updatedName) {
        let studentObj = this.studentListV2.find(s => s.getId() === studentId);
        if (!studentObj)
            return false;
        studentObj.setName(updatedName);
        return true;
    }
}
allStudentPoolV2.push(new StudentV2(1, "Anh"));
allStudentPoolV2.push(new StudentV2(2, "Thành"));
allStudentPoolV2.push(new StudentV2(3, "Trung"));
allStudentPoolV2.push(new StudentV2(4, "Sơn"));
allStudentPoolV2.push(new StudentV2(5, "Huy"));
allStudentPoolV2.push(new StudentV2(6, "Nhi"));
let roomAlphaV2 = new ClassroomV2("Class A");
let roomBetaV2 = new ClassroomV2("Class B");
roomAlphaV2.addStudentInClass(1, allStudentPoolV2);
roomAlphaV2.addStudentInClass(2, allStudentPoolV2);
roomAlphaV2.addStudentInClass(3, allStudentPoolV2);
roomBetaV2.addStudentInClass(4, allStudentPoolV2);
roomBetaV2.addStudentInClass(5, allStudentPoolV2);
roomBetaV2.addStudentInClass(6, allStudentPoolV2);
roomAlphaV2.removeStudent(2, allStudentPoolV2);
roomBetaV2.editStudent(4, "Sơn Nguyễn");
roomAlphaV2.showStudents();
roomBetaV2.showStudents();
console.log("Đã xóa", allStudentPoolV2.map(s => s.toString()));
