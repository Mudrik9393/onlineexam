import { useEffect, useState } from "react";

import {
    Box,
    Card,
    CardContent,
    Grid,
    Typography,
    Button,
    Chip,
    TextField,
    InputAdornment,
    MenuItem,
    CircularProgress,
    Stack,
} from "@mui/material";

import {
    SearchOutlined,
    AccessTimeOutlined,
    QuizOutlined,
    MenuBookOutlined,
    TuneOutlined,
    PlayArrowRounded,
} from "@mui/icons-material";

import { useSnackbar } from "notistack";
import { useNavigate } from "react-router-dom";

import api from "../../../services/api";

interface Subject {
    id: number;
    subjectName: string;
}

interface Exam {
    id: number;
    examTitle: string;
    description: string | null;
    durationMinutes: number;
    startTime: string | null;
    endTime: string | null;
    subject: Subject;
}

interface Question {
    id: number;
    questionText: string;
    marks: number;
    exam: {
        id: number;
    };
}

interface ExamAttempt {
    id: number;
    exam: {
        id: number;
    };
    startTime: string;
    endTime: string | null;
    score: number | null;
    totalMarks: number | null;
    status: string;
}

function AvailableExams() {
    const { enqueueSnackbar } = useSnackbar();
    const navigate = useNavigate();

    const [exams, setExams] = useState<Exam[]>([]);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [attempts, setAttempts] = useState<ExamAttempt[]>([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const [loading, setLoading] = useState(true);
    const [startingExamId, setStartingExamId] = useState<number | null>(null);

    const userId = localStorage.getItem("userId");

    useEffect(() => {
        const loadExaminations = async () => {
            if (!userId) {
                enqueueSnackbar(
                    "Student ID haijapatikana. Tafadhali login tena.",
                    { variant: "error" }
                );
                setLoading(false);
                return;
            }

            try {
                const [
                    examResponse,
                    questionResponse,
                    attemptResponse,
                ] = await Promise.all([
                    api.get<Exam[]>("/exams"),
                    api.get<Question[]>("/questions"),
                    api.get<ExamAttempt[]>(
                        `/exam-attempts/student/${userId}`
                    ),
                ]);

                setExams(examResponse.data);
                setQuestions(questionResponse.data);
                setAttempts(attemptResponse.data);
            } catch (error) {
                console.error("Examinations loading error:", error);

                enqueueSnackbar(
                    "Imeshindwa kupata mitihani kutoka kwenye database.",
                    { variant: "error" }
                );
            } finally {
                setLoading(false);
            }
        };

        loadExaminations();
    }, [userId, enqueueSnackbar]);

    const getExamStatus = (exam: Exam) => {
        const attempt = attempts.find(
            (item) => item.exam?.id === exam.id
        );

        if (attempt?.status === "COMPLETED") return "Completed";
        if (attempt?.status === "EXPIRED") return "Expired";
        if (attempt?.status === "IN_PROGRESS") return "In Progress";

        const now = new Date();

        if (exam.startTime && now < new Date(exam.startTime)) {
            return "Not Started";
        }

        if (exam.endTime && now > new Date(exam.endTime)) {
            return "Closed";
        }

        return "Available";
    };

    const getQuestionCount = (examId: number) => {
        return questions.filter(
            (question) => question.exam?.id === examId
        ).length;
    };

    const filteredExams = exams.filter((exam) => {
        const subjectName = exam.subject?.subjectName || "";

        const matchesSearch =
            exam.examTitle.toLowerCase().includes(search.toLowerCase()) ||
            subjectName.toLowerCase().includes(search.toLowerCase());

        const status = getExamStatus(exam);

        const matchesStatus =
            statusFilter === "All" || status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // START EXAMINATION
    const handleStartExam = async (examId: number) => {
        if (!userId) {
            enqueueSnackbar("Tafadhali login tena.", {
                variant: "error",
            });
            return;
        }

        try {
            setStartingExamId(examId);

            const response = await api.post<ExamAttempt>(
                "/exam-attempts/start",
                null,
                {
                    params: {
                        studentId: Number(userId),
                        examId: examId,
                    },
                }
            );

            const newAttempt = response.data;

            setAttempts((previousAttempts) => {
                const existingIndex = previousAttempts.findIndex(
                    (attempt) => attempt.id === newAttempt.id
                );

                if (existingIndex !== -1) {
                    return previousAttempts.map((attempt) =>
                        attempt.id === newAttempt.id
                            ? newAttempt
                            : attempt
                    );
                }

                return [...previousAttempts, newAttempt];
            });

            enqueueSnackbar(
                "Mtihani umeanzishwa kikamilifu.",
                { variant: "success" }
            );

            navigate(`/student/exam/${newAttempt.id}/${examId}`);

        } catch (error: any) {
            console.error("Start examination error:", error);

            const responseData = error?.response?.data;

            let message = "Imeshindwa kuanzisha mtihani.";

            if (
                typeof responseData === "string" &&
                responseData.trim()
            ) {
                message = responseData;
            } else if (
                responseData &&
                typeof responseData === "object"
            ) {
                if (
                    typeof responseData.message === "string" &&
                    responseData.message.trim()
                ) {
                    message = responseData.message;
                } else if (
                    typeof responseData.error === "string" &&
                    responseData.error.trim()
                ) {
                    message = responseData.error;
                } else {
                    message = JSON.stringify(responseData);
                }
            } else if (
                typeof error?.message === "string" &&
                error.message.trim()
            ) {
                message = error.message;
            }

            enqueueSnackbar(message, {
                variant: "error",
            });

        } finally {
            setStartingExamId(null);
        }
    };

    const getStatusChipStyles = (status: string) => {
        switch (status) {
            case "Available":
                return {
                    background: "rgba(101,214,162,0.16)",
                    color: "#8CF0C4",
                    border: "1px solid rgba(101,214,162,0.35)",
                };

            case "In Progress":
                return {
                    background: "rgba(59,130,246,0.16)",
                    color: "#93C5FD",
                    border: "1px solid rgba(59,130,246,0.35)",
                };

            case "Completed":
                return {
                    background: "rgba(148,163,184,0.16)",
                    color: "#CBD5E1",
                    border: "1px solid rgba(148,163,184,0.3)",
                };

            case "Expired":
            case "Closed":
                return {
                    background: "rgba(255,122,122,0.16)",
                    color: "#FF9A9A",
                    border: "1px solid rgba(255,122,122,0.35)",
                };

            default:
                return {
                    background: "rgba(245,158,11,0.16)",
                    color: "#FCD34D",
                    border: "1px solid rgba(245,158,11,0.35)",
                };
        }
    };

    const getButtonLabel = (status: string) => {
        switch (status) {
            case "In Progress":
                return "Resume Examination";

            case "Completed":
                return "Completed";

            case "Expired":
                return "Expired";

            case "Closed":
                return "Closed";

            case "Not Started":
                return "Not Started";

            default:
                return "Start Examination";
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
            <Box
                sx={{
                    position: "relative",
                    zIndex: 1,
                    maxWidth: 1400,
                    mx: "auto",
                }}
            >
                {/* Page Heading */}
                <Box sx={{ mb: 3.5 }}>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 800,
                            color: "#FFFFFF",
                            letterSpacing: -0.5,
                        }}
                    >
                        Available Examinations
                    </Typography>

                    <Typography
                        sx={{
                            color: "#B8CDE2",
                            fontSize: 13.5,
                            mt: 0.5,
                        }}
                    >
                        Browse and manage your examination activities.
                    </Typography>
                </Box>

                {/* Search and Filter */}
                <Card
                    sx={{
                        mb: 3.5,
                        borderRadius: 3,
                        background: "rgba(255,255,255,0.06)",
                        backdropFilter: "blur(24px)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        boxShadow:
                            "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)",
                    }}
                >
                    <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
                        <Stack
                            direction="row"
                            sx={{
                                alignItems: "center",
                                gap: 1.5,
                                mb: 1.5,
                            }}
                        >
                            <TuneOutlined
                                sx={{
                                    color: "#8CF0C4",
                                    fontSize: 20,
                                }}
                            />

                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    color: "#FFFFFF",
                                    fontSize: 14,
                                }}
                            >
                                Search & Filter
                            </Typography>
                        </Stack>

                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 8 }}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    placeholder="Search examinations..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: 2,
                                            background: "rgba(255,255,255,0.95)",
                                            transition: "all 0.2s ease",

                                            "& fieldset": {
                                                borderColor:
                                                    "rgba(23,59,103,0.18)",
                                            },

                                            "&:hover fieldset": {
                                                borderColor:
                                                    "rgba(23,59,103,0.35)",
                                            },

                                            "&.Mui-focused": {
                                                boxShadow:
                                                    "0 0 0 3px rgba(23,59,103,0.10)",
                                            },

                                            "&.Mui-focused fieldset": {
                                                borderColor: "#173B67",
                                                borderWidth: 2,
                                            },
                                        },
                                    }}
                                    slotProps={{
                                        input: {
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <SearchOutlined
                                                        sx={{
                                                            color: "#5A7BA0",
                                                            fontSize: 18,
                                                        }}
                                                    />
                                                </InputAdornment>
                                            ),
                                        },
                                    }}
                                />
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <TextField
                                    select
                                    fullWidth
                                    size="small"
                                    label="Filter by Status"
                                    value={statusFilter}
                                    onChange={(e) =>
                                        setStatusFilter(e.target.value)
                                    }
                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: 2,
                                            background: "rgba(255,255,255,0.95)",
                                            transition: "all 0.2s ease",

                                            "& fieldset": {
                                                borderColor:
                                                    "rgba(23,59,103,0.18)",
                                            },

                                            "&:hover fieldset": {
                                                borderColor:
                                                    "rgba(23,59,103,0.35)",
                                            },

                                            "&.Mui-focused": {
                                                boxShadow:
                                                    "0 0 0 3px rgba(23,59,103,0.10)",
                                            },

                                            "&.Mui-focused fieldset": {
                                                borderColor: "#173B67",
                                                borderWidth: 2,
                                            },
                                        },
                                    }}
                                >
                                    <MenuItem value="All">All Exams</MenuItem>
                                    <MenuItem value="Available">Available</MenuItem>
                                    <MenuItem value="In Progress">In Progress</MenuItem>
                                    <MenuItem value="Completed">Completed</MenuItem>
                                    <MenuItem value="Expired">Expired</MenuItem>
                                    <MenuItem value="Not Started">Not Started</MenuItem>
                                    <MenuItem value="Closed">Closed</MenuItem>
                                </TextField>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                {/* Loading */}
                {loading && (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            py: 6,
                        }}
                    >
                        <CircularProgress sx={{ color: "#65D6A2" }} />
                    </Box>
                )}

                {/* Examination Cards */}
                {!loading && (
                    <Grid container spacing={3}>
                        {filteredExams.map((exam) => {
                            const status = getExamStatus(exam);
                            const questionCount = getQuestionCount(exam.id);

                            const canStart =
                                status === "Available" ||
                                status === "In Progress";

                            const chipStyles =
                                getStatusChipStyles(status);

                            return (
                                <Grid
                                    key={exam.id}
                                    size={{ xs: 12, md: 6, lg: 4 }}
                                >
                                    <Card
                                        sx={{
                                            height: "100%",
                                            borderRadius: 3,
                                            background:
                                                "rgba(255,255,255,0.06)",
                                            backdropFilter: "blur(24px)",
                                            border:
                                                "1px solid rgba(255,255,255,0.12)",
                                            boxShadow:
                                                "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)",
                                            display: "flex",
                                            flexDirection: "column",
                                            transition: "all 0.25s ease",

                                            "&:hover": {
                                                transform: "translateY(-3px)",
                                                borderColor:
                                                    "rgba(101,214,162,0.35)",
                                                boxShadow:
                                                    "0 28px 68px rgba(0,0,0,0.5), 0 0 30px rgba(101,214,162,0.15)",
                                            },
                                        }}
                                    >
                                        <CardContent
                                            sx={{
                                                p: 3,
                                                flexGrow: 1,
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent:
                                                        "space-between",
                                                    alignItems: "center",
                                                    mb: 2,
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        width: 48,
                                                        height: 48,
                                                        borderRadius: 2,
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent:
                                                            "center",
                                                        background:
                                                            "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))",
                                                        border:
                                                            "1px solid rgba(255,255,255,0.15)",
                                                        color: "#65D6A2",
                                                    }}
                                                >
                                                    <MenuBookOutlined />
                                                </Box>

                                                <Chip
                                                    label={status}
                                                    size="small"
                                                    sx={{
                                                        ...chipStyles,
                                                        fontWeight: 700,
                                                        fontSize: 11,
                                                    }}
                                                />
                                            </Box>

                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    fontWeight: 700,
                                                    color: "#FFFFFF",
                                                    mb: 1,
                                                    fontSize: 16,
                                                }}
                                            >
                                                {exam.examTitle}
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    color: "#B8CDE2",
                                                    fontSize: 13,
                                                    mb: 2.5,
                                                    lineHeight: 1.5,
                                                }}
                                            >
                                                {exam.description ||
                                                    "No description available."}
                                            </Typography>

                                            <Stack
                                                direction="row"
                                                sx={{
                                                    gap: 2,
                                                    flexWrap: "wrap",
                                                    mb: 2,
                                                }}
                                            >
                                                <Stack
                                                    direction="row"
                                                    sx={{
                                                        alignItems: "center",
                                                        gap: 0.6,
                                                    }}
                                                >
                                                    <AccessTimeOutlined
                                                        sx={{
                                                            fontSize: 16,
                                                            color: "#8AA5BF",
                                                        }}
                                                    />

                                                    <Typography
                                                        sx={{
                                                            color: "#B8CDE2",
                                                            fontSize: 12.5,
                                                        }}
                                                    >
                                                        {exam.durationMinutes} Minutes
                                                    </Typography>
                                                </Stack>

                                                <Stack
                                                    direction="row"
                                                    sx={{
                                                        alignItems: "center",
                                                        gap: 0.6,
                                                    }}
                                                >
                                                    <QuizOutlined
                                                        sx={{
                                                            fontSize: 16,
                                                            color: "#8AA5BF",
                                                        }}
                                                    />

                                                    <Typography
                                                        sx={{
                                                            color: "#B8CDE2",
                                                            fontSize: 12.5,
                                                        }}
                                                    >
                                                        {questionCount} Questions
                                                    </Typography>
                                                </Stack>
                                            </Stack>

                                            <Typography
                                                sx={{
                                                    color: "#B8CDE2",
                                                    fontSize: 12.5,
                                                }}
                                            >
                                                Subject:{" "}
                                                {exam.subject?.subjectName ||
                                                    "Not assigned"}
                                            </Typography>
                                        </CardContent>

                                        <Box sx={{ px: 3, pb: 3 }}>
                                            <Button
                                                fullWidth
                                                variant="contained"
                                                disabled={
                                                    !canStart ||
                                                    startingExamId === exam.id
                                                }
                                                onClick={() =>
                                                    handleStartExam(exam.id)
                                                }
                                                startIcon={
                                                    canStart &&
                                                    startingExamId !== exam.id ? (
                                                        <PlayArrowRounded
                                                            sx={{
                                                                transition:
                                                                    "transform 0.25s ease",
                                                            }}
                                                        />
                                                    ) : undefined
                                                }
                                                sx={{
                                                    py: 1.1,
                                                    borderRadius: 2,
                                                    fontWeight: 700,
                                                    fontSize: 13.5,
                                                    textTransform: "none",

                                                    background: canStart
                                                        ? "linear-gradient(135deg, #65D6A2 0%, #3BAF85 100%)"
                                                        : "rgba(255,255,255,0.08)",

                                                    color: canStart
                                                        ? "#0B1B2B"
                                                        : "#8AA5BF",

                                                    boxShadow: canStart
                                                        ? "0 8px 24px rgba(101,214,162,0.30)"
                                                        : "none",

                                                    transition: "all 0.25s ease",

                                                    "&:hover": canStart
                                                        ? {
                                                              background:
                                                                  "linear-gradient(135deg, #7EE8B5 0%, #4DC496 100%)",
                                                              boxShadow:
                                                                  "0 12px 30px rgba(101,214,162,0.40)",
                                                              transform:
                                                                  "translateY(-1px)",

                                                              "& .MuiButton-startIcon svg":
                                                                  {
                                                                      transform:
                                                                          "translateX(3px)",
                                                                  },
                                                          }
                                                        : undefined,

                                                    "&.Mui-disabled": {
                                                        background:
                                                            "rgba(255,255,255,0.08)",
                                                        color: "#8AA5BF",
                                                    },
                                                }}
                                            >
                                                {startingExamId === exam.id ? (
                                                    <CircularProgress
                                                        size={22}
                                                        color="inherit"
                                                    />
                                                ) : (
                                                    getButtonLabel(status)
                                                )}
                                            </Button>
                                        </Box>
                                    </Card>
                                </Grid>
                            );
                        })}
                    </Grid>
                )}

                {/* Empty State */}
                {!loading && filteredExams.length === 0 && (
                    <Box
                        sx={{
                            textAlign: "center",
                            py: 6,
                        }}
                    >
                        <MenuBookOutlined
                            sx={{
                                fontSize: 52,
                                color: "rgba(184,205,226,0.3)",
                                mb: 1.5,
                            }}
                        />

                        <Typography
                            sx={{
                                color: "#B8CDE2",
                                fontSize: 14,
                            }}
                        >
                            No examinations found.
                        </Typography>
                    </Box>
                )}
            </Box>
        </Box>
    );
}

export default AvailableExams;