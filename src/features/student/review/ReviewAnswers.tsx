import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import api from "../../../services/api";

import {
    Box,
    Card,
    CardContent,
    Typography,
    Chip,
    Divider,
    Grid,
    CircularProgress,
    Alert,
    Stack,
} from "@mui/material";

import {
    CheckCircleOutlined,
    CancelOutlined,
    FactCheckOutlined,
    QuizOutlined,
    EmojiEventsOutlined,
} from "@mui/icons-material";

interface AnswerReviewResponse {
    questionId: number;
    questionText: string;
    selectedOptionLabel: string | null;
    selectedOptionText: string | null;
    correctOptionLabel: string | null;
    correctOptionText: string | null;
    correct: boolean;
}

function ReviewAnswers() {
    const [searchParams] = useSearchParams();

    const attemptId = searchParams.get("attemptId");

    const [reviewAnswers, setReviewAnswers] =
        useState<AnswerReviewResponse[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchReviewAnswers = async () => {
            try {
                setLoading(true);
                setError("");

                if (!attemptId) {
                    setError("Examination attempt ID was not provided.");
                    return;
                }

                const response = await api.get<AnswerReviewResponse[]>(
                    `/student-answers/review/${attemptId}`
                );

                setReviewAnswers(response.data);
            } catch (err) {
                console.error("Failed to load answer review:", err);
                setError("Failed to load examination answers. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchReviewAnswers();
    }, [attemptId]);

    const totalQuestions = reviewAnswers.length;

    const correctAnswers = reviewAnswers.filter(
        (answer) => answer.correct
    ).length;

    const incorrectAnswers = totalQuestions - correctAnswers;

    const percentage =
        totalQuestions > 0
            ? Math.round((correctAnswers / totalQuestions) * 100)
            : 0;

    const summaryCards = [
        {
            title: "Total Questions",
            value: totalQuestions,
            icon: <QuizOutlined sx={{ fontSize: 76 }} />,
            gradient: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
            glow: "rgba(59,130,246,0.35)",
        },
        {
            title: "Correct Answers",
            value: correctAnswers,
            icon: <CheckCircleOutlined sx={{ fontSize: 76 }} />,
            gradient: "linear-gradient(135deg, #65D6A2 0%, #3BAF85 100%)",
            glow: "rgba(101,214,162,0.35)",
        },
        {
            title: "Incorrect Answers",
            value: incorrectAnswers,
            icon: <CancelOutlined sx={{ fontSize: 76 }} />,
            gradient: "linear-gradient(135deg, #FF7A7A 0%, #D64545 100%)",
            glow: "rgba(255,122,122,0.35)",
        },
    ];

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
            <Box sx={{ position: "relative", zIndex: 1, maxWidth: 1200, mx: "auto" }}>
                {/* Page Heading */}
                <Box sx={{ mb: 3.5 }}>
                    <Typography
                        variant="h5"
                        sx={{ fontWeight: 800, color: "#FFFFFF", letterSpacing: -0.5 }}
                    >
                        Review Examination Answers
                    </Typography>

                    <Typography sx={{ color: "#B8CDE2", fontSize: 13.5, mt: 0.5 }}>
                        Review your selected answers and compare them with the correct answers.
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

                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
                        <CircularProgress sx={{ color: "#65D6A2" }} />
                    </Box>
                ) : (
                    !error && (
                        <>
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
                                            <CardContent
                                                sx={{
                                                    p: 3,
                                                    position: "relative",
                                                    zIndex: 1,
                                                }}
                                            >
                                                <Typography
                                                    variant="h4"
                                                    sx={{
                                                        fontWeight: 800,
                                                        lineHeight: 1.1,
                                                        mb: 0.5,
                                                    }}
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

                            {/* Performance */}
                            <Card
                                sx={{
                                    mb: 4,
                                    borderRadius: 3,
                                    background:
                                        "linear-gradient(135deg, rgba(101,214,162,0.12), rgba(59,130,246,0.12))",
                                    backdropFilter: "blur(24px)",
                                    border: "1px solid rgba(101,214,162,0.25)",
                                    boxShadow:
                                        "0 24px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
                                }}
                            >
                                <CardContent
                                    sx={{
                                        p: { xs: 2.5, md: 3 },
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 2.5,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 56,
                                            height: 56,
                                            borderRadius: 2,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            background:
                                                "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))",
                                            border: "1px solid rgba(255,255,255,0.15)",
                                            color: "#8CF0C4",
                                            flexShrink: 0,
                                        }}
                                    >
                                        <FactCheckOutlined sx={{ fontSize: 30 }} />
                                    </Box>

                                    <Box>
                                        <Typography
                                            sx={{
                                                color: "#8CF0C4",
                                                fontSize: 12,
                                                fontWeight: 700,
                                                letterSpacing: 0.8,
                                                textTransform: "uppercase",
                                            }}
                                        >
                                            Examination Performance
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            sx={{
                                                fontWeight: 800,
                                                color: "#FFFFFF",
                                                lineHeight: 1.2,
                                            }}
                                        >
                                            {percentage}%
                                        </Typography>
                                    </Box>

                                    <EmojiEventsOutlined
                                        sx={{
                                            ml: "auto",
                                            fontSize: 44,
                                            color: "rgba(140,240,196,0.35)",
                                        }}
                                    />
                                </CardContent>
                            </Card>

                            {/* Questions Review */}
                            <Stack
                                direction="row"
                                sx={{
                                    alignItems: "center",
                                    gap: 1.5,
                                    mb: 2.5,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 1.5,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background:
                                            "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))",
                                        border: "1px solid rgba(255,255,255,0.15)",
                                        color: "#8CF0C4",
                                    }}
                                >
                                    <QuizOutlined sx={{ fontSize: 18 }} />
                                </Box>

                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 700,
                                        color: "#FFFFFF",
                                        fontSize: 16,
                                    }}
                                >
                                    Questions and Answers
                                </Typography>

                                <Chip
                                    label={`${totalQuestions} questions`}
                                    size="small"
                                    sx={{
                                        ml: 1,
                                        background: "rgba(101,214,162,0.16)",
                                        color: "#8CF0C4",
                                        fontWeight: 700,
                                        fontSize: 11,
                                        border: "1px solid rgba(101,214,162,0.35)",
                                    }}
                                />
                            </Stack>

                            {reviewAnswers.length === 0 ? (
                                <Card
                                    sx={{
                                        borderRadius: 3,
                                        background: "rgba(255,255,255,0.06)",
                                        backdropFilter: "blur(24px)",
                                        border: "1px solid rgba(255,255,255,0.12)",
                                    }}
                                >
                                    <CardContent sx={{ textAlign: "center", py: 5 }}>
                                        <QuizOutlined
                                            sx={{
                                                fontSize: 48,
                                                color: "rgba(184,205,226,0.3)",
                                                mb: 1.5,
                                            }}
                                        />
                                        <Typography sx={{ color: "#B8CDE2", fontSize: 14 }}>
                                            No answers found for this examination.
                                        </Typography>
                                    </CardContent>
                                </Card>
                            ) : (
                                <Stack spacing={2.5}>
                                    {reviewAnswers.map((answer, index) => (
                                        <Card
                                            key={answer.questionId}
                                            sx={{
                                                borderRadius: 3,
                                                background: "rgba(255,255,255,0.06)",
                                                backdropFilter: "blur(24px)",
                                                border: "1px solid rgba(255,255,255,0.12)",
                                                boxShadow:
                                                    "0 24px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
                                                transition: "all 0.25s ease",
                                                "&:hover": {
                                                    borderColor: answer.correct
                                                        ? "rgba(101,214,162,0.4)"
                                                        : "rgba(255,122,122,0.4)",
                                                },
                                            }}
                                        >
                                            <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        justifyContent: "space-between",
                                                        alignItems: "center",
                                                        gap: 2,
                                                        mb: 2,
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            fontWeight: 700,
                                                            color: "#FFFFFF",
                                                            fontSize: 14.5,
                                                        }}
                                                    >
                                                        Question {index + 1}
                                                    </Typography>

                                                    <Chip
                                                        icon={
                                                            answer.correct ? (
                                                                <CheckCircleOutlined
                                                                    sx={{ fontSize: 14 }}
                                                                />
                                                            ) : (
                                                                <CancelOutlined
                                                                    sx={{ fontSize: 14 }}
                                                                />
                                                            )
                                                        }
                                                        label={
                                                            answer.correct
                                                                ? "Correct"
                                                                : "Incorrect"
                                                        }
                                                        size="small"
                                                        sx={{
                                                            fontWeight: 700,
                                                            fontSize: 11,
                                                            background: answer.correct
                                                                ? "rgba(101,214,162,0.16)"
                                                                : "rgba(255,122,122,0.16)",
                                                            color: answer.correct
                                                                ? "#8CF0C4"
                                                                : "#FF9A9A",
                                                            border: answer.correct
                                                                ? "1px solid rgba(101,214,162,0.35)"
                                                                : "1px solid rgba(255,122,122,0.35)",
                                                        }}
                                                    />
                                                </Box>

                                                <Typography
                                                    sx={{
                                                        fontWeight: 600,
                                                        color: "#C9DCEC",
                                                        fontSize: 14,
                                                        lineHeight: 1.6,
                                                        mb: 2.5,
                                                    }}
                                                >
                                                    {answer.questionText}
                                                </Typography>

                                                <Divider
                                                    sx={{
                                                        mb: 2.5,
                                                        borderColor:
                                                            "rgba(255,255,255,0.08)",
                                                    }}
                                                />

                                                {/* Selected Answer */}
                                                <Box sx={{ mb: 2 }}>
                                                    <Typography
                                                        sx={{
                                                            color: "#8AA5BF",
                                                            fontSize: 11.5,
                                                            fontWeight: 700,
                                                            letterSpacing: 0.6,
                                                            textTransform: "uppercase",
                                                            mb: 1,
                                                        }}
                                                    >
                                                        Your Answer
                                                    </Typography>

                                                    <Box
                                                        sx={{
                                                            p: 2,
                                                            borderRadius: 2,
                                                            background: answer.correct
                                                                ? "rgba(101,214,162,0.12)"
                                                                : "rgba(255,122,122,0.12)",
                                                            border: answer.correct
                                                                ? "1px solid rgba(101,214,162,0.3)"
                                                                : "1px solid rgba(255,122,122,0.3)",
                                                        }}
                                                    >
                                                        <Typography
                                                            sx={{
                                                                fontWeight: 700,
                                                                color: answer.correct
                                                                    ? "#8CF0C4"
                                                                    : "#FF9A9A",
                                                                fontSize: 13.5,
                                                            }}
                                                        >
                                                            {answer.selectedOptionLabel
                                                                ? `${answer.selectedOptionLabel}. ${answer.selectedOptionText}`
                                                                : "Not Answered"}
                                                        </Typography>
                                                    </Box>
                                                </Box>

                                                {/* Correct Answer */}
                                                <Box>
                                                    <Typography
                                                        sx={{
                                                            color: "#8AA5BF",
                                                            fontSize: 11.5,
                                                            fontWeight: 700,
                                                            letterSpacing: 0.6,
                                                            textTransform: "uppercase",
                                                            mb: 1,
                                                        }}
                                                    >
                                                        Correct Answer
                                                    </Typography>

                                                    <Box
                                                        sx={{
                                                            p: 2,
                                                            borderRadius: 2,
                                                            background:
                                                                "rgba(101,214,162,0.12)",
                                                            border:
                                                                "1px solid rgba(101,214,162,0.3)",
                                                        }}
                                                    >
                                                        <Typography
                                                            sx={{
                                                                fontWeight: 700,
                                                                color: "#8CF0C4",
                                                                fontSize: 13.5,
                                                            }}
                                                        >
                                                            {answer.correctOptionLabel
                                                                ? `${answer.correctOptionLabel}. ${answer.correctOptionText}`
                                                                : "Correct answer unavailable"}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </Stack>
                            )}
                        </>
                    )
                )}
            </Box>
        </Box>
    );
}

export default ReviewAnswers;