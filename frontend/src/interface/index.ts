export interface Company {
    company_id?: number;
    company_code: string;
    company_name_eng: string;
    address: string;
    city: string;
    pin_code: string;
    email: string;
    flag?: number;
}

export interface Branch {
    branch_id?: number;
    branch_code: string;
    branch_name_eng: string;
    address?: string;
    city?: string;
    pin_code?: string;
    email?: string;
    flag?: number;
}

export interface Shed {
    shed_id?: number;
    shed_code: string;
    shed_name_eng: string;
    branch_id: any;
    flag?: number;
}

export interface Department {
    department_id?: number;
    department_code: string;
    department_name_eng: string;
    department_name_lang: string;
    flag?: number;
}

export interface Designation {
    designation_id?: number;
    designation_code: string;
    designation_name_eng: string;
    branch_id: number;
    department_id: number;
    flag?: number;
}

export interface MachineBrand {
    machine_brand_id?: number;
    machine_brand_code: string;
    machine_brand_name_eng: string;
    department_id: any;
    flag?: number;
}

export interface Machine {
    branch_id?: any;
    department_id: any;
    shed_id: any;
    machine_brand_id: any;
    no_of_machines: number;
    prefix: string;
    machine_number: any;
    suffix: string;
    machine_description: string;
    device_id: string;
    tranceiver: any;
    multiplication_factor: number;
    division_factor: number;
    pfac: number;
    mc_status: string;
    last_scan_time: string;
    scode: string;
    begin_time: string;
    dur: number;
    mcode: string;
    run_suppression_value: number;
    std_rpm: number;
    rolldoff_value: number;
    rpm: number;
    eff: number;
    exp_picks: number;
    exp_mtr: number;
    warp_hr: string;
    weft_hr: string;
    warps: string;
    wefts: string;
    ppi: string;
    no_width: string;
    roll_no: string;
    scoreboard: string;
    flag?: number;
    sdate: string;
    shift: string;
    opmin: string;
    stdppm: string;
    sa: string;
    scan_flag: string;
    tgt_rpm: string;
    par_type: any;
}

export interface Employee {
    branch_id?: any;
    department_id?: any;
    designation_id?: any;
    employee_id?: number;
    employee_code: string;
    employee_name_eng: string;
    password?: string;
    confirm_password?: string;
    flag?: number;
    user_level?: string;
    salary: any;
}

export interface Stopcode {
    stop_codes_id?: number;
    stop_code: string;
    stop_description: string;
    stop_description_lang: string;
    color: string;
    department_id: any;
    branch_id: any;
    run_suppression_pick: number;
    is_productive: number;
    flag?: number;
}

export interface Supplier {
    supplier_id?: number;
    supplier_code: string;
    supplier_name_eng: string;
    warp_supplier: number;
    weft_supplier: number;
    sizing_supplier: number;
    branch_id: any;
    department_id: any;
    flag?: number;
}


export interface WeftCount {
    weft_count_id?: number;
    weft_count_name: string;
    count_value: string;
    stock_qty: any;
    consumption_qty: any;
}

export interface Design {
    design_id?: number;
    branch_id?: any;
    department_id?: any;
    design_name_eng: string;
    description: string;
    shade: string;
    warp_count: string;
    weft_count: string;
    picks_inch: number;
    cpicks_inch: number;
    ends_inch: number;
    total_ends: number;
    reed_space: number;
    reed_count: number;
    no_of_fabric: number;
    warp_shrinkage: number;
    weft_shrinkage: number;
    gsm: number;
    color: string;
    flag?: number;
}
// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T = any> {
    data: T;
    message?: string;
    insertId?: number;
    affectedRows?: number;
    changedRows?: number;
    success?: boolean;
}

export interface LoginResponse {
    accessToken: string;
    refreshToken?: string;
    message?: string;
    employee?: Employee;
}

export interface DashboardData {
    [key: string]: any;
}

// ============================================
// Form & Validation Types
// ============================================

export interface FormErrors {
    [key: string]: string | undefined;
}

export interface FormField<T = any> {
    label: string;
    name: keyof T;
    type?: string;
    placeholder?: string;
    required?: boolean;
    validation?: (value: any) => boolean | string;
    errorMessage?: string;
}

// ============================================
// Context Types
// ============================================

export interface AuthContextType {
    auth: {
        accessToken: string | null;
        user?: Employee;
    };
    isAuthenticated: boolean;
    loading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    getToken: () => string | null;
}

export interface ThemeContextType {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

export interface SidebarContextType {
    isExpanded: boolean;
    isMobileOpen: boolean;
    activeItem: string | null;
    toggleSidebar: () => void;
    toggleMobileSidebar: () => void;
    setActiveItem: (item: string) => void;
}

// ============================================
// Hook Types
// ============================================

export interface SpinnerContextType {
    show: () => void;
    hide: () => void;
    forceHide: () => void;
    isActive: boolean;
}

export interface ModalState {
    isOpen: boolean;
    openModal: () => void;
    closeModal: () => void;
    toggleModal: () => void;
}

// ============================================
// UI Component Props Types
// ============================================

export interface Column {
    accessor: string;
    label: string;
}

export interface PageMetaProps {
    title?: string;
    description?: string;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'warning' | 'success';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    disabled?: boolean;
    children: React.ReactNode;
}

export interface InputFieldProps {
    label?: string;
    name: string;
    type?: string;
    placeholder?: string;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    errors?: string;
    required?: boolean;
    className?: string;
    labelClass?: string;
    inputClass?: string;
}

export interface TextAreaFieldProps {
    label?: string;
    name: string;
    placeholder?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    errors?: string;
    rows?: number;
    required?: boolean;
    className?: string;
    labelClass?: string;
    inputClass?: string;
}

export interface SelectProps {
    label?: string;
    name: string;
    options: Array<{ label: string; value: string | number }>;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    errors?: string;
    required?: boolean;
    className?: string;
}

// ============================================
// Toast Notification Types
// ============================================

export type ToastPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastOptions {
    duration?: number;
    position?: ToastPosition;
    render?: (t: any) => React.ReactNode;
}

// ============================================
// Utility Types
// ============================================

export type SortOrder = 'asc' | 'desc';

export interface PaginationMeta {
    total: number;
    page: number;
    limit: number;
    pages: number;
}

export interface ListResponse<T> {
    data: T[];
    meta?: PaginationMeta;
    message?: string;
}

// ============================================
// Common Route Types
// ============================================

export interface RouteParams {
    id?: string;
    companyId?: string;
    branchId?: string;
    shedId?: string;
}
