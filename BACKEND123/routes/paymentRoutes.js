const express = require("express");
const { uploadPayment, getAllPayments, updateStatus } = require("../controllers/paymentController");
const router = express.Router();

router.post("/upload/:name", uploadPayment);       
router.get("/", getAllPayments);             
router.put("/status/:id", updateStatus);      

module.exports = router;
