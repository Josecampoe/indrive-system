import { Driver } from "../models/Driver";
import { Ride } from "../models/Ride";

export class InDriveSystem {
  private drivers: Driver[] = [];
  private rides: Ride[] = [];

  addDriver(driver: Driver): void {
    this.drivers.push(driver);
  }

  requestRide(ride: Ride): void {
    this.rides.push(ride);
  }

  getAllRides(): Ride[] {
    return this.rides;
  }

  acceptRide(rideId: number, driverName: string): void {
    const ride = this.rides.find(r => r.id === rideId);

    if (ride && ride.status === "Pending") {
      ride.status = "Accepted";
      ride.assignedDriver = driverName;
    }
  }
}