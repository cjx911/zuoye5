const express = require('express');
const router = express.Router();
const { pool } = require('../../config/database');
const { authMiddleware } = require('../../middleware/auth');

// 获取游记列表
router.get('/posts', async (req, res) => {
  try {
    const { keyword, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    let sql = `SELECT p.*, u.nickname, u.avatar 
               FROM posts p 
               LEFT JOIN users u ON p.user_id = u.id 
               WHERE p.status = "active"`;
    const params = [];
    
    if (keyword) {
      sql += ' AND (p.title LIKE ? OR p.content LIKE ?)';
      params.push(`%${keyword}%`, `%${keyword}%`);
    }
    
    sql += ' ORDER BY p.likes DESC, p.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);
    
    const [posts] = await pool.execute(sql, params);
    
    res.json({
      success: true,
      data: posts,
      pagination: { page: parseInt(page), limit: parseInt(limit) }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取游记列表失败'
    });
  }
});

// 获取游记详情
router.get('/posts/:id', async (req, res) => {
  try {
    const [posts] = await pool.execute(
      `SELECT p.*, u.nickname, u.avatar 
       FROM posts p 
       LEFT JOIN users u ON p.user_id = u.id 
       WHERE p.id = ?`,
      [req.params.id]
    );
    
    if (posts.length === 0) {
      return res.status(404).json({
        success: false,
        message: '游记不存在'
      });
    }
    
    const post = posts[0];
    
    // 获取评论
    const [comments] = await pool.execute(
      `SELECT c.*, u.nickname, u.avatar 
       FROM comments c 
       LEFT JOIN users u ON c.user_id = u.id 
       WHERE c.post_id = ? AND c.status = "active" 
       ORDER BY c.created_at DESC 
       LIMIT 20`,
      [req.params.id]
    );
    
    res.json({
      success: true,
      data: {
        ...post,
        comments
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取游记详情失败'
    });
  }
});

// 发布游记
router.post('/posts', authMiddleware, async (req, res) => {
  try {
    const { title, content, images, location } = req.body;
    
    const [result] = await pool.execute(
      'INSERT INTO posts (user_id, title, content, images, location, status) VALUES (?, ?, ?, ?, ?, "active")',
      [req.user.id, title, content, images, location]
    );
    
    res.json({
      success: true,
      message: '游记发布成功',
      data: { id: result.insertId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '发布失败'
    });
  }
});

// 点赞游记
router.post('/posts/:id/like', authMiddleware, async (req, res) => {
  try {
    await pool.execute(
      'INSERT INTO likes (post_id, user_id) VALUES (?, ?)',
      [req.params.id, req.user.id]
    );
    
    // 更新点赞数
    await pool.execute(
      'UPDATE posts SET likes = likes + 1 WHERE id = ?',
      [req.params.id]
    );
    
    res.json({
      success: true,
      message: '点赞成功'
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        success: false,
        message: '已点赞'
      });
    }
    res.status(500).json({
      success: false,
      message: '点赞失败'
    });
  }
});

// 取消点赞
router.delete('/posts/:id/like', authMiddleware, async (req, res) => {
  try {
    await pool.execute(
      'DELETE FROM likes WHERE post_id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    
    await pool.execute(
      'UPDATE posts SET likes = likes - 1 WHERE id = ?',
      [req.params.id]
    );
    
    res.json({
      success: true,
      message: '取消点赞成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '取消点赞失败'
    });
  }
});

// 评论游记
router.post('/posts/:id/comments', authMiddleware, async (req, res) => {
  try {
    const { content } = req.body;
    
    const [result] = await pool.execute(
      'INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)',
      [req.params.id, req.user.id, content]
    );
    
    await pool.execute(
      'UPDATE posts SET comments = comments + 1 WHERE id = ?',
      [req.params.id]
    );
    
    res.json({
      success: true,
      message: '评论成功',
      data: { id: result.insertId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '评论失败'
    });
  }
});

// 关注用户
router.post('/users/:id/follow', authMiddleware, async (req, res) => {
  try {
    await pool.execute(
      'INSERT INTO follows (follower_id, following_id) VALUES (?, ?)',
      [req.user.id, req.params.id]
    );
    
    res.json({
      success: true,
      message: '关注成功'
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        success: false,
        message: '已关注'
      });
    }
    res.status(500).json({
      success: false,
      message: '关注失败'
    });
  }
});

// 取消关注
router.delete('/users/:id/follow', authMiddleware, async (req, res) => {
  try {
    await pool.execute(
      'DELETE FROM follows WHERE follower_id = ? AND following_id = ?',
      [req.user.id, req.params.id]
    );
    
    res.json({
      success: true,
      message: '取消关注成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '取消关注失败'
    });
  }
});

module.exports = router;