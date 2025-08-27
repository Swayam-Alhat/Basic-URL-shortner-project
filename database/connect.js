import mongoose from "mongoose";

const connectToMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("DB Connected...");
  } catch (error) {
    console.log("DB connection error", error.message);
  }
};

export default connectToMongoDB;
