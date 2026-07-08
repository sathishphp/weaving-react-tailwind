import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Design, FormErrors } from "../../interface";
import { notifyError, notifySuccess } from "../common/AppToaster";
import PageMeta from "../common/PageMeta";
import { APPLICATION_NAME, NO_OF_WIDTH_LIST, SHADES_LIST } from "../../constants";
import Input from "../form/input/InputField";
import SearchableDropdown, { OptionType } from "../form/form-elements/SearchableDropdown";
import { BranchAPI } from "../../api/branchApi";
import { DesignAPI } from "../../api/designApi";
import { DepartmentAPI } from "../../api/departmentApi";
import { WeftCountAPI } from "../../api/weftCountApi";

export default function DesignForm() {
  const [formData, setFormData] = useState<Design>({
    design_id: 0,
    branch_id: 0,
    department_id: 0,
    design_name_eng: "",
    description: "",
    shade: "",
    picks_inch: 0,
    cpicks_inch: 0,
    ends_inch: 0,
    total_ends: 0,
    reed_space: 0,
    reed_count: 0,
    gsm: 0,
    warp_count: "40",
    weft_count: "",
    color: "",
    flag: 0,
    warp_shrinkage: 0,
    weft_shrinkage: 0,
    no_of_fabric: 1
  });
  const [loading] = useState<boolean>(false);
  const [options, setOptions] = useState<OptionType[]>([]);
  const [selected, setSelected] = useState<OptionType | null>(null);
  const [departmentOptions, setDepartmentOptions] = useState<OptionType[]>([]);
  const [departmentSelected, setDepartmentSelected] = useState<OptionType | null>(null);
  const [shadeOptions, setShadeOptions] = useState<OptionType[]>(SHADES_LIST);
  const [shadeSelected, setShadeSelected] = useState<OptionType | null>(null);
  const [weftCountItems, setWeftCountItems] = useState<OptionType[]>([]);
  const [weftCountSelected, setWeftCountSelected] = useState<OptionType | null>(null);
  const [noOfWidthSelected, setNoOfWidthSelected] = useState<OptionType | null>({
    value: 1,
    label: "1",
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const { id } = useParams<{ id?: string }>();

  useEffect(() => {
    loadDesignListById();
  }, [id]);

  useEffect(() => {
    loadBranchList();
    loadDepartmentList();
    loadWeftCountList();
  }, []);

  const loadWeftCountList = async () => {
    try {
      const response = await WeftCountAPI.getAll();
      const formatted: OptionType[] = response.data.map((item: any) => ({
        label: item.weft_count_name,
        value: item.id,
      }));
      setWeftCountItems(formatted);
      setWeftCountSelected(formatted[0]);
    } catch (error: any) {
      notifyError("Error loading weft count list: " + error.message, {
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
        setDepartmentSelected(formatted[0]);
      }
    } catch (error: any) {
      notifyError("Error loading department data: " + (error?.message || "Unknown error"), {
        duration: 4000,
        position: "top-right",
      });
    }
  };

  const loadDesignListById = async () => {
    try {
      if (id && parseInt(id) > 0) {
        const response = await DesignAPI.getOne(parseInt(id));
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
        "Error loading design data: " + (error?.message || "Unknown error"),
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
          value: item.id,
        }));
        setOptions(formatted);
        setSelected(formatted[0]);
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

  const handleShadeSelect = (option: any) => {
    setFormData({ ...formData, shade: option.value });
    setShadeSelected(option);
    validate();
  };

  const handleWeftCountSelect = (option: any) => {
    setFormData({ ...formData, weft_count: option.value });
    setWeftCountSelected(option);
    validate();
  };

  const handleNoOfWidthSelect = (option: any) => {
    setFormData({ ...formData, no_of_fabric: option.value });
    setNoOfWidthSelected(option);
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
    if (!formData.design_name_eng) tempErrors.design_name_eng = "Design Name cannot be blank.";
    if (!formData.description) tempErrors.description = "Description cannot be blank.";
    if (!formData.shade) tempErrors.shade = "Shade cannot be blank.";
    if (!formData.warp_count) tempErrors.warp_count = "Warp Count cannot be blank.";
    if (!formData.weft_count) tempErrors.weft_count = "Weft Count cannot be blank.";
    if (!formData.color)
      tempErrors.color = "Color cannot be blank.";
    if (!formData.no_of_fabric) tempErrors.no_of_fabric = "No.of Width cannot be blank.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      if (id && parseInt(id) > 0) {
        await DesignAPI.update(parseInt(id), formData)
          .then((response) => {
            notifySuccess(
              response.data?.message || "Design updated successfully",
              { duration: 4000, position: "top-right" },
            );
            navigate("/design/list");
          })
          .catch(() => {
            notifyError("Error saving design.", {
              duration: 4000,
              position: "top-right",
            });
          });
      } else {
        await DesignAPI.create(formData)
          .then((response) => {
            if (response.data.insertId > 0) {
              notifySuccess(response.data.message, {
                duration: 4000,
                position: "top-right",
              });
              navigate("/design/list");
            }
          })
          .catch(() => {
            notifyError("Error saving design.", {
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
        {id && parseInt(id) > 0 ? "Update" : "Add"} Style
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
                label="Style"
                required
                value={formData.design_name_eng}
                onChange={handleChange}
                placeholder="Style"
                name="design_name_eng"
                error={errors?.design_name_eng ? true : false}
                hint={errors.design_name_eng}
              />
            </div>

            <div>
              <Input
                label="Description"
                type="text"
                required
                value={formData.description}
                onChange={handleChange}
                placeholder="Description"
                name="description"
                error={errors?.description ? true : false}
                hint={errors.description}
              />
            </div>

            <div>
              <SearchableDropdown
                hasSearch={false}
                label="Shade"
                options={shadeOptions}
                value={shadeSelected}
                onChange={handleShadeSelect}
                error={errors.shade}
                required={true}
              />
            </div>
            <div>
              <Input
                label="Picks/Inch"
                type="text"
                required
                value={formData.picks_inch}
                onChange={handleChange}
                placeholder="Picks/Inch"
                name="picks_inch"
                error={errors?.picks_inch ? true : false}
                hint={errors.picks_inch}
              />
            </div>

            <div>
              <Input
                label="Ends/Inch"
                type="text"
                required
                value={formData.ends_inch}
                onChange={handleChange}
                placeholder="Ends/Inch"
                name="ends_inch"
                error={errors?.ends_inch ? true : false}
                hint={errors.ends_inch}
              />
            </div>
            <div>
              <Input
                label="Total Ends"
                type="text"
                required
                value={formData.total_ends}
                onChange={handleChange}
                placeholder="Total Ends"
                name="total_ends"
                error={errors?.total_ends ? true : false}
                hint={errors.total_ends}
              />
            </div>

            <div>
              <Input
                label="Reeds Space"
                type="text"
                required
                value={formData.reed_space}
                onChange={handleChange}
                placeholder="Reeds Space"
                name="reed_space"
                error={errors?.reed_space ? true : false}
                hint={errors.reed_space}
              />
            </div>
            <div>
              <Input
                label="Reed Count"
                type="text"
                required
                value={formData.reed_count}
                onChange={handleChange}
                placeholder="Reed Count"
                name="reed_count"
                error={errors?.reed_count ? true : false}
                hint={errors.reed_count}
              />
            </div>
            <div>
              <SearchableDropdown
                label="Weft Count"
                options={weftCountItems}
                value={weftCountSelected}
                onChange={handleWeftCountSelect}
                error={errors.weft_count}
                required={true}
                placeholder={loading ? "Loading..." : "-- Select Weft Count --"}
              />
            </div>
            <div>
              <Input
                label="Warp Count"
                type="text"
                required
                value={formData.warp_count}
                onChange={handleChange}
                placeholder="Warp Count"
                name="warp_count"
                error={errors?.warp_count ? true : false}
                hint={errors.warp_count}
              />
            </div>

            <div>
              <SearchableDropdown
                label="No.of Width"
                options={NO_OF_WIDTH_LIST}
                value={noOfWidthSelected}
                onChange={handleNoOfWidthSelect}
                error={errors.no_of_fabric}
                required={true}
                hasSearch={false}
                placeholder={loading ? "Loading..." : "-- Select No.of Width --"}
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
