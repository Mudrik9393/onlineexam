
import { useEffect, useState } from "react";

import {
    Alert,
    Box,
    Card,
    CardContent,
    CircularProgress,
    Grid,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
    Chip,
    MenuItem,
} from "@mui/material";

import {
    CheckCircleOutlined,
    PeopleOutlined,
    TrendingUpOutlined,
} from "@mui/icons-material";

import api from "../../../services/api";

interface ExamAttempt {
    id: number;
    exam: {
        id: number;
        examTitle: string;
        subject?: {
            id: number;
            subjectName: string;
        };
    };
    startTime: string;
    endTime: string | null;
    score: number | null;
    totalMarks: number | null;
    status: string;
}

const ResultsPage = () => {
    const [results, setResults] = useState<ExamAttempt[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    useEffect(() => {
        const fetchResults = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get<ExamAttempt[]>("/exam-attempts");
                setResults(response.data);
            } catch (err) {
                console.error("Failed to load results:", err);
                setError("Imeshindikana kupata matokeo kutoka kwenye database.");
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, []);

    const completedResults = results.filter(
        (result) => result.status === "COMPLETED"
    );

    const totalAttempts = results.length;
    const completedAttempts = completedResults.length;

    const averageScore =
        completedResults.length > 0
            ? completedResults.reduce((total, result) => {
                  const score = result.score ?? 0;
                  const marks = result.totalMarks ?? 0;

                  return total + (marks > 0 ? (score / marks) * 100 : 0);
              }, 0) / completedResults.length
            : 0;

    const getPercentage = (result: ExamAttempt) => {
        if (!result.totalMarks || result.totalMarks <= 0) return 0;

        return ((result.score ?? 0) / result.totalMarks) * 100;
    };

    const filteredResults = results.filter((result) => {
        const examName = result.exam?.examTitle?.toLowerCase() ?? "";
        const subjectName =
            result.exam?.subject?.subjectName?.toLowerCase() ?? "";

        const matchesSearch =
            examName.includes(search.toLowerCase()) ||
            subjectName.includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "ALL" || result.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (
        status: string
    ): "success" | "warning" | "error" | "default" => {
        switch (status) {
            case "COMPLETED":
                return "success";
            case "IN_PROGRESS":
                return "warning";
            case "EXPIRED":
                return "error";
            default:
                return "default";
        }
    };

    return (
        <Box>
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                    Examination Results
                </Typography>

                <Typography color="text.secondary">
                    View and monitor examination performance.
                </Typography>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Card>
                        <CardContent>
                            <PeopleOutlined color="primary" fontSize="large" />

                            <Typography color="text.secondary" sx={{ mt: 1 }}>
                                Total Attempts
                            </Typography>

                            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                                {totalAttempts}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Card>
                        <CardContent>
                            <CheckCircleOutlined color="success" fontSize="large" />

                            <Typography color="text.secondary" sx={{ mt: 1 }}>
                                Completed Exams
                            </Typography>

                            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                                {completedAttempts}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Card>
                        <CardContent>
                            <TrendingUpOutlined color="info" fontSize="large" />

                            <Typography color="text.secondary" sx={{ mt: 1 }}>
                                Average Score
                            </Typography>

                            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                                {averageScore.toFixed(1)}%
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <TextField
                            fullWidth
                            label="Search by exam or subject"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            select
                            fullWidth
                            label="Filter by status"
                            value={statusFilter}
                            onChange={(event) =>
                                setStatusFilter(event.target.value)
                            }
                        >
                            <MenuItem value="ALL">All Results</MenuItem>
                            <MenuItem value="COMPLETED">Completed</MenuItem>
                            <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
                            <MenuItem value="EXPIRED">Expired</MenuItem>
                        </TextField>
                    </Grid>
                </Grid>
            </Paper>

            <Paper>
                <Box sx={{ p: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        Examination Attempts
                    </Typography>
                </Box>

                {loading ? (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            p: 5,
                        }}
                    >
                        <CircularProgress />
                    </Box>
                ) : (
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>#</TableCell>
                                    <TableCell>Exam</TableCell>
                                    <TableCell>Subject</TableCell>
                                    <TableCell>Score</TableCell>
                                    <TableCell>Percentage</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Completed Date</TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {filteredResults.length > 0 ? (
                                    filteredResults.map((result, index) => (
                                        <TableRow key={result.id} hover>
                                            <TableCell>{index + 1}</TableCell>

                                            <TableCell>
                                                {result.exam?.examTitle ?? "N/A"}
                                            </TableCell>

                                            <TableCell>
                                                {result.exam?.subject?.subjectName ?? "N/A"}
                                            </TableCell>

                                            <TableCell>
                                                {result.score ?? 0} / {result.totalMarks ?? 0}
                                            </TableCell>

                                            <TableCell>
                                                {result.status === "COMPLETED"
                                                    ? `${getPercentage(result).toFixed(1)}%`
                                                    : "-"}
                                            </TableCell>

                                            <TableCell>
                                                <Chip
                                                    label={result.status}
                                                    color={getStatusColor(result.status)}
                                                    size="small"
                                                />
                                            </TableCell>

                                            <TableCell>
                                                {result.endTime
                                                    ? new Date(result.endTime).toLocaleString("en-GB")
                                                    : "-"}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} align="center">
                                            No examination results found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Paper>
        </Box>
    );
};

export default ResultsPage;
