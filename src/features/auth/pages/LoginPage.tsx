import React, { useState } from "react";

import {
    Box,
    Button,
    Card,
    CardContent,
    TextField,
    Typography,
    InputAdornment,
    Divider,
} from "@mui/material";

import {
    PersonOutlined,
    LockOutlined,
    SchoolOutlined,
    CheckCircleOutlined,
    AssessmentOutlined,
    TimerOutlined,
    ArrowForwardRounded,
} from "@mui/icons-material";

import { Link, useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";

import authService from "../services/authService";

function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();

    const handleLogin = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        try {
            setLoading(true);

            const response = await authService.login({
                username: username.trim(),
                password,
            });

            localStorage.setItem("token", response.token);
            localStorage.setItem("userId", String(response.userId));
            localStorage.setItem("username", response.username);
            localStorage.setItem("role", response.role);

            const userRole = response.role?.trim().toUpperCase();

            enqueueSnackbar("Login successful!", {
                variant: "success",
            });

            if (userRole === "ADMIN") {
                navigate("/admin/dashboard", {
                    replace: true,
                });
            } else if (userRole === "STUDENT") {
                navigate("/student/dashboard", {
                    replace: true,
                });
            } else {
                enqueueSnackbar(
                    `Unknown user role: ${response.role}`,
                    { variant: "error" }
                );
            }

        } catch (error: any) {
            console.error("Login error:", error);

            const message =
                error.response?.data?.message ||
                "Invalid username or password.";

            enqueueSnackbar(message, {
                variant: "error",
            });

        } finally {
            setLoading(false);
        }
    };

    const inputSx = {
        mt: 0,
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
                height: "100vh",
                width: "100vw",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
                background:
                    "radial-gradient(circle at 15% 20%, #1E3A5F 0%, #0B1B2B 45%, #060D14 100%)",
                padding: 2,
                "&::before": {
                    content: '""',
                    position: "absolute",
                    width: 380,
                    height: 380,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(101,214,162,0.22) 0%, transparent 70%)",
                    top: -140,
                    right: -100,
                    filter: "blur(20px)",
                },
                "&::after": {
                    content: '""',
                    position: "absolute",
                    width: 300,
                    height: 300,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)",
                    bottom: -120,
                    left: -90,
                    filter: "blur(20px)",
                },
            }}
        >
            <Card
                sx={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    maxWidth: 820,
                    maxHeight: "90vh",
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    overflow: "auto",
                    borderRadius: 3,
                    background: "rgba(255,255,255,0.06)",
                    backdropFilter: "blur(24px)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    boxShadow:
                        "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)",
                    "&::-webkit-scrollbar": { display: "none" },
                    scrollbarWidth: "none",
                }}
            >
                {/* LEFT SIDE — Brand / Features */}
                <Box
                    sx={{
                        width: { xs: "100%", md: "50%" },
                        position: "relative",
                        background:
                            "linear-gradient(150deg, #0F2740 0%, #173B67 45%, #1F5A8C 100%)",
                        color: "white",
                        padding: { xs: 3, md: 3.5 },
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        overflow: "hidden",
                        "&::before": {
                            content: '""',
                            position: "absolute",
                            inset: 0,
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                            backgroundSize: "28px 28px",
                            opacity: 0.6,
                        },
                    }}
                >
                    <Box sx={{ position: "relative", zIndex: 1 }}>
                        <Box
                            sx={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 44,
                                height: 44,
                                borderRadius: 2,
                                mb: 1.5,
                                background:
                                    "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))",
                                border: "1px solid rgba(255,255,255,0.2)",
                            }}
                        >
                            <SchoolOutlined sx={{ fontSize: 24 }} />
                        </Box>

                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 800,
                                mb: 1,
                                lineHeight: 1.2,
                                background:
                                    "linear-gradient(90deg, #FFFFFF 0%, #B8E6FF 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            Online Examination System
                        </Typography>

                        <Typography
                            sx={{
                                color: "#C9DCEC",
                                lineHeight: 1.5,
                                mb: 2,
                                fontSize: 12.5,
                            }}
                        >
                            A digital examination platform designed to simplify
                            examination management, improve efficiency and provide
                            a reliable assessment experience for students and
                            administrators.
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 1.2,
                            }}
                        >
                            {[
                                {
                                    icon: <CheckCircleOutlined fontSize="small" />,
                                    title: "Easy Examination Management",
                                    desc: "Create, organize and manage examinations easily.",
                                },
                                {
                                    icon: <TimerOutlined fontSize="small" />,
                                    title: "Timed Online Exams",
                                    desc: "Allow students to complete exams within a set time.",
                                },
                                {
                                    icon: <AssessmentOutlined fontSize="small" />,
                                    title: "Automatic Results",
                                    desc: "Calculate scores and provide examination results.",
                                },
                            ].map((item) => (
                                <Box
                                    key={item.title}
                                    sx={{
                                        display: "flex",
                                        gap: 1.2,
                                        alignItems: "flex-start",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            color: "#65D6A2",
                                            mt: 0.2,
                                            display: "flex",
                                        }}
                                    >
                                        {item.icon}
                                    </Box>

                                    <Box>
                                        <Typography
                                            sx={{
                                                fontWeight: 700,
                                                fontSize: 12.5,
                                            }}
                                        >
                                            {item.title}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: "#B8CDE2",
                                                fontSize: 11.5,
                                                mt: 0.1,
                                            }}
                                        >
                                            {item.desc}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Box>

                        <Typography
                            variant="caption"
                            sx={{
                                color: "#8AA5BF",
                                mt: 2,
                                display: "block",
                                fontSize: 10.5,
                            }}
                        >
                            © 2026 Online Examination System. All rights reserved.
                        </Typography>
                    </Box>
                </Box>

                {/* RIGHT SIDE — Login Form */}
                <Box
                    sx={{
                        width: { xs: "100%", md: "50%" },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: { xs: 3, md: 3.5 },
                        background:
                            "linear-gradient(180deg, rgba(255,255,255,0.97) 0%, rgba(245,248,252,0.97) 100%)",
                    }}
                >
                    <CardContent
                        sx={{
                            width: "100%",
                            maxWidth: 320,
                            p: 0,
                        }}
                    >
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 800,
                                color: "#0F2740",
                                mb: 0.5,
                                letterSpacing: -0.5,
                            }}
                        >
                            Welcome Back
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mb: 2, fontSize: 13 }}
                        >
                            Please sign in to continue to your account.
                        </Typography>

                        <Divider sx={{ mb: 2, borderColor: "rgba(0,0,0,0.08)" }} />

                        <Box component="form" onSubmit={handleLogin}>
                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    fontSize: 12.5,
                                    color: "#1F3A5F",
                                    mb: 0.8,
                                }}
                            >
                                Username
                            </Typography>

                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(event) =>
                                    setUsername(event.target.value)
                                }
                                required
                                margin="normal"
                                sx={inputSx}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PersonOutlined
                                                    sx={{
                                                        color: "#5A7BA0",
                                                        fontSize: 18,
                                                    }}
                                                />
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />

                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    fontSize: 12.5,
                                    color: "#1F3A5F",
                                    mb: 0.8,
                                    mt: 2,
                                }}
                            >
                                Password
                            </Typography>

                            <TextField
                                fullWidth
                                size="small"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                                required
                                margin="normal"
                                sx={inputSx}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <LockOutlined
                                                    sx={{
                                                        color: "#5A7BA0",
                                                        fontSize: 18,
                                                    }}
                                                />
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="medium"
                                disabled={loading}
                                endIcon={
                                    !loading && (
                                        <ArrowForwardRounded
                                            sx={{
                                                transition:
                                                    "transform 0.25s ease",
                                                fontSize: 18,
                                            }}
                                        />
                                    )
                                }
                                sx={{
                                    mt: 2.5,
                                    py: 1,
                                    borderRadius: 2,
                                    fontWeight: 700,
                                    fontSize: 13.5,
                                    textTransform: "none",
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
                                        "& .MuiButton-endIcon svg": {
                                            transform: "translateX(4px)",
                                        },
                                    },
                                    "&:active": {
                                        transform: "translateY(0)",
                                    },
                                    "&.Mui-disabled": {
                                        background: "#B8CDE2",
                                        color: "#FFFFFF",
                                    },
                                }}
                            >
                                {loading ? "Signing in..." : "Sign In"}
                            </Button>
                        </Box>

                        <Typography
                            sx={{
                                textAlign: "center",
                                mt: 2.5,
                                fontSize: 12.5,
                            }}
                            color="text.secondary"
                        >
                            Don't have an account?{" "}
                            <Link
                                to="/register"
                                style={{
                                    color: "#173B67",
                                    fontWeight: 700,
                                    textDecoration: "none",
                                }}
                            >
                                Register
                            </Link>
                        </Typography>
                    </CardContent>
                </Box>
            </Card>
        </Box>
    );
}

export default LoginPage;