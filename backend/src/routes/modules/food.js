const express = require('express');
const router = express.Router();
const { pool } = require('../../config/database');
const { authMiddleware, merchantMiddleware } = require('../../middleware/auth');

// 获取餐厅列表
router.get('/restaurants', async (req, res) => {
  try {
    const { keyword, sort, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    let sql = 'SELECT * FROM restaurants WHERE status = "active"';
    const params = [];
    
    if (keyword) {
      sql += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }
    
    sql += ' ORDER BY rating DESC, created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);
    
    const [restaurants] = await pool.execute(sql, params);
    
    res.json({
      success: true,
      data: restaurants,
      pagination: { page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取餐厅列表失败'
    });
  }
});

// 获取餐厅详情
router.get('/restaurants/:id', async (req, res) => {
  try {
    const [restaurants] = await pool.execute(
      'SELECT * FROM restaurants WHERE id = ? AND status = "active"',
      [req.params.id]
    );
    
    if (restaurants.length === 0) {
      return res.status(404).json({
        success: false,
        message: '餐厅不存在'
      });
    }
    
    const restaurant = restaurants[0];
    
    // 获取菜品
    const [dishes] = await pool.execute(
      'SELECT * FROM restaurant_dishes WHERE restaurant_id = ? AND status = "active"',
      [req.params.id]
    );
    
    // 获取时段
    const [timeslots] = await pool.execute(
      'SELECT * FROM dining_timeslots WHERE restaurant_id = ?',
      [req.params.id]
    );
    
    // 获取评价
    const [reviews] = await pool.execute(
      `SELECT r.*, u.nickname, u.avatar 
       FROM reviews r 
       LEFT JOIN users u ON r.user_id = u.id 
       WHERE r.item_type = "restaurant" AND r.item_id = ? 
       ORDER BY r.created_at DESC LIMIT 10`,
      [req.params.id]
    );
    
    res.json({
      success: true,
      data: {
        ...restaurant,
        dishes,
        timeslots,
        reviews
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取餐厅详情失败'
    });
  }
});

// 餐位预订
router.post('/restaurants/:id/book', authMiddleware, async (req, res) => {
  try {
    const { date, timeslot_id, people_count, name, phone, remark } = req.body;
    
    const [result] = await pool.execute(
      `INSERT INTO orders (order_no, user_id, order_type, total_amount, remark) 
       VALUES (?, ?, "restaurant", 0, ?)`,
      [`R${Date.now()}`, req.user.id, remark]
    );
    
    await pool.execute(
      `INSERT INTO order_items (order_id, item_type, item_id, quantity) 
       VALUES (?, "restaurant_booking", ?, ?)`,
      [result.insertId, req.params.id, people_count]
    );
    
    res.json({
      success: true,
      message: '餐位预订成功',
      data: { order_id: result.insertId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '预订失败'
    });
  }
});

// 获取农产品分类
router.get('/farm-categories', async (req, res) => {
  try {
    const [categories] = await pool.execute(
      'SELECT * FROM farm_product_categories ORDER BY sort_order ASC'
    );
    
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取分类失败'
    });
  }
});

// 获取农产品列表
router.get('/farm-products', async (req, res) => {
  try {
    const { category_id, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    let sql = 'SELECT fp.*, m.shop_name FROM farm_products fp LEFT JOIN merchants m ON fp.merchant_id = m.id WHERE fp.status = "active"';
    const params = [];
    
    if (category_id) {
      sql += ' AND fp.category_id = ?';
      params.push(category_id);
    }
    
    sql += ' ORDER BY fp.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);
    
    const [products] = await pool.execute(sql, params);
    
    res.json({
      success: true,
      data: products,
      pagination: { page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取农产品列表失败'
    });
  }
});

// 商家添加餐厅(需要商家权限)
router.post('/restaurants', authMiddleware, merchantMiddleware, async (req, res) => {
  try {
    const { name, address, latitude, longitude, main_image, opening_hours, capacity, description } = req.body;
    
    const [merchants] = await pool.execute(
      'SELECT id FROM merchants WHERE user_id = ? AND category = "food" AND status = "approved"',
      [req.user.id]
    );
    
    if (merchants.length === 0) {
      return res.status(403).json({
        success: false,
        message: '您不是餐饮商家'
      });
    }
    
    const merchant_id = merchants[0].id;
    
    const [result] = await pool.execute(
      'INSERT INTO restaurants (merchant_id, name, address, latitude, longitude, main_image, opening_hours, capacity, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [merchant_id, name, address, latitude, longitude, main_image, opening_hours, capacity, description]
    );
    
    res.json({
      success: true,
      message: '餐厅添加成功',
      data: { id: result.insertId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '添加餐厅失败'
    });
  }
});

module.exports = router;