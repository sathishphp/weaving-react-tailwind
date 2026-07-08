// models/designationModel.js
const db = require("../config/db");

// CREATE
exports.create = async (data) => {
    const {
        designation_code,
        designation_name_eng,
        branch_id,
        department_id
    } = data;

    const [result] = await db.execute(
        `INSERT INTO DESIGNATION 
    (designation_code,designation_name_eng,branch_id,department_id,flag)
    VALUES (?, ?, ?, ?, ?)`,
        [
            designation_code,
            designation_name_eng,
            branch_id,
            department_id,
            1 // flag
        ]
    );

    return result;
};

// GET ALL (Pagination + Search)
exports.getAll = async (page, limit, search, flag) => {
    const offset = (page - 1) * limit;
    let query = `SELECT branch.branch_name_eng as branch,department.department_name_eng as department,designation.designation_id as id,designation.designation_code,designation.designation_name_eng,designation.branch_id,designation.department_id,designation.flag FROM designation JOIN branch ON branch.branch_id = designation.branch_id JOIN department ON department.department_id = designation.department_id WHERE designation_name_eng LIKE ? ORDER BY designation_id DESC`;
    let params = [`%${search}%`];
    if (flag !== undefined) {
        query += " AND flag=?";
        params.push(flag);
    }
    query += " LIMIT ? OFFSET ?";
    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await db.execute(query, params)
    return rows;
};

// GET ONE
exports.getById = async (id) => {
    const [rows] = await db.execute(
        "SELECT branch.branch_name_eng as branch,department.department_name_eng as department,designation.* FROM designation JOIN branch ON branch.branch_id = designation.branch_id JOIN department ON department.department_id = designation.department_id WHERE designation_id=?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { designation_code, designation_name_eng, branch_id, department_id } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE DESIGNATION SET 
    designation_code=?, designation_name_eng=?, branch_id=?, department_id=? 
    WHERE designation_id=?`,
        [
            designation_code,
            designation_name_eng,
            branch_id,
            department_id,
            id,
        ]
    );
    return result;
};

// DELETE
exports.delete = async (id) => {
    await db.execute(
        "DELETE FROM DESIGNATION WHERE designation_id=?",
        [id]
    );
};

// CHECK BY COMPANY CODE
exports.findByCode = async (designation_code) => {
    const [rows] = await db.execute(
        "SELECT * FROM DESIGNATION WHERE designation_code=?",
        [designation_code]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE DESIGNATION SET flag=? WHERE designation_id=?",
        [flag, id]
    );
};
