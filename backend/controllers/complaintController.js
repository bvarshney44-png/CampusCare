const complaintService = require("../services/complaintService");

/**
 * GET /api/complaints
 */
const getComplaints = async (req, res) => {
  try {
    const { status, building, urgency } = req.query;
    const complaints = await complaintService.getComplaints({ status, building, urgency });
    res.json({ complaints });
  } catch (err) {
    console.log("Get complaints error:", err.message || err);
    res.status(err.status || 500).json({ error: err.message || "Failed to get complaints" });
  }
};

/**
 * POST /api/complaints
 */
const createComplaint = async (req, res) => {
  try {
    const complaint = await complaintService.createComplaint(req.body);
    res.json({ success: true, complaint });
  } catch (err) {
    console.log("Create complaint error:", err.message || err);
    res.status(err.status || 500).json({ error: err.message || "Failed to create complaint" });
  }
};

/**
 * PATCH /api/complaints
 */
const updateComplaint = async (req, res) => {
  try {
    const { id, status, resolutionNote } = req.body;
    const updated = await complaintService.updateComplaint({ id, status, resolutionNote });
    res.json({ success: true, complaint: updated });
  } catch (err) {
    console.log("Update complaint error:", err.message || err);
    res.status(err.status || 500).json({ error: err.message || "Failed to update complaint" });
  }
};

module.exports = {
  getComplaints,
  createComplaint,
  updateComplaint,
};
