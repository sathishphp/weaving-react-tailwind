const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Employee = require("../models/employeeModel");
const Token = require("../models/tokenModel");
const {
    generateAccessToken,
    generateRefreshToken,
} = require("../utils/jwt");

// SIGNUP
exports.signup = async (req, res) => {
    try {
        const { employee_name_eng, employee_code, password } = req.body;

        const existing = await Employee.findByEmployeeCode(employee_code);
        if (existing)
            return res.status(400).json({ message: "Employee code exists" });

        const hashed = await bcrypt.hash(password, 10);

        await Employee.createEmployee(employee_name_eng, employee_code, hashed);

        res.json({ message: "Employee registered" });
    } catch (err) {
        res.status(500).json(err);
    }
};

// SIGNIN
exports.signin = async (req, res) => {
    try {
        const { employee_code, password } = req.body;

        const employee = await Employee.login(employee_code, password);
        if (!employee)
            return res.status(400).json({ message: "Invalid credentials" });

        /*const match = await bcrypt.compare(password, employee.password);
        if (!match)
            return res.status(400).json({ message: "Invalid credentials" });
        */
        const accessToken = generateAccessToken(employee);
        const refreshToken = generateRefreshToken(employee);

        await Token.saveToken(employee.employee_id, refreshToken);

        res.json({
            accessToken,
            refreshToken,
            employee
        });
    } catch (err) {
        res.status(500).json(err);
    }
};

// REFRESH TOKEN
exports.refreshToken = async (req, res) => {
    const { token } = req.body;
    console.log("Refresh token request:", token);
    if (!token)
        return res.status(401).json({ message: "Token required" });

    const stored = await Token.findToken(token);
    if (!stored)
        return res.status(403).json({ message: "Invalid token" });

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_REFRESH_SECRET
        );

        const employee = await Employee.findById(decoded.id);

        const newAccessToken = generateAccessToken(employee);
        const refreshToken = generateRefreshToken(employee);

        await Token.saveToken(employee.employee_id, refreshToken);
        res.json({
            accessToken: newAccessToken,
            refreshToken: refreshToken,
            employee: employee
        });
    } catch {
        res.status(403).json({ message: "Expired token" });
    }
};

// LOGOUT
exports.logout = async (req, res) => {
    const { token } = req.body;

    await Token.deleteToken(token);

    res.json({ message: "Logged out" });
};