const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Get user profile
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Follow a user
router.post("/follow/:id", async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(req.params.id);
    const currentUser = await User.findById(userId);

    if (!user.followers.includes(userId)) {
      user.followers.push(userId);
      currentUser.following.push(req.params.id);

      await user.save();
      await currentUser.save();
    }

    res.json({ message: "User followed successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
