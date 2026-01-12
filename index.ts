import express from "express";
const app = express();
app.listen(3000);

app.get("/auth/me", (req, res) => {
    // Assuming authentication middleware is in place
    const user = {
        _id: "u123",
        name: "Rahul",
        email: "rahul@example.com",
        role: "student"
    };
    
    res.status(200).json({
        success: true,
        data: user
    });
});

app.post("/auth/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: "Username and password are required."
        });
    }

    // Mock user data for validation
    const validUser = {
        username: "rahul",
        password: "password123" // In a real application, passwords should be hashed
    };

    if (username === validUser.username && password === validUser.password) {
        // Valid credentials
        res.status(200).json({
            success: true,
            data: {
                token: "mock-jwt-token"
            }
        });
    } else {
        // Invalid credentials
        res.status(401).json({
            success: false,
            message: "Invalid username or password."
        });
    }

    res.status(200).json({
        success: true,
        data:{
            token: "mock-jwt-token"
        }
    });
});