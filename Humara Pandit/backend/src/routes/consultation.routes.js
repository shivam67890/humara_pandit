// src/routes/consultation.routes.js
// Consultation CRUD + stats routes with role-based authorization

const express = require("express");
const {
  getAllConsultations,
  getConsultationById,
  createConsultation,
  updateConsultation,
  deleteConsultation,
  getStats,
} = require("../controllers/consultation.controller");
const { uploadRecording } = require("../controllers/upload.controller");
const { protect, authorize } = require("../middleware/auth.middleware");

const router = express.Router();

// All routes require authentication
router.use(protect);

// ─── Stats ───────────────────────────────────────────────────────────────────
// admin, astrologer, manager — all can see stats (filtered by role in controller)
router.get("/stats", getStats);

// ─── List ────────────────────────────────────────────────────────────────────
// All roles can list consultations (controller filters by role)
router.get("/", getAllConsultations);

// ─── Single ──────────────────────────────────────────────────────────────────
// All roles can view a consultation (controller checks ownership for astrologer)
router.get("/:id", getConsultationById);

// ─── Create ──────────────────────────────────────────────────────────────────
// admin + astrologer (manager cannot create)
router.post("/", authorize("admin", "astrologer"), createConsultation);

// ─── Update ──────────────────────────────────────────────────────────────────
// admin + astrologer (manager cannot update; astrologer restricted to status/notes in controller)
router.put("/:id", authorize("admin", "astrologer"), updateConsultation);

// ─── Delete ──────────────────────────────────────────────────────────────────
// admin only
router.delete("/:id", authorize("admin"), deleteConsultation);

// ─── Upload Recording ────────────────────────────────────────────────────────
// admin + astrologer (manager cannot upload)
router.post("/upload/:consultationId", authorize("admin", "astrologer"), uploadRecording);

module.exports = router;
