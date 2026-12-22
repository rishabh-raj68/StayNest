import mongoose from "mongoose";
import data from "./data.js";
import Listing from "../models/listing.js";

main()
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

const initDB = async () => {
    await Listing.deleteMany({});

    const updatedData = data.map((obj) => ({
        ...obj,
        owner: "6b2815e97899069e4a8fccec",
    }));

    await Listing.insertMany(updatedData);

    console.log("Data was initialized");

    mongoose.connection.close();
};

initDB();
