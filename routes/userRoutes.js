const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const auth = require("../middleware/auth");

// Public Routes
router.post("/register", userController.register);
router.post("/login", userController.login);

// Protected Routes
router.get("/", auth, userController.getUsers);
router.get("/search", auth, userController.searchUsers);
router.get("/match-suggestions", auth, userController.getMatchSuggestions);
router.get("/matches", auth, userController.getMyMatches);
router.get("/matches/:id", auth, userController.getMatches);
router.delete("/match/:matchedUserId", auth, userController.unmatchUser);
router.get("/match-status/:otherUserId", auth, userController.getMatchStatus);
router.get("/match-dashboard", auth, userController.getMatchDashboard);
router.get("/likes/received", auth, userController.getReceivedLikes);
router.get("/likes/sent", auth, userController.getSentLikes);
router.post("/like", auth, userController.likeUser);
router.delete("/like/:likedUserId", auth, userController.unlikeUser);
router.put("/profile/:id",auth,userController.updateProfile);
router.get("/:id", auth, userController.getUser);
router.put("/:id", auth, userController.updateUser);
router.delete("/:id", auth, userController.deleteUser);
module.exports = router;