const errorHandler = (err, req, res, next) => {
    console.error(err.message);

    if (
        err.name === "ValidationError" ||
        err.name === "CastError"
    ) {
        return res.status(400).json({
            message: err.message
        });
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON request"
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
};

module.exports = errorHandler;