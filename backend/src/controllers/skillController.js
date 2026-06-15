const Skill = require("../models/Skill");

const getSkills = async (req, res) => {
    try {
        const skills = await Skill.find().sort({
            category: 1,
            name: 1,
        });

        res.json({
            success: true,
            data: skills,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const createSkill = async (req, res) => {
    try {
        const skill = await Skill.create(req.body);

        res.status(201).json({
            success: true,
            data: skill,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateSkill = async (req, res) => {
    try {
        const skill = await Skill.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            success: true,
            data: skill,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteSkill = async (req, res) => {
    try {
        await Skill.findByIdAndDelete(
            req.params.id
        );

        res.json({
            success: true,
            message: "Skill Deleted",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getSkills,
    createSkill,
    updateSkill,
    deleteSkill,
};