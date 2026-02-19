//uhm...

// connections & routes

// server



const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://paosuatin_db_user:<e3yDECCGa27svQcud>@dev-cluster.7yofayn.mongodb.net/?appName=dev-cluster";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});



const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();



app.use(express.json());
app.use(cors());


const authRoutes = require("./routes/authRoutes");


app.use("/api/auth", authRoutes);


 
app.get("/", (req, res) => {
  res.send("RCCAS Backend is running...");
});



const connectDB = require("./config/db");



// Connect to MongoDB 

connectDB().then(() => {
  app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
  });
});


const authMiddleware = require("./middleware/authMiddleware");

app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You accessed a protected route!",
    user: req.user,
  });
});




const testRoutes = require("./routes/testRoutes");
app.use("/api/test", testRoutes);





const researchRoutes = require("./routes/researchRoutes");
app.use("/api/research", researchRoutes);





const adminRoutes = require("./routes/AdminRoutes");
app.use("/api/admin", adminRoutes);





app.use("/api/research", researchRoutes);





app.use("/api/admin", adminRoutes);



app.use("/api/research", researchRoutes);







exports.allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied: insufficient permissions",
      });
    }
    next();
  };
};



const dashboardRoutes = require("./routes/dashboardRoutes");

app.use("/api/dashboard", dashboardRoutes);




app.use("/api/research", researchRoutes);






const forumRoutes = require("./routes/forumRoutes");
app.use("/api/forum", forumRoutes);




app.use("/api/dashboard", dashboardRoutes);





const scheduleRoutes = require("./routes/scheduleRoutes");
app.use("/api/schedule", scheduleRoutes);






const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);






app.use("/api/admin", adminRoutes);





const profileRoutes = require("./routes/profileRoutes");

app.use("/api/profile", profileRoutes);







app.use("/api/forum", forumRoutes);







const schedulerRoutes = require("./routes/schedulerRoutes");

app.use("/api/scheduler", schedulerRoutes);







app.use("/api/profile", profileRoutes);






app.use("/api/dashboard", dashboardRoutes);










app.use("/uploads", express.static("uploads"));
app.use("/api/research", researchRoutes);









app.use("/api/admin", adminRoutes);

