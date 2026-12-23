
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
} from "@mui/material";

import { Add, Edit, Delete } from "@mui/icons-material";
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

    return (
        <Box>
            <Stack
                direction="row"
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Box>
                    <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                        Options Management
                    </Typography>

                    <Typography color="text.secondary">
                        Manage answer options for examination questions
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={handleOpenAdd}
                    disabled={questions.length === 0}
                >
                    Add Option
                </Button>
            </Stack>

            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <TextField
                        label="Filter by Question"
                        select
                        fullWidth
                        value={selectedQuestionId}
                        onChange={(event) => {
                            const value =
                                event.target.value === ""
                                    ? ""
                                    : Number(event.target.value);

                            setSelectedQuestionId(value);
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

            {selectedQuestion && (
                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Typography
                            variant="subtitle2"
                            color="primary"
                        >
                            Selected Question
                        </Typography>

                        <Typography sx={{ fontWeight: "bold", mt: 1 }}>
                            {selectedQuestion.questionText}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Marks: {selectedQuestion.marks}
                        </Typography>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        All Options ({filteredOptions.length})
                    </Typography>

                    {loading ? (
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                p: 4,
                            }}
                        >
                            <CircularProgress />
                        </Box>
                    ) : filteredOptions.length === 0 ? (
                        <Typography color="text.secondary">
                            No options found for this question.
                        </Typography>
                    ) : (
                        <Stack spacing={2}>
                            {filteredOptions.map((option) => (
                                <Box
                                    key={option.id}
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: 2,
                                        p: 2,
                                        border: "1px solid",
                                        borderColor: "divider",
                                        borderRadius: 2,
                                    }}
                                >
                                    <Box>
                                        <Typography sx={{ fontWeight: "bold" }}>
                                            Option {option.optionLabel}
                                        </Typography>

                                        <Typography sx={{ my: 0.5 }}>
                                            {option.optionText}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            Question: {option.question?.questionText}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color={
                                                option.correctAnswer
                                                    ? "success.main"
                                                    : "text.secondary"
                                            }
                                        >
                                            {option.correctAnswer
                                                ? "Correct Answer"
                                                : "Incorrect Answer"}
                                        </Typography>
                                    </Box>

                                    <Stack direction="row">
                                        <IconButton
                                            color="primary"
                                            onClick={() => handleEdit(option)}
                                        >
                                            <Edit />
                                        </IconButton>

                                        <IconButton
                                            color="error"
                                            onClick={() =>
                                                handleDelete(option.id)
                                            }
                                        >
                                            <Delete />
                                        </IconButton>
                                    </Stack>
                                </Box>
                            ))}
                        </Stack>
                    )}
                </CardContent>
            </Card>

            <Dialog
                open={open}
                onClose={() => !saving && setOpen(false)}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle>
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
                                />
                            }
                            label="This is the correct answer"
                        />
                    </Stack>
                </DialogContent>

                <DialogActions sx={{ p: 2 }}>
                    <Button
                        onClick={() => setOpen(false)}
                        disabled={saving}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleSave}
                        disabled={saving || questions.length === 0}
                    >
                        {saving ? "Saving..." : "Save Option"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default OptionsPage;
