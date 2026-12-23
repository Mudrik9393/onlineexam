
import api from "../../../services/api";
import ENDPOINTS from "../../../services/endpoints";

export interface OptionQuestion {
    id: number;
    questionText: string;
}

export interface Option {
    id: number;
    optionLabel: string;
    optionText: string;
    correctAnswer: boolean;
    question: OptionQuestion;
}

export interface OptionRequest {
    optionLabel: string;
    optionText: string;
    correctAnswer: boolean;
    question: {
        id: number;
    };
}

const getAllOptions = async (): Promise<Option[]> => {
    const response = await api.get<Option[]>(ENDPOINTS.options);
    return response.data;
};

const getOptionsByQuestion = async (
    questionId: number
): Promise<Option[]> => {
    const response = await api.get<Option[]>(
        `${ENDPOINTS.options}/question/${questionId}`
    );
    return response.data;
};

const getOptionById = async (id: number): Promise<Option> => {
    const response = await api.get<Option>(
        `${ENDPOINTS.options}/${id}`
    );
    return response.data;
};

const addOption = async (data: OptionRequest): Promise<Option> => {
    const response = await api.post<Option>(
        ENDPOINTS.options,
        data
    );
    return response.data;
};

const updateOption = async (
    id: number,
    data: OptionRequest
): Promise<Option> => {
    const response = await api.put<Option>(
        `${ENDPOINTS.options}/${id}`,
        data
    );
    return response.data;
};

const deleteOption = async (id: number): Promise<string> => {
    const response = await api.delete<string>(
        `${ENDPOINTS.options}/${id}`
    );
    return response.data;
};

const optionService = {
    getAllOptions,
    getOptionsByQuestion,
    getOptionById,
    addOption,
    updateOption,
    deleteOption,
};

export default optionService;
