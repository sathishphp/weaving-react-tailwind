import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { FormErrors, WeftCount } from "../../interface";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME } from "../../constants";
import Input from "../form/input/InputField";
import { WeftCountAPI } from "../../api/weftCountApi";

export default function WeftCountForm() {
  const [formData, setFormData] = useState<WeftCount>({
    weft_count_name: "",
    count_value: "",
    stock_qty: 0,
    consumption_qty: 0,
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadWeftCountListById();
  }, [id]);


  const loadWeftCountListById = async () => {
    try {
      if (id && parseInt(id) > 0) {
        const response = await WeftCountAPI.getOne(parseInt(id));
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
        "Error loading Weft Count data: " + (error?.message || "Unknown error"),
        { duration: 4000, position: "top-right" },
      );
    }
  };


  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    e.preventDefault();
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = (): boolean => {
    let tempErrors: FormErrors = {};
    if (!formData.weft_count_name)
      tempErrors.weft_count_name = "Weft Count Name cannot be blank.";
    if (!formData.count_value)
      tempErrors.count_value = "Actual Count cannot be blank.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        await WeftCountAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Weft Count updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/weft-count/list");
          })
          .catch(() => {
            notifyError("Error saving Weft Count.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await WeftCountAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/weft-count/list");
            }
          })
          .catch(() => {
            notifyError("Error saving Weft Count.", {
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
        {id && parseInt(id) > 0 ? "Update" : "Add"} Weft Count
      </h3>
      <div className="flex items-center justify-center">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-lg w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Input
                type="text"
                label="Count Name"
                required
                value={formData.weft_count_name}
                onChange={handleChange}
                placeholder="Count Name"
                name="weft_count_name"
                error={errors?.weft_count_name ? true : false}
                hint={errors.weft_count_name}
              />
            </div>

            <div>
              <Input
                label="Actual Count"
                type="text"
                required
                value={formData.count_value}
                onChange={handleChange}
                placeholder="Actual Count"
                name="count_value"
                error={errors?.count_value ? true : false}
                hint={errors.count_value}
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
