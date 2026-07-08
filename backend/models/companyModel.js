// models/companyModel.js
const db = require("../config/db");

// CREATE
exports.create = async (data) => {
    const {
        company_code,
        company_name_eng,
        company_name_lang,
        address,
        city,
        pin_code,
        email
    } = data;

    const [result] = await db.execute(
        `INSERT INTO COMPANY 
    (company_code,company_name_eng,company_name_lang,address,city,pin_code,email,flag)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            company_code,
            company_name_eng,
            company_name_eng,
            address,
            city,
            pin_code,
            email,
            1 // flag
        ]
    );

    return result;
};

// GET ALL (Pagination + Search)
exports.getAll = async (page, limit, search, flag) => {
    const offset = (page - 1) * limit;
    let query = `SELECT company_id as id ,company_code,company_name_eng,company_name_lang,address,city,pin_code,email,flag FROM COMPANY WHERE company_name_eng LIKE ? ORDER BY company_id DESC`;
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
        "SELECT company_code,company_name_eng,company_name_lang,address,city,pin_code,email FROM COMPANY WHERE company_id=?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { company_code, company_name_eng, address, city, pin_code, email } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE COMPANY SET 
    company_code=?, company_name_eng=?, company_name_lang=?, address=?, 
    city=?, pin_code=?, email=?
    WHERE company_id=?`,
        [
            company_code,
            company_name_eng,
            company_name_eng,
            address,
            city,
            pin_code,
            email,
            id,
        ]
    );
    return result;
};

// DELETE
exports.delete = async (id) => {
    await db.execute(
        "DELETE FROM COMPANY WHERE company_id=?",
        [id]
    );
};

// CHECK BY COMPANY CODE
exports.findByCode = async (company_code) => {
    const [rows] = await db.execute(
        "SELECT * FROM COMPANY WHERE company_code=?",
        [company_code]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE COMPANY SET flag=? WHERE company_id=?",
        [flag, id]
    );
};
