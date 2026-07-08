import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { FormErrors, MachineBrand } from "../../interface";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME } from "../../constants";
import Input from "../form/input/InputField";
import SearchableDropdown, { OptionType } from "../form/form-elements/SearchableDropdown";
import { MachineBrandAPI } from "../../api/machineBrandApi";
import { DepartmentAPI } from "../../api/departmentApi";

export default function MachineBrandForm() {
  const [formData, setFormData] = useState<MachineBrand>({
    machine_brand_code: "",
    machine_brand_name_eng: "",
    department_id: "",
  });
  const [loading] = useState<boolean>(false);
  const [options, setOptions] = useState<OptionType[]>([]);
  const [selected, setSelected] = useState<OptionType | null>(null);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadMachineBrandListById();
  }, [id]);

  useEffect(() => {
    loadDepartmentList();
  }, []);

  const loadMachineBrandListById = async () => {
    try {
      if (id && parseInt(id) > 0) {
        const response = await MachineBrandAPI.getOne(parseInt(id));
        if (
          response.data &&
          Array.isArray(response.data) &&
          response.data.length > 0
        ) {
          setSelected({
            label: response.data[0].department_name,
            value: response.data[0].department_id,
          });
          setFormData(response.data[0]);
        }
      }
    } catch (error: any) {
      notifyError(
        "Error loading machine brand data: " + (error?.message || "Unknown error"),
        { duration: 4000, position: "top-right" },
      );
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
        setOptions(formatted);
      }
    } catch (error: any) {
      notifyError("Error loading department data: " + (error?.message || "Unknown error"), {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const handleSelect = (option: any) => {
    setFormData({ ...formData, department_id: option.value });
    setSelected(option);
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
    if (!formData.department_id) tempErrors.department_id = "Department cannot be blank.";
    if (!formData.machine_brand_code)
      tempErrors.machine_brand_code = "Machine Brand Code cannot be blank.";
    if (!formData.machine_brand_name_eng)
      tempErrors.machine_brand_name_eng = "Machine Brand Name cannot be blank.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        await MachineBrandAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Machine Brand updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/machine-brand/list");
          })
          .catch(() => {
            notifyError("Error saving machine brand.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await MachineBrandAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/machine-brand/list");
            }
          })
          .catch(() => {
            notifyError("Error saving machine brand.", {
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
        {id && parseInt(id) > 0 ? "Update" : "Add"} Machine Brand
      </h3>
      <div className="flex items-center justify-center">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-lg w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Department */}
            <div>
              <SearchableDropdown
                label="Department"
                options={options}
                value={selected}
                onChange={handleSelect}
                error={errors.department_id}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select Department --"}
              />
            </div>
            <div>
              <Input
                type="text"
                label="Machine Brand Code"
                required
                value={formData.machine_brand_code}
                onChange={handleChange}
                placeholder="Machine Brand Code"
                name="machine_brand_code"
                error={errors?.machine_brand_code ? true : false}
                hint={errors.machine_brand_code}
              />
            </div>

            {/* Column 2 Machine Brand Name */}
            <div>
              <Input
                label="Machine Brand Name (English)"
                type="text"
                required
                value={formData.machine_brand_name_eng}
                onChange={handleChange}
                placeholder="Machine Brand Name"
                name="machine_brand_name_eng"
                error={errors?.machine_brand_name_eng ? true : false}
                hint={errors.machine_brand_name_eng}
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
              to={"/machine-brand/list"}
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
