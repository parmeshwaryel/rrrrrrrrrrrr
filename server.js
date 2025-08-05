const express = require("express");
const app = express();
const mongoose = require("mongoose");
const PORT = 4000;

app.use(express.json());

const mongoURL = "mongodb+srv://parmeshwaryelgandhalwar71:virat@cluster0.lniwhmv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
mongoose.connect(mongoURL)
.then(() => {
  console.log("MongoDB Connected!");
})
.catch((err) => {
  console.error("MongoDB Connection Error!"+err)
});

const userRoutes = require("./routes/userRoutes");
app.use("/api",userRoutes);

// Middleware to parse JSON 
app.use(express.json());

// Static folder for image access
app.use("/uploads", express.static("uploads")); //  allow access to uploaded files


// Image upload route
const uploadRoute = require("./routes/upload"); //  import upload route
app.use("/api", uploadRoute); //  mount it on /api/upload

const authRoute = require("./routes/auth");
app.use("/api",authRoute);
app.listen(PORT, () => {
  console.log("hello Server running on http://localhost:"+PORT);
});
