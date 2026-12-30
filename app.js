// if (process.env.NODE_ENV !== "production") {
//     await import("dotenv/config");
// }
import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
import "dotenv/config";

import "./cloudConfig.js";

import express from 'express';
const app = express();
import mongoose from 'mongoose';
const PORT = 6060;
import path from 'path';
import { fileURLToPath } from "url";
import methodOverride from 'method-override';
import ejsMate from "ejs-mate";
import ExpressError from './utils/ExpressError.js';

import listingRouter from "./routes/listing.js";
import reviewsRouter from "./routes/review.js";
import UserRouter from './routes/user.js';

import session, { Cookie } from 'express-session';
import MongoStore from "connect-mongo";
import flash from 'connect-flash';
import passport from 'passport';
import LocalStrategy from 'passport-local';
import User from './models/users.js';
const dbUrl = process.env.ATLASDB_URL;

async function main() {
    await mongoose.connect(dbUrl);

}

main()
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((err) => {
        console.log(err);
    });





const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));


const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: "mysupersecret",
    },
    touchAfter: 24 * 3600
});

store.on("error", (err) => {
    console.log("Session Store Error:", err);
});

const sessionOptions = {
    store,
    secret: "mysupersecret",
    resave: false,
    saveUninitialized: false,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
};


app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});


app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", UserRouter)

// app.all("*", (req, res, next) => {
//     next(new ExpressError(404, "Page Not Found"));
// });

app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next) => {
    let { statusCode = 500, message = "something went wrong" } = err;
    res.status(statusCode).render("error.ejs", { message });
    //res.status(statusCode).send(message);

});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});