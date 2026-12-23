import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    MenuItem,
    Stack,
    TextField,
    Typography,
    Chip,
    Divider,
} from "@mui/material";

import {
    Add,
    Edit,
    Delete,
    HelpOutlined,
    QuizOutlined,
    SubjectOutlined,
    GradeOutlined,
    TuneOutlined,
} from "@mui/icons-material";

import { useSnackbar } from "notistack";

import questionService from "./questionService";
import type { Question, QuestionRequest } from "./questionService";

import examService from "../exams/examService";
import type { Exam } from "../exams/examService";

const initialForm: QuestionRequest = {
    questionText: "",
    marks: 1,
    exam: {
        id: 0,
    },
};

function QuestionsPage() {
    const { enqueueSnackbar } = useSnackbar();
    const navigate = useNavigate();

    const [questions, setQuestions] = useState<Question[]>([]);
    const [exams, setExams] = useState<Exam[]>([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [open, setOpen] = useState(false);

    const [editingId, setEditingId] = useState<number | null>(null);
    const [selectedExamId, setSelectedExamId] = useState<number | "">("");

    const [form, setForm] = useState<QuestionRequest>(initialForm);

    const loadData = async () => {
        try {
            setLoading(true);

            const [questionData, examData] = await Promise.all([
                questionService.getAllQuestions(),
                examService.getAllExams(),
            ]);

            setQuestions(questionData);
            setExams(examData);
        } catch {
            enqueueSnackbar("Failed to load questions or exams.", {
                variant: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleOpenAdd = () => {
        setEditingId(null);
        setForm(initialForm);
        setOpen(true);
    };

    const handleEdit = (question: Question) => {
        setEditingId(question.id);

        setForm({
            questionText: question.questionText,
            marks: question.marks,
            exam: {
                id: question.exam.id,
            },
        });

        setOpen(true);
    };

    const handleSave = async () => {
        if (
            !form.questionText.trim() ||
            form.marks <= 0 ||
            form.exam.id === 0
        ) {
            enqueueSnackbar("Please fill in all required fields.", {
                variant: "warning",
            });
            return;
        }

        try {
            setSaving(true);

            if (editingId !== null) {
                await questionService.updateQuestion(editingId, form);

                enqueueSnackbar("Question updated successfully.", {
                    variant: "success",
                });
            } else {
                await questionService.addQuestion(form);

                enqueueSnackbar("Question added successfully.", {
                    variant: "success",
                });
            }

            setOpen(false);
            await loadData();
        } catch {
            enqueueSnackbar("Unable to save question.", {
                variant: "error",
            });
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this question?"
        );

        if (!confirmed) return;

        try {
            await questionService.deleteQuestion(id);

            enqueueSnackbar("Question deleted successfully.", {
                variant: "success",
            });

            await loadData();
        } catch {
            enqueueSnackbar("Unable to delete question.", {
                variant: "error",
            });
        }
    };

    const handleManageOptions = (questionId: number) => {
        navigate(`/admin/options?questionId=${questionId}`);
    };

    const filteredQuestions =
        selectedExamId === ""
            ? questions
            : questions.filter(
                  (question) => question.exam.id === selectedExamId
              );

    const inputSx = {
        "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            background: "#FFFFFF",
            transition: "all 0.2s ease",
            "& fieldset": {
                borderColor: "rgba(23,59,103,0.18)",
            },
            "&:hover fieldset": {
                borderColor: "rgba(23,59,103,0.35)",
            },
            "&.Mui-focused": {
                boxShadow: "0 0 0 3px rgba(23,59,103,0.10)",
            },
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
                padding: { xs: 2, md: 4 },
                "&::before": {
                    content: '""',
                    position: "absolute",
                    width: 420,
                    height: 420,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(101,214,162,0.18) 0%, transparent 70%)",
                    top: -160,
                    right: -120,
                    filter: "blur(20px)",
                    pointerEvents: "none",
                },
                "&::after": {
                    content: '""',
                    position: "absolute",
                    width: 340,
                    height: 340,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(59,130,246,0.20) 0%, transparent 70%)",
                    bottom: -140,
                    left: -100,
                    filter: "blur(20px)",
                    pointerEvents: "none",
                },
            }}
        >
            <Box
                sx={{
                    position: "relative",
                    zIndex: 1,
                    maxWidth: 1200,
                    mx: "auto",
                }}
            >
                {/* Page Header */}
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    sx={{
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", sm: "center" },
                        gap: 2,
                        mb: 3,
                    }}
                >
                    <Box>
                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: 800,
                                color: "#FFFFFF",
                                letterSpacing: -0.5,
                            }}
                        >
                            Questions Management
                        </Typography>

                        <Typography
                            sx={{
                                color: "#B8CDE2",
                                fontSize: 13.5,
                                mt: 0.5,
                            }}
                        >
                            Manage questions for your examinations
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={handleOpenAdd}
                        sx={{
                            borderRadius: 2,
                            fontWeight: 700,
                            textTransform: "none",
                            px: 2.5,
                            py: 1,
                            background:
                                "linear-gradient(135deg, #65D6A2 0%, #3BAF85 100%)",
                            color: "#0B1B2B",
                            boxShadow: "0 8px 24px rgba(101,214,162,0.30)",
                            transition: "all 0.25s ease",
                            "&:hover": {
                                background:
                                    "linear-gradient(135deg, #7EE8B5 0%, #4DC496 100%)",
                                boxShadow:
                                    "0 12px 30px rgba(101,214,162,0.40)",
                                transform: "translateY(-1px)",
                            },
                        }}
                    >
                        Add Question
                    </Button>
                </Stack>

                {/* Exam Filter */}
                <Card
                    sx={{
                        mb: 3,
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
                                sx={{ color: "#8CF0C4", fontSize: 20 }}
                            />
                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    color: "#FFFFFF",
                                    fontSize: 14,
                                }}
                            >
                                Filter Questions
                            </Typography>
                        </Stack>

                        <TextField
                            label="Filter by Exam"
                            select
                            fullWidth
                            size="small"
                            value={selectedExamId}
                            onChange={(event) =>
                                setSelectedExamId(
                                    event.target.value === ""
                                        ? ""
                                        : Number(event.target.value)
                                )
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
                            <MenuItem value="">All Exams</MenuItem>

                            {exams.map((exam) => (
                                <MenuItem key={exam.id} value={exam.id}>
                                    {exam.examTitle}
                                </MenuItem>
                            ))}
                        </TextField>
                    </CardContent>
                </Card>

                {/* Questions List */}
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
                                sx={{
                                    fontWeight: 700,
                                    color: "#FFFFFF",
                                    fontSize: 16,
                                }}
                            >
                                All Questions ({filteredQuestions.length})
                            </Typography>

                            <Chip
                                label={`${filteredQuestions.length} total`}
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

                        <Divider
                            sx={{
                                mb: 2.5,
                                borderColor: "rgba(255,255,255,0.08)",
                            }}
                        />

                        {loading ? (
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    p: 4,
                                }}
                            >
                                <CircularProgress sx={{ color: "#65D6A2" }} />
                            </Box>
                        ) : filteredQuestions.length === 0 ? (
                            <Box
                                sx={{
                                    textAlign: "center",
                                    py: 5,
                                }}
                            >
                                <HelpOutlined
                                    sx={{
                                        fontSize: 48,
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
                                    No questions found.
                                </Typography>
                            </Box>
                        ) : (
                            <Stack spacing={1.5}>
                                {filteredQuestions.map((question, index) => (
                                    <Box
                                        key={question.id}
                                        sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            gap: 2,
                                            p: 2,
                                            borderRadius: 2,
                                            background:
                                                "rgba(255,255,255,0.04)",
                                            border:
                                                "1px solid rgba(255,255,255,0.08)",
                                            transition: "all 0.25s ease",
                                            "&:hover": {
                                                background:
                                                    "rgba(255,255,255,0.08)",
                                                borderColor:
                                                    "rgba(101,214,162,0.35)",
                                                transform:
                                                    "translateX(4px)",
                                            },
                                        }}
                                    >
                                        {/* Question Information */}
                                        <Stack
                                            direction="row"
                                            sx={{
                                                alignItems: "center",
                                                gap: 2,
                                                flex: 1,
                                                minWidth: 0,
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    width: 44,
                                                    height: 44,
                                                    borderRadius: 2,
                                                    flexShrink: 0,
                                                    background:
                                                        "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))",
                                                    border:
                                                        "1px solid rgba(255,255,255,0.15)",
                                                }}
                                            >
                                                <HelpOutlined
                                                    sx={{
                                                        color: "#65D6A2",
                                                        fontSize: 22,
                                                    }}
                                                />
                                            </Box>

                                            <Box sx={{ minWidth: 0 }}>
                                                <Typography
                                                    sx={{
                                                        fontWeight: 700,
                                                        color: "#FFFFFF",
                                                        fontSize: 14.5,
                                                    }}
                                                >
                                                    Question {index + 1}
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        color: "#C9DCEC",
                                                        fontSize: 13,
                                                        my: 0.5,
                                                        lineHeight: 1.5,
                                                    }}
                                                >
                                                    {question.questionText}
                                                </Typography>

                                                <Stack
                                                    direction="row"
                                                    sx={{
                                                        flexWrap: "wrap",
                                                        gap: 1.5,
                                                        mt: 0.5,
                                                    }}
                                                >
                                                    <Stack
                                                        direction="row"
                                                        sx={{
                                                            alignItems:
                                                                "center",
                                                            gap: 0.5,
                                                        }}
                                                    >
                                                        <QuizOutlined
                                                            sx={{
                                                                fontSize: 14,
                                                                color: "#8AA5BF",
                                                            }}
                                                        />
                                                        <Typography
                                                            sx={{
                                                                color: "#B8CDE2",
                                                                fontSize: 12,
                                                            }}
                                                        >
                                                            {
                                                                question.exam
                                                                    ?.examTitle
                                                            }
                                                        </Typography>
                                                    </Stack>

                                                    <Stack
                                                        direction="row"
                                                        sx={{
                                                            alignItems:
                                                                "center",
                                                            gap: 0.5,
                                                        }}
                                                    >
                                                        <GradeOutlined
                                                            sx={{
                                                                fontSize: 14,
                                                                color: "#8AA5BF",
                                                            }}
                                                        />
                                                        <Typography
                                                            sx={{
                                                                color: "#B8CDE2",
                                                                fontSize: 12,
                                                            }}
                                                        >
                                                            Marks:{" "}
                                                            {question.marks}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                            </Box>
                                        </Stack>

                                        {/* Question Actions */}
                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            sx={{
                                                alignItems: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                onClick={() =>
                                                    handleManageOptions(
                                                        question.id
                                                    )
                                                }
                                                startIcon={
                                                    <SubjectOutlined fontSize="small" />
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
                                                Options
                                            </Button>

                                            <IconButton
                                                color="primary"
                                                onClick={() =>
                                                    handleEdit(question)
                                                }
                                                sx={{
                                                    color: "#8CF0C4",
                                                    "&:hover": {
                                                        background:
                                                            "rgba(101,214,162,0.15)",
                                                    },
                                                }}
                                            >
                                                <Edit fontSize="small" />
                                            </IconButton>

                                            <IconButton
                                                color="error"
                                                onClick={() =>
                                                    handleDelete(question.id)
                                                }
                                                sx={{
                                                    color: "#FF7A7A",
                                                    "&:hover": {
                                                        background:
                                                            "rgba(255,122,122,0.15)",
                                                    },
                                                }}
                                            >
                                                <Delete fontSize="small" />
                                            </IconButton>
                                        </Stack>
                                    </Box>
                                ))}
                            </Stack>
                        )}
                    </CardContent>
                </Card>
            </Box>

            {/* Add/Edit Question Dialog */}
            <Dialog
                open={open}
                onClose={() => !saving && setOpen(false)}
                fullWidth
                maxWidth="sm"
                slotProps={{
                    paper: {
                        sx: {
                            borderRadius: 3,
                            background:
                                "linear-gradient(180deg, #FFFFFF 0%, #F5F8FC 100%)",
                            boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
                        },
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        fontWeight: 800,
                        color: "#0F2740",
                        fontSize: 18,
                        pb: 1,
                    }}
                >
                    {editingId !== null ? "Edit Question" : "Add Question"}
                </DialogTitle>

                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField
                            label="Select Exam"
                            select
                            fullWidth
                            required
                            value={form.exam.id || ""}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    exam: {
                                        id: Number(event.target.value),
                                    },
                                })
                            }
                            sx={inputSx}
                        >
                            {exams.map((exam) => (
                                <MenuItem key={exam.id} value={exam.id}>
                                    {exam.examTitle}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            label="Question Text"
                            fullWidth
                            required
                            multiline
                            rows={4}
                            value={form.questionText}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    questionText: event.target.value,
                                })
                            }
                            sx={inputSx}
                        />

                        <TextField
                            label="Marks"
                            type="number"
                            fullWidth
                            required
                            value={form.marks}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    marks: Number(event.target.value),
                                })
                            }
                            sx={inputSx}
                        />
                    </Stack>
                </DialogContent>

                <DialogActions sx={{ p: 2.5, gap: 1 }}>
                    <Button
                        onClick={() => setOpen(false)}
                        disabled={saving}
                        sx={{
                            textTransform: "none",
                            fontWeight: 600,
                            color: "#5A7BA0",
                            borderRadius: 2,
                            px: 2,
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleSave}
                        disabled={saving || exams.length === 0}
                        sx={{
                            borderRadius: 2,
                            fontWeight: 700,
                            textTransform: "none",
                            px: 3,
                            py: 0.8,
                            background:
                                "linear-gradient(135deg, #173B67 0%, #1F5A8C 100%)",
                            boxShadow:
                                "0 8px 24px rgba(23,59,103,0.30)",
                            transition: "all 0.25s ease",
                            "&:hover": {
                                background:
                                    "linear-gradient(135deg, #0F2740 0%, #173B67 100%)",
                                boxShadow:
                                    "0 12px 30px rgba(23,59,103,0.40)",
                                transform: "translateY(-1px)",
                            },
                            "&.Mui-disabled": {
                                background: "#B8CDE2",
                                color: "#FFFFFF",
                            },
                        }}
                    >
                        {saving ? "Saving..." : "Save Question"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default QuestionsPage;