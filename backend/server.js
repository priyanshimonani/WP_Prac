const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/db");

const Student = mongoose.model("Student", {
    name: String,
    age: Number
});

app.post("/add", async (req, res) => {
    await new Student(req.body).save();
    res.send("Added");
});

app.get("/display", async (req, res) => {
    res.json(await Student.find());
});

app.put("/update/:id", async (req, res) => {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
});

app.delete("/delete/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

app.listen(5000);

app.METHOD("/route", async (req, res) => {
    // operation
});