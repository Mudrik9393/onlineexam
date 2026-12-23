
import api from "../../../services/api";
import ENDPOINTS from "../../../services/endpoints";

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    userId: number;
    token: string;
    username: string;
    role: "ADMIN" | "STUDENT";
}

const login = async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>(
        ENDPOINTS.auth.login,
        data
    );

    return response.data;
};

const authService = {
    login,
};

export default authService;
