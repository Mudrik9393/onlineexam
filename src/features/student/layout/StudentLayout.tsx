
import { useState } from "react";

import {
    AppBar,
    Box,
    Button,
    Divider,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Toolbar,
    Typography,
} from "@mui/material";

import { Outlet, useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 240;

const menuItems = [
    { title: "Dashboard", path: "/student/dashboard" },
    { title: "Available Exams", path: "/student/exams" },
    { title: "My Results", path: "/student/results" },
    { title: "Review Answers", path: "/student/review" },
];

function StudentLayout() {
    const navigate = useNavigate();
    const location = useLocation();

    const [mobileOpen, setMobileOpen] = useState(false);

    const username = localStorage.getItem("username") || "Student";

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");

        navigate("/login");
    };

    const sidebarContent = (
        <Box
            sx={{
                height: "100%",
                backgroundColor: "#102A4C",
                color: "white",
            }}
        >
            <Box sx={{ p: 3 }}>
                <Typography
                    variant="h6"
                    sx={{ fontWeight: "bold" }}
                >
                    ONLINE EXAM
                </Typography>

                <Typography variant="caption" color="#B8CDE2">
                    Student Portal
                </Typography>
            </Box>

            <Divider sx={{ borderColor: "#34516F" }} />

            <List sx={{ px: 2, py: 2 }}>
                {menuItems.map((item) => (
                    <ListItemButton
                        key={item.path}
                        selected={location.pathname === item.path}
                        onClick={() => {
                            navigate(item.path);
                            setMobileOpen(false);
                        }}
                        sx={{
                            borderRadius: 2,
                            mb: 1,
                            color: "white",

                            "&.Mui-selected": {
                                backgroundColor: "#2196F3",
                            },

                            "&.Mui-selected:hover": {
                                backgroundColor: "#1976D2",
                            },

                            "&:hover": {
                                backgroundColor: "#1D568A",
                            },
                        }}
                    >
                        <ListItemText primary={item.title} />
                    </ListItemButton>
                ))}
            </List>

            <Box sx={{ px: 2, mt: "auto" }}>
                <Button
                    fullWidth
                    variant="outlined"
                    onClick={handleLogout}
                    sx={{
                        color: "white",
                        borderColor: "#B8CDE2",

                        "&:hover": {
                            borderColor: "white",
                            backgroundColor: "#1D568A",
                        },
                    }}
                >
                    Logout
                </Button>
            </Box>
        </Box>
    );

    return (
        <Box
            sx={{
                display: "flex",
                minHeight: "100vh",
                backgroundColor: "#F4F6FA",
            }}
        >
            <AppBar
                position="fixed"
                sx={{
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    ml: { md: `${drawerWidth}px` },
                    backgroundColor: "white",
                    color: "#173B67",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                }}
            >
                <Toolbar>
                    <Button
                        sx={{ display: { md: "none" }, mr: 2 }}
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        Menu
                    </Button>

                    <Typography sx={{ flexGrow: 1, fontWeight: 600 }}>
                        Student Portal
                    </Typography>

                    <Typography variant="body2">
                        {username}
                    </Typography>
                </Toolbar>
            </AppBar>

            <Box
                component="nav"
                sx={{
                    width: { md: drawerWidth },
                    flexShrink: { md: 0 },
                }}
            >
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={() => setMobileOpen(false)}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        display: { xs: "block", md: "none" },

                        "& .MuiDrawer-paper": {
                            width: drawerWidth,
                            border: 0,
                        },
                    }}
                >
                    {sidebarContent}
                </Drawer>

                <Drawer
                    variant="permanent"
                    open
                    sx={{
                        display: { xs: "none", md: "block" },

                        "& .MuiDrawer-paper": {
                            width: drawerWidth,
                            border: 0,
                            boxSizing: "border-box",
                        },
                    }}
                >
                    {sidebarContent}
                </Drawer>
            </Box>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    p: { xs: 2, md: 3 },
                    mt: 8,
                }}
            >
                <Outlet />
            </Box>
        </Box>
    );
}

export default StudentLayout;
