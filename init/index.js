import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);


import dotenv from "dotenv";
dotenv.config({ path: "../.env" });
import mongoose from "mongoose";
import data from "./data.js";
import Listing from "../models/listing.js";

const dbUrl = process.env.ATLASDB_URL;

async function initDB() {
    try {
        await mongoose.connect(dbUrl);
        console.log("MongoDB Atlas connected successfully");

        await Listing.deleteMany({});


        const updatedData = data.map((obj) => ({
            ...obj,
            owner: "6b2815e97899069e4a8fccec",
            geometry: {
                type: "Point",
                coordinates: [77.4126, 23.2599]
            }
        }));

        await Listing.insertMany(updatedData);

        console.log("Data was initialized successfully");
        console.log(`${data.length} listings inserted`);

    } catch (err) {
        console.log("Database initialization error:", err);
    } finally {
        await mongoose.connection.close();
    }
}

initDB();





