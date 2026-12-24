
import { useEffect, useState } from "react";

import {
    Alert,
    Box,
    Card,
    CardContent,
    CircularProgress,
    Radio,
    RadioGroup,
    FormControlLabel,
    Typography,
    Chip,
} from "@mui/material";

import { useParams } from "react-router-dom";
import { useSnackbar } from "notistack";

import studentExamService from "./studentExamService";

import type {
    ExamQuestion,
    ExamOption,
} from "./studentExamService";

interface QuestionWithOptions extends ExamQuestion {
    options: ExamOption[];
}

function StudentExamPage() {
    const { attemptId, examId } = useParams();
    const { enqueueSnackbar } = useSnackbar();

    const [questions, setQuestions] = useState<QuestionWithOptions[]>([]);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
    const [loading, setLoading] = useState(true);
    const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Load questions, options and previously saved answers
    useEffect(() => {
        const loadExam = async () => {
            try {
                if (!examId || !attemptId) return;

                const questionData =
                    await studentExamService.getQuestions(Number(examId));

                const questionsWithOptions = await Promise.all(
                    questionData.map(async (question) => {
                        const options =
                            await studentExamService.getOptions(question.id);

                        return {
                            ...question,
                            options,
                        };
                    })
                );

                setQuestions(questionsWithOptions);

                const savedAnswers =
                    await studentExamService.getSavedAnswers(Number(attemptId));

                const answersMap: Record<number, number> = {};

                savedAnswers.forEach((answer) => {
                    if (answer.optionId !== null) {
                        answersMap[answer.questionId] = answer.optionId;
                    }
                });

                setSelectedAnswers(answersMap);

            } catch (error) {
                console.error("Error loading examination:", error);

                enqueueSnackbar(
                    "Failed to load examination questions or saved answers.",
                    { variant: "error" }
                );

            } finally {
                setLoading(false);
            }
        };

        loadExam();

    }, [examId, attemptId, enqueueSnackbar]);

    // Load remaining time from backend
    useEffect(() => {
        const loadRemainingTime = async () => {
            try {
                if (!attemptId) return;

                const seconds =
                    await studentExamService.getRemainingTime(
                        Number(attemptId)
                    );

                setRemainingSeconds(seconds);

            } catch (error) {
                console.error("Remaining time error:", error);

                enqueueSnackbar(
                    "Failed to load examination time.",
                    { variant: "error" }
                );
            }
        };

        loadRemainingTime();

    }, [attemptId, enqueueSnackbar]);

    // Countdown timer
    useEffect(() => {
        if (
            remainingSeconds === null ||
            remainingSeconds <= 0 ||
            submitted
        ) {
            return;
        }

        const timer = setInterval(() => {
            setRemainingSeconds((previous) => {
                if (previous === null || previous <= 1) {
                    return 0;
                }

                return previous - 1;
            });
        }, 1000);

        return () => clearInterval(timer);

    }, [remainingSeconds, submitted]);

    // Format time
    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remaining = seconds % 60;

        return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
    };

    // Save selected answer
    const handleSelectAnswer = async (
        questionId: number,
        optionId: number
    ) => {
        try {
            if (!attemptId || submitted || submitting) return;

            await studentExamService.saveAnswer(
                Number(attemptId),
                questionId,
                optionId
            );

            setSelectedAnswers((previous) => ({
                ...previous,
                [questionId]: optionId,
            }));

            enqueueSnackbar("Answer saved successfully.", {
                variant: "success",
            });

        } catch (error) {
            console.error("Error saving answer:", error);

            enqueueSnackbar("Failed to save answer.", {
                variant: "error",
            });
        }
    };

    // Submit examination
    const handleSubmitExam = async () => {
        try {
            if (!attemptId || submitted || submitting) return;

            setSubmitting(true);

            await studentExamService.submitExam(Number(attemptId));

            setSubmitted(true);

            enqueueSnackbar("Examination submitted successfully.", {
                variant: "success",
            });

        } catch (error) {
            console.error("Submit examination error:", error);

            enqueueSnackbar("Failed to submit examination.", {
                variant: "error",
            });

        } finally {
            setSubmitting(false);
        }
    };

    // Auto submit when time expires
    useEffect(() => {
        if (
            remainingSeconds === 0 &&
            !submitted &&
            !submitting
        ) {
            handleSubmitExam();
        }
    }, [remainingSeconds, submitted, submitting]);

    if (loading || remainingSeconds === null) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "300px",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            {/* Header */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                    mb: 3,
                }}
            >
                <Typography
                    variant="h4"
                    sx={{ fontWeight: 700 }}
                >
                    Student Examination
                </Typography>

                <Chip
                    label={`Time Remaining: ${formatTime(remainingSeconds)}`}
                    color={remainingSeconds <= 300 ? "error" : "primary"}
                    sx={{
                        fontWeight: 700,
                        fontSize: 14,
                        px: 1,
                        py: 2,
                    }}
                />
            </Box>

            {submitted ? (
                <Alert severity="success">
                    Your examination has been submitted successfully.
                </Alert>
            ) : (
                <>
                    {questions.length === 0 ? (
                        <Alert severity="info">
                            No questions available for this examination.
                        </Alert>
                    ) : (
                        questions.map((question, index) => (
                            <Card
                                key={question.id}
                                sx={{ mb: 3, borderRadius: 2 }}
                            >
                                <CardContent>
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 700 }}
                                    >
                                        Question {index + 1}
                                    </Typography>

                                    <Typography sx={{ mt: 2, mb: 1 }}>
                                        {question.questionText}
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                        sx={{ mb: 2 }}
                                    >
                                        Marks: {question.marks}
                                    </Typography>

                                    <RadioGroup
                                        value={selectedAnswers[question.id] ?? ""}
                                        onChange={(event) =>
                                            handleSelectAnswer(
                                                question.id,
                                                Number(event.target.value)
                                            )
                                        }
                                    >
                                        {question.options.map((option) => (
                                            <FormControlLabel
                                                key={option.id}
                                                value={option.id}
                                                disabled={submitting}
                                                control={<Radio />}
                                                label={`${option.optionLabel}. ${option.optionText}`}
                                            />
                                        ))}
                                    </RadioGroup>
                                </CardContent>
                            </Card>
                        ))
                    )}

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            mb: 4,
                        }}
                    >
                        <button
                            type="button"
                            disabled={submitting}
                            onClick={handleSubmitExam}
                        >
                            {submitting
                                ? "Submitting..."
                                : "Submit Examination"}
                        </button>
                    </Box>
                </>
            )}
        </Box>
    );
}

export default StudentExamPage;
