// src/models/Consultation.model.js
// Consultation schema for the CRM

const mongoose = require("mongoose");

const consultationSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, "Client name is required"],
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    astrologerName: {
      type: String,
      required: [true, "Astrologer name is required"],
      trim: true,
    },
    consultationDate: {
      type: Date,
      required: [true, "Consultation date is required"],
    },
    status: {
      type: String,
      enum: ["Pending", "Completed"],
      default: "Pending",
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
    recordingUrl: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

// Index for search performance
consultationSchema.index({ clientName: "text", astrologerName: "text" });

const Consultation = mongoose.model("Consultation", consultationSchema);
module.exports = Consultation;
