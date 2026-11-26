const uploadService = require("../services/uploadService");

/**
 * POST /api/upload
 */
const upload = async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) {
      return res.status(400).json({ error: "No image provided" });
    }

    const url = await uploadService.uploadImage(image);
    return res.json({ url });
  } catch (err) {
    console.log("Upload error:", err.message || err);
    res.status(err.status || 500).json({ error: err.message || "Image upload failed" });
  }
};

module.exports = {
  upload,
};
