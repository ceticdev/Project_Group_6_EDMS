const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const auth = require('../middleware/auth'); // Authentication middleware

// @route   GET api/employees
// @desc    Get all employees
// @access  Private (Admin only)
router.get('/', auth, async (req, res) => {
    // Check if the authenticated user has the 'admin' role
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admins only.' });
    }

    try {
        const result = await pool.query('SELECT * FROM employees ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
