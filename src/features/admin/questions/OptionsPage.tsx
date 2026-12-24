import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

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
    FormControlLabel,
    Checkbox,
    Chip,
    Divider,
} from "@mui/material";

import {
    Add,
    Edit,
    Delete,
    CheckCircleOutlined,
    CancelOutlined,
    TuneOutlined,
    HelpOutlined,
    ListAltOutlined,
} from "@mui/icons-material";
import { useSnackbar } from "notistack";

import optionService from "./optionService";
import type { Option, OptionRequest } from "./optionService";

import questionService from "./questionService";
import type { Question } from "./questionService";

const initialForm: OptionRequest = {
    optionLabel: "A",
    optionText: "",
    correctAnswer: false,
    question: {
        id: 0,
    },
};

function OptionsPage() {
    const { enqueueSnackbar } = useSnackbar();

    const [searchParams] = useSearchParams();

    const questionIdFromUrl =
        Number(searchParams.get("questionId")) || "";

    const [options, setOptions] = useState<Option[]>([]);
    const [questions, setQuestions] = useState<Question[]>([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [open, setOpen] = useState(false);

    const [editingId, setEditingId] = useState<number | null>(null);

    const [selectedQuestionId, setSelectedQuestionId] =
        useState<number | "">(questionIdFromUrl);

    const [form, setForm] = useState<OptionRequest>({
        ...initialForm,
        question: {
            id: questionIdFromUrl || 0,
        },
    });

    const loadData = async () => {
        try {
            setLoading(true);

            const [optionData, questionData] = await Promise.all([
                optionService.getAllOptions(),
                questionService.getAllQuestions(),
            ]);

            setOptions(optionData);
            setQuestions(questionData);
        } catch {
            enqueueSnackbar("Failed to load options or questions.", {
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

        setForm({
            ...initialForm,
            question: {
                id: selectedQuestionId || 0,
            },
        });

        setOpen(true);
    };

    const handleEdit = (option: Option) => {
        setEditingId(option.id);

        setForm({
            optionLabel: option.optionLabel,
            optionText: option.optionText,
            correctAnswer: option.correctAnswer,
            question: {
                id: option.question.id,
            },
        });

        setOpen(true);
    };

    const handleSave = async () => {
        if (
            !form.optionLabel.trim() ||
            !form.optionText.trim() ||
            form.question.id === 0
        ) {
            enqueueSnackbar("Please fill in all required fields.", {
                variant: "warning",
            });
            return;
        }

        try {
            setSaving(true);

            if (editingId !== null) {
                await optionService.updateOption(editingId, form);

                enqueueSnackbar("Option updated successfully.", {
                    variant: "success",
                });
            } else {
                await optionService.addOption(form);

                enqueueSnackbar("Option added successfully.", {
                    variant: "success",
                });
            }

            setOpen(false);
            await loadData();
        } catch {
            enqueueSnackbar("Unable to save option.", {
                variant: "error",
            });
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this option?"
        );

        if (!confirmed) return;

        try {
            await optionService.deleteOption(id);

            enqueueSnackbar("Option deleted successfully.", {
                variant: "success",
            });

            await loadData();
        } catch {
            enqueueSnackbar("Unable to delete option.", {
                variant: "error",
            });
        }
    };

    const filteredOptions =
        selectedQuestionId === ""
            ? options
            : options.filter(
                  (option) =>
                      option.question.id === selectedQuestionId
              );

    const selectedQuestion = questions.find(
        (question) => question.id === selectedQuestionId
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
                {/* Header */}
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
                            Options Management
                        </Typography>

                        <Typography
                            sx={{
                                color: "#B8CDE2",
                                fontSize: 13.5,
                                mt: 0.5,
                            }}
                        >
                            Manage answer options for examination questions
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={handleOpenAdd}
                        disabled={questions.length === 0}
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
                            "&.Mui-disabled": {
                                background: "rgba(101,214,162,0.2)",
                                color: "rgba(11,27,43,0.5)",
                            },
                        }}
                    >
                        Add Option
                    </Button>
                </Stack>

                {/* Filter by Question */}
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
                                Filter Options
                            </Typography>
                        </Stack>

                        <TextField
                            label="Filter by Question"
                            select
                            fullWidth
                            size="small"
                            value={selectedQuestionId}
                            onChange={(event) => {
                                const value =
                                    event.target.value === ""
                                        ? ""
                                        : Number(event.target.value);

                                setSelectedQuestionId(value);
                            }}
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 2,
                                    background: "rgba(255,255,255,0.95)",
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
                            }}
                        >
                            <MenuItem value="">All Questions</MenuItem>

                            {questions.map((question) => (
                                <MenuItem key={question.id} value={question.id}>
                                    {question.questionText}
                                </MenuItem>
                            ))}
                        </TextField>
                    </CardContent>
                </Card>

                {/* Selected Question Info */}
                {selectedQuestion && (
                    <Card
                        sx={{
                            mb: 3,
                            borderRadius: 3,
                            background:
                                "linear-gradient(135deg, rgba(101,214,162,0.12), rgba(59,130,246,0.12))",
                            backdropFilter: "blur(24px)",
                            border: "1px solid rgba(101,214,162,0.25)",
                            boxShadow:
                                "0 24px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
                        }}
                    >
                        <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
                            <Stack
                                direction="row"
                                sx={{
                                    alignItems: "center",
                                    gap: 1.2,
                                    mb: 1,
                                }}
                            >
                                <HelpOutlined
                                    sx={{ color: "#8CF0C4", fontSize: 18 }}
                                />
                                <Typography
                                    sx={{
                                        fontWeight: 700,
                                        color: "#8CF0C4",
                                        fontSize: 12,
                                        textTransform: "uppercase",
                                        letterSpacing: 0.8,
                                    }}
                                >
                                    Selected Question
                                </Typography>
                            </Stack>

                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    color: "#FFFFFF",
                                    fontSize: 14.5,
                                    lineHeight: 1.5,
                                    mt: 0.5,
                                }}
                            >
                                {selectedQuestion.questionText}
                            </Typography>

                            <Chip
                                label={`Marks: ${selectedQuestion.marks}`}
                                size="small"
                                sx={{
                                    mt: 1.5,
                                    background: "rgba(101,214,162,0.16)",
                                    color: "#8CF0C4",
                                    fontWeight: 700,
                                    fontSize: 11,
                                    border: "1px solid rgba(101,214,162,0.35)",
                                }}
                            />
                        </CardContent>
                    </Card>
                )}

                {/* Options List */}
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
                                All Options ({filteredOptions.length})
                            </Typography>

                            <Chip
                                label={`${filteredOptions.length} total`}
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
                        ) : filteredOptions.length === 0 ? (
                            <Box sx={{ textAlign: "center", py: 5 }}>
                                <ListAltOutlined
                                    sx={{
                                        fontSize: 48,
                                        color: "rgba(184,205,226,0.3)",
                                        mb: 1.5,
                                    }}
                                />
                                <Typography sx={{ color: "#B8CDE2", fontSize: 14 }}>
                                    No options found for this question.
                                </Typography>
                            </Box>
                        ) : (
                            <Stack spacing={1.5}>
                                {filteredOptions.map((option) => (
                                    <Box
                                        key={option.id}
                                        sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            gap: 2,
                                            p: 2,
                                            borderRadius: 2,
                                            background: "rgba(255,255,255,0.04)",
                                            border: "1px solid rgba(255,255,255,0.08)",
                                            transition: "all 0.25s ease",
                                            "&:hover": {
                                                background: "rgba(255,255,255,0.08)",
                                                borderColor: option.correctAnswer
                                                    ? "rgba(101,214,162,0.5)"
                                                    : "rgba(255,122,122,0.4)",
                                                transform: "translateX(4px)",
                                            },
                                        }}
                                    >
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
                                                    fontWeight: 800,
                                                    fontSize: 16,
                                                    color: option.correctAnswer
                                                        ? "#8CF0C4"
                                                        : "#FF9A9A",
                                                    background: option.correctAnswer
                                                        ? "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))"
                                                        : "rgba(255,122,122,0.15)",
                                                    border: option.correctAnswer
                                                        ? "1px solid rgba(101,214,162,0.4)"
                                                        : "1px solid rgba(255,122,122,0.3)",
                                                }}
                                            >
                                                {option.optionLabel}
                                            </Box>

                                            <Box sx={{ minWidth: 0 }}>
                                                <Typography
                                                    sx={{
                                                        fontWeight: 700,
                                                        color: "#FFFFFF",
                                                        fontSize: 14.5,
                                                    }}
                                                >
                                                    Option {option.optionLabel}
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        color: "#C9DCEC",
                                                        fontSize: 13,
                                                        my: 0.5,
                                                        lineHeight: 1.5,
                                                    }}
                                                >
                                                    {option.optionText}
                                                </Typography>

                                                <Stack
                                                    direction="row"
                                                    sx={{
                                                        flexWrap: "wrap",
                                                        gap: 1.5,
                                                        mt: 0.5,
                                                        alignItems: "center",
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            color: "#B8CDE2",
                                                            fontSize: 12,
                                                        }}
                                                    >
                                                        Question:{" "}
                                                        {option.question?.questionText}
                                                    </Typography>

                                                    <Chip
                                                        icon={
                                                            option.correctAnswer ? (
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
                                                            option.correctAnswer
                                                                ? "Correct Answer"
                                                                : "Incorrect Answer"
                                                        }
                                                        size="small"
                                                        sx={{
                                                            fontWeight: 700,
                                                            fontSize: 11,
                                                            background: option.correctAnswer
                                                                ? "rgba(101,214,162,0.16)"
                                                                : "rgba(255,122,122,0.16)",
                                                            color: option.correctAnswer
                                                                ? "#8CF0C4"
                                                                : "#FF9A9A",
                                                            border: option.correctAnswer
                                                                ? "1px solid rgba(101,214,162,0.35)"
                                                                : "1px solid rgba(255,122,122,0.35)",
                                                        }}
                                                    />
                                                </Stack>
                                            </Box>
                                        </Stack>

                                        <Stack direction="row" sx={{ flexShrink: 0 }}>
                                            <IconButton
                                                color="primary"
                                                onClick={() => handleEdit(option)}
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
                                                    handleDelete(option.id)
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

            {/* Dialog */}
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
                    {editingId !== null ? "Edit Option" : "Add Option"}
                </DialogTitle>

                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField
                            label="Select Question"
                            select
                            fullWidth
                            required
                            value={form.question.id || ""}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    question: {
                                        id: Number(event.target.value),
                                    },
                                })
                            }
                            sx={inputSx}
                        >
                            {questions.map((question) => (
                                <MenuItem
                                    key={question.id}
                                    value={question.id}
                                >
                                    {question.questionText}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            label="Option Label"
                            fullWidth
                            required
                            placeholder="A, B, C or D"
                            value={form.optionLabel}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    optionLabel: event.target.value,
                                })
                            }
                            sx={inputSx}
                        />

                        <TextField
                            label="Option Text"
                            fullWidth
                            required
                            multiline
                            rows={3}
                            value={form.optionText}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    optionText: event.target.value,
                                })
                            }
                            sx={inputSx}
                        />

                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={form.correctAnswer}
                                    onChange={(event) =>
                                        setForm({
                                            ...form,
                                            correctAnswer: event.target.checked,
                                        })
                                    }
                                    sx={{
                                        color: "#5A7BA0",
                                        "&.Mui-checked": {
                                            color: "#173B67",
                                        },
                                    }}
                                />
                            }
                            label={
                                <Typography
                                    sx={{
                                        fontWeight: 600,
                                        fontSize: 13.5,
                                        color: "#1F3A5F",
                                    }}
                                >
                                    This is the correct answer
                                </Typography>
                            }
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
                        disabled={saving || questions.length === 0}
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
                        {saving ? "Saving..." : "Save Option"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default OptionsPage;