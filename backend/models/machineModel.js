const db = require("../config/db");

// CREATE
exports.create = async (data) => {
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
        rpm,
        eff,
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
        tgt_rpm
    } = data;
    console.log(data);
    const [result] = await db.execute(
        `INSERT INTO machine 
    (shed_id,machine_brand_id,machine_number,machine_description,std_rpm,machine_code,branch_id,department_id,no_of_machines,prefix,suffix,tranceiver,multiplication_factor,division_factor,pfac,mc_status,last_scan_time,scode,begin_time,dur,mcode,run_suppression_value,rolldoff_value,rpm,eff,exp_picks,exp_mtr,warp_hr,weft_hr,warps,wefts,ppi,no_width,roll_no,scoreboard,flag,sdate,shift,opmin,stdppm,sa,par_type,scan_flag,tgt_rpm)
    VALUES (?, ?, ?, ?, ?)`,
        [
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
            rpm,
            eff,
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
            tgt_rpm,
        ]
    );

    return result;
};

// GET ALL (Pagination + Search)
exports.getAll = async (page, limit, search, flag) => {
    const offset = (page - 1) * limit;
    let query = `SELECT a.machine_id as id,a.shed_id,s.shed_name_eng as shed,a.machine_brand_id,m.machine_brand_name_eng as machine_brand,a.machine_number,a.device_id,a.machine_description,a.std_rpm,a.transceiver,a.par_type,a.flag FROM machine a JOIN department b on a.department_id = b.department_id JOIN shed s on a.shed_id = s.shed_id JOIN machine_brand m on a.machine_brand_id = m.machine_brand_id WHERE machine_number LIKE ? ORDER BY a.machine_id ASC`;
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
        "SELECT a.machine_id as id,a.shed_id,s.shed_name_eng as shed,a.machine_brand_id,m.machine_brand_name_eng as machine_brand,a.machine_number,a.device_id,a.machine_description,a.std_rpm,a.transceiver,a.par_type,a.flag FROM machine a JOIN department b on a.department_id = b.department_id JOIN shed s on a.shed_id = s.shed_id JOIN machine_brand m on a.machine_brand_id = m.machine_brand_id WHERE machine_id =?",
        [id]
    );
    return rows;
};

// UPDATE
exports.update = async (req) => {

    const { shed_id, machine_brand_id, machine_number, machine_description, std_rpm, machine_code, branch_id, department_id, no_of_machines, prefix, suffix, tranceiver, multiplication_factor, division_factor, pfac, mc_status, last_scan_time, scode, begin_time, dur, mcode, run_suppression_value, rolldoff_value, rpm, eff, exp_picks, exp_mtr, warp_hr, weft_hr, warps, wefts, ppi, no_width, roll_no, scoreboard, flag, sdate, shift, opmin, stdppm, sa, par_type, scan_flag, tgt_rpm } = req.body;
    const id = req.params.id;

    const [result] = await db.execute(
        `UPDATE machine SET 
    shed_id=?, machine_brand_id=?, machine_number=?, machine_description=?, std_rpm=?, machine_code=?, branch_id=?, department_id=?, no_of_machines=?, prefix=?, suffix=?, tranceiver=?, multiplication_factor=?, division_factor=?, pfac=?, mc_status=?, last_scan_time=?, scode=?, begin_time=?, dur=?, mcode=?, run_suppression_value=?, rolldoff_value=?, rpm=?, eff=?, exp_picks=?, exp_mtr=?, warp_hr=?, weft_hr=?, warps=?, wefts=?, ppi=?, no_width=?, roll_no=?, scoreboard=?, flag=?, sdate=?, shift=?, opmin=?, stdppm=?, sa=?, par_type=?, scan_flag=?, tgt_rpm=?
    WHERE machine_id=?`,
        [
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
            rpm,
            eff,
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
            tgt_rpm,
            id,
        ]
    );
    return result;
};

// DELETE
exports.delete = async (id) => {
    await db.execute(
        "DELETE FROM machine WHERE machine_id=?",
        [id]
    );
};

// CHECK BY SHED CODE
exports.findByCode = async (machine_code) => {
    const [rows] = await db.execute(
        "SELECT * FROM machine WHERE machine_code=?",
        [machine_code]
    );

    return rows[0];
};

exports.updateStatus = async (id, flag) => {
    await db.execute(
        "UPDATE machine SET flag=? WHERE machine_id=?",
        [flag, id]
    );
};
