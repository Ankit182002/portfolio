const cloudinary =
    require("../config/cloudinary");

const uploadImage = async (
    req,
    res
) => {
    try {
        const file =
            req.file.buffer.toString(
                "base64"
            );

        const result =
            await cloudinary.uploader.upload(
                `data:${req.file.mimetype};base64,${file}`,
                {
                    folder:
                        "portfolio-projects",
                }
            );

        res.json({
            success: true,
            imageUrl: result.secure_url,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    uploadImage,
};