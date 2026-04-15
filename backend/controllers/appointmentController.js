const Appointment = require("../models/Appointment");

exports.bookAppointment = async (req, res) => {
  try {
    const { patientId, doctor, date } = req.body;

    const appointment = await Appointment.create({
      patientId,
      doctor,
      date
    });

    res.json({ msg: "Appointment booked", appointment });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await require("../models/Appointment").find();
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
