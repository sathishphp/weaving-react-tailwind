import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Designation, FormErrors } from "../../interface";
import { DesignationAPI } from "../../api/designationApi";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME } from "../../constants";
import Input from "../form/input/InputField";
import { BranchAPI } from "../../api/branchApi";
import SearchableDropdown, { OptionType } from "../form/form-elements/SearchableDropdown";
import { DepartmentAPI } from "../../api/departmentApi";

export default function DesignationForm() {
  const [formData, setFormData] = useState<Designation>({
    branch_id: 0,
    department_id: 0,
    designation_code: "",
    designation_name_eng: "",
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading] = useState<boolean>(false);
  const [options, setOptions] = useState<OptionType[]>([]);
  const [departmentOptions, setDepartmentOptions] = useState<OptionType[]>([]);
  const [selected, setSelected] = useState<OptionType | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<OptionType | null>(null);
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadDesignationListById();
  }, [id]);

  useEffect(() => {
    loadBranchList();
    loadDepartmentList();
  }, []);

  const loadDesignationListById = async () => {
    try {
      if (id && parseInt(id) > 0) {
        const response = await DesignationAPI.getOne(parseInt(id));
        if (
          response.data &&
          Array.isArray(response.data) &&
          response.data.length > 0
        ) {
          setSelected({
            label: response.data[0].branch,
            value: response.data[0].branch_id,
          });
          setSelectedDepartment({
            label: response.data[0].department,
            value: response.data[0].id,
          });
          setFormData(response.data[0]);
        }
      }
    } catch (error: any) {
      notifyError(
        "Error loading designation data: " + (error?.message || "Unknown error"),
        { duration: 4000, position: "top-right" },
      );
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    e.preventDefault();
    setFormData({ ...formData, [e.target.name]: e.target.value });
    validate();
  };

  const validate = (): boolean => {
    let tempErrors: FormErrors = {};
    if (!formData.branch_id)
      tempErrors.branch_id = "Branch cannot be blank.";
    if (!formData.department_id)
      tempErrors.department_id = "Department cannot be blank.";
    if (!formData.designation_code)
      tempErrors.designation_code = "Designation Code cannot be blank.";
    if (!formData.designation_name_eng)
      tempErrors.designation_name_eng = "Designation Name cannot be blank.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        formData.designation_id = parseInt(id);
        await DesignationAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Designation updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/designation/list");
          })
          .catch(() => {
            notifyError("Error updating designation.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await DesignationAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/designation/list");
            }
          })
          .catch(() => {
            notifyError("Error saving designation.", {
              duration: 4000,
              position: "top-right",
            });
          });
      }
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

  const handleSelect = (option: any) => {
    setFormData({ ...formData, branch_id: option.value });
    setSelected(option);
    validate();
  };

  const handleDepartmentSelect = (option: any) => {
    setFormData({ ...formData, department_id: option.value });
    setSelectedDepartment(option);
    validate();
  };

  return (
    <>
      <PageMeta title={APPLICATION_NAME} description={APPLICATION_NAME} />
      <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
        {id && parseInt(id) > 0 ? "Update" : "Add"} Designation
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
                onChange={handleSelect}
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
                onChange={handleDepartmentSelect}
                error={errors.department_id}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select Department --"}
              />
            </div>
            <div>
              <Input
                type="text"
                label="Designation Code"
                required
                value={formData.designation_code}
                onChange={handleChange}
                placeholder="Designation Code"
                name="designation_code"
                error={errors?.designation_code ? true : false}
                hint={errors.designation_code}
              />
            </div>

            {/* Column 2 Designation Name */}
            <div>
              <Input
                label="Designation Name (English)"
                type="text"
                required
                value={formData.designation_name_eng}
                onChange={handleChange}
                placeholder="Designation Name"
                name="designation_name_eng"
                error={errors?.designation_name_eng ? true : false}
                hint={errors.designation_name_eng}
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
              to={"/designation/list"}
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
