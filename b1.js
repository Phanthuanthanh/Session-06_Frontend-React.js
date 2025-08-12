"use strict";
class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        console.log(`width: ${this.width}, height: ${this.height}`);
    }
}
let rect = new Rectangle("rectangle", 10, 20);
console.log("name:", rect.getName());
rect.getSize();
