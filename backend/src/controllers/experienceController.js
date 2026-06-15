const Experience = require(
    "../models/Experience"
);

const getExperiences = async (
    req,
    res
) => {
    try {
        const data =
            await Experience.find();

        res.json({
            success: true,
            data,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const createExperience = async (
    req,
    res
) => {
    try {
        const data =
            await Experience.create(
                req.body
            );

        res.status(201).json({
            success: true,
            data,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateExperience = async (
    req,
    res
) => {
    try {
        const data =
            await Experience.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.json({
            success: true,
            data,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteExperience = async (
    req,
    res
) => {
    try {
        await Experience.findByIdAndDelete(
            req.params.id
        );

        res.json({
            success: true,
            message:
                "Experience Deleted",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getExperiences,
    createExperience,
    updateExperience,
    deleteExperience,
};