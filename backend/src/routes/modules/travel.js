const express = require('express');
const router = express.Router();
const { pool } = require('../../config/database');
const { authMiddleware, merchantMiddleware } = require('../../middleware/auth');

// 获取线路列表
router.get('/routes', async (req, res) => {
  try {
    const { keyword, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    let sql = 'SELECT tr.*, m.shop_name FROM travel_routes tr LEFT JOIN merchants m ON tr.merchant_id = m.id WHERE tr.status = "active"';
    const params = [];
    
    if (keyword) {
      sql += ' AND (tr.name LIKE ? OR tr.description LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }
    
    sql += ' ORDER BY tr.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);
    
    const [routes] = await pool.execute(sql, params);
    
    res.json({
      success: true,
      data: routes,
      pagination: { page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取线路列表失败'
    });
  }
});

// 获取线路详情
router.get('/routes/:id', async (req, res) => {
  try {
    const [routes] = await pool.execute(
      'SELECT tr.*, m.shop_name FROM travel_routes tr LEFT JOIN merchants m ON tr.merchant_id = m.id WHERE tr.id = ? AND tr.status = "active"',
      [req.params.id]
    );
    
    if (routes.length === 0) {
      return res.status(404).json({
        success: false,
        message: '线路不存在'
      });
    }
    
    res.json({
      success: true,
      data: routes[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取线路详情失败'
    });
  }
});

// 预订线路
router.post('/routes/:id/book', authMiddleware, async (req, res) => {
  try {
    const { date, people_count, remark } = req.body;
    
    const [routes] = await pool.execute(
      'SELECT price FROM travel_routes WHERE id = ?',
      [req.params.id]
    );
    
    if (routes.length === 0) {
      return res.status(404).json({
        success: false,
        message: '线路不存在'
      });
    }
    
    const total_amount = routes[0].price * people_count;
    
    const [result] = await pool.execute(
      `INSERT INTO orders (order_no, user_id, order_type, total_amount, remark) 
       VALUES (?, ?, "route", ?, ?)`,
      [`T${Date.now()}`, req.user.id, total_amount, remark]
    );
    
    await pool.execute(
      `INSERT INTO order_items (order_id, item_type, item_id, quantity, price) 
       VALUES (?, "travel_route", ?, ?, ?)`,
      [result.insertId, req.params.id, people_count, routes[0].price]
    );
    
    res.json({
      success: true,
      message: '线路预订成功',
      data: { order_id: result.insertId, total_amount }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '预订失败'
    });
  }
});

// 获取门票列表
router.get('/tickets', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    const [tickets] = await pool.execute(
      `SELECT t.*, m.shop_name 
       FROM tickets t 
       LEFT JOIN merchants m ON t.merchant_id = m.id 
       WHERE t.status = "active" 
       ORDER BY t.created_at DESC 
       LIMIT ? OFFSET ?`,
      [parseInt(limit), offset]
    );
    
    res.json({
      success: true,
      data: tickets,
      pagination: { page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取门票列表失败'
    });
  }
});

// 购买门票
router.post('/tickets/:id/buy', authMiddleware, async (req, res) => {
  try {
    const { quantity, date } = req.body;
    
    const [tickets] = await pool.execute(
      'SELECT price FROM tickets WHERE id = ?',
      [req.params.id]
    );
    
    if (tickets.length === 0) {
      return res.status(404).json({
        success: false,
        message: '门票不存在'
      });
    }
    
    const total_amount = tickets[0].price * quantity;
    
    const [result] = await pool.execute(
      `INSERT INTO orders (order_no, user_id, order_type, total_amount) 
       VALUES (?, ?, "ticket", ?)`,
      [`TK${Date.now()}`, req.user.id, total_amount]
    );
    
    await pool.execute(
      `INSERT INTO order_items (order_id, item_type, item_id, quantity, price) 
       VALUES (?, "ticket", ?, ?, ?)`,
      [result.insertId, req.params.id, quantity, tickets[0].price]
    );
    
    res.json({
      success: true,
      message: '门票购买成功',
      data: { order_id: result.insertId, total_amount }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '购买失败'
    });
  }
});

// 商家添加线路
router.post('/routes', authMiddleware, merchantMiddleware, async (req, res) => {
  try {
    const { name, description, main_image, duration, highlights, price } = req.body;
    
    const [merchants] = await pool.execute(
      'SELECT id FROM merchants WHERE user_id = ? AND category = "travel" AND status = "approved"',
      [req.user.id]
    );
    
    if (merchants.length === 0) {
      return res.status(403).json({
        success: false,
        message: '您不是旅游商家'
      });
    }
    
    const merchant_id = merchants[0].id;
    
    const [result] = await pool.execute(
      'INSERT INTO travel_routes (merchant_id, name, description, main_image, duration, highlights, price) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [merchant_id, name, description, main_image, duration, highlights, price]
    );
    
    res.json({
      success: true,
      message: '线路添加成功',
      data: { id: result.insertId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '添加线路失败'
    });
  }
});

module.exports = router;