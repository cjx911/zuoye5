// utils/api.js
const BASE_URL = 'http://localhost:3000/api';

function request(options) {
  return new Promise(function(resolve, reject) {
    var token = wx.getStorageSync('token');
    
    wx.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? 'Bearer ' + token : ''
      },
      success: function(res) {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else if (res.statusCode === 401) {
          wx.removeStorageSync('token');
          wx.removeStorageSync('user');
          wx.showToast({ title: '登录已过期', icon: 'none' });
          reject(res.data);
        } else {
          reject(res.data);
        }
      },
      fail: function(error) {
        reject(error);
      }
    });
  });
}

module.exports = {
  login: function(data) {
    return request({
      url: '/auth/login',
      method: 'POST',
      data: data
    });
  },

  register: function(data) {
    return request({
      url: '/auth/register',
      method: 'POST',
      data: data
    });
  },

  wechatLogin: function(data) {
    return request({
      url: '/auth/wechat-login',
      method: 'POST',
      data: data
    });
  },

  getUserInfo: function() {
    return request({
      url: '/auth/me',
      method: 'GET'
    });
  },

  getRecommend: function() {
    return request({
      url: '/recommend',
      method: 'GET'
    });
  },

  getProducts: function(params) {
    return request({
      url: '/products',
      method: 'GET',
      data: params
    });
  },

  getRestaurants: function(params) {
    return request({
      url: '/restaurants',
      method: 'GET',
      data: params
    });
  },

  getHotels: function(params) {
    return request({
      url: '/hotels',
      method: 'GET',
      data: params
    });
  },

  getRoutes: function() {
    return request({
      url: '/travel/routes',
      method: 'GET'
    });
  },

  getTickets: function() {
    return request({
      url: '/travel/tickets',
      method: 'GET'
    });
  },

  getPosts: function() {
    return request({
      url: '/community/posts',
      method: 'GET'
    });
  },

  getOrders: function() {
    return request({
      url: '/orders',
      method: 'GET'
    });
  }
};