import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Company, FormErrors } from "../../interface";
import { CompanyAPI } from "../../api/companyApi";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME } from "../../constants";
import TextAreaField from "../form/form-elements/TextAreaField";
import Input from "../form/input/InputField";

export default function CompanyForm() {
  const [formData, setFormData] = useState<Company>({
    company_code: "",
    company_name_eng: "",
    address: "",
    city: "",
    pin_code: "",
    email: "",
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadCompanyListById();
  }, [id]);

  const loadCompanyListById = async () => {
    //show();
    try {
      if (id && parseInt(id) > 0) {
        const response = await CompanyAPI.getOne(parseInt(id));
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
        "Error loading company data: " + (error?.message || "Unknown error"),
        { duration: 4000, position: "top-right" },
      );
    } finally {
      //hide();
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
    if (!formData.company_code)
      tempErrors.company_code = "Company Code cannot be blank.";
    if (!formData.company_name_eng)
      tempErrors.company_name_eng = "Company Name cannot be blank.";
    if (!formData.email) tempErrors.email = "Email cannot be blank.";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      tempErrors.email = "Email is invalid.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    //show();

    if (validate()) {
      if (id && parseInt(id) > 0) {
        formData.company_id = parseInt(id);
        await CompanyAPI.update(parseInt(id), formData)
          .then((response) => {
            //hide();
            notifySuccess(
              response.data?.message || "Company updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/company/list");
          })
          .catch(() => {
            //hide();
            notifyError("Error saving company.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await CompanyAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/company/list");
            }
          })
          .catch(() => {
            //hide();
            notifyError("Error saving company.", {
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
        {id && parseInt(id) > 0 ? "Update" : "Add"} Company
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
                label="Company Code"
                required
                value={formData.company_code}
                onChange={handleChange}
                placeholder="Company Code"
                name="company_code"
                error={errors?.company_code ? true : false}
                hint={errors.company_code}
              />
            </div>

            {/* Column 2 Company Name */}
            <div>
              <Input
                label="Company Name (English)"
                type="text"
                required
                value={formData.company_name_eng}
                onChange={handleChange}
                placeholder="Company Name"
                name="company_name_eng"
                error={errors?.company_name_eng ? true : false}
                hint={errors.company_name_eng}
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
              to={"/company/list"}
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
