const express = require("express")
const router = express.Router();

const {registerUser, loginUser, getusers, getuserbyId} = require("../controller/authController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const limiter = require("../middleware/ratelimitmiddleware");

router.post("/register", limiter, registerUser);
router.post("/login", limiter, loginUser);
router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getusers
);
router.get("/getuserbyId/:id",
    authmiddleware,
    getuserbyId
)
module.exports = router;