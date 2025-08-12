"use strict";
class Vehicle {
    constructor(speed) {
        this.speed = speed;
    }
    speedUp() {
        this.speed += 10;
        return `Tốc độ tăng: ${this.speed}`;
    }
    slowDown() {
        this.speed -= 10;
        if (this.speed < 0) {
            this.speed = 0;
        }
        console.log(`Tốc độ giảm: ${this.speed}`);
    }
    stop() {
        this.speed = 0;
        console.log("Phương tiện đã dừng");
        return true;
    }
}
let myVehicle = new Vehicle(5);
console.log(myVehicle.speedUp());
myVehicle.slowDown();
myVehicle.stop();
