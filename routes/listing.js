const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedIn, isOwner, validateListing} = require("../middlewares.js");
const listingController = require("../controllers/listings.js");

const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});
//index route
router.get("/", wrapAsync(listingController.index));

//New route 
router.get("/new", isLoggedIn, listingController.renderNewForm);

//Create route
router.post("/",
    isLoggedIn,
    validateListing,
    upload.single("listing[image]"),
    wrapAsync(listingController.createListing)
);

//show route
router.get("/:id", wrapAsync(listingController.showListing));    

//Edit route
router.get("/edit/:id", 
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm)
);    

//update route
router.put("/:id", 
    isLoggedIn,
    isOwner,
    validateListing,
    upload.single("listing[image]"),
    wrapAsync(listingController.updateListing)
);

//delete route
router.delete("/:id",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing)
);

module.exports = router;