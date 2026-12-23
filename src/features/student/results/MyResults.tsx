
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
} from "@mui/material";

import {
    SearchOutlined,
    VisibilityOutlined,
    AssessmentOutlined,
} from "@mui/icons-material";

import { useState } from "react";

const results = [
    {
        id: 1,
        examTitle: "Mathematics Examination",
        subject: "Mathematics",
        score: 85,
        totalMarks: 100,
        status: "COMPLETED",
        submittedAt: "22 Dec 2026",
    },
    {
        id: 2,
        examTitle: "Computer Science Test",
        subject: "Computer Science",
        score: 72,
        totalMarks: 100,
        status: "COMPLETED",
        submittedAt: "20 Dec 2026",
    },
    {
        id: 3,
        examTitle: "Database Management Exam",
        subject: "Database",
        score: 45,
        totalMarks: 100,
        status: "COMPLETED",
        submittedAt: "18 Dec 2026",
    },
];

function MyResults() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const filteredResults = results.filter((result) => {
        const matchesSearch =
            result.examTitle.toLowerCase().includes(search.toLowerCase()) ||
            result.subject.toLowerCase().includes(search.toLowerCase());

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
                          total + (result.score / result.totalMarks) * 100,
                      0
                  ) / totalExams
              )
            : 0;

    const passedExams = results.filter(
        (result) => (result.score / result.totalMarks) * 100 >= 50
    ).length;

    return (
        <Box>
            {/* Page Heading */}
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, color: "#173B67" }}
                >
                    My Examination Results
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    View your completed examinations and academic performance.
                </Typography>
            </Box>

            {/* Summary Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 4 }}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="body2" color="text.secondary">
                                Completed Exams
                            </Typography>

                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 700, color: "#173B67", mt: 1 }}
                            >
                                {totalExams}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="body2" color="text.secondary">
                                Average Score
                            </Typography>

                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 700, color: "#2196F3", mt: 1 }}
                            >
                                {averageScore}%
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="body2" color="text.secondary">
                                Passed Exams
                            </Typography>

                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 700, color: "#2E7D32", mt: 1 }}
                            >
                                {passedExams}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Search and Filter */}
            <Card sx={{ borderRadius: 3, mb: 3 }}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 8 }}>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Search examination..."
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
                                label="Filter Results"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <MenuItem value="ALL">All Results</MenuItem>
                                <MenuItem value="COMPLETED">Completed</MenuItem>
                            </TextField>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* Results List */}
            <Card sx={{ borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, color: "#173B67", mb: 3 }}
                    >
                        Examination History
                    </Typography>

                    {filteredResults.length === 0 ? (
                        <Box sx={{ textAlign: "center", py: 5 }}>
                            <AssessmentOutlined
                                sx={{ fontSize: 45, color: "#9E9E9E" }}
                            />

                            <Typography color="text.secondary">
                                No examination results found.
                            </Typography>
                        </Box>
                    ) : (
                        filteredResults.map((result) => {
                            const percentage = Math.round(
                                (result.score / result.totalMarks) * 100
                            );

                            const passed = percentage >= 50;

                            return (
                                <Box
                                    key={result.id}
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: 2,
                                        flexWrap: "wrap",
                                        py: 2,
                                        borderBottom: "1px solid #EEEEEE",
                                    }}
                                >
                                    <Box sx={{ flex: 1, minWidth: 180 }}>
                                        <Typography sx={{ fontWeight: 600 }}>
                                            {result.examTitle}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {result.subject} • {result.submittedAt}
                                        </Typography>
                                    </Box>

                                    <Box>
                                        <Typography
                                            sx={{ fontWeight: 700, color: "#173B67" }}
                                        >
                                            {result.score}/{result.totalMarks}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {percentage}%
                                        </Typography>
                                    </Box>

                                    <Chip
                                        label={passed ? "Passed" : "Failed"}
                                        color={passed ? "success" : "error"}
                                        size="small"
                                    />

                                    <Button
                                        variant="outlined"
                                        size="small"
                                        startIcon={<VisibilityOutlined />}
                                        onClick={() => {
                                            console.log(
                                                "Selected attempt:",
                                                result.id
                                            );
                                        }}
                                    >
                                        View Details
                                    </Button>
                                </Box>
                            );
                        })
                    )}
                </CardContent>
            </Card>
        </Box>
    );
}

export default MyResults;
