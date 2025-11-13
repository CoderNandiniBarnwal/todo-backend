import mongoose from "mongoose";

const url = "mongodb+srv://tanu:tanu@cluster0.q3awosl.mongodb.net/";

export async function dbConnect() {
  try {
    await mongoose.connect(url)
    console.log("Mongo Db Connected")
  } catch (error) {
    console.log("Mongo Db not connected" , error)
  }
}
