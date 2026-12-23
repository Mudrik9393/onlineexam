
import { useState } from "react";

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
} from "@mui/material";

import {
    SearchOutlined,
    AccessTimeOutlined,
    QuizOutlined,
    MenuBookOutlined,
} from "@mui/icons-material";

const exams = [
    {
        id: 1,
        title: "Mathematics Examination",
        subject: "Mathematics",
        duration: 120,
        questions: 40,
        status: "Available",
        description: "Final examination covering all mathematics topics.",
    },
    {
        id: 2,
        title: "Computer Science Test",
        subject: "Computer Science",
        duration: 90,
        questions: 30,
        status: "Available",
        description: "Test your knowledge of computer science.",
    },
    {
        id: 3,
        title: "Database Management Exam",
        subject: "Database",
        duration: 60,
        questions: 25,
        status: "Completed",
        description: "Assessment on database concepts and SQL.",
    },
    {
        id: 4,
        title: "Software Engineering Exam",
        subject: "Software Engineering",
        duration: 90,
        questions: 35,
        status: "Available",
        description: "Examination covering software development concepts.",
    },
];

function AvailableExams() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const filteredExams = exams.filter((exam) => {
        const matchesSearch =
            exam.title.toLowerCase().includes(search.toLowerCase()) ||
            exam.subject.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || exam.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <Box>
            {/* Page Heading */}
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, color: "#173B67" }}
                >
                    Available Examinations
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    Browse and manage your examination activities.
                </Typography>
            </Box>

            {/* Search and Filter */}
            <Card sx={{ mb: 3, borderRadius: 3 }}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 8 }}>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Search examinations..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <SearchOutlined />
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
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <MenuItem value="All">All Exams</MenuItem>
                                <MenuItem value="Available">Available</MenuItem>
                                <MenuItem value="Completed">Completed</MenuItem>
                            </TextField>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* Examination Cards */}
            <Grid container spacing={3}>
                {filteredExams.map((exam) => (
                    <Grid key={exam.id} size={{ xs: 12, md: 6, lg: 4 }}>
                        <Card
                            sx={{
                                height: "100%",
                                borderRadius: 3,
                                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <CardContent sx={{ p: 3, flexGrow: 1 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        mb: 2,
                                    }}
                                >
                                    <MenuBookOutlined
                                        sx={{ fontSize: 35, color: "#2196F3" }}
                                    />

                                    <Chip
                                        label={exam.status}
                                        color={
                                            exam.status === "Available"
                                                ? "success"
                                                : "default"
                                        }
                                        size="small"
                                    />
                                </Box>

                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 700,
                                        color: "#173B67",
                                        mb: 1,
                                    }}
                                >
                                    {exam.title}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mb: 3 }}
                                >
                                    {exam.description}
                                </Typography>

                                <Box
                                    sx={{
                                        display: "flex",
                                        gap: 2,
                                        flexWrap: "wrap",
                                        mb: 2,
                                    }}
                                >
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                        <AccessTimeOutlined fontSize="small" color="action" />
                                        <Typography variant="body2">
                                            {exam.duration} Minutes
                                        </Typography>
                                    </Box>

                                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                        <QuizOutlined fontSize="small" color="action" />
                                        <Typography variant="body2">
                                            {exam.questions} Questions
                                        </Typography>
                                    </Box>
                                </Box>

                                <Typography variant="body2" color="text.secondary">
                                    Subject: {exam.subject}
                                </Typography>
                            </CardContent>

                            <Box sx={{ px: 3, pb: 3 }}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    disabled={exam.status !== "Available"}
                                    sx={{
                                        py: 1.2,
                                        borderRadius: 2,
                                        textTransform: "none",
                                    }}
                                >
                                    {exam.status === "Available"
                                        ? "Start Examination"
                                        : "Completed"}
                                </Button>
                            </Box>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {filteredExams.length === 0 && (
                <Box sx={{ textAlign: "center", py: 6 }}>
                    <Typography color="text.secondary">
                        No examinations found.
                    </Typography>
                </Box>
            )}
        </Box>
    );
}

export default AvailableExams;
