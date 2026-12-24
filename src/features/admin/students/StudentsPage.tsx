import { useEffect, useState } from "react";

import {
    Box,
    Card,
    CardContent,
    Typography,
    TextField,
    InputAdornment,
    CircularProgress,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    Stack,
    Avatar,
    Divider,
} from "@mui/material";

import {
    Search,
    PeopleAltOutlined,
    Refresh,
    SchoolOutlined,
    AdminPanelSettingsOutlined,
} from "@mui/icons-material";

import { useSnackbar } from "notistack";

import api from "../../../services/api";

interface Student {
    id: number;
    fullName: string;
    username: string;
    email: string;
    role: "ADMIN" | "STUDENT";
    createdAt: string;
}

function StudentsPage() {
    const { enqueueSnackbar } = useSnackbar();

    const [students, setStudents] = useState<Student[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const loadStudents = async () => {
        try {
            setLoading(true);

            const response = await api.get<Student[]>("/users");

            setStudents(response.data);
        } catch {
            enqueueSnackbar("Failed to load students from the server.", {
                variant: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const filteredStudents = students.filter((student) => {
        const search = searchTerm.toLowerCase();

        return (
            student.fullName.toLowerCase().includes(search) ||
            student.username.toLowerCase().includes(search) ||
            student.email.toLowerCase().includes(search)
        );
    });

    const formatDate = (dateValue: string) => {
        if (!dateValue) return "N/A";

        const date = new Date(dateValue);

        if (isNaN(date.getTime())) return "N/A";

        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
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
                {/* Page Heading */}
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
                            Students Management
                        </Typography>

                        <Typography
                            sx={{
                                color: "#B8CDE2",
                                fontSize: 13.5,
                                mt: 0.5,
                            }}
                        >
                            View and manage registered students.
                        </Typography>
                    </Box>

                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={loadStudents}
                        disabled={loading}
                        sx={{
                            borderRadius: 2,
                            fontWeight: 700,
                            textTransform: "none",
                            px: 2.5,
                            py: 1,
                            color: "#8CF0C4",
                            borderColor: "rgba(101,214,162,0.4)",
                            transition: "all 0.25s ease",
                            "&:hover": {
                                borderColor: "#65D6A2",
                                background: "rgba(101,214,162,0.12)",
                                transform: "translateY(-1px)",
                            },
                            "&.Mui-disabled": {
                                color: "rgba(140,240,196,0.4)",
                                borderColor: "rgba(101,214,162,0.15)",
                            },
                        }}
                    >
                        Refresh
                    </Button>
                </Stack>

                {/* Students Summary */}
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
                    <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                        <Stack
                            direction="row"
                            spacing={2}
                            sx={{ alignItems: "center" }}
                        >
                            <Box
                                sx={{
                                    width: 52,
                                    height: 52,
                                    borderRadius: 2,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background:
                                        "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))",
                                    border:
                                        "1px solid rgba(255,255,255,0.15)",
                                }}
                            >
                                <PeopleAltOutlined
                                    sx={{ color: "#65D6A2", fontSize: 26 }}
                                />
                            </Box>

                            <Box>
                                <Typography
                                    sx={{
                                        color: "#B8CDE2",
                                        fontSize: 12.5,
                                    }}
                                >
                                    Total Registered Students
                                </Typography>

                                <Typography
                                    variant="h4"
                                    sx={{
                                        fontWeight: 800,
                                        color: "#FFFFFF",
                                        lineHeight: 1.2,
                                    }}
                                >
                                    {loading ? "—" : students.length}
                                </Typography>
                            </Box>
                        </Stack>
                    </CardContent>
                </Card>

                {/* Students Table */}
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
                            direction={{ xs: "column", sm: "row" }}
                            sx={{
                                justifyContent: "space-between",
                                alignItems: { xs: "flex-start", sm: "center" },
                                mb: 2.5,
                                gap: 2,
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
                                Registered Students
                            </Typography>

                            <TextField
                                size="small"
                                placeholder="Search students..."
                                value={searchTerm}
                                onChange={(event) =>
                                    setSearchTerm(event.target.value)
                                }
                                sx={{
                                    width: { xs: "100%", sm: 280 },
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: 2,
                                        background:
                                            "rgba(255,255,255,0.95)",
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
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Search
                                                    sx={{
                                                        color: "#5A7BA0",
                                                        fontSize: 20,
                                                    }}
                                                />
                                            </InputAdornment>
                                        ),
                                    },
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
                                    py: 5,
                                }}
                            >
                                <CircularProgress sx={{ color: "#65D6A2" }} />
                            </Box>
                        ) : students.length === 0 ? (
                            <Box sx={{ textAlign: "center", py: 5 }}>
                                <PeopleAltOutlined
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
                                    No students have registered yet.
                                </Typography>
                            </Box>
                        ) : filteredStudents.length === 0 ? (
                            <Box sx={{ textAlign: "center", py: 5 }}>
                                <Search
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
                                    No students match your search.
                                </Typography>
                            </Box>
                        ) : (
                            <TableContainer
                                component={Paper}
                                elevation={0}
                                sx={{
                                    background: "transparent",
                                    borderRadius: 2,
                                    overflowX: "auto",
                                    "&::-webkit-scrollbar": {
                                        height: 8,
                                    },
                                    "&::-webkit-scrollbar-track": {
                                        background: "rgba(255,255,255,0.04)",
                                        borderRadius: 4,
                                    },
                                    "&::-webkit-scrollbar-thumb": {
                                        background: "rgba(101,214,162,0.3)",
                                        borderRadius: 4,
                                    },
                                    "&::-webkit-scrollbar-thumb:hover": {
                                        background: "rgba(101,214,162,0.5)",
                                    },
                                }}
                            >
                                <Table
                                    sx={{
                                        minWidth: 760,
                                        "& .MuiTableCell-root": {
                                            px: { xs: 1.5, md: 2 },
                                            py: 1.4,
                                        },
                                    }}
                                >
                                    <TableHead>
                                        <TableRow
                                            sx={{
                                                background:
                                                    "rgba(255,255,255,0.04)",
                                            }}
                                        >
                                            {[
                                                "#",
                                                "Full Name",
                                                "Username",
                                                "Email",
                                                "Role",
                                                "Registration Date",
                                            ].map((header) => (
                                                <TableCell
                                                    key={header}
                                                    sx={{
                                                        color: "#8CF0C4",
                                                        fontWeight: 700,
                                                        fontSize: 12,
                                                        textTransform:
                                                            "uppercase",
                                                        letterSpacing: 0.5,
                                                        whiteSpace: "nowrap",
                                                        borderBottom:
                                                            "1px solid rgba(255,255,255,0.08)",
                                                    }}
                                                >
                                                    {header}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    </TableHead>

                                    <TableBody>
                                        {filteredStudents.map(
                                            (student, index) => (
                                                <TableRow
                                                    key={student.id}
                                                    hover
                                                    sx={{
                                                        transition:
                                                            "all 0.2s ease",
                                                        "&:hover": {
                                                            background:
                                                                "rgba(101,214,162,0.06)",
                                                        },
                                                        "& td": {
                                                            borderBottom:
                                                                "1px solid rgba(255,255,255,0.06)",
                                                        },
                                                    }}
                                                >
                                                    <TableCell
                                                        sx={{
                                                            color: "#8AA5BF",
                                                            fontSize: 13,
                                                        }}
                                                    >
                                                        {index + 1}
                                                    </TableCell>

                                                    <TableCell>
                                                        <Stack
                                                            direction="row"
                                                            sx={{
                                                                alignItems:
                                                                    "center",
                                                                gap: 1.5,
                                                            }}
                                                        >
                                                            <Avatar
                                                                sx={{
                                                                    width: 34,
                                                                    height: 34,
                                                                    fontSize: 13,
                                                                    fontWeight: 700,
                                                                    background:
                                                                        "linear-gradient(135deg, #173B67 0%, #1F5A8C 100%)",
                                                                    color: "#FFFFFF",
                                                                    border: "1px solid rgba(255,255,255,0.2)",
                                                                }}
                                                            >
                                                                {getInitials(
                                                                    student.fullName
                                                                )}
                                                            </Avatar>

                                                            <Typography
                                                                sx={{
                                                                    fontWeight: 600,
                                                                    color: "#FFFFFF",
                                                                    fontSize: 13.5,
                                                                    whiteSpace:
                                                                        "nowrap",
                                                                }}
                                                            >
                                                                {
                                                                    student.fullName
                                                                }
                                                            </Typography>
                                                        </Stack>
                                                    </TableCell>

                                                    <TableCell
                                                        sx={{
                                                            color: "#B8CDE2",
                                                            fontSize: 13,
                                                            whiteSpace:
                                                                "nowrap",
                                                        }}
                                                    >
                                                        {student.username}
                                                    </TableCell>

                                                    <TableCell
                                                        sx={{
                                                            color: "#B8CDE2",
                                                            fontSize: 13,
                                                            whiteSpace:
                                                                "nowrap",
                                                        }}
                                                    >
                                                        {student.email}
                                                    </TableCell>

                                                    <TableCell>
                                                        <Chip
                                                            icon={
                                                                student.role ===
                                                                "ADMIN" ? (
                                                                    <AdminPanelSettingsOutlined
                                                                        sx={{
                                                                            fontSize: 14,
                                                                        }}
                                                                    />
                                                                ) : (
                                                                    <SchoolOutlined
                                                                        sx={{
                                                                            fontSize: 14,
                                                                        }}
                                                                    />
                                                                )
                                                            }
                                                            label={
                                                                student.role
                                                            }
                                                            size="small"
                                                            sx={{
                                                                fontWeight: 700,
                                                                fontSize: 11,
                                                                background:
                                                                    student.role ===
                                                                    "ADMIN"
                                                                        ? "rgba(255,122,122,0.16)"
                                                                        : "rgba(101,214,162,0.16)",
                                                                color:
                                                                    student.role ===
                                                                    "ADMIN"
                                                                        ? "#FF9A9A"
                                                                        : "#8CF0C4",
                                                                border:
                                                                    student.role ===
                                                                    "ADMIN"
                                                                        ? "1px solid rgba(255,122,122,0.35)"
                                                                        : "1px solid rgba(101,214,162,0.35)",
                                                            }}
                                                        />
                                                    </TableCell>

                                                    <TableCell
                                                        sx={{
                                                            color: "#B8CDE2",
                                                            fontSize: 13,
                                                            whiteSpace:
                                                                "nowrap",
                                                        }}
                                                    >
                                                        {formatDate(
                                                            student.createdAt
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            )
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}

                        {!loading && students.length > 0 && (
                            <Typography
                                sx={{
                                    mt: 2.5,
                                    color: "#8AA5BF",
                                    fontSize: 12.5,
                                }}
                            >
                                Showing {filteredStudents.length} of{" "}
                                {students.length} students.
                            </Typography>
                        )}
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}

export default StudentsPage;