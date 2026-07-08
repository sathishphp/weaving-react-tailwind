const db = require("../config/db");
const Employee = require("../models/employeeModel");
const Token = require("../models/tokenModel");
// CREATE
exports.create = async (req, res) => {
    try {
        const { employee_code } = req.body;
        // ✅ Check duplicate
        const existing = await Employee.findByEmployeeCode(employee_code);

        if (existing) {
            return res.status(400).json({
                message: "Employee code already exists",
            });
        }
        const results = await Employee.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Employee Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL
exports.list = async (req, res) => {
    const rows = await Employee.getAll();
    res.json(rows);
};

// GET ONE
exports.getOne = async (req, res) => {
    const rows = await Employee.findById(req.params.id);
    res.json(rows);
};

// FIND EMPLOYEE DETAILS BY NAME
exports.findEmployeeDetails = async (req, res) => {
    const rows = await Employee.findEmployeeDetails(req.params.name);
    res.json(rows);
};

// FIND EMPLOYEE ID BY NAME
exports.findEmployeeId = async (req, res) => {
    const rows = await Employee.findEmployeeId(req.params.id);
    res.json(rows);
};

// UPDATE
exports.update = async (req, res) => {
    try {
        const { employee_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await Employee.findByEmployeeCode(employee_code);

        if (existing && existing.employee_id != id) {
            return res.status(400).json({
                message: "Employee code already exists",
            });
        }
        const results = await Employee.update(req);
        res.status(200).json({ data: results, message: "Employee Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.remove = async (req, res) => {
    try {
        const results = await Employee.delete(req.params.id);
        res.status(200).json({ data: results, message: "Employee Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};