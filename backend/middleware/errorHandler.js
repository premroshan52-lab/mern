import multer from "multer";

const errorHandler = (err, req, res, next) => {

    if (err instanceof multer.MulterError) {

        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(413).json({
                message: "Image size must not exceed 5 MB"
            });
        }

        return res.status(400).json({
            message: err.message
        });
    }

    res.status(err.status || 500).json({
        message: err.status
            ? err.message
            : "Internal server error"
    });
};

export default errorHandler;    