const cloudinary = require("cloudinary").v2;

// configure cloudinary if env vars present
if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

/**
 * Upload image: uploads to Cloudinary if configured, else returns base64/data URL directly
 */
const uploadImage = async (image) => {
  if (!image) {
    throw { status: 400, message: "No image provided" };
  }

  // if cloudinary configured, upload to cloudinary
  if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) {
    const result = await cloudinary.uploader.upload(image, {
      folder: "campuscare",
    });
    return result.secure_url;
  }

  // fallback return data URL as is
  return image;
};

module.exports = {
  uploadImage,
};
