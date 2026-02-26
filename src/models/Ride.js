"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ride = void 0;
var Ride = /** @class */ (function () {
    function Ride(id, passengerName, origin, destination, offerPrice) {
        this.id = id;
        this.passengerName = passengerName;
        this.origin = origin;
        this.destination = destination;
        this.offerPrice = offerPrice;
    }
    return Ride;
}());
exports.Ride = Ride;
