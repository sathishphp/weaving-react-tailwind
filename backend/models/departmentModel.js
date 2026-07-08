// models/departmentModel.js
const db = require("../config/db");

// CREATE
exports.create = async (data) => {
    const {
        department_code,
        department_name_eng,
        department_name_lang
    } = data;

    const [result] = await db.execute(
        `INSERT INTO DEPARTMENT 
    (department_code,department_name_eng,department_name_lang,flag)
    VALUES (?, ?, ?, ?)`,
        [
            department_code,
            department_name_eng,
            department_name_eng,
            1 // flag
        ]
    );

    return result;
};

// GET ALL (Pagination + Search)
exports.getAll = async (page, limit, search, flag) => {
    const offset = (page - 1) * limit;
    let query = `SELECT department_id as id ,department_code,department_name_eng,department_name_lang,flag FROM DEPARTMENT WHERE department_name_eng LIKE ? ORDER BY department_id DESC`;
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
        "SELECT department_code,department_name_eng,department_name_lang FROM DEPARTMENT WHERE department_id=?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { department_code, department_name_eng } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE DEPARTMENT SET 
    department_code=?, department_name_eng=?, department_name_lang=? 
    WHERE department_id=?`,
        [
            department_code,
            department_name_eng,
            department_name_eng,
            id,
        ]
    );
    return result;
};

// DELETE
exports.delete = async (id) => {
    await db.execute(
        "DELETE FROM DEPARTMENT WHERE department_id=?",
        [id]
    );
};

// CHECK BY COMPANY CODE
exports.findByCode = async (department_code) => {
    const [rows] = await db.execute(
        "SELECT * FROM DEPARTMENT WHERE department_code=?",
        [department_code]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE DEPARTMENT SET flag=? WHERE department_id=?",
        [flag, id]
    );
};
