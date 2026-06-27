const mockData = {
  orders: [
    { id: 1, user_id: 1, route_id: 1, order_no: 'ORD20240115001', status: 'pending', total_price: 199.00, people_count: 2, remark: '', created_at: '2024-01-15 10:00:00', product_name: '乌东非遗文化体验一日游', product_image: '/images/travel1.jpg' },
    { id: 2, user_id: 1, route_id: 2, order_no: 'ORD20240116002', status: 'completed', total_price: 299.00, people_count: 1, remark: '无特殊要求', created_at: '2024-01-16 14:30:00', product_name: '乌东梯田徒步之旅', product_image: '/images/travel2.jpg' },
    { id: 3, user_id: 1, order_no: 'ORD20240117003', status: 'confirmed', total_price: 299.00, people_count: 1, remark: '', created_at: '2024-01-17 09:00:00', product_name: '苗族银饰项链', product_image: '/images/clothing1.jpg' },
    { id: 4, user_id: 2, route_id: 1, order_no: 'ORD20240118004', status: 'pending', total_price: 199.00, people_count: 1, remark: '', created_at: '2024-01-18 11:00:00', product_name: '乌东非遗文化体验一日游', product_image: '/images/travel1.jpg' },
    { id: 5, user_id: 2, order_no: 'ORD20240119005', status: 'confirmed', total_price: 299.00, people_count: 1, remark: '', created_at: '2024-01-19 15:00:00', product_name: '苗族银饰项链', product_image: '/images/clothing1.jpg' }
  ],
  users: [
    { id: 1, phone: '13800138000', nickname: '测试用户', avatar: '', role: 'user', status: 'active' },
    { id: 2, phone: '13900139000', nickname: '管理员', avatar: '', role: 'admin', status: 'active' }
  ],
  routes: [
    { id: 1, name: '乌东非遗文化体验一日游', price: 199.00, main_image: '/images/travel1.jpg', description: '体验苗族银饰和蜡染文化', highlights: '["银饰体验", "蜡染制作", "苗家美食"]', status: 'active' },
    { id: 2, name: '乌东梯田徒步之旅', price: 299.00, main_image: '/images/travel2.jpg', description: '徒步欣赏乌东梯田美景', highlights: '["梯田风光", "户外徒步", "摄影"]', status: 'active' }
  ],
  hotels: [
    { id: 1, name: '乌东民宿', address: '乌东村中心', price: 150.00, images: '["/images/hotel1.jpg"]', rating: 4.8, status: 'active' }
  ],
  foods: [
    { id: 1, name: '苗家酸汤鱼', description: '正宗苗家风味', price: 88.00, image: '/images/food1.jpg', status: 'active' }
  ],
  clothing: [
    { id: 1, name: '苗族银饰项链', description: '手工制作银饰', price: 299.00, image: '/images/clothing1.jpg', sales: 100, status: 'active' }
  ],
  community: [
    { id: 1, user_id: 1, content: '乌东之旅非常棒！', images: '[]', likes: 10, comments: 2, created_at: '2024-01-15 10:00:00' }
  ],
  recommendations: [
    { id: 1, type: 'route', item_id: 1, score: 95 },
    { id: 2, type: 'route', item_id: 2, score: 90 }
  ]
};

class MockPool {
  constructor() {
    this.data = { ...mockData };
  }

  async execute(sql, params = []) {
    const lowerSql = sql.toLowerCase();
    
    if (lowerSql.includes('select')) {
      if (lowerSql.includes('users')) {
        let results = [...this.data.users];
        if (params.length > 0) {
          if (lowerSql.includes('phone')) {
            results = results.filter(u => u.phone === params[0]);
          } else if (lowerSql.includes('id')) {
            results = results.filter(u => u.id === params[0]);
          }
        }
        return [results];
      }
      
      if (lowerSql.includes('orders')) {
        let results = [...this.data.orders];
        if (params.length > 0) {
          if (lowerSql.includes('user_id')) {
            const userId = typeof params[0] === 'string' ? parseInt(params[0]) : params[0];
            results = results.filter(o => o.user_id === userId);
          } else if (lowerSql.includes('id')) {
            const orderId = typeof params[0] === 'string' ? parseInt(params[0]) : params[0];
            results = results.filter(o => o.id === orderId);
          }
        }
        return [results];
      }
      
      if (lowerSql.includes('travel_routes') || lowerSql.includes('routes')) {
        let results = [...this.data.routes];
        if (params.length > 0) {
          if (lowerSql.includes('id')) {
            results = results.filter(r => r.id === params[0]);
          }
        }
        return [results];
      }
      
      if (lowerSql.includes('hotels')) {
        let results = [...this.data.hotels];
        if (params.length > 0) {
          if (lowerSql.includes('id')) {
            results = results.filter(h => h.id === params[0]);
          }
        }
        return [results];
      }
      
      if (lowerSql.includes('food')) {
        let results = [...this.data.foods];
        if (params.length > 0) {
          if (lowerSql.includes('id')) {
            results = results.filter(f => f.id === params[0]);
          }
        }
        return [results];
      }
      
      if (lowerSql.includes('clothing')) {
        let results = [...this.data.clothing];
        if (params.length > 0) {
          if (lowerSql.includes('id')) {
            results = results.filter(c => c.id === params[0]);
          }
        }
        return [results];
      }
      
      if (lowerSql.includes('community')) {
        let results = [...this.data.community];
        if (params.length > 0) {
          if (lowerSql.includes('user_id')) {
            results = results.filter(c => c.user_id === params[0]);
          } else if (lowerSql.includes('id')) {
            results = results.filter(c => c.id === params[0]);
          }
        }
        return [results];
      }
      
      if (lowerSql.includes('recommendations')) {
        return [this.data.recommendations];
      }
      
      return [[]];
    }
    
    if (lowerSql.includes('insert')) {
      let tableName = '';
      if (lowerSql.includes('orders')) tableName = 'orders';
      else if (lowerSql.includes('community')) tableName = 'community';
      else if (lowerSql.includes('users')) tableName = 'users';
      
      if (tableName && this.data[tableName]) {
        const newId = this.data[tableName].length + 1;
        this.data[tableName].push({ id: newId });
        return [{ insertId: newId }];
      }
      return [{ insertId: 1 }];
    }
    
    if (lowerSql.includes('update')) {
      return [{ affectedRows: 1 }];
    }
    
    if (lowerSql.includes('delete')) {
      return [{ affectedRows: 1 }];
    }
    
    return [[]];
  }
  
  async getConnection() {
    return {
      release: () => {}
    };
  }
}

const pool = new MockPool();

async function testConnection() {
  console.log('✅ 使用模拟数据库（无需MySQL连接）');
  return true;
}

module.exports = {
  pool,
  testConnection
};