import cloudinary from "../config/cloudinary.js";
import User from "../models/User.js";

export const updateProfile = async (req, res) => {
  const { name, avatar } = req.body;

  if (avatar) {
    if (avatar.startWith("data:image")) {
      try {
        const uploadResponse = await cloudinary.uploader.upload(avatar, {
          folder: "mood_tracker/avatars",
          width: 150,
          height: 150,
          crop: "thumb",
        })
        avatar = uploadResponse.secure_url
        const updatedUser = await User.findByIdAndUpdate(req.user.id, {name, avatar})
      } catch (error) {}
    }
  }
};
