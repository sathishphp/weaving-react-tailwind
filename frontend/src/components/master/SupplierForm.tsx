import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { FormErrors, Supplier } from "../../interface";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME } from "../../constants";
import Input from "../form/input/InputField";
import SearchableDropdown, { OptionType } from "../form/form-elements/SearchableDropdown";
import { BranchAPI } from "../../api/branchApi";
import { DepartmentAPI } from "../../api/departmentApi";
import { SupplierAPI } from "../../api/supplierApi";
import Checkbox from "../form/input/Checkbox";

export default function SupplierForm() {
  const [formData, setFormData] = useState<Supplier>({
    supplier_code: "",
    supplier_name_eng: "",
    warp_supplier: 0,
    weft_supplier: 0,
    sizing_supplier: 0,
    branch_id: "",
    department_id: "",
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
    loadSupplierListById();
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

  const loadSupplierListById = async () => {
    try {
      if (id && parseInt(id) > 0) {
        const response = await SupplierAPI.getOne(parseInt(id));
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
        "Error loading supplier data: " + (error?.message || "Unknown error"),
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
    if (!formData.supplier_code)
      tempErrors.supplier_code = "Supplier Code cannot be blank.";
    if (!formData.supplier_name_eng)
      tempErrors.supplier_name_eng = "Supplier Name cannot be blank.";
    if (!formData.warp_supplier && !formData.weft_supplier && !formData.sizing_supplier)
      tempErrors.warp_supplier = "Please select atleast one supplier";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        await SupplierAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Supplier updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/supplier/list");
          })
          .catch(() => {
            notifyError("Error saving supplier.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await SupplierAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/supplier/list");
            }
          })
          .catch(() => {
            notifyError("Error saving supplier.", {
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
        {id && parseInt(id) > 0 ? "Update" : "Add"} Supplier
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
                label="Supplier Code"
                required
                value={formData.supplier_code}
                onChange={handleChange}
                placeholder="Supplier Code"
                name="supplier_code"
                error={errors?.supplier_code ? true : false}
                hint={errors.supplier_code}
              />
            </div>

            <div>
              <Input
                label="Supplier Name"
                type="text"
                required
                value={formData.supplier_name_eng}
                onChange={handleChange}
                placeholder="Supplier Name"
                name="supplier_name_eng"
                error={errors?.supplier_name_eng ? true : false}
                hint={errors.supplier_name_eng}
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <Checkbox checked={formData.warp_supplier == 1 ? true : false} onChange={(flag) => setFormData({ ...formData, warp_supplier: flag ? 1 : 0 })} />
                <span className="block text-sm font-medium text-gray-700 dark:text-gray-400">
                  Warp Supplier
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={formData.weft_supplier == 1 ? true : false}
                  onChange={(flag) => setFormData({ ...formData, weft_supplier: flag ? 1 : 0 })}
                  label="Weft Supplier"
                />
              </div>
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={formData.sizing_supplier == 1 ? true : false}
                  onChange={(flag) => setFormData({ ...formData, sizing_supplier: flag ? 1 : 0 })}
                  label="Sizing Supplier"
                />
              </div>
            </div>
          </div>
          {errors.warp_supplier && (
            <span className="text-red-500 text-sm">{errors.warp_supplier}</span>
          )}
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
