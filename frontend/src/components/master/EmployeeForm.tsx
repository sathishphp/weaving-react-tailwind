import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { FormErrors } from "../../interface";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME, USER_LEVEL_LIST } from "../../constants";
import Input from "../form/input/InputField";
import SearchableDropdown, { OptionType } from "../form/form-elements/SearchableDropdown";
import { BranchAPI } from "../../api/branchApi";
import { Employee } from "../../interface";
import { EmployeeAPI } from "../../api/employeeApi";
import { DepartmentAPI } from "../../api/departmentApi";
import { DesignationAPI } from "../../api/designationApi";

export default function EmployeeForm() {
  const [formData, setFormData] = useState<Employee>({
    employee_code: "",
    employee_name_eng: "",
    department_id: "",
    branch_id: "",
    designation_id: "",
    salary: "0.0",
    password: "",
    confirm_password: "",
    user_level: "",
  });
  const [loading] = useState<boolean>(false);
  const [options, setOptions] = useState<OptionType[]>([]);
  const [selected, setSelected] = useState<OptionType | null>(null);
  const [departmentOptions, setDepartmentOptions] = useState<OptionType[]>([]);
  const [departmentSelected, setDepartmentSelected] = useState<OptionType | null>(null);
  const [designationOptions, setDesignationOptions] = useState<OptionType[]>([]);
  const [designationSelected, setDesignationSelected] = useState<OptionType | null>(null);
  //const [userLevelOptions, setUserLevelOptions] = useState<OptionType[]>(USER_LEVEL_LIST);
  const [userLevelSelected, setUserLevelSelected] = useState<OptionType | null>(null);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadEmployeeListById();
  }, [id]);

  useEffect(() => {
    loadBranchList();
    loadDepartmentList();
    loadDesignationList();
  }, []);

  const loadDesignationList = async () => {
    try {
      const response = await DesignationAPI.getAll();
      if (
        response.data &&
        Array.isArray(response.data) &&
        response.data.length > 0
      ) {
        const formatted: OptionType[] = response.data.map((item: any) => ({
          label: item.designation_name_eng,
          value: item.id,
        }));
        setDesignationOptions(formatted);
      }
    } catch (error: any) {
      notifyError("Error loading designation data: " + (error?.message || "Unknown error"), {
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

  const loadEmployeeListById = async () => {
    try {
      if (id && parseInt(id) > 0) {
        const response = await EmployeeAPI.getOne(parseInt(id));
        if (
          response.data &&
          Array.isArray(response.data) &&
          response.data.length > 0
        ) {
          setSelected({
            label: response.data[0].branch_name,
            value: response.data[0].branch_id,
          });
          setDepartmentSelected({
            label: response.data[0].department_name,
            value: response.data[0].department_id,
          });
          setDesignationSelected({
            label: response.data[0].designation,
            value: response.data[0].designation_id,
          });
          const userLevelOption = USER_LEVEL_LIST.find(
            (option) => option.value === response.data[0].user_level
          );
          setUserLevelSelected(userLevelOption || null);
          setFormData(response.data[0]);
        }
      }
    } catch (error: any) {
      notifyError(
        "Error loading employee data: " + (error?.message || "Unknown error"),
        { duration: 4000, position: "top-right" },
      );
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
        setOptions(formatted);
      }
    } catch (error: any) {
      notifyError("Error loading branch data: " + (error?.message || "Unknown error"), {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const handleDesignationSelect = (option: any) => {
    setFormData({ ...formData, designation_id: option.value });
    setDesignationSelected(option);
    validate();
  };

  const handleUserLevelSelect = (option: any) => {
    if (option.value === 1) {
      formData.password = "";
      formData.confirm_password = "";
    }
    setFormData({ ...formData, user_level: option.value });
    setUserLevelSelected(option);
    //validate();
  };

  const handleBranchSelect = (option: any) => {
    setFormData({ ...formData, branch_id: option.value });
    setSelected(option);
    validate();
  };

  const handleDepartmentSelect = (option: any) => {
    setFormData({ ...formData, department_id: option.value });
    setDepartmentSelected(option);
    validate();
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    e.preventDefault();
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = (): boolean => {
    let tempErrors: FormErrors = {};
    if (!formData.branch_id) tempErrors.branch_id = "Branch cannot be blank.";
    if (!formData.department_id) tempErrors.department_id = "Department cannot be blank.";
    if (!formData.employee_code)
      tempErrors.employee_code = "Employee Code cannot be blank.";
    if (formData.employee_code && formData.employee_code.length > 5)
      tempErrors.employee_code = "Employee Code cannot be greater than 5 digits.";
    if (!formData.employee_name_eng)
      tempErrors.employee_name_eng = "Employee Name cannot be blank.";
    if (formData.employee_name_eng && formData.employee_name_eng.length > 30)
      tempErrors.employee_name_eng = "Employee Name cannot be greater than 30 characters.";
    if (!formData.designation_id)
      tempErrors.designation_id = "Designation cannot be blank.";
    if (!formData.user_level)
      tempErrors.user_level = "User Level cannot be blank.";
    if (formData.user_level && formData.user_level != '1') {
      if (!formData.password)
        tempErrors.password = "Password cannot be blank.";
      if (!formData.confirm_password)
        tempErrors.confirm_password = "Confirm Password cannot be blank.";
      if (formData.password && formData.confirm_password)
        if (formData.password != formData.confirm_password)
          tempErrors.confirm_password = "Confirm Password does not match.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        await EmployeeAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Employee updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/employee/list");
          })
          .catch(() => {
            notifyError("Error saving employee.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await EmployeeAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/employee/list");
            }
          })
          .catch((error) => {
            console.log(error);
            notifyError("Error saving employee.", {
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
        {id && parseInt(id) > 0 ? "Update" : "Add"} Employee
      </h3>
      <div className="flex items-center justify-center">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-lg w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Branch */}
            <div>
              <SearchableDropdown
                label="Branch"
                options={options}
                value={selected}
                onChange={handleBranchSelect}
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
                value={departmentSelected}
                onChange={handleDepartmentSelect}
                error={errors.department_id}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select Department --"}
              />
            </div>
            <div>
              <Input
                type="number"
                label="Employee Code"
                required
                value={formData.employee_code}
                onChange={handleChange}
                placeholder="Employee Code"
                name="employee_code"
                error={errors?.employee_code ? true : false}
                hint={errors.employee_code}
              />
            </div>

            <div>
              <Input
                label="Employee Name"
                type="text"
                required
                value={formData.employee_name_eng}
                onChange={handleChange}
                placeholder="Employee Name"
                name="employee_name_eng"
                error={errors?.employee_name_eng ? true : false}
                hint={errors.employee_name_eng}
              />
            </div>

            <div>
              <SearchableDropdown
                label="Designation"
                options={designationOptions}
                value={designationSelected}
                onChange={handleDesignationSelect}
                error={errors.designation_id}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select Designation --"}
              />
            </div>
            <div>
              <SearchableDropdown
                label="User Level"
                options={USER_LEVEL_LIST}
                value={userLevelSelected}
                onChange={handleUserLevelSelect}
                error={errors.user_level}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select User Level --"}
              />
            </div>
            {userLevelSelected?.value && userLevelSelected?.value != '1' && (
              <>
                <div>
                  <Input
                    label="Password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    name="password"
                    error={errors?.password ? true : false}
                    hint={errors.password}
                  />
                </div>
                <div>
                  <Input
                    label="Confirm Password"
                    type="password"
                    required
                    value={formData.confirm_password}
                    onChange={handleChange}
                    placeholder="Confirm Password"
                    name="confirm_password"
                    error={errors?.confirm_password ? true : false}
                    hint={errors.confirm_password}
                  />
                </div>
              </>
            )}

            <div>
              <Input
                label="Salary"
                type="text"
                required
                value={formData.salary}
                onChange={handleChange}
                placeholder="Salary"
                name="salary"
                error={errors?.salary ? true : false}
                hint={errors.salary}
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
              to={"/employee/list"}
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
