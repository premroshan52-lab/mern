const errorHandler = (error, req, res, next) => {

    console.error("Error:", error.message);
    console.error(error.stack);

    if (res.headersSent) {
        return next(error);
    }

    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: error.message
        });
    }

    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid ID"
        });
    }

    if (error.code === 11000) {
        return res.status(409).json({
            message: "Record already exists"
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
};

export default errorHandler;