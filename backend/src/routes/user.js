const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');
const { authMiddleware } = require('../middleware/auth');

// 获取用户个人资料
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, phone, nickname, avatar, gender, region, bio, role, created_at FROM users WHERE id = ?',
      [req.user.id]
    );
    
    res.json({
      success: true,
      data: users[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取个人资料失败'
    });
  }
});

// 更新用户个人资料
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { nickname, avatar, gender, region, bio } = req.body;
    
    await pool.execute(
      'UPDATE users SET nickname = ?, avatar = ?, gender = ?, region = ?, bio = ? WHERE id = ?',
      [nickname, avatar, gender, region, bio, req.user.id]
    );
    
    res.json({
      success: true,
      message: '个人资料更新成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '更新个人资料失败'
    });
  }
});

// 获取用户收货地址列表
router.get('/addresses', authMiddleware, async (req, res) => {
  try {
    const [addresses] = await pool.execute(
      'SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, created_at DESC',
      [req.user.id]
    );
    
    res.json({
      success: true,
      data: addresses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取地址列表失败'
    });
  }
});

// 添加收货地址
router.post('/addresses', authMiddleware, async (req, res) => {
  try {
    const { name, phone, province, city, district, detail, is_default } = req.body;
    
    // 如果设置为默认地址,先取消其他默认地址
    if (is_default) {
      await pool.execute(
        'UPDATE addresses SET is_default = FALSE WHERE user_id = ?',
        [req.user.id]
      );
    }
    
    const [result] = await pool.execute(
      'INSERT INTO addresses (user_id, name, phone, province, city, district, detail, is_default) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, name, phone, province, city, district, detail, is_default || false]
    );
    
    res.json({
      success: true,
      message: '地址添加成功',
      data: { id: result.insertId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '添加地址失败'
    });
  }
});

// 获取用户订单列表
router.get('/orders', authMiddleware, async (req, res) => {
  try {
    const { type, status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    
    let sql = 'SELECT * FROM orders WHERE user_id = ?';
    const params = [req.user.id];
    
    if (type) {
      sql += ' AND order_type = ?';
      params.push(type);
    }
    
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    
    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);
    
    const [orders] = await pool.execute(sql, params);
    
    res.json({
      success: true,
      data: orders,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: orders.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取订单列表失败'
    });
  }
});

// 获取用户收藏列表
router.get('/favorites', authMiddleware, async (req, res) => {
  try {
    const { type } = req.query;
    
    let sql = 'SELECT * FROM favorites WHERE user_id = ?';
    const params = [req.user.id];
    
    if (type) {
      sql += ' AND item_type = ?';
      params.push(type);
    }
    
    sql += ' ORDER BY created_at DESC';
    
    const [favorites] = await pool.execute(sql, params);
    
    res.json({
      success: true,
      data: favorites
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取收藏列表失败'
    });
  }
});

// 添加收藏
router.post('/favorites', authMiddleware, async (req, res) => {
  try {
    const { item_type, item_id } = req.body;
    
    await pool.execute(
      'INSERT INTO favorites (user_id, item_type, item_id) VALUES (?, ?, ?)',
      [req.user.id, item_type, item_id]
    );
    
    res.json({
      success: true,
      message: '收藏成功'
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        success: false,
        message: '已收藏'
      });
    }
    res.status(500).json({
      success: false,
      message: '收藏失败'
    });
  }
});

// 取消收藏
router.delete('/favorites/:id', authMiddleware, async (req, res) => {
  try {
    await pool.execute(
      'DELETE FROM favorites WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    
    res.json({
      success: true,
      message: '取消收藏成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '取消收藏失败'
    });
  }
});

// 申请成为商家
router.post('/apply-merchant', authMiddleware, async (req, res) => {
  try {
    const { shop_name, shop_logo, shop_desc, business_license, id_card, category } = req.body;
    
    const [result] = await pool.execute(
      'INSERT INTO merchants (user_id, shop_name, shop_logo, shop_desc, business_license, id_card, category) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, shop_name, shop_logo, shop_desc, business_license, id_card, category]
    );
    
    res.json({
      success: true,
      message: '商家申请已提交,等待审核',
      data: { id: result.insertId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '申请失败'
    });
  }
});

module.exports = router;