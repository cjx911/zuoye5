const express = require('express');
const router = express.Router();
const { pool } = require('../../config/database');
const { authMiddleware, merchantMiddleware } = require('../../middleware/auth');

// 获取商品分类列表
router.get('/categories', async (req, res) => {
  try {
    const [categories] = await pool.execute(
      'SELECT * FROM product_categories WHERE status = "active" ORDER BY sort_order ASC'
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

// 获取商品列表
router.get('/', async (req, res) => {
  try {
    const { category_id, keyword, sort, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    let sql = 'SELECT p.*, m.shop_name FROM products p LEFT JOIN merchants m ON p.merchant_id = m.id WHERE p.status = "active"';
    const params = [];
    
    if (category_id) {
      sql += ' AND p.category_id = ?';
      params.push(category_id);
    }
    
    if (keyword) {
      sql += ' AND (p.title LIKE ? OR p.subtitle LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }
    
    // 排序
    if (sort === 'price_asc') {
      sql += ' ORDER BY p.price ASC';
    } else if (sort === 'price_desc') {
      sql += ' ORDER BY p.price DESC';
    } else if (sort === 'sales') {
      sql += ' ORDER BY p.sales DESC';
    } else {
      sql += ' ORDER BY p.created_at DESC';
    }
    
    sql += ' LIMIT ? OFFSET ?';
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
      message: '获取商品列表失败'
    });
  }
});

// 获取商品详情
router.get('/:id', async (req, res) => {
  try {
    const [products] = await pool.execute(
      `SELECT p.*, m.shop_name, m.shop_logo 
       FROM products p 
       LEFT JOIN merchants m ON p.merchant_id = m.id 
       WHERE p.id = ? AND p.status = "active"`,
      [req.params.id]
    );
    
    if (products.length === 0) {
      return res.status(404).json({
        success: false,
        message: '商品不存在'
      });
    }
    
    const product = products[0];
    
    // 获取商品图片
    const [images] = await pool.execute(
      'SELECT image_url FROM product_images WHERE product_id = ? ORDER BY sort_order ASC',
      [req.params.id]
    );
    
    // 获取SKU列表
    const [skus] = await pool.execute(
      'SELECT * FROM product_sku WHERE product_id = ?',
      [req.params.id]
    );
    
    // 获取评价
    const [reviews] = await pool.execute(
      `SELECT r.*, u.nickname, u.avatar 
       FROM reviews r 
       LEFT JOIN users u ON r.user_id = u.id 
       WHERE r.item_type = "product" AND r.item_id = ? 
       ORDER BY r.created_at DESC LIMIT 10`,
      [req.params.id]
    );
    
    res.json({
      success: true,
      data: {
        ...product,
        images: images.map(img => img.image_url),
        skus,
        reviews
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取商品详情失败'
    });
  }
});

// 商家添加商品(需要商家权限)
router.post('/', authMiddleware, merchantMiddleware, async (req, res) => {
  try {
    const { category_id, title, subtitle, main_image, price, market_price, stock, description, craft_intro } = req.body;
    
    // 获取商家ID
    const [merchants] = await pool.execute(
      'SELECT id FROM merchants WHERE user_id = ? AND category = "clothing" AND status = "approved"',
      [req.user.id]
    );
    
    if (merchants.length === 0) {
      return res.status(403).json({
        success: false,
        message: '您不是非遗商品商家'
      });
    }
    
    const merchant_id = merchants[0].id;
    
    const [result] = await pool.execute(
      'INSERT INTO products (merchant_id, category_id, title, subtitle, main_image, price, market_price, stock, description, craft_intro) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [merchant_id, category_id, title, subtitle, main_image, price, market_price, stock, description, craft_intro]
    );
    
    res.json({
      success: true,
      message: '商品添加成功',
      data: { id: result.insertId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '添加商品失败'
    });
  }
});

// 商家更新商品
router.put('/:id', authMiddleware, merchantMiddleware, async (req, res) => {
  try {
    const { title, subtitle, price, market_price, stock, description, craft_intro, status } = req.body;
    
    // 检查商品归属
    const [products] = await pool.execute(
      `SELECT p.id FROM products p 
       LEFT JOIN merchants m ON p.merchant_id = m.id 
       WHERE p.id = ? AND m.user_id = ?`,
      [req.params.id, req.user.id]
    );
    
    if (products.length === 0) {
      return res.status(403).json({
        success: false,
        message: '您没有权限修改此商品'
      });
    }
    
    await pool.execute(
      'UPDATE products SET title = ?, subtitle = ?, price = ?, market_price = ?, stock = ?, description = ?, craft_intro = ?, status = ? WHERE id = ?',
      [title, subtitle, price, market_price, stock, description, craft_intro, status, req.params.id]
    );
    
    res.json({
      success: true,
      message: '商品更新成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '更新商品失败'
    });
  }
});

// 添加商品评价
router.post('/:id/reviews', authMiddleware, async (req, res) => {
  try {
    const { rating, content, images, order_id } = req.body;
    
    await pool.execute(
      'INSERT INTO reviews (user_id, item_type, item_id, order_id, rating, content, images) VALUES (?, "product", ?, ?, ?, ?, ?)',
      [req.user.id, req.params.id, order_id, rating, content, images]
    );
    
    res.json({
      success: true,
      message: '评价成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '评价失败'
    });
  }
});

module.exports = router;