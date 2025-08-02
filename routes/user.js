const express=require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport =require("passport");
const localStrategy = require("passport-local");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js")


router.route("/signup")
.get(userController.renderSignupForm)
.post(wrapAsync(userController.signup));

router.route("/login")
.get((userController.renderLoginForm))
.post(saveRedirectUrl,
     passport.authenticate 
    ("local", {failureRedirect:"/login",
        failureFlash:true}) ,
        userController.login);


// router.get("/signup",userController.renderSignupForm);

// router.post("/signup", async (req,res)=>{
//     let {username,email,password}=req.body;
//     const newUser=new User({ email,username});
//     const registeredUser = await User.register(newUser,password);
//     console.log(registeredUser);
//     req.flash("success","User Was Registered Successfully!")
//     req.flash("success",`${registeredUser},Wellcome to WanderLust!`)
//     res.redirect("/");
// });

// router.post("/signup", wrapAsync(userController.signup));

// router.post("/signup", async (req, res) => {
//     try {
//         const { username, email, password } = req.body;
//         const newUser = new User({ email, username });
//         const registeredUser = await User.register(newUser, password);
//         console.log(registeredUser);
//         res.redirect("/"); // Or wherever you want after successful signup
//     } catch (err) {
//         console.error(err);
//         if (err.name === "UserExistsError") {
//             res.status(400).send("Username already exists. Please try another.");
//         } else {
//             res.status(500).send("Something went wrong.");
//         }
//     }
// });


// router.get("/login",(userController.renderLoginForm));

// router.post("/login",
//     saveRedirectUrl,
//      passport.authenticate 
//     ("local", {failureRedirect:"/login",
//         failureFlash:true}) ,
//         userController.login);


router.get("/logout",userController.logout);

module.exports=router;
