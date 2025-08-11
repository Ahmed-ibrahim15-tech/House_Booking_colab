const express = require('express');
const tokenVeryfiy = require('../middleware/auth');
const authazrize = require('../middleware/autharize');
const {
    GetAllUsers,
    GetUser,
    UpdateUser,
    DeleteUser,
    PrivilageAccess,
} = require('../controller/admin.controller');

const router = express.Router();

// Admin Dashboard Welcome Route
router.get('/admin/AdminDashboard', tokenVeryfiy, authazrize('admin'), (req, res) => {
    res.status(200).json({ message: 'Hello Admin' });
});

// User Management Routes
router.get('/admin/AdminDashboard/users', tokenVeryfiy, authazrize('admin'), GetAllUsers); //working
router.get('/admin/AdminDashboard/users/:id', tokenVeryfiy, authazrize('admin'), GetUser); //working
router.put('/admin/AdminDashboard/users/:id', tokenVeryfiy, authazrize('admin'), UpdateUser); //it works but issue with password
router.delete('/admin/AdminDashboard/users/:id', tokenVeryfiy, authazrize('admin'), DeleteUser); //working

// Role Management Route
router.patch('/admin/AdminDashboard/users/:id/role', tokenVeryfiy, authazrize('admin'), PrivilageAccess); //working

module.exports = router;
