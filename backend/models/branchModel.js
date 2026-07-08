const db = require("../config/db");

// CREATE
exports.create = async (data) => {
    const {
        branch_code,
        branch_name_eng,
        address,
        city,
        pin_code,
        email,
        flag
    } = data;

    const [result] = await db.execute(
        `INSERT INTO BRANCH 
    (branch_code,branch_name_eng,branch_name_lang,address,city,pin_code,email,flag)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            branch_code,
            branch_name_eng,
            branch_name_eng,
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
    let query = `SELECT branch_id,branch_code,branch_name_eng,branch_name_lang,address,city,pin_code,email,flag FROM BRANCH WHERE branch_name_eng LIKE ? ORDER BY branch_id DESC`;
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
        "SELECT branch_code,branch_name_eng,branch_name_lang,address,city,pin_code,email FROM BRANCH WHERE branch_id=?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { branch_code, branch_name_eng, address, city, pin_code, email } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE BRANCH SET 
    branch_code=?, branch_name_eng=?, branch_name_lang=?, address=?, 
    city=?, pin_code=?, email=?
    WHERE branch_id=?`,
        [
            branch_code,
            branch_name_eng,
            branch_name_eng,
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
        "DELETE FROM BRANCH WHERE branch_id=?",
        [id]
    );
};

// CHECK BY BRANCH CODE
exports.findByCode = async (branch_code) => {
    const [rows] = await db.execute(
        "SELECT * FROM BRANCH WHERE branch_code=?",
        [branch_code]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE BRANCH SET flag=? WHERE branch_id=?",
        [flag, id]
    );
};
