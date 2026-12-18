const express = require('express');
const router = express.Router();

const {
  createStudent,
  getAllStudents,
  getOneStudent,
  updateStudent,
  softDeleteStudent,
  restoreStudent,
  hardDeleteStudent,
} = require('../Controllers/StudentController');

// CREATE
router.post('/student', createStudent);

// READ ALL + SEARCH -> /student?search=rahul
router.get('/student', getAllStudents);

// READ ONE
router.get('/student/:id', getOneStudent);

// UPDATE
router.put('/student/:id', updateStudent);

// SOFT DELETE - hide
router.patch('/student/soft-delete/:id', softDeleteStudent);

// RESTORE - bring back
router.patch('/student/restore/:id', restoreStudent);

// HARD DELETE - permanent
router.delete('/student/:id', hardDeleteStudent);

module.exports = router;

// UPDATE STUDENT
router.put('/:id', async (req, res) => {
  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!updated) return res.status(404).json({ success: false, msg: "Student not found" });
  res.json({ success: true, msg: "Student updated!", data: updated });
});