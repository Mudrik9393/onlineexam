
import {
    Box,
    Card,
    CardContent,
    Typography,
    Chip,
    Divider,
    Grid,
} from "@mui/material";

import {
    CheckCircleOutlined,
    CancelOutlined,
    FactCheckOutlined,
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

// Sample data matching the backend DTO
const reviewAnswers: AnswerReviewResponse[] = [
    {
        questionId: 1,
        questionText: "What is the primary function of a computer's CPU?",
        selectedOptionLabel: "A",
        selectedOptionText: "To process instructions",
        correctOptionLabel: "A",
        correctOptionText: "To process instructions",
        correct: true,
    },
    {
        questionId: 2,
        questionText: "Which language is commonly used for database queries?",
        selectedOptionLabel: "B",
        selectedOptionText: "Java",
        correctOptionLabel: "C",
        correctOptionText: "SQL",
        correct: false,
    },
    {
        questionId: 3,
        questionText: "What does HTML stand for?",
        selectedOptionLabel: "A",
        selectedOptionText: "HyperText Markup Language",
        correctOptionLabel: "A",
        correctOptionText: "HyperText Markup Language",
        correct: true,
    },
];

function ReviewAnswers() {
    const totalQuestions = reviewAnswers.length;

    const correctAnswers = reviewAnswers.filter(
        (answer) => answer.correct
    ).length;

    const incorrectAnswers = totalQuestions - correctAnswers;

    const percentage =
        totalQuestions > 0
            ? Math.round((correctAnswers / totalQuestions) * 100)
            : 0;

    return (
        <Box>
            {/* Page Heading */}
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, color: "#173B67" }}
                >
                    Review Examination Answers
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    Review your selected answers and compare them with the correct answers.
                </Typography>
            </Box>

            {/* Summary */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 4 }}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="body2" color="text.secondary">
                                Total Questions
                            </Typography>

                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 700, color: "#173B67", mt: 1 }}
                            >
                                {totalQuestions}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="body2" color="text.secondary">
                                Correct Answers
                            </Typography>

                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 700, color: "#2E7D32", mt: 1 }}
                            >
                                {correctAnswers}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="body2" color="text.secondary">
                                Incorrect Answers
                            </Typography>

                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 700, color: "#D32F2F", mt: 1 }}
                            >
                                {incorrectAnswers}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Performance */}
            <Card sx={{ borderRadius: 3, mb: 4 }}>
                <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <FactCheckOutlined
                        sx={{ fontSize: 40, color: "#2196F3" }}
                    />

                    <Box>
                        <Typography variant="body2" color="text.secondary">
                            Examination Performance
                        </Typography>

                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 700, color: "#173B67" }}
                        >
                            {percentage}%
                        </Typography>
                    </Box>
                </CardContent>
            </Card>

            {/* Questions Review */}
            <Typography
                variant="h6"
                sx={{ fontWeight: 700, color: "#173B67", mb: 2 }}
            >
                Questions and Answers
            </Typography>

            {reviewAnswers.map((answer, index) => (
                <Card
                    key={answer.questionId}
                    sx={{
                        borderRadius: 3,
                        mb: 3,
                        boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                    }}
                >
                    <CardContent sx={{ p: 3 }}>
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
                                variant="subtitle1"
                                sx={{ fontWeight: 700, color: "#173B67" }}
                            >
                                Question {index + 1}
                            </Typography>

                            <Chip
                                icon={
                                    answer.correct
                                        ? <CheckCircleOutlined />
                                        : <CancelOutlined />
                                }
                                label={answer.correct ? "Correct" : "Incorrect"}
                                color={answer.correct ? "success" : "error"}
                            />
                        </Box>

                        <Typography sx={{ fontWeight: 500, mb: 3 }}>
                            {answer.questionText}
                        </Typography>

                        <Divider sx={{ mb: 2 }} />

                        {/* Selected Answer */}
                        <Box sx={{ mb: 2 }}>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mb: 1 }}
                            >
                                Your Answer
                            </Typography>

                            <Box
                                sx={{
                                    p: 2,
                                    borderRadius: 2,
                                    backgroundColor: answer.correct
                                        ? "#E8F5E9"
                                        : "#FFEBEE",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontWeight: 600,
                                        color: answer.correct
                                            ? "#2E7D32"
                                            : "#D32F2F",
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
                                variant="body2"
                                color="text.secondary"
                                sx={{ mb: 1 }}
                            >
                                Correct Answer
                            </Typography>

                            <Box
                                sx={{
                                    p: 2,
                                    borderRadius: 2,
                                    backgroundColor: "#E8F5E9",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontWeight: 600,
                                        color: "#2E7D32",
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
        </Box>
    );
}

export default ReviewAnswers;
