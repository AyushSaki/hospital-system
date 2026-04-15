const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
  patientId: String,
  doctor: String,
  date: Date
});

module.exports = mongoose.model("Appointment", AppointmentSchema);
