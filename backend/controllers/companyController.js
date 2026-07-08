const Company = require("../models/companyModel");

// CREATE
exports.createCompany = async (req, res) => {
    try {
        const { company_code } = req.body;
        // ✅ Check duplicate
        const existing = await Company.findByCode(company_code);

        if (existing) {
            return res.status(400).json({
                message: "Company code already exists",
            });
        }
        const results = await Company.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Company Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getCompanyList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await Company.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getCompanyById = async (req, res) => {
    try {
        const data = await Company.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateCompany = async (req, res) => {
    try {
        const { company_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await Company.findByCode(company_code);

        if (existing && existing.company_id != id) {
            return res.status(400).json({
                message: "Company code already exists",
            });
        }
        const results = await Company.update(req);
        res.status(200).json({ data: results, message: "Company Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteCompany = async (req, res) => {
    try {
        const results = await Company.delete(req.params.id);
        res.status(200).json({ data: results, message: "Company Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateCompanyStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { flag } = req.body;

        const results = await Company.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Company Status Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};