import express from "express";
import wrapAsync from "../utils/wrapAsync.js";

import Listing from '../models/listing.js';
import isLoggedIn from "../middleware.js";
import { isOwner, validateListing } from "../middleware.js";
import listingController, { createListing, renderNewForm, showListing,
     renderEditForm, updateListing, destroyListing,addToWishlist,
    removeFromWishlist,showWishlist } from "../controllers/listing.js";

import multer from "multer";
import { storage } from "../cloudConfig.js";
const upload = multer({ storage})


const app = express();
const router = express.Router();

// Wishlist routes FIRST
router.get("/wishlist", isLoggedIn, wrapAsync(showWishlist));

router.post("/:id/wishlist", isLoggedIn, wrapAsync(addToWishlist));

router.delete("/:id/wishlist", isLoggedIn, wrapAsync(removeFromWishlist));

//Index Route to display all listings
router.get("/", wrapAsync(listingController));


//new Route
router.get("/new", isLoggedIn, renderNewForm)

//show Route
router.get("/:id", wrapAsync(showListing));

//create route-----
 router.post("/", isLoggedIn, upload.single('listing[image]'),validateListing, wrapAsync(createListing));



//Edit Route-----
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(renderEditForm));

//update Route
router.put("/:id", isLoggedIn, isOwner,upload.single('listing[image]'), validateListing, wrapAsync(updateListing)
);

//delte Route---
router.delete("/:id", isLoggedIn, isOwner, wrapAsync(destroyListing));


export default router;