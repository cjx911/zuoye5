# 乌东文旅API接口文档

## 基础信息

### API基础路径
- 开发环境: `http://localhost:3000/api`
- 生产环境: `https://api.wudong-tourism.com/api`

### 认证方式
使用JWT Bearer Token认证,在请求头添加:
```
Authorization: Bearer <token>
```

### 响应格式
所有API返回统一格式:
```json
{
  "success": true/false,
  "message": "操作结果描述",
  "data": { ... }  // 返回数据
}
```

---

## 用户认证模块 (auth)

### 用户注册
```
POST /api/auth/register
```

**请求参数**:
```json
{
  "phone": "13800138000",
  "password": "password123",
  "nickname": "张三"
}
```

**返回数据**:
```json
{
  "success": true,
  "message": "注册成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": 1,
      "phone": "13800138000",
      "nickname": "张三",
      "role": "user"
    }
  }
}
```

### 用户登录
```
POST /api/auth/login
```

**请求参数**:
```json
{
  "phone": "13800138000",
  "password": "password123"
}
```

### 微信登录
```
POST /api/auth/wechat-login
```

**请求参数**:
```json
{
  "openid": "微信用户openid"
}
```

### 获取当前用户信息
```
GET /api/auth/me
需要认证: 是
```

---

## 商品模块 (products - 衣)

### 获取商品分类列表
```
GET /api/products/categories
```

**返回数据**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "银饰",
      "icon": "url",
      "parent_id": 0
    },
    {
      "id": 2,
      "name": "蜡染",
      "icon": "url"
    }
  ]
}
```

### 获取商品列表
```
GET /api/products
```

**查询参数**:
- `category_id`: 分类ID(可选)
- `keyword`: 搜索关键词(可选)
- `sort`: 排序方式(price_asc/price_desc/sales/default)
- `page`: 页码(默认1)
- `limit`: 每页数量(默认20)

**返回数据**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "苗族银手镯",
      "price": 280.00,
      "market_price": 380.00,
      "main_image": "url",
      "sales": 120
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20
  }
}
```

### 获取商品详情
```
GET /api/products/:id
```

**返回数据**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "苗族银手镯",
    "price": 280.00,
    "description": "商品详情...",
    "images": ["url1", "url2"],
    "skus": [...],
    "reviews": [...]
  }
}
```

### 商家添加商品
```
POST /api/products
需要认证: 是(商家权限)
```

**请求参数**:
```json
{
  "category_id": 1,
  "title": "苗族银手镯",
  "subtitle": "传统工艺传承",
  "main_image": "url",
  "price": 280.00,
  "market_price": 380.00,
  "stock": 100,
  "description": "商品详情",
  "craft_intro": "工艺介绍"
}
```

---

## 餐厅模块 (restaurants - 食)

### 获取餐厅列表
```
GET /api/restaurants/restaurants
```

**查询参数**:
- `keyword`: 搜索关键词
- `sort`: 排序方式
- `page`: 页码
- `limit`: 每页数量

### 获取餐厅详情
```
GET /api/restaurants/restaurants/:id
```

**返回数据**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "苗家餐厅",
    "address": "乌东村xxx",
    "latitude": 26.123456,
    "longitude": 106.123456,
    "dishes": [...],
    "timeslots": [...],
    "reviews": [...]
  }
}
```

### 餐位预订
```
POST /api/restaurants/restaurants/:id/book
需要认证: 是
```

**请求参数**:
```json
{
  "date": "2026-06-25",
  "timeslot_id": 1,
  "people_count": 4,
  "name": "张三",
  "phone": "13800138000",
  "remark": "备注"
}
```

### 获取农产品列表
```
GET /api/restaurants/farm-products
```

---

## 民宿模块 (hotels - 住)

### 获取民宿列表
```
GET /api/hotels
```

**查询参数**:
- `check_in`: 入住日期
- `check_out`: 离店日期
- `people`: 入住人数
- `keyword`: 搜索关键词
- `page`: 页码
- `limit`: 每页数量

### 获取民宿详情
```
GET /api/hotels/:id
```

