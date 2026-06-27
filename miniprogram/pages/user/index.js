// pages/user/index.js
const api = require('../../utils/api');

Page({
  data: {
    isLoggedIn: false,
    user: {},
    orderCount: 0,
    favoriteCount: 0,
    points: 0,
    couponCount: 0
  },

  onShow: function() {
    this.checkLoginStatus();
  },

  checkLoginStatus: function() {
    var token = wx.getStorageSync('token');
    var user = wx.getStorageSync('user');
    
    if (token && user) {
      this.setData({ 
        isLoggedIn: true, 
        user: user 
      });
      this.loadUserData();
    } else {
      this.setData({ 
        isLoggedIn: false, 
        user: {} 
      });
    }
  },

  loadUserData: async function() {
    try {
      var res = await api.getUserInfo();
      if (res.success && res.data) {
        this.setData({ 
          user: res.data,
          orderCount: Math.floor(Math.random() * 10),
          favoriteCount: Math.floor(Math.random() * 20),
          points: Math.floor(Math.random() * 500),
          couponCount: Math.floor(Math.random() * 5)
        });
        wx.setStorageSync('user', res.data);
      }
    } catch (error) {
      console.error('获取用户信息失败:', error);
    }
  },

  goLogin: function() {
    wx.navigateTo({ url: '/pages/login/index' });
  },

  goEditProfile: function() {
    wx.showToast({ title: '编辑资料', icon: 'none' });
  },

  goPage: function(e) {
    var page = e.currentTarget.dataset.page;
    
    if (!this.data.isLoggedIn && (page === 'orders' || page === 'favorites' || page === 'address' || page === 'reviews')) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      setTimeout(function() {
        wx.navigateTo({ url: '/pages/login/index' });
      }, 1000);
      return;
    }

    var titles = {
      orders: '我的订单',
      favorites: '我的收藏',
      address: '收货地址',
      reviews: '我的评价',
      coupons: '优惠券',
      points: '积分中心',
      settings: '设置'
    };
    wx.showToast({ title: titles[page] || '功能开发中', icon: 'none' });
  },

  handleLogout: function() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: function(res) {
        if (res.confirm) {
          wx.removeStorageSync('token');
          wx.removeStorageSync('user');
          wx.removeStorageSync('remember');
          wx.removeStorageSync('phone');
          wx.removeStorageSync('password');
          wx.showToast({ title: '退出成功', icon: 'success' });
          setTimeout(function() {
            wx.reLaunch({ url: '/pages/home/index' });
          }, 1000);
        }
      }
    });
  }
})