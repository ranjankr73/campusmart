const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
    try {
        const token = req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res
                .status(401)
                .json({ message: "No authentication token, access denied" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: "Token is not valid" });
    }
};

const isAdmin = (req, res, next) => {
    try {
        if (req.user.role !== "admin") {
            return res
                .status(403)
                .json({ message: "Only administrators can access this route" });
        }
        next();
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { auth, isAdmin };
