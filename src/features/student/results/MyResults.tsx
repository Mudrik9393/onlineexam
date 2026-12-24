import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../../services/api";

import {
    Box,
    Card,
    CardContent,
    Grid,
    Typography,
    Chip,
    Button,
    TextField,
    MenuItem,
    InputAdornment,
    CircularProgress,
    Alert,
    Stack,
    Divider,
} from "@mui/material";

import {
    SearchOutlined,
    VisibilityOutlined,
    AssessmentOutlined,
    CheckCircleOutlined,
    CancelOutlined,
    TuneOutlined,
    EmojiEventsOutlined,
} from "@mui/icons-material";

interface ExamAttempt {
    id: number;
    exam: {
        id: number;
        examTitle: string;
        subject: {
            id: number;
            subjectName: string;
        };
    };
    startTime: string;
    endTime: string | null;
    score: number;
    totalMarks: number;
    status: string;
}

function MyResults() {
    const navigate = useNavigate();

    const [results, setResults] = useState<ExamAttempt[]>([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchResults = async () => {
            try {
                setLoading(true);
                setError("");

                const userId = localStorage.getItem("userId");

                if (!userId) {
                    setError("Student ID not found. Please login again.");
                    return;
                }

                const response = await api.get<ExamAttempt[]>(
                    `/exam-attempts/student/${userId}`
                );

                const completedResults = response.data.filter(
                    (attempt) => attempt.status === "COMPLETED"
                );

                setResults(completedResults);
            } catch (err) {
                console.error("Failed to load examination results:", err);
                setError("Failed to load examination results. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, []);

    const getPercentage = (score: number, totalMarks: number) => {
        if (totalMarks <= 0) return 0;
        return Math.round((score / totalMarks) * 100);
    };

    const formatDate = (date: string | null) => {
        if (!date) return "Not submitted";

        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const filteredResults = results.filter((result) => {
        const matchesSearch =
            result.exam.examTitle.toLowerCase().includes(search.toLowerCase()) ||
            result.exam.subject.subjectName.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "ALL" || result.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const totalExams = results.length;

    const averageScore =
        totalExams > 0
            ? Math.round(
                  results.reduce(
                      (total, result) =>
                          total +
                          getPercentage(result.score, result.totalMarks),
                      0
                  ) / totalExams
              )
            : 0;

    const passedExams = results.filter(
        (result) => getPercentage(result.score, result.totalMarks) >= 50
    ).length;

    const summaryCards = [
        {
            title: "Completed Exams",
            value: totalExams,
            icon: <AssessmentOutlined sx={{ fontSize: 76 }} />,
            gradient: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
            glow: "rgba(59,130,246,0.35)",
        },
        {
            title: "Average Score",
            value: `${averageScore}%`,
            icon: <EmojiEventsOutlined sx={{ fontSize: 76 }} />,
            gradient: "linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)",
            glow: "rgba(168,85,247,0.35)",
        },
        {
            title: "Passed Exams",
            value: passedExams,
            icon: <CheckCircleOutlined sx={{ fontSize: 76 }} />,
            gradient: "linear-gradient(135deg, #65D6A2 0%, #3BAF85 100%)",
            glow: "rgba(101,214,162,0.35)",
        },
    ];

    const fieldSx = {
        "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            background: "rgba(255,255,255,0.95)",
            transition: "all 0.2s ease",
            "& fieldset": { borderColor: "rgba(23,59,103,0.18)" },
            "&:hover fieldset": { borderColor: "rgba(23,59,103,0.35)" },
            "&.Mui-focused": { boxShadow: "0 0 0 3px rgba(23,59,103,0.10)" },
            "&.Mui-focused fieldset": {
                borderColor: "#173B67",
                borderWidth: 2,
            },
        },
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
                        My Examination Results
                    </Typography>

                    <Typography sx={{ color: "#B8CDE2", fontSize: 13.5, mt: 0.5 }}>
                        View your completed examinations and academic performance.
                    </Typography>
                </Box>

                {/* Error Message */}
                {error && (
                    <Alert
                        severity="error"
                        sx={{
                            mb: 3,
                            borderRadius: 2,
                            background: "rgba(255,122,122,0.12)",
                            color: "#FF9A9A",
                            border: "1px solid rgba(255,122,122,0.35)",
                            "& .MuiAlert-icon": { color: "#FF9A9A" },
                        }}
                    >
                        {error}
                    </Alert>
                )}

                {/* Summary Cards */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    {summaryCards.map((item) => (
                        <Grid key={item.title} size={{ xs: 12, sm: 4 }}>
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
                            sx={{ alignItems: "center", gap: 1.5, mb: 1.5 }}
                        >
                            <TuneOutlined sx={{ color: "#8CF0C4", fontSize: 20 }} />
                            <Typography sx={{ fontWeight: 700, color: "#FFFFFF", fontSize: 14 }}>
                                Search & Filter
                            </Typography>
                        </Stack>

                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 8 }}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    placeholder="Search examination..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    sx={fieldSx}
                                    slotProps={{
                                        input: {
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <SearchOutlined
                                                        sx={{ color: "#5A7BA0", fontSize: 18 }}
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
                                    label="Filter Results"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    sx={fieldSx}
                                >
                                    <MenuItem value="ALL">All Results</MenuItem>
                                    <MenuItem value="COMPLETED">Completed</MenuItem>
                                </TextField>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                {/* Results List */}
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
                                Examination History
                            </Typography>

                            <Chip
                                label={`${filteredResults.length} results`}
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

                        {loading ? (
                            <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
                                <CircularProgress sx={{ color: "#65D6A2" }} />
                            </Box>
                        ) : filteredResults.length === 0 ? (
                            <Box sx={{ textAlign: "center", py: 5 }}>
                                <AssessmentOutlined
                                    sx={{
                                        fontSize: 52,
                                        color: "rgba(184,205,226,0.3)",
                                        mb: 1.5,
                                    }}
                                />
                                <Typography sx={{ color: "#B8CDE2", fontSize: 14 }}>
                                    No examination results found.
                                </Typography>
                            </Box>
                        ) : (
                            <Stack spacing={2}>
                                {filteredResults.map((result) => {
                                    const percentage = getPercentage(
                                        result.score,
                                        result.totalMarks
                                    );
                                    const passed = percentage >= 50;

                                    return (
                                        <Box
                                            key={result.id}
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                gap: 2.5,
                                                flexWrap: "wrap",
                                                p: 2.5,
                                                borderRadius: 2,
                                                background: "rgba(255,255,255,0.04)",
                                                border: "1px solid rgba(255,255,255,0.08)",
                                                transition: "all 0.25s ease",
                                                "&:hover": {
                                                    background: "rgba(255,255,255,0.08)",
                                                    borderColor: passed
                                                        ? "rgba(101,214,162,0.4)"
                                                        : "rgba(255,122,122,0.4)",
                                                    transform: "translateX(4px)",
                                                },
                                            }}
                                        >
                                            <Stack
                                                direction="row"
                                                spacing={2}
                                                sx={{ alignItems: "center", flex: 1, minWidth: 220 }}
                                            >
                                                <Box
                                                    sx={{
                                                        width: 44,
                                                        height: 44,
                                                        borderRadius: 1.5,
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        background: passed
                                                            ? "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))"
                                                            : "rgba(255,122,122,0.15)",
                                                        border: passed
                                                            ? "1px solid rgba(101,214,162,0.4)"
                                                            : "1px solid rgba(255,122,122,0.3)",
                                                        color: passed ? "#8CF0C4" : "#FF9A9A",
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    {passed ? (
                                                        <CheckCircleOutlined />
                                                    ) : (
                                                        <CancelOutlined />
                                                    )}
                                                </Box>

                                                <Box sx={{ minWidth: 0 }}>
                                                    <Typography
                                                        sx={{
                                                            fontWeight: 700,
                                                            color: "#FFFFFF",
                                                            fontSize: 14.5,
                                                        }}
                                                    >
                                                        {result.exam.examTitle}
                                                    </Typography>

                                                    <Typography
                                                        sx={{
                                                            color: "#B8CDE2",
                                                            fontSize: 12.5,
                                                            mt: 0.3,
                                                        }}
                                                    >
                                                        {result.exam.subject.subjectName} •{" "}
                                                        {formatDate(result.endTime)}
                                                    </Typography>
                                                </Box>
                                            </Stack>

                                            <Stack
                                                direction="row"
                                                sx={{
                                                    alignItems: "center",
                                                    gap: 2.5,
                                                    flexWrap: "wrap",
                                                }}
                                            >
                                                <Box sx={{ textAlign: "right" }}>
                                                    <Typography
                                                        sx={{
                                                            fontWeight: 800,
                                                            color: "#FFFFFF",
                                                            fontSize: 15,
                                                            lineHeight: 1.1,
                                                        }}
                                                    >
                                                        {result.score}/{result.totalMarks}
                                                    </Typography>

                                                    <Typography
                                                        sx={{
                                                            color: "#B8CDE2",
                                                            fontSize: 12,
                                                        }}
                                                    >
                                                        {percentage}%
                                                    </Typography>
                                                </Box>

                                                <Chip
                                                    label={passed ? "Passed" : "Failed"}
                                                    size="small"
                                                    sx={{
                                                        fontWeight: 700,
                                                        fontSize: 11,
                                                        background: passed
                                                            ? "rgba(101,214,162,0.16)"
                                                            : "rgba(255,122,122,0.16)",
                                                        color: passed ? "#8CF0C4" : "#FF9A9A",
                                                        border: passed
                                                            ? "1px solid rgba(101,214,162,0.35)"
                                                            : "1px solid rgba(255,122,122,0.35)",
                                                    }}
                                                />

                                                <Button
                                                    variant="outlined"
                                                    size="small"
                                                    startIcon={<VisibilityOutlined />}
                                                    onClick={() =>
                                                        navigate(
                                                            `/student/review?attemptId=${result.id}`
                                                        )
                                                    }
                                                    sx={{
                                                        borderRadius: 1.5,
                                                        fontWeight: 600,
                                                        textTransform: "none",
                                                        fontSize: 12,
                                                        px: 1.5,
                                                        py: 0.6,
                                                        color: "#8CF0C4",
                                                        borderColor:
                                                            "rgba(101,214,162,0.4)",
                                                        transition: "all 0.2s ease",
                                                        "&:hover": {
                                                            borderColor: "#65D6A2",
                                                            background:
                                                                "rgba(101,214,162,0.12)",
                                                        },
                                                    }}
                                                >
                                                    View Details
                                                </Button>
                                            </Stack>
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

export default MyResults;