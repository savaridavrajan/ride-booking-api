const express = require("express");
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Default route (for testing)
app.get("/", (req, res) => {
    res.send("Ride Booking API is running 🚀");
});

// LOGIN API
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    // TEMP: Static check (replace later with database)
    if (email === "test@gmail.com" && password === "123456") {
        res.json({
            status: "success",
            user_id: "1"
        });
    } else {
        res.json({
            status: "error"
        });
    }
});

// REGISTER API (optional)
app.post("/register", (req, res) => {
    const { email, password } = req.body;

    // Just demo response
    res.json({
        status: "registered",
        email: email
    });
});

// PORT (Render uses process.env.PORT)
const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
