import { useEffect, useState } from "react";

import {
    Box,
    Card,
    CardContent,
    Grid,
    Typography,
    Divider,
    Chip,
    CircularProgress,
    Stack,
} from "@mui/material";

import {
    PeopleAltOutlined,
    MenuBookOutlined,
    AssignmentOutlined,
    QuizOutlined,
    AccessTimeRounded,
} from "@mui/icons-material";

import { useSnackbar } from "notistack";

import api from "../../../services/api";

import subjectService from "../subjects/subjectService";
import type { Subject } from "../subjects/subjectService";

import examService from "../exams/examService";
import type { Exam } from "../exams/examService";

import questionService from "../questions/questionService";
import type { Question } from "../questions/questionService";

interface Student {
    id: number;
    fullName: string;
    username: string;
    email: string;
    role: "ADMIN" | "STUDENT";
    createdAt: string;
}

interface DashboardStatistics {
    students: number;
    subjects: number;
    exams: number;
    questions: number;
}

function formatDate(dateValue: string) {
    if (!dateValue) return "Date not available";
    const date = new Date(dateValue);
    if (isNaN(date.getTime())) return "Date not available";

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function getExamStatus(exam: Exam) {
    const now = new Date();
    const start = new Date(exam.startTime);
    const end = new Date(exam.endTime);

    if (
        !exam.startTime ||
        !exam.endTime ||
        isNaN(start.getTime()) ||
        isNaN(end.getTime())
    ) {
        return "Not scheduled";
    }

    if (now < start) return "Upcoming";
    if (now >= start && now <= end) return "Ongoing";
    return "Ended";
}

function AdminDashboard() {
    const { enqueueSnackbar } = useSnackbar();

    const [statistics, setStatistics] = useState<DashboardStatistics>({
        students: 0,
        subjects: 0,
        exams: 0,
        questions: 0,
    });

    const [recentExams, setRecentExams] = useState<Exam[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                setLoading(true);

                const [
                    studentsResponse,
                    subjectsData,
                    examsData,
                    questionsData,
                ] = await Promise.all([
                    api.get<Student[]>("/users"),
                    subjectService.getAllSubjects(),
                    examService.getAllExams(),
                    questionService.getAllQuestions(),
                ]);

                const students = studentsResponse.data;

                setStatistics({
                    students: students.length,
                    subjects: subjectsData.length,
                    exams: examsData.length,
                    questions: questionsData.length,
                });

                const sortedExams = [...examsData].sort(
                    (a, b) =>
                        new Date(b.startTime).getTime() -
                        new Date(a.startTime).getTime()
                );

                setRecentExams(sortedExams.slice(0, 3));
            } catch {
                enqueueSnackbar(
                    "Failed to load dashboard data from the server.",
                    { variant: "error" }
                );
            } finally {
                setLoading(false);
            }
        };

        loadDashboardData();
    }, [enqueueSnackbar]);

    const statisticCards = [
        {
            title: "Total Students",
            value: statistics.students,
            icon: <PeopleAltOutlined sx={{ fontSize: 76 }} />,
            background:
                "linear-gradient(135deg, #65D6A2 0%, #3BAF85 100%)",
            glow: "rgba(101,214,162,0.35)",
        },
        {
            title: "Total Subjects",
            value: statistics.subjects,
            icon: <MenuBookOutlined sx={{ fontSize: 76 }} />,
            background:
                "linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)",
            glow: "rgba(168,85,247,0.35)",
        },
        {
            title: "Total Exams",
            value: statistics.exams,
            icon: <AssignmentOutlined sx={{ fontSize: 76 }} />,
            background:
                "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
            glow: "rgba(59,130,246,0.35)",
        },
        {
            title: "Total Questions",
            value: statistics.questions,
            icon: <QuizOutlined sx={{ fontSize: 76 }} />,
            background:
                "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
            glow: "rgba(245,158,11,0.35)",
        },
    ];

    const getStatusChip = (status: string) => {
        switch (status) {
            case "Ongoing":
                return {
                    sx: {
                        backgroundColor: "rgba(101,214,162,0.16)",
                        color: "#8CF0C4",
                        border: "1px solid rgba(101,214,162,0.35)",
                    },
                };
            case "Upcoming":
                return {
                    sx: {
                        backgroundColor: "rgba(59,130,246,0.16)",
                        color: "#93C5FD",
                        border: "1px solid rgba(59,130,246,0.35)",
                    },
                };
            case "Ended":
                return {
                    sx: {
                        backgroundColor: "rgba(148,163,184,0.16)",
                        color: "#CBD5E1",
                        border: "1px solid rgba(148,163,184,0.3)",
                    },
                };
            default:
                return {
                    sx: {
                        backgroundColor: "rgba(245,158,11,0.16)",
                        color: "#FCD34D",
                        border: "1px solid rgba(245,158,11,0.35)",
                    },
                };
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                position: "relative",
                overflow: "hidden",
                background:
                    "radial-gradient(circle at 15% 20%, #1E3A5F 0%, #0B1B2B 45%, #060D14 100%)",
                padding: { xs: 2.5, md: 4 },
                "&::before": {
                    content: '""',
                    position: "absolute",
                    width: 520,
                    height: 520,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(101,214,162,0.20) 0%, transparent 70%)",
                    top: -200,
                    right: -150,
                    filter: "blur(30px)",
                    pointerEvents: "none",
                },
                "&::after": {
                    content: '""',
                    position: "absolute",
                    width: 440,
                    height: 440,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(59,130,246,0.22) 0%, transparent 70%)",
                    bottom: -180,
                    left: -130,
                    filter: "blur(30px)",
                    pointerEvents: "none",
                },
            }}
        >
            <Box sx={{ position: "relative", zIndex: 1, maxWidth: 1400, mx: "auto" }}>
                {/* Page Heading */}
                <Box sx={{ mb: 3.5 }}>
                    <Typography
                        variant="h5"
                        sx={{ fontWeight: 800, color: "#FFFFFF", letterSpacing: -0.5 }}
                    >
                        Dashboard Overview
                    </Typography>

                    <Typography sx={{ color: "#B8CDE2", fontSize: 13.5, mt: 0.5 }}>
                        Welcome to the Online Examination Administration Panel.
                    </Typography>
                </Box>

                {/* Statistics Cards — ElaAdmin layout + Dark theme colors */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    {statisticCards.map((item) => (
                        <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
                            <Card
                                sx={{
                                    position: "relative",
                                    overflow: "hidden",
                                    borderRadius: 3,
                                    background: item.background,
                                    color: "#FFFFFF",
                                    border: "1px solid rgba(255,255,255,0.15)",
                                    boxShadow: `0 12px 32px ${item.glow}`,
                                    transition: "all 0.25s ease",
                                    "&:hover": {
                                        transform: "translateY(-3px)",
                                        boxShadow: `0 16px 40px ${item.glow}`,
                                    },
                                }}
                            >
                                <CardContent sx={{ p: 3, position: "relative", zIndex: 1 }}>
                                    <Typography
                                        variant="h4"
                                        sx={{ fontWeight: 800, lineHeight: 1.1, mb: 0.5 }}
                                    >
                                        {loading ? "—" : item.value}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontWeight: 700,
                                            letterSpacing: 0.8,
                                            textTransform: "uppercase",
                                            opacity: 0.95,
                                            fontSize: 12,
                                        }}
                                    >
                                        {item.title}
                                    </Typography>
                                </CardContent>

                                {/* Watermark Icon */}
                                <Box
                                    sx={{
                                        position: "absolute",
                                        right: 18,
                                        top: "50%",
                                        transform: "translateY(-50%)",
                                        color: "rgba(255,255,255,0.18)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        pointerEvents: "none",
                                    }}
                                >
                                    {item.icon}
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* Recent Examinations */}
                <Card
                    sx={{
                        borderRadius: 3,
                        background: "rgba(255,255,255,0.06)",
                        backdropFilter: "blur(24px)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        boxShadow:
                            "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)",
                    }}
                >
                    <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
                        <Stack
                            direction="row"
                            sx={{
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 2.5,
                            }}
                        >
                            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                                <Box
                                    sx={{
                                        width: 38,
                                        height: 38,
                                        borderRadius: 1.5,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background:
                                            "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))",
                                        border: "1px solid rgba(255,255,255,0.15)",
                                    }}
                                >
                                    <AccessTimeRounded sx={{ color: "#65D6A2", fontSize: 20 }} />
                                </Box>

                                <Typography
                                    variant="h6"
                                    sx={{ fontWeight: 700, color: "#FFFFFF" }}
                                >
                                    Recent Examinations
                                </Typography>
                            </Stack>

                            <Chip
                                label={`${recentExams.length} recent`}
                                size="small"
                                sx={{
                                    backgroundColor: "rgba(101,214,162,0.16)",
                                    color: "#8CF0C4",
                                    fontWeight: 700,
                                    fontSize: 11,
                                    border: "1px solid rgba(101,214,162,0.35)",
                                }}
                            />
                        </Stack>

                        <Divider sx={{ mb: 2.5, borderColor: "rgba(255,255,255,0.08)" }} />

                        {loading ? (
                            <Stack direction="row" sx={{ justifyContent: "center", py: 4 }}>
                                <CircularProgress sx={{ color: "#65D6A2" }} />
                            </Stack>
                        ) : recentExams.length === 0 ? (
                            <Box sx={{ textAlign: "center", py: 5 }}>
                                <AssignmentOutlined
                                    sx={{
                                        fontSize: 48,
                                        color: "rgba(184,205,226,0.3)",
                                        mb: 1,
                                    }}
                                />
                                <Typography sx={{ color: "#B8CDE2" }}>
                                    No examinations found.
                                </Typography>
                            </Box>
                        ) : (
                            <Stack spacing={2}>
                                {recentExams.map((exam) => {
                                    const status = getExamStatus(exam);
                                    const chip = getStatusChip(status);

                                    return (
                                        <Box
                                            key={exam.id}
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                gap: 2.5,
                                                p: 2.5,
                                                borderRadius: 2,
                                                background: "rgba(255,255,255,0.04)",
                                                border: "1px solid rgba(255,255,255,0.08)",
                                                transition: "all 0.25s ease",
                                                "&:hover": {
                                                    background: "rgba(255,255,255,0.08)",
                                                    borderColor: "rgba(101,214,162,0.35)",
                                                    transform: "translateX(4px)",
                                                },
                                            }}
                                        >
                                            <Stack
                                                direction="row"
                                                spacing={2}
                                                sx={{ alignItems: "center", flex: 1, minWidth: 0 }}
                                            >
                                                <Box
                                                    sx={{
                                                        width: 44,
                                                        height: 44,
                                                        borderRadius: 1.5,
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        background:
                                                            "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))",
                                                        border: "1px solid rgba(255,255,255,0.15)",
                                                        color: "#65D6A2",
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    <AssignmentOutlined />
                                                </Box>

                                                <Box sx={{ minWidth: 0 }}>
                                                    <Typography
                                                        sx={{ fontWeight: 700, color: "#FFFFFF" }}
                                                    >
                                                        {exam.examTitle}
                                                    </Typography>

                                                    <Typography
                                                        sx={{ color: "#B8CDE2", fontSize: 12.5, mt: 0.4 }}
                                                    >
                                                        {exam.subject?.subjectName || "Subject unavailable"}
                                                        {"  •  "}
                                                        {formatDate(exam.startTime)}
                                                    </Typography>
                                                </Box>
                                            </Stack>

                                            <Chip
                                                label={status}
                                                size="small"
                                                sx={{
                                                    ...chip.sx,
                                                    fontWeight: 700,
                                                    fontSize: 11,
                                                    flexShrink: 0,
                                                }}
                                            />
                                        </Box>
                                    );
                                })}
                            </Stack>
                        )}
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}

export default AdminDashboard;