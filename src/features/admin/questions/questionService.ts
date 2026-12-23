
import api from "../../../services/api";
import ENDPOINTS from "../../../services/endpoints";

export interface QuestionExam {
    id: number;
    examTitle: string;
}

export interface Question {
    id: number;
    questionText: string;
    marks: number;
    exam: QuestionExam;
}

export interface QuestionRequest {
    questionText: string;
    marks: number;
    exam: {
        id: number;
    };
}

const getAllQuestions = async (): Promise<Question[]> => {
    const response = await api.get<Question[]>(
        ENDPOINTS.questions
    );

    return response.data;
};

const getQuestionsByExam = async (
    examId: number
): Promise<Question[]> => {
    const response = await api.get<Question[]>(
        `${ENDPOINTS.questions}/exam/${examId}`
    );

    return response.data;
};

const getQuestionById = async (
    id: number
): Promise<Question> => {
    const response = await api.get<Question>(
        `${ENDPOINTS.questions}/${id}`
    );

    return response.data;
};

const addQuestion = async (
    data: QuestionRequest
): Promise<Question> => {
    const response = await api.post<Question>(
        ENDPOINTS.questions,
        data
    );

    return response.data;
};

const updateQuestion = async (
    id: number,
    data: QuestionRequest
): Promise<Question> => {
    const response = await api.put<Question>(
        `${ENDPOINTS.questions}/${id}`,
        data
    );

    return response.data;
};

const deleteQuestion = async (id: number): Promise<string> => {
    const response = await api.delete<string>(
        `${ENDPOINTS.questions}/${id}`
    );

    return response.data;
};

const questionService = {
    getAllQuestions,
    getQuestionsByExam,
    getQuestionById,
    addQuestion,
    updateQuestion,
    deleteQuestion,
};

export default questionService;
