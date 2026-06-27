const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');
const { authMiddleware } = require('../middleware/auth');

// 创建订单(购物车结算)
router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { items, address_id, remark } = req.body;
    
    // 计算总金额 - 根据商品类型查询对应表
    let total_amount = 0;
    for (const item of items) {
      // 验证 item.table 是合法的表名(白名单)
      const allowedTables = ['products', 'product_sku', 'restaurant_dishes', 'hotel_rooms', 'travel_routes', 'tickets', 'farm_products'];
      if (!allowedTables.includes(item.table)) {
        return res.status(400).json({
          success: false,
          message: `无效的商品类型: ${item.table}`
        });
      }
      // 使用白名单验证后的表名进行查询
      const tableName = item.table;
      const [priceResult] = await pool.execute(
        `SELECT price FROM \`${tableName}\` WHERE id = ?`,
        [item.id]
      );
      if (priceResult.length > 0) {
        total_amount += priceResult[0].price * item.quantity;
      }
    }
    
    // 创建订单
    const [result] = await pool.execute(
      `INSERT INTO orders (order_no, user_id, order_type, total_amount, address_id, remark) 
       VALUES (?, ?, "product", ?, ?, ?)`,
      [`O${Date.now()}`, req.user.id, total_amount, address_id, remark]
    );
    
    // 添加订单详情
    for (const item of items) {
      await pool.execute(
        `INSERT INTO order_items (order_id, item_type, item_id, sku_id, quantity, price) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [result.insertId, item.type, item.id, item.sku_id, item.quantity, item.price]
      );
    }
    
    res.json({
      success: true,
      message: '订单创建成功',
      data: { order_id: result.insertId, total_amount }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '订单创建失败'
    });
  }
});

// 获取订单详情
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const [orders] = await pool.execute(
      `SELECT o.*, u.nickname, u.phone 
       FROM orders o 
       LEFT JOIN users u ON o.user_id = u.id 
       WHERE o.id = ? AND o.user_id = ?`,
      [req.params.id, req.user.id]
    );
    
    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: '订单不存在'
      });
    }
    
    const order = orders[0];
    
    // 获取订单详情
    const [items] = await pool.execute(
      'SELECT * FROM order_items WHERE order_id = ?',
      [req.params.id]
    );
    
    res.json({
      success: true,
      data: {
        ...order,
        items
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取订单详情失败'
    });
  }
});

// 支付订单
router.post('/:id/pay', authMiddleware, async (req, res) => {
  try {
    const [orders] = await pool.execute(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    
    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: '订单不存在'
      });
    }
    
    const order = orders[0];
    
    if (order.payment_status !== 'unpaid') {
      return res.status(400).json({
        success: false,
        message: '订单已支付'
      });
    }
    
    // 更新订单状态
    await pool.execute(
      'UPDATE orders SET payment_status = "paid", order_status = "confirmed" WHERE id = ?',
      [req.params.id]
    );
    
    res.json({
      success: true,
      message: '支付成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '支付失败'
    });
  }
});

// 取消订单
router.post('/:id/cancel', authMiddleware, async (req, res) => {
  try {
    const [orders] = await pool.execute(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    
    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: '订单不存在'
      });
    }
    
    const order = orders[0];
    
    if (order.order_status !== 'pending' && order.order_status !== 'confirmed') {
      return res.status(400).json({
        success: false,
        message: '订单不可取消'
      });
    }
    
    // 更新订单状态
    const payment_status = order.payment_status === 'paid' ? 'refunded' : 'unpaid';
    await pool.execute(
      'UPDATE orders SET order_status = "cancelled", payment_status = ? WHERE id = ?',
      [payment_status, req.params.id]
    );
    
    res.json({
      success: true,
      message: '订单已取消'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '取消订单失败'
    });
  }
});

// 申请退款
router.post('/:id/refund', authMiddleware, async (req, res) => {
  try {
    const { reason } = req.body;
    
    await pool.execute(
      'UPDATE orders SET order_status = "refunded", payment_status = "refunded" WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    
    res.json({
      success: true,
      message: '退款申请已提交'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '退款申请失败'
    });
  }
});

// 获取购物车
router.get('/cart', authMiddleware, async (req, res) => {
  try {
    const [cart] = await pool.execute(
      `SELECT c.*, p.title, p.main_image, p.price 
       FROM cart c 
       LEFT JOIN products p ON c.product_id = p.id 
       WHERE c.user_id = ?`,
      [req.user.id]
    );
    
    res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取购物车失败'
    });
  }
});

// 添加到购物车
router.post('/cart', authMiddleware, async (req, res) => {
  try {
    const { product_id, sku_id, quantity } = req.body;
    
    // 检查是否已存在
    const [existing] = await pool.execute(
      'SELECT id FROM cart WHERE user_id = ? AND product_id = ?',
      [req.user.id, product_id]
    );
    
    if (existing.length > 0) {
      // 更新数量
      await pool.execute(
        'UPDATE cart SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?',
        [quantity, req.user.id, product_id]
      );
    } else {
      // 新增
      await pool.execute(
        'INSERT INTO cart (user_id, product_id, sku_id, quantity) VALUES (?, ?, ?, ?)',
        [req.user.id, product_id, sku_id, quantity]
      );
    }
    
    res.json({
      success: true,
      message: '添加成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '添加失败'
    });
  }
});

// 更新购物车
router.put('/cart/:id', authMiddleware, async (req, res) => {
  try {
    const { quantity } = req.body;
    
    await pool.execute(
      'UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?',
      [quantity, req.params.id, req.user.id]
    );
    
    res.json({
      success: true,
      message: '更新成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '更新失败'
    });
  }
});

// 删除购物车项
router.delete('/cart/:id', authMiddleware, async (req, res) => {
  try {
    await pool.execute(
      'DELETE FROM cart WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    
    res.json({
      success: true,
      message: '删除成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '删除失败'
    });
  }
});

module.exports = router;