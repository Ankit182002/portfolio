const express = require("express");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/private",protect,(req, res) => {
        res.json({
            success: true,
            message:
                "Protected Route Accessed",
            user: req.user,
        });
    }
);

module.exports = router;