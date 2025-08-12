
interface changeSpeed {
    speedUp(): string;   
    slowDown(): void;  
    stop(): boolean;   
}

class Vehicle implements changeSpeed {
    private speed: number;

    constructor(speed: number) {
        this.speed = speed;
    }
    speedUp(): string {
        this.speed += 10;
        return `Tốc độ tăng: ${this.speed}`;
    }
    slowDown(): void {
        this.speed -= 10;
        if (this.speed < 0) {
            this.speed = 0; 
        }
        console.log(`Tốc độ giảm: ${this.speed}`);
    }

    stop(): boolean {
        this.speed = 0;
        console.log("Phương tiện đã dừng");
        return true;
    }
}
let myVehicle = new Vehicle(5);

console.log(myVehicle.speedUp()); 
myVehicle.slowDown();             
myVehicle.stop();           
