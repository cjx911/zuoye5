const express = require('express');
const router = express.Router();
const { pool } = require('../../config/database');
const { authMiddleware, merchantMiddleware } = require('../../middleware/auth');

// 获取民宿列表
router.get('/', async (req, res) => {
  try {
    const { check_in, check_out, people, keyword, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    let sql = 'SELECT h.*, m.shop_name FROM hotels h LEFT JOIN merchants m ON h.merchant_id = m.id WHERE h.status = "active"';
    const params = [];
    
    if (keyword) {
      sql += ' AND (h.name LIKE ? OR h.description LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }
    
    sql += ' ORDER BY h.rating DESC, h.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);
    
    const [hotels] = await pool.execute(sql, params);
    
    res.json({
      success: true,
      data: hotels,
      pagination: { page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取民宿列表失败'
    });
  }
});

// 获取民宿详情
router.get('/:id', async (req, res) => {
  try {
    const [hotels] = await pool.execute(
      'SELECT h.*, m.shop_name FROM hotels h LEFT JOIN merchants m ON h.merchant_id = m.id WHERE h.id = ? AND h.status = "active"',
      [req.params.id]
    );
    
    if (hotels.length === 0) {
      return res.status(404).json({
        success: false,
        message: '民宿不存在'
      });
    }
    
    const hotel = hotels[0];
    
    // 获取房型
    const [rooms] = await pool.execute(
      'SELECT * FROM hotel_rooms WHERE hotel_id = ? AND status = "active"',
      [req.params.id]
    );
    
    // 获取评价
    const [reviews] = await pool.execute(
      `SELECT r.*, u.nickname, u.avatar 
       FROM reviews r 
       LEFT JOIN users u ON r.user_id = u.id 
       WHERE r.item_type = "hotel" AND r.item_id = ? 
       ORDER BY r.created_at DESC LIMIT 10`,
      [req.params.id]
    );
    
    res.json({
      success: true,
      data: {
        ...hotel,
        rooms,
        reviews
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取民宿详情失败'
    });
  }
});

// 获取房态日历
router.get('/:id/calendar', async (req, res) => {
  try {
    const { room_id, start_date, end_date } = req.query;
    
    const [calendar] = await pool.execute(
      `SELECT * FROM room_calendar 
       WHERE room_id = ? AND date BETWEEN ? AND ? 
       ORDER BY date ASC`,
      [room_id, start_date, end_date]
    );
    
    res.json({
      success: true,
      data: calendar
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取房态失败'
    });
  }
});

// 预订民宿
router.post('/:id/book', authMiddleware, async (req, res) => {
  try {
    const { room_id, check_in, check_out, guest_name, guest_phone, remark } = req.body;
    
    // 获取房间信息
    const [rooms] = await pool.execute(
      'SELECT price FROM hotel_rooms WHERE id = ?',
      [room_id]
    );
    
    if (rooms.length === 0) {
      return res.status(404).json({
        success: false,
        message: '房型不存在'
      });
    }
    
    const price = rooms[0].price;
    const days = Math.ceil((new Date(check_out) - new Date(check_in)) / (1000 * 60 * 60 * 24));
    const total_amount = price * days;
    
    const [result] = await pool.execute(
      `INSERT INTO orders (order_no, user_id, order_type, total_amount, remark) 
       VALUES (?, ?, "hotel", ?, ?)`,
      [`H${Date.now()}`, req.user.id, total_amount, remark]
    );
    
    await pool.execute(
      `INSERT INTO order_items (order_id, item_type, item_id, quantity, price) 
       VALUES (?, "hotel_room", ?, ?, ?)`,
      [result.insertId, room_id, days, price]
    );
    
    res.json({
      success: true,
      message: '民宿预订成功',
      data: { order_id: result.insertId, total_amount }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '预订失败'
    });
  }
});

// 商家添加民宿
router.post('/', authMiddleware, merchantMiddleware, async (req, res) => {
  try {
    const { name, address, latitude, longitude, main_image, style_tags, facility_tags, description } = req.body;
    
    const [merchants] = await pool.execute(
      'SELECT id FROM merchants WHERE user_id = ? AND category = "hotel" AND status = "approved"',
      [req.user.id]
    );
    
    if (merchants.length === 0) {
      return res.status(403).json({
        success: false,
        message: '您不是民宿商家'
      });
    }
    
    const merchant_id = merchants[0].id;
    
    const [result] = await pool.execute(
      'INSERT INTO hotels (merchant_id, name, address, latitude, longitude, main_image, style_tags, facility_tags, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [merchant_id, name, address, latitude, longitude, main_image, style_tags, facility_tags, description]
    );
    
    res.json({
      success: true,
      message: '民宿添加成功',
      data: { id: result.insertId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '添加民宿失败'
    });
  }
});

module.exports = router;