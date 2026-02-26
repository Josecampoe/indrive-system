export class Ride {
  public status: string;
  public assignedDriver: string | null;

  constructor(
    public id: number,
    public passengerName: string,
    public origin: string,
    public destination: string,
    public offerPrice: number
  ) {
    this.status = "Pending";
    this.assignedDriver = null;
  }
}