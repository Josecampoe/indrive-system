"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var InDriveSystem_1 = require("./services/InDriveSystem");
var Driver_1 = require("./models/Driver");
var Ride_1 = require("./models/Ride");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var system = new InDriveSystem_1.InDriveSystem();
system.addDriver(new Driver_1.Driver(1, "Carlos", "Toyota"));
system.addDriver(new Driver_1.Driver(2, "Maria", "Chevrolet"));
function showMenu() {
    console.log("\n--- InDrive System ---");
    console.log("1. Request Ride");
    console.log("2. Process Ride");
    console.log("3. Show Drivers");
    console.log("4. Exit");
    rl.question("Select an option: ", function (option) {
        switch (option) {
            case "1":
                rl.question("Passenger name: ", function (name) {
                    rl.question("Origin: ", function (origin) {
                        rl.question("Destination: ", function (destination) {
                            rl.question("Offer price: ", function (price) {
                                var ride = new Ride_1.Ride(Date.now(), name, origin, destination, Number(price));
                                system.requestRide(ride);
                                showMenu();
                            });
                        });
                    });
                });
                break;
            case "2":
                system.processRide();
                showMenu();
                break;
            case "3":
                system.showDrivers();
                showMenu();
                break;
            case "4":
                rl.close();
                break;
            default:
                console.log("Invalid option.");
                showMenu();
        }
    });
}
showMenu();
