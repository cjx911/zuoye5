const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// 加载环境变量
dotenv.config();

// 导入路由
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const productRoutes = require('./routes/modules/clothing');
const restaurantRoutes = require('./routes/modules/food');
const hotelRoutes = require('./routes/modules/hotel');
const travelRoutes = require('./routes/modules/travel');
const communityRoutes = require('./routes/modules/community');
const adminRoutes = require('./routes/admin');
const orderRoutes = require('./routes/order');
const recommendRoutes = require('./routes/recommend');

// 导入中间件
const errorHandler = require('./middleware/errorHandler');

const app = express();

// 中间件配置
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// API 路由
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/hotels', hotelRoutes);
app.use('/api/travel', travelRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/recommend', recommendRoutes);

app.get('/', (req, res) => {
  const apiDocs = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>乌东非遗文化旅游平台 - 后端API</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; padding: 40px; }
    .container { max-width: 1200px; margin: 0 auto; }
    .header { background: white; border-radius: 16px; padding: 40px; text-align: center; box-shadow: 0 10px 40px rgba(0,0,0,0.1); }
    .header h1 { color: #333; font-size: 32px; margin-bottom: 10px; }
    .header p { color: #666; font-size: 16px; }
    .status { display: inline-block; background: #10B981; color: white; padding: 8px 20px; border-radius: 20px; font-size: 14px; margin-top: 20px; }
    .api-section { margin-top: 30px; }
    .api-card { background: white; border-radius: 12px; padding: 30px; margin-bottom: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .api-card h2 { color: #333; font-size: 20px; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #E85D2F; }
    .api-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 15px; }
    .api-item { background: #F8FAFC; border-radius: 8px; padding: 15px; cursor: pointer; transition: all 0.2s; border: 2px solid transparent; }
    .api-item:hover { transform: translateY(-2px); border-color: #1F5FA8; }
    .api-item.active { border-color: #1F5FA8; background: #EBF5FF; }
    .api-method { display: inline-block; padding: 4px 12px; border-radius: 4px; font-size: 12px; font-weight: bold; margin-right: 10px; }
    .method-get { background: #10B981; color: white; }
    .method-post { background: #3B82F6; color: white; }
    .method-put { background: #F59E0B; color: white; }
    .method-delete { background: #EF4444; color: white; }
    .api-path { color: #333; font-weight: 600; font-family: monospace; }
    .api-desc { color: #666; font-size: 14px; margin-top: 5px; }
    .response-panel { background: #1E293B; color: white; border-radius: 8px; padding: 20px; margin-top: 15px; display: none; }
    .response-panel.show { display: block; }
    .response-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
    .response-title { font-size: 14px; font-weight: bold; }
    .response-close { cursor: pointer; color: #94A3B8; }
    .response-code { font-family: 'Consolas', monospace; font-size: 14px; max-height: 400px; overflow-y: auto; white-space: pre-wrap; }
    .loading { color: #94A3B8; font-style: italic; }
    .footer { text-align: center; color: white; margin-top: 40px; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🏮 乌东非遗文化旅游平台</h1>
      <p>后端API服务</p>
      <span class="status">✅ 服务运行正常</span>
    </div>
    
    <div class="api-section">
      <div class="api-card">
        <h2>🔐 认证模块</h2>
        <div class="api-list">
          <div class="api-item" onclick="callApi('/api/auth/login', 'POST')"><span class="api-method method-post">POST</span><span class="api-path">/api/auth/login</span><div class="api-desc">用户登录</div><div class="response-panel" id="resp-/api/auth/login"></div></div>
        </div>
      </div>
      
      <div class="api-card">
        <h2>👤 用户模块</h2>
        <div class="api-list">
          <div class="api-item" onclick="callApi('/api/user/profile', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/user/profile</span><div class="api-desc">获取用户信息</div><div class="response-panel" id="resp-/api/user/profile"></div></div>
        </div>
      </div>
      
      <div class="api-card">
        <h2>👕 服饰模块</h2>
        <div class="api-list">
          <div class="api-item" onclick="callApi('/api/products', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/products</span><div class="api-desc">获取服饰列表</div><div class="response-panel" id="resp-/api/products"></div></div>
        </div>
      </div>
      
      <div class="api-card">
        <h2>🍜 餐饮模块</h2>
        <div class="api-list">
          <div class="api-item" onclick="callApi('/api/restaurants', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/restaurants</span><div class="api-desc">获取餐厅列表</div><div class="response-panel" id="resp-/api/restaurants"></div></div>
        </div>
      </div>
      
      <div class="api-card">
        <h2>🏨 住宿模块</h2>
        <div class="api-list">
          <div class="api-item" onclick="callApi('/api/hotels', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/hotels</span><div class="api-desc">获取民宿列表</div><div class="response-panel" id="resp-/api/hotels"></div></div>
        </div>
      </div>
      
      <div class="api-card">
        <h2>🚗 旅游模块</h2>
        <div class="api-list">
          <div class="api-item" onclick="callApi('/api/travel/routes', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/travel/routes</span><div class="api-desc">获取旅游线路</div><div class="response-panel" id="resp-/api/travel/routes"></div></div>
          <div class="api-item" onclick="callApi('/api/travel/tickets', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/travel/tickets</span><div class="api-desc">获取景区门票</div><div class="response-panel" id="resp-/api/travel/tickets"></div></div>
        </div>
      </div>
      
      <div class="api-card">
        <h2>👥 社区模块</h2>
        <div class="api-list">
          <div class="api-item" onclick="callApi('/api/community/posts', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/community/posts</span><div class="api-desc">获取帖子列表</div><div class="response-panel" id="resp-/api/community/posts"></div></div>
        </div>
      </div>
      
      <div class="api-card">
        <h2>🎯 推荐模块</h2>
        <div class="api-list">
          <div class="api-item" onclick="callApi('/api/recommend', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/recommend</span><div class="api-desc">获取推荐数据</div><div class="response-panel" id="resp-/api/recommend"></div></div>
          <div class="api-item" onclick="callApi('/api/recommend/products', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/recommend/products</span><div class="api-desc">推荐商品</div><div class="response-panel" id="resp-/api/recommend/products"></div></div>
          <div class="api-item" onclick="callApi('/api/recommend/restaurants', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/recommend/restaurants</span><div class="api-desc">推荐餐厅</div><div class="response-panel" id="resp-/api/recommend/restaurants"></div></div>
          <div class="api-item" onclick="callApi('/api/recommend/hotels', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/recommend/hotels</span><div class="api-desc">推荐民宿</div><div class="response-panel" id="resp-/api/recommend/hotels"></div></div>
        </div>
      </div>
      
      <div class="api-card">
        <h2>🛒 订单模块</h2>
        <div class="api-list">
          <div class="api-item" onclick="callApi('/api/orders', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/orders</span><div class="api-desc">获取订单列表</div><div class="response-panel" id="resp-/api/orders"></div></div>
        </div>
      </div>
      
      <div class="api-card">
        <h2>⚙️ 管理后台</h2>
        <div class="api-list">
          <div class="api-item" onclick="callApi('/api/admin/dashboard', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/admin/dashboard</span><div class="api-desc">数据统计</div><div class="response-panel" id="resp-/api/admin/dashboard"></div></div>
          <div class="api-item" onclick="callApi('/api/admin/users', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/admin/users</span><div class="api-desc">用户管理</div><div class="response-panel" id="resp-/api/admin/users"></div></div>
          <div class="api-item" onclick="callApi('/api/admin/merchants', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/admin/merchants</span><div class="api-desc">商家管理</div><div class="response-panel" id="resp-/api/admin/merchants"></div></div>
          <div class="api-item" onclick="callApi('/api/admin/products', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/admin/products</span><div class="api-desc">商品管理</div><div class="response-panel" id="resp-/api/admin/products"></div></div>
          <div class="api-item" onclick="callApi('/api/admin/orders', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/admin/orders</span><div class="api-desc">订单管理</div><div class="response-panel" id="resp-/api/admin/orders"></div></div>
          <div class="api-item" onclick="callApi('/api/admin/posts', 'GET')"><span class="api-method method-get">GET</span><span class="api-path">/api/admin/posts</span><div class="api-desc">帖子管理</div><div class="response-panel" id="resp-/api/admin/posts"></div></div>
        </div>
      </div>
    </div>
    
    <div class="footer">
      <p>乌东非遗文化旅游平台 © 2026</p>
    </div>
  </div>
  
  <script>
    async function callApi(path, method) {
      const panelId = 'resp-' + path;
      const panel = document.getElementById(panelId);
      const items = document.querySelectorAll('.api-item');
      items.forEach(item => item.classList.remove('active'));
      panel.parentElement.classList.add('active');
      
      panel.classList.add('show');
      panel.innerHTML = '<div class="response-header"><span class="response-title">响应数据</span><span class="response-close" onclick="closePanel(\\'' + panelId + '\\')">×</span></div><div class="response-code loading">正在请求...</div>';
      
      try {
        const response = await fetch(window.location.origin + path, {
          method: method,
          headers: { 'Content-Type': 'application/json' }
        });
        const data = await response.json();
        panel.innerHTML = '<div class="response-header"><span class="response-title">响应数据 - HTTP ' + response.status + '</span><span class="response-close" onclick="closePanel(\\'' + panelId + '\\')">×</span></div><div class="response-code">' + JSON.stringify(data, null, 2) + '</div>';
      } catch (error) {
        panel.innerHTML = '<div class="response-header"><span class="response-title">请求失败</span><span class="response-close" onclick="closePanel(\\'' + panelId + '\\')">×</span></div><div class="response-code" style="color:#EF4444">' + error.message + '</div>';
      }
    }
    
    function closePanel(panelId) {
      const panel = document.getElementById(panelId);
      panel.classList.remove('show');
      panel.parentElement.classList.remove('active');
    }
  </script>
</body>
</html>`;
  res.send(apiDocs);
});

// 健康检查
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: '乌东文旅后端服务运行正常',
    timestamp: new Date().toISOString()
  });
});

// 错误处理
app.use(errorHandler);

// 启动服务
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 乌东文旅后端服务启动成功`);
  console.log(`📍 服务地址: http://localhost:${PORT}`);
  console.log(`📍 API文档: http://localhost:${PORT}/api`);
  console.log(`⏰ 启动时间: ${new Date().toLocaleString()}`);
});

module.exports = app;