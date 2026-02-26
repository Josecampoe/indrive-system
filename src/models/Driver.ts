export class Driver {
  constructor(
    public id: number,
    public name: string,
    public car: string,
    public available: boolean = true
  ) {}

  acceptRide(): void {
    this.available = false;
  }

  finishRide(): void {
    this.available = true;
  }
}