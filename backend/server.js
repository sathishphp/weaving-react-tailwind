require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const companyRoutes = require("./routes/companyRoutes");
const branchRoutes = require("./routes/branchRoutes");
const shedRoutes = require("./routes/shedRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const designationRoutes = require("./routes/designationRoutes");
const machineBrandRoutes = require("./routes/machineBrandRoutes");
const machineRoutes = require("./routes/machineRoutes");
const stopCodeRoutes = require("./routes/stopCodeRoutes");
const supplierRoutes = require("./routes/supplierRoutes");
const weftCountRoutes = require("./routes/weftCountRoutes");
const designRoutes = require("./routes/designRoutes");
const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/employees", employeeRoutes);
app.use("/api/v1/employee", employeeRoutes);
app.use("/api/v1/company", companyRoutes);
app.use("/api/v1/branch", branchRoutes);
app.use("/api/v1/shed", shedRoutes);
app.use("/api/v1/department", departmentRoutes);
app.use("/api/v1/designation", designationRoutes);
app.use("/api/v1/machine-brand", machineBrandRoutes);
app.use("/api/v1/machine", machineRoutes);
app.use("/api/v1/stop-code", stopCodeRoutes);
app.use("/api/v1/supplier", supplierRoutes);
app.use("/api/v1/weft-count", weftCountRoutes);
app.use("/api/v1/design", designRoutes);

app.get("/", (req, res) => {
    res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is listening on port ${process.env.PORT}`);
});