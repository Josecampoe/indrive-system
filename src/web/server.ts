import express from "express";
import { InDriveSystem } from "../services/InDriveSystem";
import { Driver } from "../models/Driver";
import { Ride } from "../models/Ride";

const app = express();
app.use(express.urlencoded({ extended: true }));

const system = new InDriveSystem();

system.addDriver(new Driver(1, "Carlos", "Toyota"));
system.addDriver(new Driver(2, "Maria", "Chevrolet"));

/* GLOBAL STYLES */
const styles = `
<style>
  body {
    margin: 0;
    font-family: 'Segoe UI', sans-serif;
    background: linear-gradient(135deg, #1e3c72, #2a5298);
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
  }

  .container {
    width: 420px;
    background: white;
    padding: 30px;
    border-radius: 15px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
  }

  h2 {
    text-align: center;
    margin-bottom: 20px;
    color: #1e3c72;
  }

  input {
    width: 100%;
    padding: 12px;
    margin: 8px 0;
    border-radius: 8px;
    border: 1px solid #ccc;
    font-size: 14px;
  }

  button {
    width: 100%;
    padding: 12px;
    border-radius: 8px;
    border: none;
    font-size: 15px;
    cursor: pointer;
    margin-top: 10px;
    transition: 0.3s;
  }

  .btn-primary {
    background: #00c853;
    color: white;
  }

  .btn-primary:hover {
    background: #00b34a;
  }

  .btn-secondary {
    background: #2962ff;
    color: white;
  }

  .btn-secondary:hover {
    background: #0039cb;
  }

  .ride-card {
    background: #f4f6f9;
    padding: 15px;
    margin: 10px 0;
    border-radius: 10px;
  }

  .status {
    font-weight: bold;
  }

  .pending {
    color: orange;
  }

  .accepted {
    color: green;
  }

  a {
    display: block;
    text-align: center;
    margin-top: 15px;
    text-decoration: none;
    color: #1e3c72;
    font-weight: bold;
  }

</style>
`;

/* PASSENGER VIEW */
app.get("/", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>InDrive - Passenger</title>
      ${styles}
    </head>
    <body>
      <div class="container">
        <h2>🚕 Passenger View</h2>
        <form method="POST" action="/request">
          <input name="name" placeholder="Passenger Name" required />
          <input name="origin" placeholder="Origin" required />
          <input name="destination" placeholder="Destination" required />
          <input name="price" placeholder="Offer Price" required />
          <button class="btn-primary" type="submit">
            Request Ride
          </button>
        </form>
        <a href="/drivers">Go to Driver View →</a>
      </div>
    </body>
    </html>
  `);
});

app.post("/request", (req, res) => {
  const { name, origin, destination, price } = req.body;

  const ride = new Ride(
    Date.now(),
    name,
    origin,
    destination,
    Number(price)
  );

  system.requestRide(ride);
  res.redirect("/");
});

/* DRIVER VIEW */
app.get("/drivers", (req, res) => {
  const rides = system.getAllRides();

  const rideList = rides.map(ride => `
    <div class="ride-card">
      <p><strong>Passenger:</strong> ${ride.passengerName}</p>
      <p><strong>Route:</strong> ${ride.origin} → ${ride.destination}</p>
      <p><strong>Offer:</strong> $${ride.offerPrice}</p>
      <p class="status ${ride.status === "Pending" ? "pending" : "accepted"}">
        Status: ${ride.status}
      </p>
      ${
        ride.status === "Pending"
        ? `
        <form method="POST" action="/accept">
          <input type="hidden" name="rideId" value="${ride.id}" />
          <input name="driverName" placeholder="Driver Name" required />
          <button class="btn-secondary" type="submit">
            Accept Ride
          </button>
        </form>
        `
        : `<p><strong>Driver:</strong> ${ride.assignedDriver}</p>`
      }
    </div>
  `).join("");

  res.send(`
    <html>
    <head>
      <title>InDrive - Drivers</title>
      ${styles}
    </head>
    <body>
      <div class="container">
        <h2>🚗 Driver View</h2>
        ${rideList || "<p>No ride requests available.</p>"}
        <a href="/">← Back to Passenger View</a>
      </div>
    </body>
    </html>
  `);
});

app.post("/accept", (req, res) => {
  const { rideId, driverName } = req.body;
  system.acceptRide(Number(rideId), driverName);
  res.redirect("/drivers");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});