class Student1 {
  constructor(
    private id: number, 
    private name: string) {}
  getId(): number { 
    return this.id; }
  getName(): string { 
    return this.name; }
  toString(): string { 
    return `${this.id} - ${this.name}`; }
}
let all: Student1[] = []; 

class Classroom {
  students: Student1[] = [];
  constructor(
    public className: string) {}

  showStudents(): void {
    if (this.students.length === 0) {
      console.log(`${this.className}: (không có học sinh)`);
      return;
    }
    console.log(`${this.className}:`);
    this.students.forEach(s => console.log(s.toString()));
  }

  addStudent(student: Student1): void {
    this.students.push(student);
  }

  filterStudent(id: number): Student1 | undefined {
    return this.students.find(s => s.getId() === id);
  }

addStudentInClass(id: number, allStudentsArr: Student1[]): boolean {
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

