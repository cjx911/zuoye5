const { pool } = require('../config/database');

// 数据库初始化脚本
async function initDatabase() {
  const connection = await pool.getConnection();
  
  try {
    console.log('开始初始化数据库...');
    
    // 1. 用户表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        phone VARCHAR(20) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        nickname VARCHAR(50),
        avatar VARCHAR(255),
        gender ENUM('male', 'female', 'unknown') DEFAULT 'unknown',
        region VARCHAR(100),
        bio TEXT,
        role ENUM('user', 'merchant', 'admin') DEFAULT 'user',
        status ENUM('active', 'inactive', 'banned') DEFAULT 'active',
        wechat_openid VARCHAR(100) UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_phone (phone),
        INDEX idx_role (role),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表'
    `);
    console.log('✅ 用户表创建成功');

    // 2. 商家表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS merchants (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        shop_name VARCHAR(100) NOT NULL,
        shop_logo VARCHAR(255),
        shop_desc TEXT,
        business_license VARCHAR(255),
        id_card VARCHAR(255),
        category ENUM('clothing', 'food', 'hotel', 'travel') NOT NULL,
        status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        INDEX idx_user (user_id),
        INDEX idx_category (category),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商家表'
    `);
    console.log('✅ 商家表创建成功');

    // 3. 收货地址表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS addresses (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        name VARCHAR(50) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        province VARCHAR(50) NOT NULL,
        city VARCHAR(50) NOT NULL,
        district VARCHAR(50) NOT NULL,
        detail VARCHAR(255) NOT NULL,
        is_default BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        INDEX idx_user (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='收货地址表'
    `);
    console.log('✅ 收货地址表创建成功');

    // 4. 商品分类表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS product_categories (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(50) NOT NULL,
        icon VARCHAR(255),
        parent_id INT DEFAULT 0,
        sort_order INT DEFAULT 0,
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_parent (parent_id),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品分类表'
    `);
    console.log('✅ 商品分类表创建成功');

    // 5. 商品表(衣模块)
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS products (
        id INT PRIMARY KEY AUTO_INCREMENT,
        merchant_id INT NOT NULL,
        category_id INT NOT NULL,
        title VARCHAR(200) NOT NULL,
        subtitle VARCHAR(255),
        main_image VARCHAR(255) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        market_price DECIMAL(10,2),
        stock INT DEFAULT 0,
        sales INT DEFAULT 0,
        description TEXT,
        craft_intro TEXT COMMENT '工艺介绍',
        inheritor_id INT COMMENT '传承人ID',
        status ENUM('active', 'inactive', 'deleted') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (merchant_id) REFERENCES merchants(id),
        FOREIGN KEY (category_id) REFERENCES product_categories(id),
        INDEX idx_merchant (merchant_id),
        INDEX idx_category (category_id),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='非遗商品表'
    `);
    console.log('✅ 商品表创建成功');

    // 6. 商品SKU表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS product_sku (
        id INT PRIMARY KEY AUTO_INCREMENT,
        product_id INT NOT NULL,
        sku_name VARCHAR(100) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        stock INT DEFAULT 0,
        image VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES products(id),
        INDEX idx_product (product_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品SKU表'
    `);
    console.log('✅ 商品SKU表创建成功');

    // 7. 商品图片表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS product_images (
        id INT PRIMARY KEY AUTO_INCREMENT,
        product_id INT NOT NULL,
        image_url VARCHAR(255) NOT NULL,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES products(id),
        INDEX idx_product (product_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品图片表'
    `);
    console.log('✅ 商品图片表创建成功');

    // 8. 餐厅表(食模块)
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS restaurants (
        id INT PRIMARY KEY AUTO_INCREMENT,
        merchant_id INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        address VARCHAR(255) NOT NULL,
        latitude DECIMAL(10,8),
        longitude DECIMAL(11,8),
        main_image VARCHAR(255) NOT NULL,
        opening_hours VARCHAR(100),
        capacity INT DEFAULT 50,
        description TEXT,
        rating DECIMAL(3,2) DEFAULT 5.0,
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (merchant_id) REFERENCES merchants(id),
        INDEX idx_merchant (merchant_id),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='餐厅表'
    `);
    console.log('✅ 餐厅表创建成功');

    // 9. 餐厅菜品表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS restaurant_dishes (
        id INT PRIMARY KEY AUTO_INCREMENT,
        restaurant_id INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        image VARCHAR(255),
        description TEXT,
        is_signature BOOLEAN DEFAULT FALSE,
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (restaurant_id) REFERENCES restaurants(id),
        INDEX idx_restaurant (restaurant_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='餐厅菜品表'
    `);
    console.log('✅ 餐厅菜品表创建成功');

    // 10. 餐位时段表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS dining_timeslots (
        id INT PRIMARY KEY AUTO_INCREMENT,
        restaurant_id INT NOT NULL,
        timeslot_name VARCHAR(50) NOT NULL,
        start_time TIME NOT NULL,
        end_time TIME NOT NULL,
        max_booking INT DEFAULT 20,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (restaurant_id) REFERENCES restaurants(id),
        INDEX idx_restaurant (restaurant_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='餐位时段表'
    `);
    console.log('✅ 餐位时段表创建成功');

    // 11. 农产品特产分类表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS farm_product_categories (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(50) NOT NULL,
        icon VARCHAR(255),
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='农产品分类表'
    `);
    console.log('✅ 农产品分类表创建成功');

    // 12. 农产品特产表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS farm_products (
        id INT PRIMARY KEY AUTO_INCREMENT,
        merchant_id INT NOT NULL,
        category_id INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        spec VARCHAR(100),
        stock INT DEFAULT 0,
        main_image VARCHAR(255) NOT NULL,
        origin VARCHAR(100) COMMENT '产地',
        shelf_life VARCHAR(50) COMMENT '保质期',
        description TEXT,
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (merchant_id) REFERENCES merchants(id),
        FOREIGN KEY (category_id) REFERENCES farm_product_categories(id),
        INDEX idx_merchant (merchant_id),
        INDEX idx_category (category_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='农产品特产表'
    `);
    console.log('✅ 农产品特产表创建成功');

    // 13. 民宿表(住模块)
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS hotels (
        id INT PRIMARY KEY AUTO_INCREMENT,
        merchant_id INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        address VARCHAR(255) NOT NULL,
        latitude DECIMAL(10,8),
        longitude DECIMAL(11,8),
        main_image VARCHAR(255) NOT NULL,
        style_tags VARCHAR(255) COMMENT '风格标签JSON数组',
        facility_tags VARCHAR(255) COMMENT '设施标签JSON数组',
        description TEXT,
        rating DECIMAL(3,2) DEFAULT 5.0,
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (merchant_id) REFERENCES merchants(id),
        INDEX idx_merchant (merchant_id),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='民宿表'
    `);
    console.log('✅ 民宿表创建成功');

    // 14. 房型表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS hotel_rooms (
        id INT PRIMARY KEY AUTO_INCREMENT,
        hotel_id INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        bed_type VARCHAR(50) COMMENT '床型',
        area INT COMMENT '面积(平米)',
        capacity INT DEFAULT 2,
        facilities TEXT COMMENT '设施JSON数组',
        price DECIMAL(10,2) NOT NULL,
        stock INT DEFAULT 10,
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (hotel_id) REFERENCES hotels(id),
        INDEX idx_hotel (hotel_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='房型表'
    `);
    console.log('✅ 房型表创建成功');

    // 15. 房态日历表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS room_calendar (
        id INT PRIMARY KEY AUTO_INCREMENT,
        room_id INT NOT NULL,
        date DATE NOT NULL,
        available_stock INT DEFAULT 0,
        price DECIMAL(10,2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (room_id) REFERENCES hotel_rooms(id),
        UNIQUE KEY unique_room_date (room_id, date),
        INDEX idx_room (room_id),
        INDEX idx_date (date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='房态日历表'
    `);
    console.log('✅ 房态日历表创建成功');

    // 16. 线路表(行模块)
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS travel_routes (
        id INT PRIMARY KEY AUTO_INCREMENT,
        merchant_id INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        main_image VARCHAR(255) NOT NULL,
        duration VARCHAR(50) COMMENT '行程时长',
        highlights TEXT COMMENT '行程亮点JSON数组',
        price DECIMAL(10,2) NOT NULL,
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (merchant_id) REFERENCES merchants(id),
        INDEX idx_merchant (merchant_id),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='线路表'
    `);
    console.log('✅ 线路表创建成功');

    // 17. 门票表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS tickets (
        id INT PRIMARY KEY AUTO_INCREMENT,
        merchant_id INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        stock INT DEFAULT 100,
        valid_days INT DEFAULT 1 COMMENT '有效期(天)',
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (merchant_id) REFERENCES merchants(id),
        INDEX idx_merchant (merchant_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='门票表'
    `);
    console.log('✅ 门票表创建成功');

    // 18. 游记表(社区模块)
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS posts (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        title VARCHAR(200) NOT NULL,
        content TEXT NOT NULL,
        images VARCHAR(1000) COMMENT '图片URLs JSON数组',
        location VARCHAR(100),
        likes INT DEFAULT 0,
        comments INT DEFAULT 0,
        shares INT DEFAULT 0,
        status ENUM('active', 'inactive', 'pending') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        INDEX idx_user (user_id),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='游记表'
    `);
    console.log('✅ 游记表创建成功');

    // 19. 评论表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS comments (
        id INT PRIMARY KEY AUTO_INCREMENT,
        post_id INT NOT NULL,
        user_id INT NOT NULL,
        content TEXT NOT NULL,
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (post_id) REFERENCES posts(id),
        FOREIGN KEY (user_id) REFERENCES users(id),
        INDEX idx_post (post_id),
        INDEX idx_user (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评论表'
    `);
    console.log('✅ 评论表创建成功');

    // 20. 点赞表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS likes (
        id INT PRIMARY KEY AUTO_INCREMENT,
        post_id INT NOT NULL,
        user_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (post_id) REFERENCES posts(id),
        FOREIGN KEY (user_id) REFERENCES users(id),
        UNIQUE KEY unique_like (post_id, user_id),
        INDEX idx_post (post_id),
        INDEX idx_user (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='点赞表'
    `);
    console.log('✅ 点赞表创建成功');

    // 21. 关注表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS follows (
        id INT PRIMARY KEY AUTO_INCREMENT,
        follower_id INT NOT NULL,
        following_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (follower_id) REFERENCES users(id),
        FOREIGN KEY (following_id) REFERENCES users(id),
        UNIQUE KEY unique_follow (follower_id, following_id),
        INDEX idx_follower (follower_id),
        INDEX idx_following (following_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='关注表'
    `);
    console.log('✅ 关注表创建成功');

    // 22. 统一订单表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT PRIMARY KEY AUTO_INCREMENT,
        order_no VARCHAR(50) UNIQUE NOT NULL,
        user_id INT NOT NULL,
        order_type ENUM('product', 'restaurant', 'hotel', 'ticket', 'route') NOT NULL,
        total_amount DECIMAL(10,2) NOT NULL,
        payment_method VARCHAR(20) DEFAULT 'wechat',
        payment_status ENUM('unpaid', 'paid', 'refunded') DEFAULT 'unpaid',
        order_status ENUM('pending', 'confirmed', 'ongoing', 'completed', 'cancelled', 'refunded') DEFAULT 'pending',
        address_id INT COMMENT '收货地址ID',
        remark TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (address_id) REFERENCES addresses(id),
        INDEX idx_user (user_id),
        INDEX idx_order_no (order_no),
        INDEX idx_status (order_status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='统一订单表'
    `);
    console.log('✅ 统一订单表创建成功');

    // 23. 订单详情表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT PRIMARY KEY AUTO_INCREMENT,
        order_id INT NOT NULL,
        item_type VARCHAR(50) NOT NULL,
        item_id INT NOT NULL,
        sku_id INT,
        quantity INT DEFAULT 1,
        price DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (order_id) REFERENCES orders(id),
        INDEX idx_order (order_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单详情表'
    `);
    console.log('✅ 订单详情表创建成功');

    // 24. 购物车表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS cart (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        product_id INT NOT NULL,
        sku_id INT,
        quantity INT DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (product_id) REFERENCES products(id),
        INDEX idx_user (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='购物车表'
    `);
    console.log('✅ 购物车表创建成功');

    // 25. 收藏表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS favorites (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        item_type VARCHAR(50) NOT NULL COMMENT 'product/restaurant/hotel/post',
        item_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        UNIQUE KEY unique_favorite (user_id, item_type, item_id),
        INDEX idx_user (user_id),
        INDEX idx_item (item_type, item_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='收藏表'
    `);
    console.log('✅ 收藏表创建成功');

    // 26. 评价表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS reviews (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        item_type VARCHAR(50) NOT NULL COMMENT 'product/restaurant/hotel',
        item_id INT NOT NULL,
        order_id INT,
        rating INT DEFAULT 5 COMMENT '评分1-5',
        content TEXT,
        images VARCHAR(1000) COMMENT '图片JSON数组',
        merchant_reply TEXT,
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (order_id) REFERENCES orders(id),
        INDEX idx_user (user_id),
        INDEX idx_item (item_type, item_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评价表'
    `);
    console.log('✅ 评价表创建成功');

    console.log('🎉 数据库初始化完成!');
    
  } catch (error) {
    console.error('❌ 数据库初始化失败:', error);
    throw error;
  } finally {
    connection.release();
  }
}

// 执行初始化
if (require.main === module) {
  initDatabase()
    .then(() => {
      console.log('数据库初始化成功,可以启动服务器了');
      process.exit(0);
    })
    .catch((error) => {
      console.error('数据库初始化失败:', error);
      process.exit(1);
    });
}

module.exports = initDatabase;