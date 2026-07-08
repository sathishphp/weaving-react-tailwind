const db = require("../config/db");

// CREATE
exports.create = async (data) => {
    const {
        weft_count_name,
        count_value,
        stock_qty,
        consumption_qty
    } = data;

    const [result] = await db.execute(
        `INSERT INTO weft_count 
    (weft_count_name,count_value,stock_qty,consumption_qty)
    VALUES (?, ?, ?, ?)`,
        [
            weft_count_name,
            count_value,
            stock_qty,
            consumption_qty
        ]
    );

    return result;
};

// GET ALL (Pagination + Search)
exports.getAll = async (page, limit, search, flag) => {
    const offset = (page - 1) * limit;
    let query = `SELECT weft_count_id as id,weft_count_name,count_value,stock_qty,consumption_qty FROM weft_count  WHERE weft_count_name LIKE ? ORDER BY weft_count_id DESC`;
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
        "SELECT weft_count_id as id,weft_count_name,count_value,stock_qty,consumption_qty FROM weft_count  WHERE weft_count_id=?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { weft_count_name, count_value, stock_qty, consumption_qty } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE weft_count SET 
    weft_count_name=?,count_value=?,stock_qty=?,consumption_qty=?
    WHERE weft_count_id=?`,
        [
            weft_count_name,
            count_value,
            stock_qty,
            consumption_qty,
            id,
        ]
    );
    return result;
};

// DELETE
exports.delete = async (id) => {
    await db.execute(
        "DELETE FROM weft_count WHERE weft_count_id=?",
        [id]
    );
};


exports.findByCode = async (weft_count_name) => {
    const [rows] = await db.execute(
        "SELECT * FROM weft_count WHERE weft_count_name=?",
        [weft_count_name]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE weft_count SET flag=? WHERE weft_count_id=?",
        [flag, id]
    );
};
