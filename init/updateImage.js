
import mongoose from "mongoose";
import data from "./data.js";
import Listing from "../models/listing.js";

async function updateImages() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

        let updated = 0;
        let skipped = [];

        for (const obj of data) {

            // Skip listings having empty image URL
            if (!obj.image?.url?.trim()) {
                skipped.push(obj.title);
                continue;
            }

            // Update only image field
            const result = await Listing.updateOne(
                { title: obj.title },
                {
                    $set: {
                        image: obj.image
                    }
                }
            );

            if (result.matchedCount > 0) {
                updated++;
                console.log("Updated:", obj.title);
            } else {
                skipped.push(obj.title + " (not found)");
            }
        }

        console.log("\nTotal images updated:", updated);
        console.log("Skipped listings:", skipped);

    } catch (err) {
        console.log("Error:", err);
    } finally {
        await mongoose.connection.close();
    }
}

updateImages();
