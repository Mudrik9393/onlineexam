import { useEffect, useState } from "react";

import {
    Box,
    Card,
    CardContent,
    Grid,
    Typography,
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
    gradient: string;
    glow: string;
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
            icon: <AssignmentOutlined sx={{ fontSize: 76 }} />,
            gradient: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
            glow: "rgba(59,130,246,0.35)",
        },
        {
            title: "Completed Exams",
            value: String(completedAttempts.length),
            icon: <CheckCircleOutlined sx={{ fontSize: 76 }} />,
            gradient: "linear-gradient(135deg, #65D6A2 0%, #3BAF85 100%)",
            glow: "rgba(101,214,162,0.35)",
        },
        {
            title: "Pending Exams",
            value: String(pendingAttempts.length),
            icon: <PendingActionsOutlined sx={{ fontSize: 76 }} />,
            gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
            glow: "rgba(245,158,11,0.35)",
        },
        {
            title: "Average Score",
            value: `${averageScore}%`,
            icon: <AssessmentOutlined sx={{ fontSize: 76 }} />,
            gradient: "linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)",
            glow: "rgba(168,85,247,0.35)",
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

    const getStatusChip = (status: string) => {
        switch (status) {
            case "COMPLETED":
                return {
                    sx: {
                        backgroundColor: "rgba(101,214,162,0.16)",
                        color: "#8CF0C4",
                        border: "1px solid rgba(101,214,162,0.35)",
                    },
                };
            case "IN_PROGRESS":
                return {
                    sx: {
                        backgroundColor: "rgba(245,158,11,0.16)",
                        color: "#FCD34D",
                        border: "1px solid rgba(245,158,11,0.35)",
                    },
                };
            default:
                return {
                    sx: {
                        backgroundColor: "rgba(148,163,184,0.16)",
                        color: "#CBD5E1",
                        border: "1px solid rgba(148,163,184,0.3)",
                    },
                };
        }
    };

    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                        "radial-gradient(circle at 15% 20%, #1E3A5F 0%, #0B1B2B 45%, #060D14 100%)",
                }}
            >
                <Stack sx={{ alignItems: "center" }}>
                    <CircularProgress sx={{ color: "#65D6A2" }} />
                    <Typography sx={{ mt: 2, color: "#B8CDE2" }}>
                        Loading dashboard...
                    </Typography>
                </Stack>
            </Box>
        );
    }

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
                {/* Header */}
                <Box sx={{ mb: 3.5 }}>
                    <Typography
                        variant="h5"
                        sx={{ fontWeight: 800, color: "#FFFFFF", letterSpacing: -0.5 }}
                    >
                        Student Dashboard
                    </Typography>

                    <Typography sx={{ color: "#B8CDE2", fontSize: 13.5, mt: 0.5 }}>
                        Welcome back, {username}! Here is your examination overview.
                    </Typography>
                </Box>

                {/* Statistics Cards */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    {statistics.map((item) => (
                        <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
                            <Card
                                sx={{
                                    position: "relative",
                                    overflow: "hidden",
                                    borderRadius: 3,
                                    background: item.gradient,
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
                                        {item.value}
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

                {/* Academic Performance */}
                <Card
                    sx={{
                        mb: 4,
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
                                mb: 1,
                            }}
                        >
                            <Typography
                                variant="h6"
                                sx={{ fontWeight: 700, color: "#FFFFFF", fontSize: 16 }}
                            >
                                Academic Performance
                            </Typography>

                            <Chip
                                label={`${averageScore}%`}
                                size="small"
                                sx={{
                                    background: "rgba(101,214,162,0.16)",
                                    color: "#8CF0C4",
                                    fontWeight: 700,
                                    fontSize: 12,
                                    border: "1px solid rgba(101,214,162,0.35)",
                                }}
                            />
                        </Stack>

                        <Typography sx={{ color: "#B8CDE2", fontSize: 13, mb: 2 }}>
                            Average score from your completed examinations
                        </Typography>

                        <Divider sx={{ mb: 2.5, borderColor: "rgba(255,255,255,0.08)" }} />

                        <Stack
                            direction="row"
                            sx={{
                                justifyContent: "space-between",
                                mb: 1.5,
                            }}
                        >
                            <Typography sx={{ color: "#C9DCEC", fontSize: 13.5, fontWeight: 600 }}>
                                Overall Performance
                            </Typography>

                            <Typography sx={{ color: "#FFFFFF", fontWeight: 800, fontSize: 14 }}>
                                {averageScore}%
                            </Typography>
                        </Stack>

                        <LinearProgress
                            variant="determinate"
                            value={averageScore}
                            sx={{
                                height: 12,
                                borderRadius: 5,
                                backgroundColor: "rgba(255,255,255,0.08)",
                                "& .MuiLinearProgress-bar": {
                                    borderRadius: 5,
                                    background:
                                        "linear-gradient(90deg, #65D6A2 0%, #3B82F6 100%)",
                                },
                            }}
                        />
                    </CardContent>
                </Card>

                {/* Recent Activities */}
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
                            <Typography
                                variant="h6"
                                sx={{ fontWeight: 700, color: "#FFFFFF", fontSize: 16 }}
                            >
                                Recent Exam Activities
                            </Typography>

                            <Chip
                                label={`${recentActivities.length} recent`}
                                size="small"
                                sx={{
                                    background: "rgba(101,214,162,0.16)",
                                    color: "#8CF0C4",
                                    fontWeight: 700,
                                    fontSize: 11,
                                    border: "1px solid rgba(101,214,162,0.35)",
                                }}
                            />
                        </Stack>

                        <Divider sx={{ mb: 2.5, borderColor: "rgba(255,255,255,0.08)" }} />

                        {recentActivities.length === 0 ? (
                            <Box sx={{ textAlign: "center", py: 5 }}>
                                <AssignmentOutlined
                                    sx={{
                                        fontSize: 48,
                                        color: "rgba(184,205,226,0.3)",
                                        mb: 1.5,
                                    }}
                                />
                                <Typography sx={{ color: "#B8CDE2", fontSize: 14 }}>
                                    You have not attempted any examination yet.
                                </Typography>
                            </Box>
                        ) : (
                            <Stack spacing={2}>
                                {recentActivities.map((attempt) => {
                                    const percentage =
                                        attempt.totalMarks && attempt.totalMarks > 0
                                            ? Math.round(
                                                  ((attempt.score ?? 0) /
                                                      attempt.totalMarks) *
                                                      100
                                              )
                                            : null;

                                    const chip = getStatusChip(attempt.status);

                                    return (
                                        <Box
                                            key={attempt.id}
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
                                                        {attempt.exam?.examTitle || "Examination"}
                                                    </Typography>

                                                    <Typography
                                                        sx={{ color: "#B8CDE2", fontSize: 12.5, mt: 0.4 }}
                                                    >
                                                        Started: {formatDate(attempt.startTime)}
                                                    </Typography>

                                                    {percentage !== null && (
                                                        <Typography
                                                            sx={{ color: "#B8CDE2", fontSize: 12.5, mt: 0.2 }}
                                                        >
                                                            Score: {attempt.score}/
                                                            {attempt.totalMarks} ({percentage}%)
                                                        </Typography>
                                                    )}
                                                </Box>
                                            </Stack>

                                            <Chip
                                                label={attempt.status}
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

export default StudentDashboard;