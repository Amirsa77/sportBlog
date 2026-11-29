export async function connectToDB() {
  try {
    console.log("MONGODB_URI exists:", !!process.env.MONGODB_URI);
    console.log("MONGODB_URI starts with mongodb+srv:", 
      process.env.MONGODB_URI?.startsWith("mongodb+srv://")
    );

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
}