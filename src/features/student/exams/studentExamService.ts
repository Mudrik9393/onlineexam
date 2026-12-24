
import api from "../../../services/api";

export interface ExamQuestion {
    id: number;
    questionText: string;
    marks: number;
    exam: {
        id: number;
    };
}

export interface ExamOption {
    id: number;
    optionLabel: string;
    optionText: string;
}

export interface SavedAnswer {
    questionId: number;
    optionId: number | null;
}

const getQuestions = async (examId: number): Promise<ExamQuestion[]> => {
    const response = await api.get<ExamQuestion[]>(
        `/questions/exam/${examId}`
    );
    return response.data;
};

const getOptions = async (questionId: number): Promise<ExamOption[]> => {
    const response = await api.get<ExamOption[]>(
        `/options/question/${questionId}`
    );
    return response.data;
};

const getRemainingTime = async (attemptId: number): Promise<number> => {
    const response = await api.get<number>(
        `/exam-attempts/${attemptId}/remaining-time`
    );
    return response.data;
};

const saveAnswer = async (
    attemptId: number,
    questionId: number,
    optionId: number
) => {
    const response = await api.post("/student-answers/save", null, {
        params: {
            attemptId,
            questionId,
            optionId,
        },
    });

    return response.data;
};

const getSavedAnswers = async (
    attemptId: number
): Promise<SavedAnswer[]> => {
    const response = await api.get<SavedAnswer[]>(
        `/student-answers/attempt/${attemptId}`
    );

    return response.data;
};

const submitExam = async (attemptId: number) => {
    const response = await api.post(
        `/exam-attempts/${attemptId}/submit`
    );
    return response.data;
};

const studentExamService = {
    getQuestions,
    getOptions,
    getRemainingTime,
    saveAnswer,
    getSavedAnswers,
    submitExam,
};

export default studentExamService;
