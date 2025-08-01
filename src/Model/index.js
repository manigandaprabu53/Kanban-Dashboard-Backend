import "dotenv/config";
import mongoose from "mongoose";

async function main() {
    await mongoose.connect(`${process.env.DB_URL}/${process.env.DB_NAME}`);
    console.log("MongoDB Connected");
}

main().catch((error)=>console.log("MongoDB Failed ", error))

export default mongoose