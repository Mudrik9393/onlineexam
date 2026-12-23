
import api from "../../../services/api";
import ENDPOINTS from "../../../services/endpoints";

export interface ExamSubject {
    id: number;
    subjectName: string;
    description: string;
}

export interface Exam {
    id: number;
    examTitle: string;
    description: string;
    durationMinutes: number;
    startTime: string;
    endTime: string;
    subject: ExamSubject;
}

export interface ExamRequest {
    examTitle: string;
    description: string;
    durationMinutes: number;
    startTime: string;
    endTime: string;
    subject: {
        id: number;
    };
}

const getAllExams = async (): Promise<Exam[]> => {
    const response = await api.get<Exam[]>(ENDPOINTS.exams);
    return response.data;
};

const getExamById = async (id: number): Promise<Exam> => {
    const response = await api.get<Exam>(
        `${ENDPOINTS.exams}/${id}`
    );
    return response.data;
};

const createExam = async (data: ExamRequest): Promise<Exam> => {
    const response = await api.post<Exam>(
        ENDPOINTS.exams,
        data
    );
    return response.data;
};

const updateExam = async (
    id: number,
    data: ExamRequest
): Promise<Exam> => {
    const response = await api.put<Exam>(
        `${ENDPOINTS.exams}/${id}`,
        data
    );
    return response.data;
};

const deleteExam = async (id: number): Promise<string> => {
    const response = await api.delete<string>(
        `${ENDPOINTS.exams}/${id}`
    );
    return response.data;
};

const examService = {
    getAllExams,
    getExamById,
    createExam,
    updateExam,
    deleteExam,
};

export default examService;
