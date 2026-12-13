import express from 'express';
const app= express();
import users from './routes/users.js';
import posts from './routes/posts.js';
import session from 'express-session';
import flash from 'connect-flash';
import path from 'path';
import { fileURLToPath } from "url";

// Creating __dirname in ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


const PORT=9000;

const sessionOptions  = {
    secret: "mysupersecretcode",
    resave: false,
    saveUninitialized: true,
};


app.use(session(sessionOptions));
app.use(flash());

app.use((req,res,next) => {
     res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
})

app.get("/register", (req,res) => {
   let {name    = "anonymous"}  =  req.query;
   req.session.name = name;

   if(name==="anonymous"){
    req.flash("error", "user not registered");
   }
   else{
    req.flash("success", "user registered successfully");
   }
   res.redirect("/hello");
});

app.get("/hello", (req,res) => {
   
   res.render("page.ejs", {name: req.session.name});
});



//  app.get("/reqcount", (req,res) => {
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count =1;
//     }
//     res.send(`you sent a request ${req.session.count} times`);
//  });

// //cookies
// app.get("/getcookies", (req,res) => {
//     res.cookie("great", "hello");
//     res.cookie("made in india", "India");
//     res.send("sent you some cookies");
// });

// app.get("/greet", (req,res) => {
//     let {name = "anonymous"} = req.cookies;
//     res.send(`Hi ${name}`);
// })

// app.get("/", (req,res) => {
//     console.dir(req.cookies);
//     res.send("Hi, I am root");
// });



// app.get("/", (req,res) => {
//     res.send("Hi, I am root")
// });


// app.use("/users", users);
// app.use("/posts", posts);




app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});