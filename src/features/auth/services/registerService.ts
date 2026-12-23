
import api from "../../../services/api";
import ENDPOINTS from "../../../services/endpoints";

export interface RegisterRequest {
    fullName: string;
    username: string;
    email: string;
    password: string;
}

const register = async (data: RegisterRequest) => {
    const response = await api.post(
        ENDPOINTS.auth.register,
        data
    );

    return response.data;
};

const registerService = {
    register,
};

export default registerService;
