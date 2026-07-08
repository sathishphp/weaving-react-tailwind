import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { FormErrors } from "../../interface";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME } from "../../constants";
import Input from "../form/input/InputField";
import SearchableDropdown, { OptionType } from "../form/form-elements/SearchableDropdown";
import { BranchAPI } from "../../api/branchApi";
import { Stopcode } from "../../interface";
import { StopcodeAPI } from "../../api/stopcodeApi";
import { DepartmentAPI } from "../../api/departmentApi";

export default function StopcodeForm() {
  const [formData, setFormData] = useState<Stopcode>({
    stop_code: "",
    stop_description: "",
    stop_description_lang: "",
    color: "",
    department_id: "",
    branch_id: "",
    run_suppression_pick: 0,
    is_productive: 0,
  });
  const [loading] = useState<boolean>(false);
  const [options, setOptions] = useState<OptionType[]>([]);
  const [selected, setSelected] = useState<OptionType | null>(null);
  const [departmentOptions, setDepartmentOptions] = useState<OptionType[]>([]);
  const [departmentSelected, setDepartmentSelected] = useState<OptionType | null>(null);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadStopCodesListById();
  }, [id]);

  useEffect(() => {
    loadBranchList();
    loadDepartmentList();
  }, []);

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

  const loadStopCodesListById = async () => {
    try {
      if (id && parseInt(id) > 0) {
        const response = await StopcodeAPI.getOne(parseInt(id));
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
          setFormData(response.data[0]);
        }
      }
    } catch (error: any) {
      notifyError(
        "Error loading stop code data: " + (error?.message || "Unknown error"),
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
    if (!formData.stop_code)
      tempErrors.stop_code = "Stop Code cannot be blank.";
    if (!formData.stop_description)
      tempErrors.stop_description = "Stop Description cannot be blank.";
    if (!formData.stop_description_lang)
      tempErrors.stop_description_lang = "Abbrevation cannot be blank.";
    if (!formData.color)
      tempErrors.color = "Color cannot be blank.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        await StopcodeAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Stop Code updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/stop-code/list");
          })
          .catch(() => {
            notifyError("Error saving stop code.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await StopcodeAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/stop-code/list");
            }
          })
          .catch(() => {
            notifyError("Error saving stop code.", {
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
        {id && parseInt(id) > 0 ? "Update" : "Add"} Stop Code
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
                type="text"
                label="Stop Code"
                required
                value={formData.stop_code}
                onChange={handleChange}
                placeholder="Stop Code"
                name="stop_code"
                error={errors?.stop_code ? true : false}
                hint={errors.stop_code}
              />
            </div>

            <div>
              <Input
                label="Stop Description"
                type="text"
                required
                value={formData.stop_description}
                onChange={handleChange}
                placeholder="Stop Description"
                name="stop_description"
                error={errors?.stop_description ? true : false}
                hint={errors.stop_description}
              />
            </div>

            <div>
              <Input
                label="Abbrevation"
                type="text"
                required
                value={formData.stop_description_lang}
                onChange={handleChange}
                placeholder="Abbrevation"
                name="stop_description_lang"
                error={errors?.stop_description_lang ? true : false}
                hint={errors.stop_description_lang}
              />
            </div>
            <div>
              <Input
                label="Color"
                type="text"
                required
                value={formData.color}
                onChange={handleChange}
                placeholder="Color"
                name="color"
                error={errors?.color ? true : false}
                hint={errors.color}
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
              to={"/stop-code/list"}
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
