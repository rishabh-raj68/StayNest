import User from "../models/users.js";

export const renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};



const signup = async (req, res, next) => {
    try {
        let { username, email, password } = req.body;

        const newUser = new User({ email, username });

        const registeredUser = await User.register(newUser, password);

        console.log(registeredUser);

        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }

            req.flash("success", "Welcome to StayNest!");
            res.redirect("/listings");
        });

    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

export default signup;

export const renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

export const login= async (req, res) => {
        req.flash("success", "Welcome back to StayNest!");

        const redirectUrl = res.locals.redirectUrl || "/listings";
       // delete req.session.redirectUrl;

        res.redirect(redirectUrl);
    };

export const logout =  (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        req.flash("success", "You are logged out!");
        res.redirect("/listings");
    });

};