const {onRequest} = require("firebase-functions/v2/https");
const cors = require("cors");
const path = require("path");
const express = require("express");
const session = require("express-session");
const passport = require("./config/passport");

// Import routes
const apiRoutes = require("./routes/api");
const authRoutes = require("./routes/auth");
const historyRoutes = require("./routes/history");
const progressRoutes = require("./routes/progress");
const chatRoutes = require("./routes/chat");
const jobsRoutes = require("./routes/jobs");
const adminRoutes = require("./routes/admin");
const apiCoursesRoutes = require("./routes/apiCourses");

// Create Express app
const app = express();

// Middleware
app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://skill-gap-d7c43.web.app"
  ],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({extended: true}));

// Session configuration for Cloud Functions
app.use(session({
  secret: process.env.SESSION_SECRET || "skillgap-analyzer-secret-key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: true,
    httpOnly: true,
    sameSite: "none",
    maxAge: 24 * 60 * 60 * 1000,
  },
}));

// Passport initialization
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use("/auth", authRoutes);
app.use("/api", apiRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/jobs", jobsRoutes);
app.use("/admin", adminRoutes);
app.use("/api/courses", apiCoursesRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({status: "OK", message: "Server is running on Cloud Functions"});
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

// Export as Cloud Function
exports.api = onRequest(
  {
    region: "us-central1",
    memory: "512MB",
    timeoutSeconds: 540,
  },
  app
);
