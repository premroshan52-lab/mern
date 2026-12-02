function errorMiddleware(err, req, res, next) {

    console.log(err.message);

    if (err.name === "CastError") {
        return res.status(400).json({
            message: "Invalid ID"
        });
    }

    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: "Invalid data"
        });
    }

    if (err.code === 11000) {
        return res.status(409).json({
            message: "Email already exists"
        });
    }

    res.status(err.status || 500).json({
        message: "Something went wrong"
    });
}

export default errorMiddleware;