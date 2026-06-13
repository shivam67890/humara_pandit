// src/controllers/upload.controller.js
// Handles audio file uploads using Multer

const path = require("path");
const multer = require("multer");
const Consultation = require("../models/Consultation.model");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

// Configure storage: save to src/uploads/ with original extension
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `recording-${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

// Filter to only accept audio files: mp3, wav, m4a
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = ["audio/mpeg", "audio/wav", "audio/x-wav", "audio/mp4", "audio/m4a", "audio/x-m4a"];
  const allowedExtensions = [".mp3", ".wav", ".m4a"];
  const ext = path.extname(file.originalname).toLowerCase();

  if (allowedMimeTypes.includes(file.mimetype) || allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new ApiError(400, "Only MP3, WAV, and M4A audio files are allowed."), false);
  }
};

// Multer instance with 50MB size limit
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

/**
 * POST /api/upload/:consultationId
 * Upload a single audio recording for a consultation
 */
const uploadRecording = [
  upload.single("recording"),
  async (req, res, next) => {
    try {
      if (!req.file) {
        throw new ApiError(400, "No file uploaded or file type is invalid.");
      }

      const consultation = await Consultation.findById(req.params.consultationId);
      if (!consultation) {
        throw new ApiError(404, "Consultation not found.");
      }

      // Store the relative URL path for serving static files
      const recordingUrl = `/uploads/${req.file.filename}`;
      consultation.recordingUrl = recordingUrl;
      await consultation.save();

      res.status(200).json(
        new ApiResponse(200, { recordingUrl }, "Recording uploaded successfully")
      );
    } catch (error) {
      next(error);
    }
  },
];

module.exports = { uploadRecording };
