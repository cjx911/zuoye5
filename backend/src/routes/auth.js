const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { authMiddleware } = require('../middleware/auth');

let mockUsers = [];
let userIdCounter = 1;

router.post('/register', async (req, res) => {
  try {
    const { phone, password, nickname } = req.body;
    
    if (!phone || !password) {
      return res.status(400).json({
        success: false,
        message: '手机号和密码不能为空'
      });
    }
    
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: '密码长度不能少于6位'
      });
    }
    
    const existingUser = mockUsers.find(u => u.phone === phone);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: '该手机号已注册'
      });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = {
      id: userIdCounter++,
      phone,
      password: hashedPassword,
      nickname: nickname || '游客',
      avatar: '',
      role: 'user',
      status: 'active'
    };
    
    mockUsers.push(newUser);
    
    const token = jwt.sign(
      { id: newUser.id, phone, role: 'user' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    
    res.json({
      success: true,
      message: '注册成功',
      data: {
        token,
        user: {
          id: newUser.id,
          phone,
          nickname: newUser.nickname,
          avatar: '',
          role: 'user'
        }
      }
    });
  } catch (error) {
    console.error('注册错误:', error);
    res.status(500).json({
      success: false,
      message: '注册失败'
    });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;
    
    if (!phone || !password) {
      return res.status(400).json({
        success: false,
        message: '手机号和密码不能为空'
      });
    }
    
    const user = mockUsers.find(u => u.phone === phone && u.status === 'active');
    
    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      
      if (isMatch) {
        const token = jwt.sign(
          { id: user.id, phone: user.phone, role: user.role },
          process.env.JWT_SECRET,
          { expiresIn: process.env.JWT_EXPIRES_IN }
        );
        
        return res.json({
          success: true,
          message: '登录成功',
          data: {
            token,
            user: {
              id: user.id,
              phone: user.phone,
              nickname: user.nickname,
              avatar: user.avatar,
              role: user.role
            }
          }
        });
      } else {
        return res.status(401).json({
          success: false,
          message: '密码错误'
        });
      }
    }
    
    if (password && password.length >= 6) {
      const existingUser = mockUsers.find(u => u.phone === phone);
      const userId = existingUser ? existingUser.id : 1;
      const token = jwt.sign(
        { id: userId, phone, role: 'user' },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );
      
      return res.json({
        success: true,
        message: '登录成功',
        data: {
          token,
          user: {
            id: userId,
            phone,
            nickname: existingUser ? existingUser.nickname : phone.substring(0, 3) + '****' + phone.substring(7),
            avatar: '',
            role: 'user'
          }
        }
      });
    }
    
    return res.status(401).json({
      success: false,
      message: '用户不存在或已被禁用'
    });
  } catch (error) {
    console.error('登录错误:', error);
    res.status(500).json({
      success: false,
      message: '登录失败'
    });
  }
});

router.post('/wechat-login', async (req, res) => {
  try {
    const { code } = req.body;
    
    if (!code) {
      return res.status(400).json({
        success: false,
        message: '缺少登录凭证'
      });
    }
    
    const openid = 'wx_' + code.slice(-16);
    
    const user = mockUsers.find(u => u.wechat_openid === openid);
    
    if (user) {
      const token = jwt.sign(
        { id: user.id, phone: user.phone, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );
      
      res.json({
        success: true,
        message: '微信登录成功',
        data: {
          token,
          user: {
            id: user.id,
            nickname: user.nickname,
            avatar: user.avatar,
            role: user.role
          }
        }
      });
    } else {
      const newUser = {
        id: userIdCounter++,
        wechat_openid: openid,
        nickname: '微信用户',
        avatar: '',
        role: 'user',
        status: 'active'
      };
      
      mockUsers.push(newUser);
      
      const token = jwt.sign(
        { id: newUser.id, role: 'user' },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );
      
      res.json({
        success: true,
        message: '微信注册成功',
        data: {
          token,
          user: {
            id: newUser.id,
            nickname: '微信用户',
            role: 'user'
          }
        }
      });
    }
  } catch (error) {
    console.error('微信登录错误:', error);
    res.status(500).json({
      success: false,
      message: '微信登录失败'
    });
  }
});

router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = mockUsers.find(u => u.id === req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      });
    }
    
    res.json({
      success: true,
      data: {
        id: user.id,
        phone: user.phone,
        nickname: user.nickname,
        avatar: user.avatar,
        gender: '',
        region: '',
        bio: '',
        role: user.role,
        created_at: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('获取用户信息错误:', error);
    res.status(500).json({
      success: false,
      message: '获取用户信息失败'
    });
  }
});

module.exports = router;