const Supplier = require("../models/supplierModel");

// CREATE
exports.createSupplier = async (req, res) => {
    try {
        const { supplier_code } = req.body;
        // ✅ Check duplicate
        const existing = await Supplier.findByCode(supplier_code);

        if (existing) {
            return res.status(400).json({
                message: "Supplier code already exists",
            });
        }
        const results = await Supplier.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Supplier Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getSupplierList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await Supplier.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getSupplierById = async (req, res) => {
    try {
        const data = await Supplier.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateSupplier = async (req, res) => {
    try {
        const { supplier_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await Supplier.findByCode(supplier_code);

        if (existing && existing.supplier_id != id) {
            return res.status(400).json({
                message: "Supplier code already exists",
            });
        }
        const results = await Supplier.update(req);
        res.status(200).json({ data: results, message: "Supplier Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteSupplier = async (req, res) => {
    try {
        const results = await Supplier.delete(req.params.id);
        res.status(200).json({ data: results, message: "Supplier Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateSupplierStatus = async (req, res) => {
    try {
        const { flag } = req.body;
        const id = req.params.id;

        const results = await Supplier.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Supplier Status Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};