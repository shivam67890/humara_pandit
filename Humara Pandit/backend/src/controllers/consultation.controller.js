// src/controllers/consultation.controller.js
// CRUD operations for consultations — role-aware filtering

const Consultation = require("../models/Consultation.model");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

/**
 * Build a base filter based on the requesting user's role.
 * - admin/manager: no restriction (sees all)
 * - astrologer: only their own consultations (matched by name)
 */
const buildRoleFilter = (user) => {
  if (user.role === "astrologer") {
    // Match consultations where astrologerName equals the user's display name (case-insensitive)
    return { astrologerName: { $regex: new RegExp(`^${user.name.trim()}$`, "i") } };
  }
  return {};
};

/**
 * GET /api/consultations
 * Fetch consultations — astrologers only see their own
 */
const getAllConsultations = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const filter = buildRoleFilter(req.user);

    if (search) {
      const searchConditions = [
        { clientName: { $regex: search, $options: "i" } },
        { astrologerName: { $regex: search, $options: "i" } },
      ];
      // For astrologer: keep their name filter AND apply search on clientName only
      if (req.user.role === "astrologer") {
        filter.clientName = { $regex: search, $options: "i" };
      } else {
        filter.$or = searchConditions;
      }
    }

    if (status && ["Pending", "Completed"].includes(status)) {
      filter.status = status;
    }

    const consultations = await Consultation.find(filter).sort({ createdAt: -1 });

    res.status(200).json(
      new ApiResponse(200, consultations, "Consultations fetched successfully")
    );
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/consultations/stats
 * Dashboard stats — astrologers see only their own stats
 */
const getStats = async (req, res, next) => {
  try {
    const filter = buildRoleFilter(req.user);

    const [total, completed, pending, withRecordings] = await Promise.all([
      Consultation.countDocuments(filter),
      Consultation.countDocuments({ ...filter, status: "Completed" }),
      Consultation.countDocuments({ ...filter, status: "Pending" }),
      Consultation.countDocuments({ ...filter, recordingUrl: { $ne: null } }),
    ]);

    res.status(200).json(
      new ApiResponse(200, { total, completed, pending, withRecordings }, "Stats fetched")
    );
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/consultations/:id
 * Fetch a single consultation — astrologer can only view their own
 */
const getConsultationById = async (req, res, next) => {
  try {
    const consultation = await Consultation.findById(req.params.id);
    if (!consultation) throw new ApiError(404, "Consultation not found.");

    // Astrologer access check
    if (
      req.user.role === "astrologer" &&
      consultation.astrologerName.toLowerCase() !== req.user.name.toLowerCase()
    ) {
      throw new ApiError(403, "You do not have access to this consultation.");
    }

    res.status(200).json(
      new ApiResponse(200, consultation, "Consultation fetched successfully")
    );
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/consultations
 * Create a consultation — admin and astrologer only
 */
const createConsultation = async (req, res, next) => {
  try {
    const { clientName, phoneNumber, astrologerName, consultationDate, status, notes } = req.body;

    if (!clientName || !phoneNumber || !astrologerName || !consultationDate) {
      throw new ApiError(400, "clientName, phoneNumber, astrologerName, and consultationDate are required.");
    }

    // Astrologer can only create consultations assigned to themselves
    const resolvedAstrologerName =
      req.user.role === "astrologer" ? req.user.name : astrologerName;

    const consultation = await Consultation.create({
      clientName,
      phoneNumber,
      astrologerName: resolvedAstrologerName,
      consultationDate,
      status: status || "Pending",
      notes: notes || "",
    });

    res.status(201).json(
      new ApiResponse(201, consultation, "Consultation created successfully")
    );
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/consultations/:id
 * Update — admin: all fields; astrologer: only their own (status & notes)
 */
const updateConsultation = async (req, res, next) => {
  try {
    const consultation = await Consultation.findById(req.params.id);
    if (!consultation) throw new ApiError(404, "Consultation not found.");

    // Astrologer ownership check
    if (
      req.user.role === "astrologer" &&
      consultation.astrologerName.toLowerCase() !== req.user.name.toLowerCase()
    ) {
      throw new ApiError(403, "You can only update your own consultations.");
    }

    let updateData = req.body;

    // Astrologers can only update status and notes — not client details
    if (req.user.role === "astrologer") {
      const { status, notes } = req.body;
      updateData = { status, notes };
    }

    const updated = await Consultation.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json(
      new ApiResponse(200, updated, "Consultation updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/consultations/:id
 * Admin only — enforced at route level via authorize()
 */
const deleteConsultation = async (req, res, next) => {
  try {
    const consultation = await Consultation.findByIdAndDelete(req.params.id);
    if (!consultation) throw new ApiError(404, "Consultation not found.");

    res.status(200).json(
      new ApiResponse(200, null, "Consultation deleted successfully")
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllConsultations,
  getConsultationById,
  createConsultation,
  updateConsultation,
  deleteConsultation,
  getStats,
};
