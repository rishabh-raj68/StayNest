import express from 'express';
const app= express();
import mongoose from 'mongoose';
const PORT=6060;
import path from 'path';
import { fileURLToPath } from "url";
import methodOverride from 'method-override';
import ejsMate from "ejs-mate";

import ExpressError from './utils/ExpressError.js';

import listingRoutes from "./routes/listing.js";
import reviews from "./routes/review.js";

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

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

app.get("/", (req,res) => {
    res.send("root is working");
});

app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviews);

// app.all("*", (req, res, next) => {
//     next(new ExpressError(404, "Page Not Found"));
// });

app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next) => {
  let {statusCode=500, message="something went wrong"} = err;
  res.status(statusCode).render("error.ejs", {message});
//res.status(statusCode).send(message);
  
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});