const db = require("../config/db");

// CREATE
exports.create = async (data) => {
    const {
        shed_code,
        shed_name_eng,
        branch_id,
    } = data;
    console.log(data);
    const [result] = await db.execute(
        `INSERT INTO SHED 
    (shed_code,shed_name_eng,shed_name_lang,branch_id,flag)
    VALUES (?, ?, ?, ?, ?)`,
        [
            shed_code,
            shed_name_eng,
            shed_name_eng,
            branch_id,
            1 // flag
        ]
    );

    return result;
};

// GET ALL (Pagination + Search)
exports.getAll = async (page, limit, search, flag) => {
    const offset = (page - 1) * limit;
    let query = `SELECT a.shed_id as id,a.shed_code,a.shed_name_eng,a.shed_name_lang,b.branch_name_eng as branch_name,b.branch_id,a.flag FROM shed a JOIN branch b on a.branch_id = b.branch_id WHERE shed_code LIKE ? ORDER BY shed_id DESC`;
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
        "SELECT a.shed_id as id,a.shed_code,a.shed_name_eng,a.shed_name_lang,b.branch_name_eng as branch_name,b.branch_id,a.flag FROM shed a JOIN branch b on a.branch_id = b.branch_id WHERE shed_id =?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { shed_code, shed_name_eng, branch_id } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE SHED SET 
    shed_code=?, shed_name_eng=?, shed_name_lang=?, branch_id=?
    WHERE shed_id=?`,
        [
            shed_code,
            shed_name_eng,
            shed_name_eng,
            branch_id,
            id,
        ]
    );
    return result;
};

// DELETE
exports.delete = async (id) => {
    await db.execute(
        "DELETE FROM SHED WHERE shed_id=?",
        [id]
    );
};

// CHECK BY SHED CODE
exports.findByCode = async (shed_code) => {
    const [rows] = await db.execute(
        "SELECT * FROM SHED WHERE shed_code=?",
        [shed_code]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE SHED SET flag=? WHERE shed_id=?",
        [flag, id]
    );
};
