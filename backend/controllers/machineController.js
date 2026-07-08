const Machine = require("../models/machineModel");

// CREATE
exports.createMachine = async (req, res) => {
    try {
        const {
            shed_id,
            machine_brand_id,
            machine_number,
            machine_description,
            std_rpm,
            machine_code,
            branch_id,
            department_id,
            no_of_machines,
            prefix,
            suffix,
            tranceiver,
            multiplication_factor,
            division_factor,
            pfac,
            mc_status,
            last_scan_time,
            scode,
            begin_time,
            dur,
            mcode,
            run_suppression_value,
            rolldoff_value,
            rpm, eff,
            exp_picks,
            exp_mtr,
            warp_hr,
            weft_hr,
            warps,
            wefts,
            ppi,
            no_width,
            roll_no,
            scoreboard,
            flag,
            sdate,
            shift,
            opmin,
            stdppm,
            sa,
            par_type,
            scan_flag,
            tgt_rpm } = req.body;
        // ✅ Check duplicate
        const existing = await Machine.findByCode(machine_code);

        if (existing) {
            return res.status(400).json({
                message: "Machine code already exists",
            });
        }
        const results = await Machine.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Machine Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getMachineList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await Machine.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getMachineById = async (req, res) => {
    try {
        const data = await Machine.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateMachine = async (req, res) => {
    try {
        const { machine_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await Machine.findByCode(machine_code);

        if (existing && existing.machine_id != id) {
            return res.status(400).json({
                message: "Machine code already exists",
            });
        }
        const results = await Machine.update(req);
        res.status(200).json({ data: results, message: "Machine Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteMachine = async (req, res) => {
    try {
        const results = await Machine.delete(req.params.id);
        res.status(200).json({ data: results, message: "Machine Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateMachineStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { flag } = req.body;

        const results = await Machine.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Machine Status Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};