const Complaint = require("../models/Complaint");

/**
 * Get all complaints with optional filters
 */
const getComplaints = async ({ status, building, urgency }) => {
  let filter = {};
  if (status && status !== "all") filter.status = status;
  if (building && building !== "All") filter.building = building;
  if (urgency && urgency !== "all") filter.urgency = urgency;

  return await Complaint.find(filter).sort({ createdAt: -1 });
};

/**
 * Create a new complaint
 */
const createComplaint = async ({
  title,
  category,
  building,
  roomNumber,
  description,
  urgency,
  imageUrl,
  studentName,
  studentEmail,
}) => {
  if (!title || !category || !building || !roomNumber || !description || !studentName || !studentEmail) {
    throw { status: 400, message: "Please fill all required fields" };
  }

  return await Complaint.create({
    title,
    category,
    building,
    roomNumber,
    description,
    urgency: urgency || "medium",
    imageUrl: imageUrl || "",
    studentName,
    studentEmail,
    status: "pending",
    resolutionNote: "",
  });
};

/**
 * Update complaint status / resolutionNote
 */
const updateComplaint = async ({ id, status, resolutionNote }) => {
  if (!id || !status) {
    throw { status: 400, message: "Complaint id and status required" };
  }

  const updateData = { status };
  if (resolutionNote !== undefined) updateData.resolutionNote = resolutionNote;
  return await Complaint.findByIdAndUpdate(id, updateData, { new: true });
};

module.exports = {
  getComplaints,
  createComplaint,
  updateComplaint,
};
