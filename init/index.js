const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

main().then(() => {
    console.log("connected succesfully");
}).catch((err) => {
    console.log(err);
});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/nestify");
};

const User = require("../models/user.js");

const initDB = async () => {
    await Listing.deleteMany({});
    await User.deleteMany({}); // clear old users

    // create a dummy user
    let fakeUser = new User({
        email: "student@gmail.com",
        username: "delta-student"
    });
    let registeredUser = await User.register(fakeUser, "helloworld");

    const placeholderImages = [
        "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
        "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
    ];

    initData.data = initData.data.map((obj) => {
        const randomImage = placeholderImages[Math.floor(Math.random() * placeholderImages.length)];
        return {
            ...obj, 
            owner: registeredUser._id,
            image: {
                url: randomImage,
                filename: "listingimage"
            }
        };
    });
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
}

initDB();