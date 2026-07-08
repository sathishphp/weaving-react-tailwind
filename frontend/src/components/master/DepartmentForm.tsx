import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Department, FormErrors } from "../../interface";
import { DepartmentAPI } from "../../api/departmentApi";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME } from "../../constants";
import Input from "../form/input/InputField";

export default function DepartmentForm() {
  const [formData, setFormData] = useState<Department>({
    department_code: "",
    department_name_eng: "",
    department_name_lang: ""
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadDepartmentListById();
  }, [id]);

  const loadDepartmentListById = async () => {
    try {
      if (id && parseInt(id) > 0) {
        const response = await DepartmentAPI.getOne(parseInt(id));
        if (
          response.data &&
          Array.isArray(response.data) &&
          response.data.length > 0
        ) {
          setFormData(response.data[0]);
        }
      }
    } catch (error: any) {
      notifyError(
        "Error loading department data: " + (error?.message || "Unknown error"),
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
    if (!formData.department_code)
      tempErrors.department_code = "Department Code cannot be blank.";
    if (!formData.department_name_eng)
      tempErrors.department_name_eng = "Department Name cannot be blank.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        formData.department_id = parseInt(id);
        await DepartmentAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Department updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/department/list");
          })
          .catch(() => {
            notifyError("Error updating department.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await DepartmentAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/department/list");
            }
          })
          .catch(() => {
            notifyError("Error saving department.", {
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
        {id && parseInt(id) > 0 ? "Update" : "Add"} Department
      </h3>
      <div className="flex items-center justify-center">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-lg w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Column 1 */}
            <div>
              <Input
                type="text"
                label="Department Code"
                required
                value={formData.department_code}
                onChange={handleChange}
                placeholder="Department Code"
                name="department_code"
                error={errors?.department_code ? true : false}
                hint={errors.department_code}
              />
            </div>

            {/* Column 2 Department Name */}
            <div>
              <Input
                label="Department Name (English)"
                type="text"
                required
                value={formData.department_name_eng}
                onChange={handleChange}
                placeholder="Department Name"
                name="department_name_eng"
                error={errors?.department_name_eng ? true : false}
                hint={errors.department_name_eng}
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
              to={"/department/list"}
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
