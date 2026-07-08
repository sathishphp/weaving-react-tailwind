import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { FormErrors, Shed } from "../../interface";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME } from "../../constants";
import Input from "../form/input/InputField";
import { ShedAPI } from "../../api/shedApi";
import SearchableDropdown, { OptionType } from "../form/form-elements/SearchableDropdown";
import { BranchAPI } from "../../api/branchApi";

export default function ShedForm() {
  const [formData, setFormData] = useState<Shed>({
    shed_code: "",
    shed_name_eng: "",
    branch_id: "",
  });
  const [loading] = useState<boolean>(false);
  const [options, setOptions] = useState<OptionType[]>([]);
  const [selected, setSelected] = useState<OptionType | null>(null);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadShedListById();
  }, [id]);

  useEffect(() => {
    loadBranchList();
  }, []);

  const loadShedListById = async () => {
    try {
      if (id && parseInt(id) > 0) {
        const response = await ShedAPI.getOne(parseInt(id));
        if (
          response.data &&
          Array.isArray(response.data) &&
          response.data.length > 0
        ) {
          setSelected({
            label: response.data[0].branch_name,
            value: response.data[0].branch_id,
          });
          setFormData(response.data[0]);
        }
      }
    } catch (error: any) {
      notifyError(
        "Error loading shed data: " + (error?.message || "Unknown error"),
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

  const handleSelect = (option: any) => {
    setFormData({ ...formData, branch_id: option.value });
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
    if (!formData.branch_id) tempErrors.branch_id = "Branch cannot be blank.";
    if (!formData.shed_code)
      tempErrors.shed_code = "Shed Code cannot be blank.";
    if (!formData.shed_name_eng)
      tempErrors.shed_name_eng = "Shed Name cannot be blank.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        await ShedAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Shed updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/shed/list");
          })
          .catch(() => {
            notifyError("Error saving shed.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await ShedAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/shed/list");
            }
          })
          .catch(() => {
            notifyError("Error saving shed.", {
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
        {id && parseInt(id) > 0 ? "Update" : "Add"} Shed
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
            <div>
              <Input
                type="text"
                label="Shed Code"
                required
                value={formData.shed_code}
                onChange={handleChange}
                placeholder="Shed Code"
                name="shed_code"
                error={errors?.shed_code ? true : false}
                hint={errors.shed_code}
              />
            </div>

            {/* Column 2 Shed Name */}
            <div>
              <Input
                label="Shed Name (English)"
                type="text"
                required
                value={formData.shed_name_eng}
                onChange={handleChange}
                placeholder="Shed Name"
                name="shed_name_eng"
                error={errors?.shed_name_eng ? true : false}
                hint={errors.shed_name_eng}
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
              to={"/shed/list"}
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
