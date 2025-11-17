const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    age: { type: String, required: true },
    gender: { type: String, required: true },
    course: { type: String, required: true },
    totalFee: { type: String },
    amountPaid: { type: String },
    due: { type: String },
    
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
     courseStatus: {
      type: String,
      enum: ["Running", "Completed", "Not Started"],
      default: "Not Started",
    },
  },
  { timestamps: true }
  
);


studentSchema.pre("save", function (next) {
  const today = new Date();
  if (today < this.startDate) {
    this.courseStatus = "Not Started";
  } else if (today > this.endDate) {
    this.courseStatus = "Completed";
  } else {
    this.courseStatus = "Running";
  }
  next();

  
});

const studentsdataModel = mongoose.model("studentsbackends", studentSchema);
module.exports = studentsdataModel;
