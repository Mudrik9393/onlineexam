import { useEffect, useState } from "react";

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
    Quiz,
    ScheduleOutlined,
    SubjectOutlined,
    AccessTimeOutlined,
    CalendarTodayOutlined,
} from "@mui/icons-material";
import { useSnackbar } from "notistack";

import examService from "./examService";
import type { Exam, ExamRequest } from "./examService";

import subjectService from "../subjects/subjectService";
import type { Subject } from "../subjects/subjectService";

const initialForm: ExamRequest = {
    examTitle: "",
    description: "",
    durationMinutes: 60,
    startTime: "",
    endTime: "",
    subject: {
        id: 0,
    },
};

function ExamsPage() {
    const { enqueueSnackbar } = useSnackbar();

    const [exams, setExams] = useState<Exam[]>([]);
    const [subjects, setSubjects] = useState<Subject[]>([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [open, setOpen] = useState(false);

    const [editingId, setEditingId] = useState<number | null>(null);
    const [form, setForm] = useState<ExamRequest>(initialForm);

    const loadData = async () => {
        try {
            setLoading(true);

            const [examData, subjectData] = await Promise.all([
                examService.getAllExams(),
                subjectService.getAllSubjects(),
            ]);

            setExams(examData);
            setSubjects(subjectData);
        } catch {
            enqueueSnackbar("Failed to load exams or subjects.", {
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

    const handleEdit = (exam: Exam) => {
        setEditingId(exam.id);

        setForm({
            examTitle: exam.examTitle,
            description: exam.description || "",
            durationMinutes: exam.durationMinutes,
            startTime: exam.startTime?.slice(0, 16) || "",
            endTime: exam.endTime?.slice(0, 16) || "",
            subject: {
                id: exam.subject.id,
            },
        });

        setOpen(true);
    };

    const handleSave = async () => {
        if (
            !form.examTitle.trim() ||
            !form.startTime ||
            !form.endTime ||
            form.subject.id === 0 ||
            form.durationMinutes <= 0
        ) {
            enqueueSnackbar("Please fill in all required fields.", {
                variant: "warning",
            });
            return;
        }

        if (new Date(form.endTime) <= new Date(form.startTime)) {
            enqueueSnackbar("End time must be after start time.", {
                variant: "warning",
            });
            return;
        }

        try {
            setSaving(true);

            const requestData: ExamRequest = {
                ...form,
                startTime: `${form.startTime}:00`,
                endTime: `${form.endTime}:00`,
            };

            if (editingId !== null) {
                await examService.updateExam(editingId, requestData);

                enqueueSnackbar("Exam updated successfully.", {
                    variant: "success",
                });
            } else {
                await examService.createExam(requestData);

                enqueueSnackbar("Exam created successfully.", {
                    variant: "success",
                });
            }

            setOpen(false);
            await loadData();
        } catch {
            enqueueSnackbar("Unable to save exam.", {
                variant: "error",
            });
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this exam?"
        );

        if (!confirmed) return;

        try {
            await examService.deleteExam(id);

            enqueueSnackbar("Exam deleted successfully.", {
                variant: "success",
            });

            await loadData();
        } catch {
            enqueueSnackbar("Unable to delete exam.", {
                variant: "error",
            });
        }
    };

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
            <Box sx={{ position: "relative", zIndex: 1, maxWidth: 1200, mx: "auto" }}>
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
                            Exams Management
                        </Typography>

                        <Typography
                            sx={{
                                color: "#B8CDE2",
                                fontSize: 13.5,
                                mt: 0.5,
                            }}
                        >
                            Create and manage examination schedules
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
                        Add Exam
                    </Button>
                </Stack>

                {/* Main Card */}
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
                                All Exams ({exams.length})
                            </Typography>

                            <Chip
                                label={`${exams.length} total`}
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
                        ) : exams.length === 0 ? (
                            <Box
                                sx={{
                                    textAlign: "center",
                                    py: 5,
                                }}
                            >
                                <Quiz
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
                                    No exams found. Add your first exam.
                                </Typography>
                            </Box>
                        ) : (
                            <Stack spacing={1.5}>
                                {exams.map((exam) => (
                                    <Box
                                        key={exam.id}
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
                                                <Quiz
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
                                                    {exam.examTitle}
                                                </Typography>

                                                <Stack
                                                    direction="row"
                                                    sx={{
                                                        flexWrap: "wrap",
                                                        gap: 1.5,
                                                        mt: 0.8,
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
                                                        <SubjectOutlined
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
                                                                exam.subject
                                                                    ?.subjectName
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
                                                        <AccessTimeOutlined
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
                                                                exam.durationMinutes
                                                            }{" "}
                                                            minutes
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
                                                        <CalendarTodayOutlined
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
                                                            {exam.startTime?.replace(
                                                                "T",
                                                                " "
                                                            )}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                            </Box>
                                        </Stack>

                                        <Stack
                                            direction="row"
                                            sx={{ flexShrink: 0 }}
                                        >
                                            <IconButton
                                                color="primary"
                                                onClick={() =>
                                                    handleEdit(exam)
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
                                                    handleDelete(exam.id)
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
                            boxShadow:
                                "0 24px 60px rgba(0,0,0,0.45)",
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
                    {editingId !== null ? "Edit Exam" : "Create Exam"}
                </DialogTitle>

                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField
                            label="Exam Title"
                            fullWidth
                            required
                            value={form.examTitle}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    examTitle: event.target.value,
                                })
                            }
                            sx={inputSx}
                        />

                        <TextField
                            label="Description"
                            fullWidth
                            multiline
                            rows={2}
                            value={form.description}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    description: event.target.value,
                                })
                            }
                            sx={inputSx}
                        />

                        <TextField
                            label="Subject"
                            select
                            fullWidth
                            required
                            value={form.subject.id || ""}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    subject: {
                                        id: Number(event.target.value),
                                    },
                                })
                            }
                            sx={inputSx}
                        >
                            {subjects.map((subject) => (
                                <MenuItem key={subject.id} value={subject.id}>
                                    {subject.subjectName}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            label="Duration (Minutes)"
                            type="number"
                            fullWidth
                            required
                            value={form.durationMinutes}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    durationMinutes: Number(event.target.value),
                                })
                            }
                            sx={inputSx}
                        />

                        <TextField
                            label="Start Time"
                            type="datetime-local"
                            fullWidth
                            required
                            value={form.startTime}
                            slotProps={{
                                inputLabel: { shrink: true },
                            }}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    startTime: event.target.value,
                                })
                            }
                            sx={inputSx}
                        />

                        <TextField
                            label="End Time"
                            type="datetime-local"
                            fullWidth
                            required
                            value={form.endTime}
                            slotProps={{
                                inputLabel: { shrink: true },
                            }}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    endTime: event.target.value,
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
                        disabled={saving || subjects.length === 0}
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
                        {saving ? "Saving..." : "Save Exam"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default ExamsPage;