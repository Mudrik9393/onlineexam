import { useState } from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    IconButton,
    InputAdornment,
    TextField,
    Typography,
    Stack,
    Divider,
} from "@mui/material";

import {
    LockOutlined,
    Visibility,
    VisibilityOff,
    ShieldOutlined,
    CheckCircleOutlined,
} from "@mui/icons-material";

import api from "../../../services/api";

const ChangePasswordPage = () => {
    const username = localStorage.getItem("username") || "";

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleChangePassword = async () => {
        setSuccess("");
        setError("");

        if (!currentPassword || !newPassword || !confirmPassword) {
            setError("Please fill in all fields.");
            return;
        }

        if (newPassword.length < 8) {
            setError("New password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        if (currentPassword === newPassword) {
            setError("New password must be different from current password.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.put("/users/change-password", {
                username,
                currentPassword,
                newPassword,
            });

            setSuccess(response.data);

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } catch (err: any) {
            setError(
                err.response?.data || "Failed to change password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputSx = {
        mt: 0,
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
    };

    const labelSx = {
        fontWeight: 700,
        fontSize: 12,
        color: "#1F3A5F",
        mb: 0.7,
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background:
                    "radial-gradient(circle at 15% 20%, #1E3A5F 0%, #0B1B2B 45%, #060D14 100%)",
                padding: { xs: 2, md: 3 },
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
            <Card
                sx={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    maxWidth: 720,
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    borderRadius: 3,
                    background: "rgba(255,255,255,0.06)",
                    backdropFilter: "blur(24px)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    boxShadow:
                        "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)",
                    overflow: "hidden",
                }}
            >
                {/* LEFT SIDE — Brand / Info */}
                <Box
                    sx={{
                        width: { xs: "100%", md: "42%" },
                        position: "relative",
                        background:
                            "linear-gradient(150deg, #0F2740 0%, #173B67 45%, #1F5A8C 100%)",
                        color: "white",
                        padding: { xs: 2.5, md: 3 },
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
                            <LockOutlined sx={{ fontSize: 24 }} />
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
                            Change Password
                        </Typography>

                        <Typography
                            sx={{
                                color: "#C9DCEC",
                                lineHeight: 1.5,
                                mb: 2,
                                fontSize: 12.5,
                            }}
                        >
                            Update your account password securely. Keep your
                            account safe with a strong password.
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 1,
                            }}
                        >
                            {[
                                {
                                    icon: <CheckCircleOutlined fontSize="small" />,
                                    text: "At least 8 characters",
                                },
                                {
                                    icon: <CheckCircleOutlined fontSize="small" />,
                                    text: "Different from current password",
                                },
                                {
                                    icon: <CheckCircleOutlined fontSize="small" />,
                                    text: "Securely encrypted",
                                },
                            ].map((item) => (
                                <Box
                                    key={item.text}
                                    sx={{
                                        display: "flex",
                                        gap: 1,
                                        alignItems: "center",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            color: "#65D6A2",
                                            display: "flex",
                                        }}
                                    >
                                        {item.icon}
                                    </Box>
                                    <Typography
                                        sx={{
                                            color: "#B8CDE2",
                                            fontSize: 12,
                                        }}
                                    >
                                        {item.text}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>

                        <Stack
                            direction="row"
                            sx={{
                                alignItems: "center",
                                gap: 0.8,
                                mt: 2,
                            }}
                        >
                            <ShieldOutlined
                                sx={{ fontSize: 14, color: "#8AA5BF" }}
                            />
                            <Typography
                                sx={{
                                    color: "#8AA5BF",
                                    fontSize: 11,
                                }}
                            >
                                Your password is securely encrypted
                            </Typography>
                        </Stack>
                    </Box>
                </Box>

                {/* RIGHT SIDE — Form */}
                <Box
                    sx={{
                        width: { xs: "100%", md: "58%" },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: { xs: 2.5, md: 3 },
                        background:
                            "linear-gradient(180deg, rgba(255,255,255,0.97) 0%, rgba(245,248,252,0.97) 100%)",
                    }}
                >
                    <CardContent
                        sx={{
                            width: "100%",
                            maxWidth: 340,
                            p: 0,
                        }}
                    >
                        {success && (
                            <Alert
                                severity="success"
                                sx={{
                                    mb: 2,
                                    borderRadius: 2,
                                    background: "rgba(101,214,162,0.12)",
                                    color: "#1E8E5A",
                                    border: "1px solid rgba(101,214,162,0.35)",
                                    "& .MuiAlert-icon": { color: "#1E8E5A" },
                                }}
                            >
                                {success}
                            </Alert>
                        )}

                        {error && (
                            <Alert
                                severity="error"
                                sx={{
                                    mb: 2,
                                    borderRadius: 2,
                                    background: "rgba(255,122,122,0.12)",
                                    color: "#D64545",
                                    border: "1px solid rgba(255,122,122,0.35)",
                                    "& .MuiAlert-icon": { color: "#D64545" },
                                }}
                            >
                                {error}
                            </Alert>
                        )}

                        <Stack spacing={1.8}>
                            <Box>
                                <Typography sx={labelSx}>
                                    Current Password
                                </Typography>

                                <TextField
                                    fullWidth
                                    size="small"
                                    placeholder="Enter current password"
                                    type={showCurrent ? "text" : "password"}
                                    value={currentPassword}
                                    onChange={(e) =>
                                        setCurrentPassword(e.target.value)
                                    }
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
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() =>
                                                            setShowCurrent(
                                                                !showCurrent
                                                            )
                                                        }
                                                        edge="end"
                                                        size="small"
                                                        sx={{
                                                            color: "#5A7BA0",
                                                        }}
                                                    >
                                                        {showCurrent ? (
                                                            <VisibilityOff fontSize="small" />
                                                        ) : (
                                                            <Visibility fontSize="small" />
                                                        )}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        },
                                    }}
                                />
                            </Box>

                            <Box>
                                <Typography sx={labelSx}>
                                    New Password
                                </Typography>

                                <TextField
                                    fullWidth
                                    size="small"
                                    placeholder="Enter new password"
                                    type={showNew ? "text" : "password"}
                                    value={newPassword}
                                    onChange={(e) =>
                                        setNewPassword(e.target.value)
                                    }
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
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() =>
                                                            setShowNew(!showNew)
                                                        }
                                                        edge="end"
                                                        size="small"
                                                        sx={{
                                                            color: "#5A7BA0",
                                                        }}
                                                    >
                                                        {showNew ? (
                                                            <VisibilityOff fontSize="small" />
                                                        ) : (
                                                            <Visibility fontSize="small" />
                                                        )}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        },
                                    }}
                                />
                            </Box>

                            <Box>
                                <Typography sx={labelSx}>
                                    Confirm New Password
                                </Typography>

                                <TextField
                                    fullWidth
                                    size="small"
                                    placeholder="Confirm new password"
                                    type={showConfirm ? "text" : "password"}
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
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
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() =>
                                                            setShowConfirm(
                                                                !showConfirm
                                                            )
                                                        }
                                                        edge="end"
                                                        size="small"
                                                        sx={{
                                                            color: "#5A7BA0",
                                                        }}
                                                    >
                                                        {showConfirm ? (
                                                            <VisibilityOff fontSize="small" />
                                                        ) : (
                                                            <Visibility fontSize="small" />
                                                        )}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        },
                                    }}
                                />
                            </Box>
                        </Stack>

                        <Button
                            fullWidth
                            variant="contained"
                            size="medium"
                            disabled={loading}
                            onClick={handleChangePassword}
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
                                },
                                "&.Mui-disabled": {
                                    background: "#B8CDE2",
                                    color: "#FFFFFF",
                                },
                            }}
                        >
                            {loading ? "Updating..." : "Change Password"}
                        </Button>
                    </CardContent>
                </Box>
            </Card>
        </Box>
    );
};

export default ChangePasswordPage;