import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Branch, FormErrors } from "../../interface";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME } from "../../constants";
import TextAreaField from "../form/form-elements/TextAreaField";
import Input from "../form/input/InputField";
import { BranchAPI } from "../../api/branchApi";

export default function BranchForm() {
  const [formData, setFormData] = useState<Branch>({
    branch_code: "",
    branch_name_eng: "",
    address: "",
    city: "",
    pin_code: "",
    email: "",
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadBranchListById();
  }, [id]);

  const loadBranchListById = async () => {
    //show();
    try {
      if (id && parseInt(id) > 0) {
        const response = await BranchAPI.getOne(parseInt(id));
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
        "Error loading branch data: " + (error?.message || "Unknown error"),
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
    if (!formData.branch_code)
      tempErrors.branch_code = "Branch Code cannot be blank.";
    if (!formData.branch_name_eng)
      tempErrors.branch_name_eng = "Branch Name cannot be blank.";
    if (!formData.email) tempErrors.email = "Email cannot be blank.";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      tempErrors.email = "Email is invalid.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        await BranchAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Branch updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/branch/list");
          })
          .catch(() => {
            notifyError("Error saving branch.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await BranchAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/branch/list");
            }
          })
          .catch(() => {
            notifyError("Error saving branch.", {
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
        {id && parseInt(id) > 0 ? "Update" : "Add"} Branch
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
                label="Branch Code"
                required
                value={formData.branch_code}
                onChange={handleChange}
                placeholder="Branch Code"
                name="branch_code"
                error={errors?.branch_code ? true : false}
                hint={errors.branch_code}
              />
            </div>

            {/* Column 2 Branch Name */}
            <div>
              <Input
                label="Branch Name (English)"
                type="text"
                required
                value={formData.branch_name_eng}
                onChange={handleChange}
                placeholder="Branch Name"
                name="branch_name_eng"
                error={errors?.branch_name_eng ? true : false}
                hint={errors.branch_name_eng}
              />
            </div>

            {/* Address */}
            <div>
              <TextAreaField
                label="Address"
                name="address"
                rows="2"
                value={formData.address || ""}
                onChange={handleChange}
                errors={errors?.address}
              />
            </div>

            {/* City */}
            <div>
              <Input
                label="City"
                type="text"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                name="city"
                hint={errors.city}
              />
            </div>
            {/* Pincode */}
            <div>
              <Input
                label="Pincode"
                type="text"
                value={formData.pin_code}
                onChange={handleChange}
                placeholder="Pincode"
                name="pin_code"
                hint={errors.pin_code}
              />
            </div>

            {/* Email */}
            <div>
              <Input
                label="Email"
                type="text"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                name="email"
                error={errors?.email ? true : false}
                hint={errors.email}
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
              to={"/branch/list"}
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
