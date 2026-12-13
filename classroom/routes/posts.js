import express from 'express';
const router = express.Router();


router.get("/", (req,res) => {
    res.send("get for posts");
});

//show-users
router.get("/:id", (req,res) => {
    res.send("get for show posts");
});

//post - users
router.post("/", (req,res) => {
    res.send("post for  posts");
});

//delete
router.delete("/:id", (req,res) => {
    res.send("Delete for posts id");
})

export default router;