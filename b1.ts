abstract class Shape {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
  getName(): string {
    return this.name;
  }

  abstract getSize(): void;
}

class Rectangle extends Shape {
  width: number;
  height: number;

  constructor(name: string, width: number, height: number) {
    super(name);
    this.width = width;
    this.height = height;
  }

  getSize(): void {
    console.log(`width: ${this.width}, height: ${this.height}`);
  }
}

let rect = new Rectangle("rectangle", 10, 20);
console.log("name:", rect.getName()); 
rect.getSize(); 
