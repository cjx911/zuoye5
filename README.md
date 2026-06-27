# 乌东文旅"衣食住行"综合服务平台

## 项目简介

这是一个为贵州乌东村打造的文旅综合服务平台,涵盖衣(非遗商品)、食(餐饮美食)、住(住宿预订)、行(线路订票)、社区(照片分享)和平台管理六大模块。

## 技术栈

### 后端服务 (Backend)
- Node.js + Express
- MySQL 数据库
- JWT 身份认证
- 文件上传(OSS)

### Web 前端
- Vue 3 + Vite
- Element Plus UI
- Pinia 状态管理
- Vue Router 路由

### 微信小程序
- 微信小程序原生框架
- 自定义组件库

### 管理后台
- Vue 3 + Vite
- Element Plus UI
- Vue Router

## 项目结构

```
wudong-tourism-platform/
├── backend/              # 后端服务
│   ├── src/
│   │   ├── controllers/  # 控制器
│   │   ├── models/       # 数据模型
│   │   ├── routes/       # 路由
│   │   ├── middleware/   # 中间件
│   │   ├── utils/        # 工具函数
│   │   └── config/       # 配置文件
│   └── package.json
├── web/                  # Web前端
│   ├── src/
│   │   ├── views/        # 页面组件
│   │   ├── components/   # 公共组件
│   │   ├── router/       # 路由配置
│   │   ├── store/        # 状态管理
│   │   ├── api/          # API接口
│   │   └── utils/        # 工具函数
│   └── package.json
├── miniprogram/          # 微信小程序
│   ├── pages/            # 页面
│   ├── components/       # 组件
│   ├── utils/            # 工具函数
│   └── app.json          # 小程序配置
├── admin/                # 管理后台
│   ├── src/
│   │   ├── views/        # 页面组件
│   │   ├── components/   # 公共组件
│   │   ├── router/       # 路由配置
│   │   ├── store/        # 状态管理
│   │   └── api/          # API接口
│   └── package.json
└── docs/                 # 项目文档
    ├── api/              # API文档
    ├── database/         # 数据库设计
    └── design/           # 设计文档
```

## 六大模块

### 模块一：衣——非遗商品模块
- 商品浏览与分类
- 购物车与订单
- 商品评价与收藏
- 商家商品管理

### 模块二：食——餐饮美食模块
- 餐厅展示与预订
- 农产品特产购买
- 餐位管理
- 美食地图

### 模块三：住——住宿预订模块
- 民宿搜索与预订
- 房态日历管理
- 入住评价
- 房源管理

### 模块四：行——线路订票模块
- 景区门票购买
- 旅游线路套餐
- 电子票务管理
- 行程规划

### 模块五：社区——照片分享模块
- 游记发布与分享
- 照片上传与展示
- 点赞评论互动
- 关注与粉丝

### 模块六：平台管理后台
- 用户管理
- 商家管理
- 订单管理
- 内容审核
- 数据统计

## 快速开始

### 安装依赖
```bash
npm run install:all
```

### 启动后端服务
```bash
npm run backend
```

### 启动Web前端
```bash
npm run web
```

### 启动管理后台
```bash
npm run admin
```

### 小程序开发
使用微信开发者工具打开 `miniprogram` 目录

## 开发团队

乌东文旅开发团队

## 许可证

MIT License