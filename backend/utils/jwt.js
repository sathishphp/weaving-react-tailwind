const jwt = require("jsonwebtoken");

exports.generateAccessToken = (user) => {
    //console.log("Generating token for user:", user);
    return jwt.sign(
        { id: user.employee_id, employee_code: user.employee_code, employee_name: user.employee_name_eng },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES }
    );
};

exports.generateRefreshToken = (user) => {
    return jwt.sign(
        { id: user.employee_id },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: "7d" }
    );
};