require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "your_jwt_secret_key";
const JWT_EXPIRES_IN = "1h"; // token expiry (1 hour)
const User = require("./models/user.model.js");
const Course = require("./models/course.model.js");
const Exam = require("./models/exam.model.js");
const Review = require("./models/reviews.model.js");
const app = express();
console.log("Hello, World!");
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  cors({
    origin: "http://localhost:3001",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.get("/api", (req, res) => {
  res.send("Hello, World!");
});
// user registration
app.post("/api/users", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email, and password are required" });
    }
    const existingName = await User.findOne({ name });
    if (existingName) {
      return res
        .status(400)
        .json({ message: "User with this name already exists" });
    }
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User with this email already exists" });
    }
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.status(201).json({ message: "created seccessfully", newUser });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
// login
app.post("/api/users/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // ✅ Just return user info (NextAuth will create the token for you)
    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// get all users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
// get user by id
app.get("/api/users/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "found user by it's id ", user });
  } catch (error) {}
});
// change password
app.put("/api/users/:id", async (req, res) => {
  const { id } = req.body;
  const { newpassword } = req.body;
  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "user didnot find", user });
    }
    if (!newpassword) {
      return res.status(404).json({ message: "you should put the passware " });
    }
    user.password = newpassword;
    await user.save();
    res.status(200).json({ message: "password change seccussfully" });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
});

// create a course
app.post("/api/courses", async (req, res) => {
  const { name, description, code, duration, instructor, image, calss } =
    req.body;
  try {
    if (!name || !description || !code || !duration || !instructor) {
      return res.status(500).json({ message: "field the empty fields" });
    }
    const existingCode = await Course.findOne({ code });
    if (existingCode) {
      return res.status(500).json({ message: "this code has been used" });
    }
    const newCours = new Course({
      name,
      description,
      code,
      duration,
      instructor,
      image,
      calss,
    });
    await newCours.save();
    return res
      .status(200)
      .json({ message: "course has been registed ", newCours });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
});
// get all courses
app.get("/api/courses", async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// get course by id
app.get("/api/courses/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const course = await Course.findById(id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(200).json({ message: "found course by it's id ", course });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
// create an exam
app.post("/api/exams", async (req, res) => {
  const { title, questions, date, duration, calss } = req.body;
  try {
    if (!title || !questions || !date || !duration) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const newExam = new Exam({ title, questions, date, duration, calss });
    await newExam.save();
    res.status(201).json({ message: "Exam created successfully", newExam });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
// get all exams
app.get("/api/exams", async (req, res) => {
  try {
    const exams = await Exam.find();
    res.status(200).json(exams);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
// Get exam by ID
app.get("/api/exams/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const exam = await Exam.findById(id);
    if (!exam) {
      return res.status(404).json({ message: "Exam not found" });
    }
    res.status(200).json({ message: "found exam by it's id ", exam });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});
// Create review
app.post("/api/comments", async (req, res) => {
  const { name, comment, stars, image } = req.body;
  try {
    if (!name || !comment || !stars) {
      return res.status(404).json({ message: "field the empty fields" });
    }
    const review = new Review({ name, comment, stars, image });
    await review.save();
    res.status(200).json({ message: "review created", review });
  } catch (error) {
    res.status(500).json({ message: "servevr error", error: error.message });
  }
});

// Get the all review
app.get("/api/comments", async (req, res) => {
  try {
    const reviews = await Review.find();
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
});
// delete review
app.delete("/api/comments/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const review = await Review.findByIdAndDelete(id);
    if (!review) {
      return res.status(404).json({ message: "review not found" });
    }
    res.status(200).json({ message: "review deleted" });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
});

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(3000, () => {
      console.log("✅ Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.error("❌ ssFailed to connect to MongoDB", err);
  });
