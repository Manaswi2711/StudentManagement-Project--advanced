const Payment = require("../models/paymentModel");

exports.uploadPayment = async (req, res) => {
  try {
    const payment = await Payment.create({
      student: req.body.student,
      screenshotUrl: req.body.screenshotUrl
    });
    res.json(payment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate("student");
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(payment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
