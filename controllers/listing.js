import geocoding from "@mapbox/mapbox-sdk/services/geocoding.js";
import Listing from "../models/listing.js";
import User from "../models/users.js";



const geocodingClient = geocoding({
    accessToken: process.env.MAP_TOKEN
});


const index = async (req, res) => {

    const search = req.query.q?.trim() || "";

    let filter = {};

    if (search) {
        const safeSearch = search.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        filter = {
            $or: [
                { title: { $regex: safeSearch, $options: "i" } },
                { location: { $regex: safeSearch, $options: "i" } },
                { country: { $regex: safeSearch, $options: "i" } }
            ]
        };
    }

    const allListings = await Listing.find(filter);

    res.render("listings/index.ejs", {
        allListings,
        q: search
    });
};

export default index;

export const renderNewForm = (req, res) => {

    res.render("listings/new.ejs");
};


export const showListing = async (req, res) => {
    let { id } = req.params;

    const listing = await Listing.findById(id).populate({
        path: "reviews",
        populate: {
            path: "author",
        },
    }).populate("owner");

    if (!listing) {
        req.flash("error", "Listing you requested does not exist!");
        return res.redirect("/listings");
    }

    console.log("Listing Owner:", listing.owner);

    res.render("listings/show.ejs", { listing });
};

export const createListing = async (req, res, next) => {
    try {
        let response = await geocodingClient
            .forwardGeocode({
                query: req.body.listing.location,
                limit: 1
            })
            .send();

        if (!response.body.features ||
            response.body.features.length === 0) {
            req.flash("error", "Location not found!");
            return res.redirect("/listings/new");
        }

        let url = req.file.path;
        let filename = req.file.filename;

        const newListing = new Listing(req.body.listing);

        newListing.owner = req.user._id;
        newListing.image = { url, filename };

        newListing.geometry = {
            type: "Point",
            coordinates: response.body.features[0].geometry.coordinates
        };

        let savedListing = await newListing.save();

        console.log("Saved Coordinates:",
            savedListing.geometry.coordinates);

        req.flash("success", "New Listing Created");
        res.redirect("/listings");

    } catch (err) {
        next(err);
    }
};


export const renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing you requested for does not exists");
        res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300,w_250");
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

export const updateListing = async (req, res) => {

    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename }
        await listing.save();
    }
    req.flash("success", "Listing Updated");
    res.redirect(`/listings/${id}`);
};





export const destroyListing = async (req, res) => {
    let { id } = req.params;
    const deletedListing = await Listing.findByIdAndDelete(id);
    console.log("Deleted Listing:", deletedListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};


// Add listing to wishlist
export const addToWishlist = async (req, res) => {
    const { id } = req.params;

    await User.findByIdAndUpdate(req.user._id, {
        $addToSet: { wishlist: id }
    });

    req.flash("success", "Listing added to wishlist!");
    res.redirect(`/listings/${id}`);
};

// Remove listing from wishlist
export const removeFromWishlist = async (req, res) => {
    const { id } = req.params;

    await User.findByIdAndUpdate(req.user._id, {
        $pull: { wishlist: id }
    });

    req.flash("success", "Listing removed from wishlist!");
    res.redirect("/listings/wishlist");
};

export const showWishlist = async (req, res) => {
    const user = await User.findById(req.user._id)
        .populate("wishlist");

    res.render("listings/wishlist.ejs", {
        wishlist: user.wishlist
    });
};
