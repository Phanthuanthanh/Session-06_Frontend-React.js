interface Geometry {
  calculateArea(): number;       
  calculatePerimeter(): number;   
}

class Circle implements Geometry {
  private radius: number;

  constructor(radius: number) {
    this.radius = radius;
  }

  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }

  calculatePerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

class Rec implements Geometry {
  private width: number;
  private height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  calculateArea(): number {
    return this.width * this.height;
  }
  calculatePerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

let circle = new Circle(7);
console.log("Hình tròn:");
console.log("Diện tích:", circle.calculateArea());
console.log("Chu vi:", circle.calculatePerimeter());

let rectangle = new Rec(8, 10); 
console.log("\nHình chữ nhật:");
console.log("Diện tích:", rectangle.calculateArea());
console.log("Chu vi:", rectangle.calculatePerimeter());
