import { Box, Button, Grid, Paper, TextField, Typography } from "@mui/material";
import bgImage from "./../assets/bg.png"
import {  useEffect, useState } from "react";
import api from "./../api/axiosInstance";
import { navigateToUrl } from "single-spa";
import axios from "axios";
import { authStore } from "@TasteLink/shared";

export interface UserPayload {
  id: string;
  role: string;
  email: string;
  firstName: string;
  lastName: string;
}
const SignIn = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState<UserPayload | null>(null);

    // Navigate the user according to user
    useEffect(() => {
        if (!user) return;

        if (user.role === "CUSTOMER") navigateToUrl("/catelog");
        else if (user.role === "SUPPLIER") navigateToUrl("/supplier");
        else if (user.role === "DATASTEWARD") navigateToUrl("/datasteward");
    }, [user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try{
            authStore.setToken(null); // Reloging without refreshing the page case
            const encodedPassword = btoa(password);

            const res = await axios.post("http://localhost:3000/users/authentication", {
                email,
                password: encodedPassword,
            });

            // localStorage.setItem("token", res.data?.token);
            authStore.setToken(res.data?.token);

            const currentUser = authStore.getUser();
            setUser(currentUser);
            
        } catch(e){
            console.error("Login failed", e);
        } finally {
            setLoading(false);
        }
    }

    return(
        <>
            <Grid container sx={{
                height: '100vh',
                backgroundImage: `url(${bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
                }}>
                <Grid
                    container
                    size = {{sm: 4, md: 7}}
                    sx={{
                        display: {xs: "none", sm: "block"}
                    }}/>

                <Grid
                    container
                    size= {{xs: 12, sm: 8, md: 5}}
                    component={Paper}
                    elevation={6}
                    square
                    sx={{
                        backgroundColor: "rgb(255, 255, 255, 0.3)",
                        backdropFilter: "blur(2px)"
                    }}
                    >
                    <Box
                    sx={{
                        my: 8,
                        mx: 4,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                    }}>
                        <Typography  variant="h4" sx={{color: "#1976d2", fontWeight: "bold" }}>
                            Sign In
                        </Typography>
                        <Box component="form" sx={{mt: 1}} onSubmit={handleSubmit}>
                            <TextField
                            margin="normal"
                            required
                            fullWidth
                            label = "Email Address"
                            autoFocus
                            variant="standard"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            />

                            <TextField
                            margin="normal"
                            required
                            fullWidth
                            label="Password"
                            type="Password"
                            variant="standard"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            />

                            <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{mt:3}}
                            disabled={loading}
                            >
                                {loading ? "Signing in..." : "Sign In"}
                            </Button>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </>
    );
};

export default SignIn;