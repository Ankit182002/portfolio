const Education = require("../models/Education");

const getEducation =
    async (req, res) => {
        const education =
            await Education.find();

        res.json({
            success: true,
            data: education,
        });
    };

const createEducation =
    async (req, res) => {
        const education =
            await Education.create(
                req.body
            );

        res.status(201).json({
            success: true,
            data: education,
        });
    };

const updateEducation =
    async (req, res) => {
        const education =
            await Education.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                }
            );

        res.json({
            success: true,
            data: education,
        });
    };

const deleteEducation =
    async (req, res) => {
        await Education.findByIdAndDelete(
            req.params.id
        );

        res.json({
            success: true,
        });
    };

module.exports = {
    getEducation,
    createEducation,
    updateEducation,
    deleteEducation,
};