 const User = require("../models/user");
 
 // Signup form
 module.exports.renderSignupForm=(req,res)=>{
    res.render("user/signup.ejs");
};

 // Signup route 
 module.exports.signup = async(req, res) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        req.login(registeredUser,(err)=>{
            if(err){
                return next(err);
            }
        req.flash("success","User Was Registered Successfully!")
        res.redirect("/listings"); // Or wherever you want after successful signup
        });
        // console.log(registeredUser);

    } catch (err) {
        req.flash("error",err.message);
        res.redirect("/signup");
    }     
};

// Login Form
module.exports.renderLoginForm=(req,res)=>{
    res.render("user/login.ejs") 
};

// Login Route 
module.exports.login=async (req,res)=>{
    req.flash("success","Well-Come Back to Wander-Lust !");
    let redirectUrl=res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

// Logout Route 
module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
           return next(err);
        }
        req.flash("success","logged you out !");
        res.redirect("/listings")
    })
};






