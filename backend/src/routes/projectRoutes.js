const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
} = require("../controllers/projectController");

router.get("/", getProjects);
router.post("/", protect, createProject);

router.put("/:id", protect, updateProject);

router.delete("/:id", protect, deleteProject);

router.post("/", (req, res) => {
    res.json({
        success: true,
        message: "Project Route Working",
    });
});

module.exports = router;