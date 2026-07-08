export interface AuthContextType {
    auth: {
        accessToken: string | null;
        user?: any;
    };
    isAuthenticated: any;
    loading?: boolean;
    login: ({ employee_code, password }: { employee_code: string, password: string }) => Promise<boolean>;
    logout: () => void;
    getToken: () => string | null;
    user: any;
    date: () => string;
    time: () => string;
    userRole?: 'admin' | 'user';
}

export interface SpinnerContextType {
    show: () => void;
    hide: () => void;
    forceHide: () => void;
    isActive: boolean;
}