const express=require("express")
const path=require("path")
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

const BASE_FARE = 40;       // Birr
const FARE_PER_KM = 55;     // Birr
const PEAK_RATE = 0.30;     // +30% in peak hour
const DISCOUNTS = {
  none:       { rate: 0,    label: "No Discount" },
  student:    { rate: 0.08, label: "Student Discount (8%)" },
  lowIncome:  { rate: 0.10, label: "Low Income Discount (10%)" },
  disability: { rate: 0.30, label: "Disability Discount (30%)" },
};
const SERVICES = ["regular", "peak"];

const round = (n) => +n.toFixed(2);

function calculateFare({ distance, service, discountType }) {
  if (!Number.isFinite(distance) || distance <= 0)
    throw new Error("Please enter a valid distance.");
  if (!SERVICES.includes(service))
    throw new Error("Please select a service.");
  const discount = DISCOUNTS[discountType];
  if (!discount)
    throw new Error("Please select a discount option.");

  const basicFare = BASE_FARE + FARE_PER_KM * distance;
  const peakCharge = service === "peak" ? basicFare * PEAK_RATE : 0;
  const fareBeforeDiscount = basicFare + peakCharge;
  const discountAmount = fareBeforeDiscount * discount.rate;
  const total = fareBeforeDiscount - discountAmount;

  return {
    distance,
    service,
    baseFare: BASE_FARE,
    farePerKm: FARE_PER_KM,
    basicFare: round(basicFare),
    peakCharge: round(peakCharge),
    discountReason: discount.label,
    discountAmount: round(discountAmount),
    total: round(total),
  };
}
// Bookings (in memory) 
let bookings = [];
let nextId = 1;

//  Routes 
app.post("/api/fare", (req, res) => {
  try {
    const { distance, service, discountType } = req.body;
    res.json(calculateFare({ distance: Number(distance), service, discountType }));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/api/bookings", (req, res) => {
  try {
    const { pickUp, destination, distance, service, discountType } = req.body;
    if (!pickUp || !destination)
      return res.status(400).json({ error: "Pickup and destination are required." });

    const fare = calculateFare({ distance: Number(distance), service, discountType });
    const booking = {
      id: nextId++,
      pickUp, destination,
      ...fare,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };
    bookings.push(booking);
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/bookings", (req, res) => res.json(bookings));

app.delete("/api/bookings/:id", (req, res) => {
  const booking = bookings.find((b) => b.id === Number(req.params.id));
  if (!booking) return res.status(404).json({ error: "Booking not found" });
  booking.status = "cancelled";
  res.json(booking);
});
app.listen(PORT, () => console.log(`Running: http://localhost:${PORT}`));