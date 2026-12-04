const errorHandler = (err, req, res, next) => {

    console.error(err.message);

    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: "Invalid input details"
        });
    }

    res.status(500).json({
        message: "Server error. Please try again"
    });
};

export default errorHandler;