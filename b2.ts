abstract class Job {
  type: string;

  constructor(type: string) {
    this.type = type;
  }

  printType(): void {
    console.log(`Công việc: ${this.type}`);
  }

  abstract calculateSalary(): number;
}

class FulltimeJob extends Job {
  constructor() {
    super("Fulltime");
  }
  
  calculateSalary(): number {
    return 10_000_000; 
  }
}

class ParttimeJob extends Job {
  workingHour: number;

  constructor(workingHour: number) {
    super("Parttime");
    this.workingHour = workingHour;
  }

  calculateSalary(): number {
    return this.workingHour * 30_000; 
  }
}
let fulltime = new FulltimeJob();
let parttime = new ParttimeJob(50); 


fulltime.printType();
console.log(`Lương: ${fulltime.calculateSalary().toLocaleString()} VND`);

parttime.printType();
console.log(`Lương: ${parttime.calculateSalary().toLocaleString()} VND`);
