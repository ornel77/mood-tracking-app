import mongoose from "mongoose";

const moodSchema = new mongoose.Schema(
  {
    mood: {
      type: String,
      enum: ["Very Sad", "Sad", "Neutral", "Happy", "Very Happy"],
      required: true,
    },
    feelings: {
      type: [String],
    },
    sleepHours: {
      type: float,
    },
    journalEntry: {
      type: String,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Mood = mongoose.Model("Mood", moodSchema);
export default Mood;
