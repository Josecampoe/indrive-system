"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InDriveSystem = void 0;
var Queue_1 = require("../structures/Queue");
var InDriveSystem = /** @class */ (function () {
    function InDriveSystem() {
        this.drivers = [];
        this.rideQueue = new Queue_1.Queue();
    }
    InDriveSystem.prototype.addDriver = function (driver) {
        this.drivers.push(driver);
    };
    InDriveSystem.prototype.requestRide = function (ride) {
        this.rideQueue.enqueue(ride);
        console.log("Ride request added successfully.");
    };
    InDriveSystem.prototype.processRide = function () {
        if (this.rideQueue.isEmpty()) {
            console.log("No ride requests available.");
            return;
        }
        var availableDriver = this.drivers.find(function (d) { return d.available; });
        if (!availableDriver) {
            console.log("No available drivers.");
            return;
        }
        var ride = this.rideQueue.dequeue();
        if (ride) {
            availableDriver.acceptRide();
            console.log("Driver ".concat(availableDriver.name, " accepted the ride for ").concat(ride.passengerName, "."));
            availableDriver.finishRide();
        }
    };
    InDriveSystem.prototype.showDrivers = function () {
        console.log("\nDrivers:");
        this.drivers.forEach(function (driver) {
            console.log("ID: ".concat(driver.id, " | Name: ").concat(driver.name, " | Available: ").concat(driver.available));
        });
    };
    return InDriveSystem;
}());
exports.InDriveSystem = InDriveSystem;
