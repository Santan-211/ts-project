"use strict";
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// Creating a car object
const myCar = new Car("Toyota", "Camry", 2020);
// Calling the start method
myCar.start();
