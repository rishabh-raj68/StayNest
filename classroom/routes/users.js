
import express from 'express';
const router = express.Router();
//index-user  
router.get("/", (req,res) => {
    res.send("get for users");
});

//show
router.get("/:id", (req,res) => {
    res.send("get for show users");
});

//post - posts
router.post("/", (req,res) => {
    res.send("post for  users");
});

//delete
router.delete("/:id", (req,res) => {
    res.send("Delete for users id");
});

export default router;