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
    EmailOutlined,
    LockOutlined,
    SchoolOutlined,
    CheckCircleOutlined,
    ArrowForwardRounded,
} from "@mui/icons-material";

import { Link, useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";

import registerService from "../services/registerService";

function RegisterPage() {
    const [fullName, setFullName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();

    const handleRegister = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        try {
            setLoading(true);

            await registerService.register({
                fullName,
                username,
                email,
                password,
            });

            enqueueSnackbar("Registration successful! Please login.", {
                variant: "success",
            });

            navigate("/login");

        } catch (error: any) {
            console.error("Registration error:", error);

            const message =
                error.response?.data?.message ||
                "Registration failed. Please try again.";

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
                position: "fixed",
                inset: 0,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                background:
                    "radial-gradient(circle at 15% 20%, #1E3A5F 0%, #0B1B2B 45%, #060D14 100%)",
                padding: 2,
                "&::before": {
                    content: '""',
                    position: "absolute",
                    width: 320,
                    height: 320,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(101,214,162,0.22) 0%, transparent 70%)",
                    top: -120,
                    right: -90,
                    filter: "blur(20px)",
                    pointerEvents: "none",
                },
                "&::after": {
                    content: '""',
                    position: "absolute",
                    width: 260,
                    height: 260,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)",
                    bottom: -110,
                    left: -80,
                    filter: "blur(20px)",
                    pointerEvents: "none",
                },
            }}
        >
            <Card
                sx={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    maxWidth: 640,
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    borderRadius: 2.5,
                    background: "rgba(255,255,255,0.06)",
                    backdropFilter: "blur(24px)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    boxShadow:
                        "0 18px 48px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)",
                }}
            >
                {/* LEFT SIDE — Brand / Benefits */}
                <Box
                    sx={{
                        width: { xs: "100%", md: "48%" },
                        position: "relative",
                        background:
                            "linear-gradient(150deg, #0F2740 0%, #173B67 45%, #1F5A8C 100%)",
                        color: "white",
                        padding: { xs: 2, md: 2.2 },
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
                            backgroundSize: "22px 22px",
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
                                width: 32,
                                height: 32,
                                borderRadius: 1.5,
                                mb: 0.8,
                                background:
                                    "linear-gradient(135deg, rgba(101,214,162,0.25), rgba(59,130,246,0.25))",
                                border: "1px solid rgba(255,255,255,0.2)",
                            }}
                        >
                            <SchoolOutlined sx={{ fontSize: 18 }} />
                        </Box>

                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 800,
                                mb: 0.6,
                                lineHeight: 1.2,
                                fontSize: 14,
                                background:
                                    "linear-gradient(90deg, #FFFFFF 0%, #B8E6FF 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            Join Our Examination Platform
                        </Typography>

                        <Typography
                            sx={{
                                color: "#C9DCEC",
                                lineHeight: 1.4,
                                mb: 1.2,
                                fontSize: 11,
                            }}
                        >
                            Create your student account and get instant access
                            to online examinations, timed assessments and
                            automatic results — all in one place.
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 0.7,
                            }}
                        >
                            {[
                                {
                                    icon: <CheckCircleOutlined sx={{ fontSize: 14 }} />,
                                    title: "Instant Registration",
                                    desc: "Sign up in seconds and start accessing exams right away.",
                                },
                                {
                                    icon: <CheckCircleOutlined sx={{ fontSize: 14 }} />,
                                    title: "Secure Account",
                                    desc: "Your data is protected with secure authentication.",
                                },
                                {
                                    icon: <CheckCircleOutlined sx={{ fontSize: 14 }} />,
                                    title: "Track Your Progress",
                                    desc: "View your exam results and performance anytime.",
                                },
                            ].map((item) => (
                                <Box
                                    key={item.title}
                                    sx={{
                                        display: "flex",
                                        gap: 0.8,
                                        alignItems: "flex-start",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            color: "#65D6A2",
                                            mt: 0.1,
                                            display: "flex",
                                        }}
                                    >
                                        {item.icon}
                                    </Box>

                                    <Box>
                                        <Typography
                                            sx={{
                                                fontWeight: 700,
                                                fontSize: 11,
                                            }}
                                        >
                                            {item.title}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: "#B8CDE2",
                                                fontSize: 10,
                                                mt: 0.05,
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
                                mt: 1.2,
                                display: "block",
                                fontSize: 9,
                            }}
                        >
                            © 2026 Online Examination System. All rights reserved.
                        </Typography>
                    </Box>
                </Box>

                {/* RIGHT SIDE — Register Form */}
                <Box
                    sx={{
                        width: { xs: "100%", md: "52%" },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: { xs: 2, md: 2.2 },
                        background:
                            "linear-gradient(180deg, rgba(255,255,255,0.97) 0%, rgba(245,248,252,0.97) 100%)",
                    }}
                >
                    <CardContent
                        sx={{
                            width: "100%",
                            maxWidth: 280,
                            p: 0,
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 800,
                                color: "#0F2740",
                                mb: 0.2,
                                letterSpacing: -0.5,
                                fontSize: 14,
                            }}
                        >
                            Create Account
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mb: 1.2, fontSize: 11 }}
                        >
                            Register as a student to access examinations.
                        </Typography>

                        <Divider sx={{ mb: 1.2, borderColor: "rgba(0,0,0,0.08)" }} />

                        <Box component="form" onSubmit={handleRegister}>
                            <TextField
                                fullWidth
                                size="small"
                                label="Full Name"
                                placeholder="Enter your full name"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                margin="normal"
                                sx={{ ...inputSx, mb: 1 }}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PersonOutlined
                                                    sx={{
                                                        color: "#5A7BA0",
                                                        fontSize: 15,
                                                    }}
                                                />
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />

                            <TextField
                                fullWidth
                                size="small"
                                label="Username"
                                placeholder="Choose a username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                margin="normal"
                                sx={{ ...inputSx, mb: 1 }}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PersonOutlined
                                                    sx={{
                                                        color: "#5A7BA0",
                                                        fontSize: 15,
                                                    }}
                                                />
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />

                            <TextField
                                fullWidth
                                size="small"
                                label="Email Address"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                margin="normal"
                                sx={{ ...inputSx, mb: 1 }}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <EmailOutlined
                                                    sx={{
                                                        color: "#5A7BA0",
                                                        fontSize: 15,
                                                    }}
                                                />
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />

                            <TextField
                                fullWidth
                                size="small"
                                label="Password"
                                type="password"
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                margin="normal"
                                sx={{ ...inputSx, mb: 1 }}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <LockOutlined
                                                    sx={{
                                                        color: "#5A7BA0",
                                                        fontSize: 15,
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
                                size="small"
                                disabled={loading}
                                endIcon={
                                    !loading && (
                                        <ArrowForwardRounded
                                            sx={{
                                                transition:
                                                    "transform 0.25s ease",
                                                fontSize: 15,
                                            }}
                                        />
                                    )
                                }
                                sx={{
                                    mt: 1.5,
                                    py: 0.7,
                                    borderRadius: 2,
                                    fontWeight: 700,
                                    fontSize: 12,
                                    textTransform: "none",
                                    background:
                                        "linear-gradient(135deg, #173B67 0%, #1F5A8C 100%)",
                                    boxShadow:
                                        "0 6px 20px rgba(23,59,103,0.30)",
                                    transition: "all 0.25s ease",
                                    "&:hover": {
                                        background:
                                            "linear-gradient(135deg, #0F2740 0%, #173B67 100%)",
                                        boxShadow:
                                            "0 10px 26px rgba(23,59,103,0.40)",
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
                                {loading
                                    ? "Creating Account..."
                                    : "Create Account"}
                            </Button>
                        </Box>

                        <Typography
                            sx={{
                                textAlign: "center",
                                mt: 1.5,
                                fontSize: 11,
                            }}
                            color="text.secondary"
                        >
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                style={{
                                    color: "#173B67",
                                    fontWeight: 700,
                                    textDecoration: "none",
                                }}
                            >
                                Sign In
                            </Link>
                        </Typography>
                    </CardContent>
                </Box>
            </Card>
        </Box>
    );
}

export default RegisterPage;