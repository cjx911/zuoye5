const jwt = require('jsonwebtoken');

// JWT验证中间件
function authMiddleware(req, res, next) {
  try {
    // 从header获取token
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: '请先登录'
      });
    }

    // 验证token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 将用户信息附加到请求对象
    req.user = decoded;
    
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'token无效或已过期'
    });
  }
}

// 管理员权限中间件
function adminMiddleware(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: '需要管理员权限'
    });
  }
  next();
}

// 商家权限中间件
function merchantMiddleware(req, res, next) {
  if (req.user.role !== 'merchant' && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: '需要商家权限'
    });
  }
  next();
}

module.exports = {
  authMiddleware,
  adminMiddleware,
  merchantMiddleware
};