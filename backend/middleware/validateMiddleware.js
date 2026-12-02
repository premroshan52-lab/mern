function clean(value) {
    return value.replace(/<[^>]*>/g, "").trim();
}

export function validateUser(req, res, next) {

    const { name, email, department } = req.body || {};

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof department !== "string"
    ) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }

    req.body = {
        name: clean(name),
        email: clean(email).toLowerCase(),
        department: clean(department)
    };

    if (
        !req.body.name ||
        !req.body.department ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(req.body.email)
    ) {
        return res.status(400).json({
            message: "Enter valid user details"
        });
    }

    next();
}

export function validateTask(req, res, next) {

    const {
        title,
        description,
        price,
        status = "Available"
    } = req.body || {};

    if (
        typeof title !== "string" ||
        typeof description !== "string" ||
        !["string", "number"].includes(typeof price)
    ) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }

    req.body = {
        title: clean(title),
        description: clean(description),
        price: Number(price),
        status: status
    };

    if (
        !req.body.title ||
        !req.body.description ||
        String(price).trim() === "" ||
        !Number.isFinite(req.body.price) ||
        req.body.price < 0 ||
        !["Available", "Sold"].includes(status)
    ) {
        return res.status(400).json({
            message: "Enter valid task details"
        });
    }

    next();
}