### 获取房态日历
```
GET /api/hotels/:id/calendar
```

**查询参数**:
- `room_id`: 房型ID
- `start_date`: 开始日期
- `end_date`: 结束日期

### 预订民宿
```
POST /api/hotels/:id/book
需要认证: 是
```

**请求参数**:
```json
{
  "room_id": 1,
  "check_in": "2026-06-25",
  "check_out": "2026-06-26",
  "guest_name": "张三",
  "guest_phone": "13800138000",
  "remark": "备注"
}
```

---

## 线路模块 (travel - 行)

### 获取线路列表
```
GET /api/travel/routes
```

### 获取线路详情
```
GET /api/travel/routes/:id
```

### 预订线路
```
POST /api/travel/routes/:id/book
需要认证: 是
```

**请求参数**:
```json
{
  "date": "2026-06-25",
  "people_count": 2,
  "remark": "备注"
}
```

### 获取门票列表
```
GET /api/travel/tickets
```

### 购买门票
```
POST /api/travel/tickets/:id/buy
需要认证: 是
```

---

## 社区模块 (community)

### 获取游记列表
```
GET /api/community/posts
```

### 获取游记详情
```
GET /api/community/posts/:id
```

### 发布游记
```
POST /api/community/posts
需要认证: 是
```

**请求参数**:
```json
{
  "title": "乌东苗寨游记",
  "content": "游记内容...",
  "images": "['url1', 'url2']",
  "location": "乌东村"
}
```

### 点赞游记
```
POST /api/community/posts/:id/like
需要认证: 是
```

### 评论游记
```
POST /api/community/posts/:id/comments
需要认证: 是
```

**请求参数**:
```json
{
  "content": "评论内容"
}
```

### 关注用户
```
POST /api/community/users/:id/follow
需要认证: 是
```

---

## 用户模块 (user)

### 获取用户个人资料
```
GET /api/user/profile
需要认证: 是
```

### 更新用户个人资料
```
PUT /api/user/profile
需要认证: 是
```

### 获取收货地址列表
```
GET /api/user/addresses
需要认证: 是
```

### 添加收货地址
```
POST /api/user/addresses
需要认证: 是
```

### 获取用户订单列表
```
GET /api/user/orders
需要认证: 是
```

**查询参数**:
- `type`: 订单类型
- `status`: 订单状态
- `page`: 页码
- `limit`: 每页数量

### 获取用户收藏列表
```
GET /api/user/favorites
需要认证: 是
```

---

## 订单模块 (orders)

### 创建订单
```
POST /api/orders/create
需要认证: 是
```

### 获取订单详情
```
GET /api/orders/:id
需要认证: 是
```

### 支付订单
```
POST /api/orders/:id/pay
需要认证: 是
```

### 取消订单
```
POST /api/orders/:id/cancel
需要认证: 是
```

### 申请退款
```
POST /api/orders/:id/refund
需要认证: 是
```

### 获取购物车
```
GET /api/orders/cart
需要认证: 是
```

### 添加到购物车
```
POST /api/orders/cart
需要认证: 是
```

---

## 管理后台模块 (admin)

所有管理后台API都需要管理员权限。

### 获取用户列表
```
GET /api/admin/users
需要认证: 是(管理员权限)
```

### 更新用户状态
```
PUT /api/admin/users/:id/status
需要认证: 是(管理员权限)
```

### 获取商家列表
```
GET /api/admin/merchants
需要认证: 是(管理员权限)
```

### 审核商家申请
```
PUT /api/admin/merchants/:id/approve
需要认证: 是(管理员权限)
```

### 获取所有订单
```
GET /api/admin/orders
需要认证: 是(管理员权限)
```

### 内容审核
```
GET /api/admin/posts/pending
PUT /api/admin/posts/:id/status
需要认证: 是(管理员权限)
```

### 数据统计
```
GET /api/admin/statistics
需要认证: 是(管理员权限)
```

---

## 错误码说明

- `200`: 成功
- `400`: 请求参数错误
- `401`: 未认证或认证失败
- `403`: 无权限
- `404`: 资源不存在
- `500`: 服务器内部错误