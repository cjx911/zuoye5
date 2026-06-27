const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// 获取用户列表
router.get('/users', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { role, status, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    let sql = 'SELECT id, phone, nickname, avatar, role, status, created_at FROM users WHERE 1=1';
    const params = [];
    
    if (role) {
      sql += ' AND role = ?';
      params.push(role);
    }
    
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    
    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);
    
    const [users] = await pool.execute(sql, params);
    
    res.json({
      success: true,
      data: users,
      pagination: { page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取用户列表失败'
    });
  }
});

// 更新用户状态
router.put('/users/:id/status', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    
    await pool.execute(
      'UPDATE users SET status = ? WHERE id = ?',
      [status, req.params.id]
    );
    
    res.json({
      success: true,
      message: '用户状态更新成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '更新失败'
    });
  }
});

// 获取商家申请列表
router.get('/merchants', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    let sql = `SELECT m.*, u.nickname, u.phone 
               FROM merchants m 
               LEFT JOIN users u ON m.user_id = u.id 
               WHERE 1=1`;
    const params = [];
    
    if (status) {
      sql += ' AND m.status = ?';
      params.push(status);
    }
    
    sql += ' ORDER BY m.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);
    
    const [merchants] = await pool.execute(sql, params);
    
    res.json({
      success: true,
      data: merchants,
      pagination: { page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取商家列表失败'
    });
  }
});

// 审核商家申请
router.put('/merchants/:id/approve', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status, reason } = req.body;
    
    await pool.execute(
      'UPDATE merchants SET status = ? WHERE id = ?',
      [status, req.params.id]
    );
    
    // 如果审核通过,更新用户角色
    if (status === 'approved') {
      await pool.execute(
        `UPDATE users u 
         SET u.role = 'merchant' 
         WHERE u.id = (SELECT m.user_id FROM merchants m WHERE m.id = ?)`,
        [req.params.id]
      );
    }
    
    res.json({
      success: true,
      message: '商家审核完成'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '审核失败'
    });
  }
});

// 获取所有订单
router.get('/orders', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { type, status, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    let sql = `SELECT o.*, u.nickname, u.phone 
               FROM orders o 
               LEFT JOIN users u ON o.user_id = u.id 
               WHERE 1=1`;
    const params = [];
    
    if (type) {
      sql += ' AND o.order_type = ?';
      params.push(type);
    }
    
    if (status) {
      sql += ' AND o.order_status = ?';
      params.push(status);
    }
    
    sql += ' ORDER BY o.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);
    
    const [orders] = await pool.execute(sql, params);
    
    res.json({
      success: true,
      data: orders,
      pagination: { page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取订单列表失败'
    });
  }
});

// 内容审核-获取待审核游记
router.get('/posts/pending', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [posts] = await pool.execute(
      `SELECT p.*, u.nickname 
       FROM posts p 
       LEFT JOIN users u ON p.user_id = u.id 
       WHERE p.status = "pending" 
       ORDER BY p.created_at DESC`
    );
    
    res.json({
      success: true,
      data: posts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取待审核内容失败'
    });
  }
});

// 审核游记
router.put('/posts/:id/status', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    
    await pool.execute(
      'UPDATE posts SET status = ? WHERE id = ?',
      [status, req.params.id]
    );
    
    res.json({
      success: true,
      message: '内容审核完成'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '审核失败'
    });
  }
});

// 数据统计
router.get('/statistics', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    // 用户统计
    const [userStats] = await pool.execute(
      'SELECT COUNT(*) as total, role FROM users GROUP BY role'
    );
    
    // 商家统计
    const [merchantStats] = await pool.execute(
      'SELECT COUNT(*) as total, status FROM merchants GROUP BY status'
    );
    
    // 订单统计
    const [orderStats] = await pool.execute(
      'SELECT COUNT(*) as total, order_type FROM orders GROUP BY order_type'
    );
    
    // 收入统计
    const [revenueStats] = await pool.execute(
      'SELECT SUM(total_amount) as total_revenue FROM orders WHERE payment_status = "paid"'
    );
    
    res.json({
      success: true,
      data: {
        users: userStats,
        merchants: merchantStats,
        orders: orderStats,
        revenue: revenueStats[0]
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取统计数据失败'
    });
  }
});

module.exports = router;