import express from "express";
const router = express.Router();
import User from "../models/users.js";
import wrapAsync from "../utils/wrapAsync.js";
import passport from "passport";
import { saveRedirectUrl } from "../middleware.js";
import signup, { login, logout, renderLoginForm, renderSignupForm } from "../controllers/user.js";

router.get("/signup",renderSignupForm );

router.post("/signup", wrapAsync(signup));


router.get("/login",renderLoginForm );


router.post(
    "/login",
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true
    }),
    login
);
router.get("/logout",logout);



export default router;

