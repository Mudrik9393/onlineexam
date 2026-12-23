
import api from "../../../services/api";
import ENDPOINTS from "../../../services/endpoints";

export interface Subject {
    id: number;
    subjectName: string;
    description: string;
}

export interface SubjectRequest {
    subjectName: string;
    description: string;
}

const getAllSubjects = async (): Promise<Subject[]> => {
    const response = await api.get<Subject[]>(
        ENDPOINTS.subjects
    );

    return response.data;
};

const getSubjectById = async (id: number): Promise<Subject> => {
    const response = await api.get<Subject>(
        `${ENDPOINTS.subjects}/${id}`
    );

    return response.data;
};

const addSubject = async (
    data: SubjectRequest
): Promise<Subject> => {
    const response = await api.post<Subject>(
        ENDPOINTS.subjects,
        data
    );

    return response.data;
};

const updateSubject = async (
    id: number,
    data: SubjectRequest
): Promise<Subject> => {
    const response = await api.put<Subject>(
        `${ENDPOINTS.subjects}/${id}`,
        data
    );

    return response.data;
};

const deleteSubject = async (id: number): Promise<string> => {
    const response = await api.delete<string>(
        `${ENDPOINTS.subjects}/${id}`
    );

    return response.data;
};

const subjectService = {
    getAllSubjects,
    getSubjectById,
    addSubject,
    updateSubject,
    deleteSubject,
};

export default subjectService;
