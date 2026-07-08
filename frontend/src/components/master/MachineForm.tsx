import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { FormErrors, Machine } from "../../interface";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME } from "../../constants";
import Input from "../form/input/InputField";
import SearchableDropdown, { OptionType } from "../form/form-elements/SearchableDropdown";
import { MachineBrandAPI } from "../../api/machineBrandApi";
import { DepartmentAPI } from "../../api/departmentApi";
import { MachineAPI } from "../../api/machineApi";
import { BranchAPI } from "../../api/branchApi";
import { ShedAPI } from "../../api/shedApi";

export default function MachineForm() {
  const [formData, setFormData] = useState<Machine>({
    branch_id: null,
    department_id: null,
    shed_id: null,
    machine_brand_id: null,
    no_of_machines: 1,
    prefix: "",
    suffix: "",
    machine_number: "",
    machine_description: "",
    device_id: "",
    tranceiver: 0,
    division_factor: 1,
    multiplication_factor: 1,
    par_type: "",
    pfac: 1,
    mc_status: "",
    last_scan_time: "",
    scode: "",
    begin_time: "",
    dur: 1,
    mcode: "",
    run_suppression_value: 100,
    std_rpm: 250,
    rolldoff_value: 1,
    rpm: 1,
    eff: 1,
    exp_picks: 1,
    exp_mtr: 1,
    warp_hr: "",
    weft_hr: "",
    warps: "",
    wefts: "",
    ppi: "",
    no_width: "",
    roll_no: "",
    scoreboard: "",
    flag: 1,
    sdate: "",
    shift: "",
    opmin: "",
    stdppm: "",
    sa: "",
    scan_flag: "",
    tgt_rpm: ""
  });
  const [loading] = useState<boolean>(false);
  const [branchOptions, setBranchOptions] = useState<OptionType[]>([]);
  const [selectedBranch, setSelectedBranch] = useState<OptionType | null>(null);
  const [departmentOptions, setDepartmentOptions] = useState<OptionType[]>([]);
  const [selectedDepartment, setSelectedDepartment] = useState<OptionType | null>(null);
  const [shedOptions, setShedOptions] = useState<OptionType[]>([]);
  const [selectedShed, setSelectedShed] = useState<OptionType | null>(null);
  const [machineBrandOptions, setMachineBrandOptions] = useState<OptionType[]>([]);
  const [dcuOptions, setDcuOptions] = useState<OptionType[]>([]);
  const [parameterOptions, setParameterOptions] = useState<OptionType[]>([]);
  const [selectedMachineBrand, setSelectedMachineBrand] = useState<OptionType | null>(null);
  const [selectedDcu, setSelectedDcu] = useState<OptionType | null>(null);
  const [selectedParameter, setSelectedParameter] = useState<OptionType | null>(null);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadMachineListById();
  }, [id]);

  useEffect(() => {
    loadBranchList();
    loadDepartmentList();
    loadShedList();
    loadMachineBrandList();
    loadDcuList();
    loadParameterList();
  }, []);

  const loadDcuList = () => {
    setDcuOptions([
      { label: "1", value: 1 },
      { label: "2", value: 2 },
      { label: "3", value: 3 },
      { label: "4", value: 4 },
      { label: "5", value: 5 },
    ])
  };

  const loadParameterList = () => {
    setParameterOptions([
      { label: "1", value: 1 },
      { label: "2", value: 2 },
      { label: "3", value: 3 },
      { label: "4", value: 4 },
      { label: "5", value: 5 },
    ])
  }
  const loadMachineListById = async () => {
    try {
      if (id && parseInt(id) > 0) {
        const response = await MachineAPI.getOne(parseInt(id));
        if (
          response.data &&
          Array.isArray(response.data) &&
          response.data.length > 0
        ) {
          setSelectedDepartment({
            label: response.data[0].department_name,
            value: response.data[0].department_id,
          });
          setSelectedBranch({
            label: response.data[0].branch_name,
            value: response.data[0].branch_id,
          });
          setSelectedShed({
            label: response.data[0].shed_name,
            value: response.data[0].shed_id,
          });
          setSelectedMachineBrand({
            label: response.data[0].machine_brand_name,
            value: response.data[0].machine_brand_id,
          });
          setFormData(response.data[0]);
        }
      }
    } catch (error: any) {
      notifyError(
        "Error loading machine data: " + (error?.message || "Unknown error"),
        { duration: 4000, position: "top-right" },
      );
    }
  };

  const loadMachineBrandList = async () => {
    try {
      const response = await MachineBrandAPI.getAll();
      if (
        response.data &&
        Array.isArray(response.data) &&
        response.data.length > 0
      ) {
        const formatted: OptionType[] = response.data.map((item: any) => ({
          label: item.machine_brand_name_eng,
          value: item.id,
        }));
        setMachineBrandOptions(formatted);
      }
    } catch (error: any) {
      notifyError("Error loading machine brand data: " + (error?.message || "Unknown error"), {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const loadShedList = async () => {
    try {
      const response = await ShedAPI.getAll();
      if (
        response.data &&
        Array.isArray(response.data) &&
        response.data.length > 0
      ) {
        const formatted: OptionType[] = response.data.map((item: any) => ({
          label: item.shed_name_eng,
          value: item.id,
        }));
        setShedOptions(formatted);
      }
    } catch (error: any) {
      notifyError("Error loading shed data: " + (error?.message || "Unknown error"), {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const loadBranchList = async () => {
    try {
      const response = await BranchAPI.getAll();
      if (
        response.data &&
        Array.isArray(response.data) &&
        response.data.length > 0
      ) {
        const formatted: OptionType[] = response.data.map((item: any) => ({
          label: item.branch_name_eng,
          value: item.branch_id,
        }));
        setBranchOptions(formatted);
      }
    } catch (error: any) {
      notifyError("Error loading branch data: " + (error?.message || "Unknown error"), {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const loadDepartmentList = async () => {
    try {
      const response = await DepartmentAPI.getAll();
      if (
        response.data &&
        Array.isArray(response.data) &&
        response.data.length > 0
      ) {
        const formatted: OptionType[] = response.data.map((item: any) => ({
          label: item.department_name_eng,
          value: item.id,
        }));
        setDepartmentOptions(formatted);
      }
    } catch (error: any) {
      notifyError("Error loading department data: " + (error?.message || "Unknown error"), {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const handleSelectDepartment = (option: any) => {
    setFormData({ ...formData, department_id: option.value });
    setSelectedDepartment(option);
    validate();
  };
  const handleSelectBranch = (option: any) => {
    setFormData({ ...formData, branch_id: option.value });
    setSelectedBranch(option);
    validate();
  };
  const handleSelectShed = (option: any) => {
    setFormData({ ...formData, shed_id: option.value });
    setSelectedShed(option);
    validate();
  };
  const handleSelectMachineBrand = (option: any) => {
    setFormData({ ...formData, machine_brand_id: option.value });
    setSelectedMachineBrand(option);
    validate();
  };

  const handleSelectDcu = (option: any) => {
    setFormData({ ...formData, tranceiver: option.value });
    setSelectedDcu(option);
    validate();
  };

  const handleSelectParameter = (option: any) => {
    setFormData({ ...formData, par_type: option.value });
    setSelectedParameter(option);
    validate();
  };
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    e.preventDefault();
    if (e.target.name === "prefix") {
      const machineDescription = `${e.target.value}${formData.machine_number}${formData.suffix}`;
      setFormData({ ...formData, [e.target.name]: e.target.value, machine_description: machineDescription });
    } else if (e.target.name === "suffix") {
      const machineDescription = `${formData.prefix}${formData.machine_number}${e.target.value}`;
      setFormData({ ...formData, [e.target.name]: e.target.value, machine_description: machineDescription });
    } else if (e.target.name === "machine_number") {
      const machineDescription = `${formData.prefix}${e.target.value}${formData.suffix}`;
      setFormData({ ...formData, [e.target.name]: e.target.value, machine_description: machineDescription });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    validate();
  };

  const validate = (): boolean => {
    let tempErrors: FormErrors = {};
    if (!formData.branch_id) tempErrors.branch_id = "Branch cannot be blank.";
    if (!formData.department_id) tempErrors.department_id = "Department cannot be blank.";
    if (!formData.shed_id) tempErrors.shed_id = "Shed cannot be blank.";
    if (!formData.machine_brand_id) tempErrors.machine_brand_id = "Machine Brand cannot be blank.";
    if (!formData.no_of_machines) tempErrors.no_of_machines = "No. of Machines cannot be blank.";
    if (!formData.prefix) tempErrors.prefix = "Prefix cannot be blank.";
    if (!formData.machine_number) tempErrors.machine_number = "Machine Number cannot be blank.";
    if (!formData.suffix) tempErrors.suffix = "Suffix cannot be blank.";
    if (!formData.machine_description) tempErrors.machine_description = "Machine Description cannot be blank.";
    if (!formData.device_id) tempErrors.device_id = "Device Id cannot be blank.";
    if (!formData.tranceiver) tempErrors.tranceiver = "DCU Pair cannot be blank.";
    if (!formData.multiplication_factor) tempErrors.multiplication_factor = "Multiplication Factor cannot be blank.";
    if (!formData.division_factor) tempErrors.division_factor = "Division Factor cannot be blank.";
    if (!formData.run_suppression_value) tempErrors.run_suppression_value = "Run Suppression Picks cannot be blank.";
    if (!formData.std_rpm) tempErrors.std_rpm = "Std RPM cannot be blank.";
    if (!formData.par_type) tempErrors.par_type = "Parameter Name cannot be blank.";
    if (!formData.rolldoff_value) tempErrors.rolldoff_value = "Rolldoff Metre cannot be blank.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        await MachineAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Machine updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/machine/list");
          })
          .catch(() => {
            notifyError("Error saving machine.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await MachineAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/machine/list");
            }
          })
          .catch(() => {
            notifyError("Error saving machine.", {
              duration: 4000,
              position: "top-right",
            });
          });
      }
    }
  };

  return (
    <>
      <PageMeta title={APPLICATION_NAME} description={APPLICATION_NAME} />
      <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
        {id && parseInt(id) > 0 ? "Update" : "Add"} Machine
      </h3>
      <div className="flex items-center justify-center">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-lg w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <SearchableDropdown
                label="Branch"
                options={branchOptions}
                value={selectedBranch}
                onChange={handleSelectBranch}
                error={errors.branch_id}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select Branch --"}
              />
            </div>
            {/* Department */}
            <div>
              <SearchableDropdown
                label="Department"
                options={departmentOptions}
                value={selectedDepartment}
                onChange={handleSelectDepartment}
                error={errors.department_id}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select Department --"}
              />
            </div>
            {/* Shed */}
            <div>
              <SearchableDropdown
                label="Shed"
                options={shedOptions}
                value={selectedShed}
                onChange={handleSelectShed}
                error={errors.shed_id}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select Shed --"}
              />
            </div>
            {/* Machine Brand */}
            <div>
              <SearchableDropdown
                label="Machine Brand"
                options={machineBrandOptions}
                value={selectedMachineBrand}
                onChange={handleSelectMachineBrand}
                error={errors.machine_brand_id}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select Machine Brand --"}
              />
            </div>
            <div>
              <Input
                label="No. of Machines"
                type="number"
                required
                value={formData.no_of_machines}
                onChange={handleChange}
                placeholder="No. of Machines"
                name="no_of_machines"
                error={errors?.no_of_machines ? true : false}
                hint={errors.no_of_machines}
              />
            </div>
            <div>
              <Input
                label="Prefix"
                type="text"
                required
                value={formData.prefix}
                onChange={handleChange}
                placeholder="Prefix"
                name="prefix"
                error={errors?.prefix ? true : false}
                hint={errors.prefix}
              />
            </div>
            <div>
              <Input
                label="Machine Number"
                type="number"
                required
                value={formData.machine_number}
                onChange={handleChange}
                placeholder="Machine Number"
                name="machine_number"
                error={errors?.machine_number ? true : false}
                hint={errors.machine_number}
              />
            </div>
            <div>
              <Input
                label="Suffix"
                type="text"
                required
                value={formData.suffix}
                onChange={handleChange}
                placeholder="Suffix"
                name="suffix"
                error={errors?.suffix ? true : false}
                hint={errors.suffix}
              />
            </div>

            <div>
              <Input
                label="Machine Description"
                type="text"
                disabled
                required
                value={formData.machine_description}
                onChange={handleChange}
                placeholder="Machine Description"
                name="machine_description"
                error={errors?.machine_description ? true : false}
                hint={errors.machine_description}
              />
            </div>
            <div>
              <Input
                label="Device Id"
                type="text"
                required
                value={formData.device_id}
                onChange={handleChange}
                placeholder="Device Id"
                name="device_id"
                error={errors?.device_id ? true : false}
                hint={errors.device_id}
              />
            </div>
            <div>
              <SearchableDropdown
                label="DCU Pair"
                options={dcuOptions}
                value={selectedDcu}
                onChange={handleSelectDcu}
                error={errors?.tranceiver}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select DCU Pair --"}
              />
            </div>

            <div>
              <Input
                label="Multiplication Factor"
                type="number"
                required
                value={formData.multiplication_factor}
                onChange={handleChange}
                placeholder="Multiplication Factor"
                name="multiplication_factor"
                error={errors?.multiplication_factor ? true : false}
                hint={errors.multiplication_factor}
              />
            </div>

            <div>
              <Input
                label="Division Factor"
                type="number"
                required
                value={formData.division_factor}
                onChange={handleChange}
                placeholder="Division Factor"
                name="division_factor"
                error={errors?.division_factor ? true : false}
                hint={errors.division_factor}
              />
            </div>
            <div>
              <Input
                label="Run Suppression Picks"
                type="number"
                required
                value={formData.run_suppression_value}
                onChange={handleChange}
                placeholder="Run Suppression Picks"
                name="run_suppression_value"
                error={errors?.run_suppression_value ? true : false}
                hint={errors.run_suppression_value}
              />
            </div>

            <div>
              <Input
                label="Std RPM"
                type="number"
                required
                value={formData.std_rpm}
                onChange={handleChange}
                placeholder="Std RPM"
                name="std_rpm"
                error={errors?.std_rpm ? true : false}
                hint={errors.std_rpm}
              />
            </div>
            <div>
              <SearchableDropdown
                label="Parameter Name"
                options={parameterOptions}
                value={formData.par_type}
                onChange={handleSelectParameter}
                error={errors.par_type}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select Parameter Name --"}
              />
            </div>

            <div>
              <Input
                label="Rolldoff Metre"
                type="number"
                required
                value={formData.rolldoff_value}
                onChange={handleChange}
                placeholder="Rolldoff Metre"
                name="rolldoff_value"
                error={errors?.rolldoff_value ? true : false}
                hint={errors.rolldoff_value}
              />
            </div>
          </div>

          <div className="mt-6 text-center gap-6 space-x-3">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
            >
              {id && parseInt(id) > 0 ? "Update" : "Save"}
            </button>
            <Link
              to={"/machine/list"}
              className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </>
  );
}
