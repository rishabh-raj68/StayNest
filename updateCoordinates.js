import mongoose from "mongoose";
import Listing from "./models/listing.js";
import geocoding from "@mapbox/mapbox-sdk/services/geocoding.js";
import dotenv from "dotenv";

dotenv.config();

const geocodingClient = geocoding({
    accessToken: process.env.MAP_TOKEN
});
const updateCoordinates = async () => {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

    const listings = await Listing.find({
        $or: [
            { geometry: { $exists: false } },
            { "geometry.coordinates": { $exists: false } }
        ]
    });

    for (let listing of listings) {
        try {
            let response = await geocodingClient
                .forwardGeocode({
                    query: `${listing.location}, ${listing.country}`,
                    limit: 1
                })
                .send();

            if (response.body.features.length === 0) {
                console.log("Location not found:", listing.title);
                continue;
            }

            listing.geometry = {
                type: "Point",
                coordinates: response.body.features[0].geometry.coordinates
            };

            await listing.save();

            console.log("Updated:", listing.title);

        } catch (err) {
            console.log("Error:", listing.title, err.message);
        }
    }

    await mongoose.connection.close();
};

updateCoordinates();