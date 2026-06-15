const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const express = require('express');
const app = express();
const cors = require("cors");
const projectRoutes = require("./routes/projectRoutes");
const skillRoutes = require("./routes/skillRoutes");
const contactRoutes = require("./routes/contactRoutes");
const experienceRoutes = require("./routes/experienceRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const educationRoutes = require("./routes/educationRoutes");


app.use(express.json());
app.use(cors());

app.use('/api', projectRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/test",testRoutes);
app.use("/api/projects",projectRoutes);
app.use("/api/skills",skillRoutes);
app.use("/api/contact",contactRoutes);
app.use("/api/experience",experienceRoutes);
app.use("/api/upload",uploadRoutes);
app.use("/api/education", educationRoutes)

module.exports = app;