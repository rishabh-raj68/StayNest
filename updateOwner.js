import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import Listing from "./models/listing.js";

const dbUrl = process.env.ATLASDB_URL;

async function updateOwner() {
    try {
        await mongoose.connect(dbUrl);
        console.log("MongoDB Atlas connected!");

        const result = await Listing.updateMany(
            {},
            {
                $set: {
                    owner: new mongoose.Types.ObjectId(
                        "6b34bbcae81ca9a4fedf34c4"
                    )
                }
            }
        );

        console.log("Listings matched:", result.matchedCount);
        console.log("Listings updated:", result.modifiedCount);

    } catch (err) {
        console.log("Error:", err);
    } finally {
        await mongoose.connection.close();
    }
}

updateOwner();