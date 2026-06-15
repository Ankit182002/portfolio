const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        description: {
            type: String,
            required: true,
        },

        image: {
            type: String,
            default: "",
        },

        github: {
            type: String,
            default: "",
        },

        live: {
            type: String,
            default: "",
        },

        technologies: [
            {
                type: String,
            },
        ],

        features: [
            {
                type: String,
            },
        ],
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "Project",
    projectSchema
);