"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Driver = void 0;
var Driver = /** @class */ (function () {
    function Driver(id, name, car, available) {
        if (available === void 0) { available = true; }
        this.id = id;
        this.name = name;
        this.car = car;
        this.available = available;
    }
    Driver.prototype.acceptRide = function () {
        this.available = false;
    };
    Driver.prototype.finishRide = function () {
        this.available = true;
    };
    return Driver;
}());
exports.Driver = Driver;
