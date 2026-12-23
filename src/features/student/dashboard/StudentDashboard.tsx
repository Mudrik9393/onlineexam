
import { useEffect, useState } from "react";

import {
    Box,
    Card,
    CardContent,
    Grid,
    Typography,
    Avatar,
    Divider,
    Chip,
    LinearProgress,
    CircularProgress,
    Stack,
} from "@mui/material";

import {
    AssignmentOutlined,
    CheckCircleOutlined,
    PendingActionsOutlined,
    AssessmentOutlined,
} from "@mui/icons-material";

import { useSnackbar } from "notistack";

import api from "../../../services/api";

interface Exam {
    id: number;
    examTitle: string;
    description: string;
    durationMinutes: number;
    startTime: string | null;
    endTime: string | null;
}

interface ExamAttempt {
    id: number;
    exam: Exam;
    startTime: string;
    endTime: string | null;
    score: number | null;
    totalMarks: number | null;
    status: string;
}

interface Statistic {
    title: string;
    value: string;
    icon: React.ReactNode;
    color: string;
    background: string;
}

function StudentDashboard() {
    const { enqueueSnackbar } = useSnackbar();

    const [exams, setExams] = useState<Exam[]>([]);
    const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
    const [loading, setLoading] = useState(true);

    const username = localStorage.getItem("username") || "Student";
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        const loadDashboard = async () => {
            if (!userId) {
                enqueueSnackbar(
                    "Student ID haijapatikana. Tafadhali login tena.",
                    { variant: "error" }
                );
                setLoading(false);
                return;
            }

            try {
                const [examResponse, attemptResponse] = await Promise.all([
                    api.get<Exam[]>("/exams"),
                    api.get<ExamAttempt[]>(
                        `/exam-attempts/student/${userId}`
                    ),
                ]);

                setExams(examResponse.data);
                setAttempts(attemptResponse.data);
            } catch (error) {
                console.error("Dashboard loading error:", error);

                enqueueSnackbar(
                    "Imeshindwa kupata taarifa kutoka kwenye database.",
                    { variant: "error" }
                );
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, [userId, enqueueSnackbar]);

    const completedAttempts = attempts.filter(
        (attempt) => attempt.status === "COMPLETED"
    );

    const pendingAttempts = attempts.filter(
        (attempt) => attempt.status === "IN_PROGRESS"
    );

    const now = new Date();

    const availableExams = exams.filter((exam) => {
        const alreadyAttempted = attempts.some(
            (attempt) =>
                attempt.exam?.id === exam.id &&
                ["COMPLETED", "EXPIRED"].includes(attempt.status)
        );

        const notStarted =
            exam.startTime && now < new Date(exam.startTime);

        const alreadyEnded =
            exam.endTime && now > new Date(exam.endTime);

        return !alreadyAttempted && !notStarted && !alreadyEnded;
    });

    const totalScore = completedAttempts.reduce(
        (sum, attempt) => sum + (attempt.score ?? 0),
        0
    );

    const totalMarks = completedAttempts.reduce(
        (sum, attempt) => sum + (attempt.totalMarks ?? 0),
        0
    );

    const averageScore =
        totalMarks > 0
            ? Math.round((totalScore / totalMarks) * 100)
            : 0;

    const statistics: Statistic[] = [
        {
            title: "Available Exams",
            value: String(availableExams.length),
            icon: <AssignmentOutlined />,
            color: "#1976D2",
            background: "#E3F2FD",
        },
        {
            title: "Completed Exams",
            value: String(completedAttempts.length),
            icon: <CheckCircleOutlined />,
            color: "#2E7D32",
            background: "#E8F5E9",
        },
        {
            title: "Pending Exams",
            value: String(pendingAttempts.length),
            icon: <PendingActionsOutlined />,
            color: "#ED6C02",
            background: "#FFF3E0",
        },
        {
            title: "Average Score",
            value: `${averageScore}%`,
            icon: <AssessmentOutlined />,
            color: "#7B1FA2",
            background: "#F3E5F5",
        },
    ];

    const formatDate = (date: string | null) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString();
    };

    const recentActivities = [...attempts]
        .sort(
            (a, b) =>
                new Date(b.startTime).getTime() -
                new Date(a.startTime).getTime()
        )
        .slice(0, 5);

    if (loading) {
        return (
            <Stack
                sx={{
                    minHeight: "60vh",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <CircularProgress />
                <Typography sx={{ mt: 2 }}>
                    Loading dashboard...
                </Typography>
            </Stack>
        );
    }

    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
                Student Dashboard
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 4 }}>
                Welcome back, {username}! Here is your examination overview.
            </Typography>

            {/* Statistics */}
            <Grid container spacing={3}>
                {statistics.map((item) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.title}>
                        <Card
                            sx={{
                                height: "100%",
                                borderRadius: 3,
                                boxShadow: 2,
                            }}
                        >
                            <CardContent>
                                <Stack
                                    direction="row"
                                    sx={{
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                    }}
                                >
                                    <Box>
                                        <Typography
                                            color="text.secondary"
                                            variant="body2"
                                        >
                                            {item.title}
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            sx={{
                                                fontWeight: "bold",
                                                mt: 1,
                                            }}
                                        >
                                            {item.value}
                                        </Typography>
                                    </Box>

                                    <Avatar
                                        sx={{
                                            bgcolor: item.background,
                                            color: item.color,
                                            width: 52,
                                            height: 52,
                                        }}
                                    >
                                        {item.icon}
                                    </Avatar>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Academic Performance */}
            <Card sx={{ mt: 4, borderRadius: 3, boxShadow: 2 }}>
                <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        Academic Performance
                    </Typography>

                    <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
                        Average score from your completed examinations
                    </Typography>

                    <Stack
                        direction="row"
                        sx={{
                            justifyContent: "space-between",
                            mb: 1,
                        }}
                    >
                        <Typography>Overall Performance</Typography>

                        <Typography sx={{ fontWeight: "bold" }}>
                            {averageScore}%
                        </Typography>
                    </Stack>

                    <LinearProgress
                        variant="determinate"
                        value={averageScore}
                        sx={{
                            height: 12,
                            borderRadius: 5,
                        }}
                    />
                </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card sx={{ mt: 4, borderRadius: 3, boxShadow: 2 }}>
                <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                        Recent Exam Activities
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    {recentActivities.length === 0 ? (
                        <Typography
                            color="text.secondary"
                            sx={{ textAlign: "center", py: 4 }}
                        >
                            You have not attempted any examination yet.
                        </Typography>
                    ) : (
                        recentActivities.map((attempt) => {
                            const percentage =
                                attempt.totalMarks && attempt.totalMarks > 0
                                    ? Math.round(
                                          ((attempt.score ?? 0) /
                                              attempt.totalMarks) *
                                              100
                                      )
                                    : null;

                            return (
                                <Box key={attempt.id} sx={{ mb: 2 }}>
                                    <Stack
                                        direction="row"
                                        sx={{
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            gap: 2,
                                        }}
                                    >
                                        <Box sx={{ flex: 1 }}>
                                            <Typography
                                                sx={{ fontWeight: "bold" }}
                                            >
                                                {attempt.exam?.examTitle ||
                                                    "Examination"}
                                            </Typography>

                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                Started: {formatDate(attempt.startTime)}
                                            </Typography>

                                            {percentage !== null && (
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    Score: {attempt.score}/
                                                    {attempt.totalMarks} ({percentage}%)
                                                </Typography>
                                            )}
                                        </Box>

                                        <Chip
                                            label={attempt.status}
                                            color={
                                                attempt.status === "COMPLETED"
                                                    ? "success"
                                                    : attempt.status === "IN_PROGRESS"
                                                      ? "warning"
                                                      : "default"
                                            }
                                            size="small"
                                        />
                                    </Stack>

                                    <Divider sx={{ mt: 2 }} />
                                </Box>
                            );
                        })
                    )}
                </CardContent>
            </Card>
        </Box>
    );
}

export default StudentDashboard;
