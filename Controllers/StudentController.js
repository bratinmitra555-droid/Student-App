const Student = require('../models/student');

// CREATE - add new student
const createStudent = async (req, res) => {
  try {
    const { name, email, phone, city, course } = req.body;
    const student = await Student.create({ name, email, phone, city, course });
    res.status(201).json({ success: true, msg: "Student added!", student });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
};

// GET ALL + SEARCH - /student?search=rahul
const getAllStudents = async (req, res) => {
  try {
    const search = req.query.search || "";
    const students = await Student.find({
      isDeleted: false,
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
      ],
    });
    res.status(200).json({ success: true, total: students.length, students });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
};

// GET ONE
const getOneStudent = async (req, res) => {
  try {
    const student = await Student.findOne({ _id: req.params.id, isDeleted: false });
    if (!student) return res.status(404).json({ success: false, msg: "Student not found" });
    res.status(200).json({ success: true, student });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
};

// UPDATE
const updateStudent = async (req, res) => {
  try {
    const { name, email, phone, city, course } = req.body;
    const student = await Student.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { name, email, phone, city, course },
      { new: true }
    );
    if (!student) return res.status(404).json({ success: false, msg: "Student not found" });
    res.status(200).json({ success: true, msg: "Student updated!", student });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
};

// SOFT DELETE - just hide it
const softDeleteStudent = async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true, deletedAt: new Date() },
      { new: true }
    );
    if (!student) return res.status(404).json({ success: false, msg: "Student not found" });
    res.status(200).json({ success: true, msg: "Student moved to trash (soft deleted)" });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
};

// RESTORE - bring back from trash
const restoreStudent = async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { _id: req.params.id, isDeleted: true },
      { isDeleted: false, deletedAt: null },
      { new: true }
    );
    if (!student) return res.status(404).json({ success: false, msg: "Student not found in trash" });
    res.status(200).json({ success: true, msg: "Student restored!", student });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
};

// HARD DELETE - permanent delete
const hardDeleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ success: false, msg: "Student not found" });
    res.status(200).json({ success: true, msg: "Student permanently deleted" });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getOneStudent,
  updateStudent,
  softDeleteStudent,
  restoreStudent,
  hardDeleteStudent,
};