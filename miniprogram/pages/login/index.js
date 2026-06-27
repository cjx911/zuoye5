// pages/login/index.js
const api = require('../../utils/api');

Page({
  data: {
    phone: '',
    password: '',
    remember: false,
    loading: false
  },

  onLoad: function(options) {
    var remember = wx.getStorageSync('remember') || false;
    if (remember) {
      var phone = wx.getStorageSync('phone') || '';
      var password = wx.getStorageSync('password') || '';
      this.setData({ phone: phone, password: password, remember: true });
    }
  },

  onPhoneInput: function(e) {
    this.setData({ phone: e.detail.value });
  },

  onPasswordInput: function(e) {
    this.setData({ password: e.detail.value });
  },

  toggleRemember: function() {
    this.setData({ remember: !this.data.remember });
  },

  handleLogin: async function() {
    var phone = this.data.phone;
    var password = this.data.password;

    if (!phone) {
      wx.showToast({ title: '请输入手机号', icon: 'none' });
      return;
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({ title: '手机号格式不正确', icon: 'none' });
      return;
    }

    if (!password) {
      wx.showToast({ title: '请输入密码', icon: 'none' });
      return;
    }

    if (password.length < 6) {
      wx.showToast({ title: '密码长度不能少于6位', icon: 'none' });
      return;
    }

    this.setData({ loading: true });

    try {
      var res = await api.login({ phone: phone, password: password });
      
      if (res.success) {
        wx.setStorageSync('token', res.data.token);
        wx.setStorageSync('user', res.data.user);
        
        if (this.data.remember) {
          wx.setStorageSync('remember', true);
          wx.setStorageSync('phone', phone);
          wx.setStorageSync('password', password);
        } else {
          wx.removeStorageSync('remember');
          wx.removeStorageSync('phone');
          wx.removeStorageSync('password');
        }

        wx.showToast({ title: '登录成功', icon: 'success' });
        
        setTimeout(function() {
          wx.switchTab({ url: '/pages/user/index' });
        }, 1000);
      } else {
        wx.showToast({ title: res.message || '登录失败', icon: 'none' });
      }
    } catch (error) {
      wx.showToast({ title: '网络异常', icon: 'none' });
    } finally {
      this.setData({ loading: false });
    }
  },

  goRegister: function() {
    wx.navigateTo({ url: '/pages/register/index' });
  },

  goForgot: function() {
    wx.showToast({ title: '请联系客服找回密码', icon: 'none' });
  },

  handleWechatLogin: function() {
    wx.login({
      success: async function(res) {
        if (res.code) {
          wx.showLoading({ title: '登录中...' });
          try {
            var result = await api.wechatLogin({ code: res.code });
            if (result.success) {
              wx.setStorageSync('token', result.data.token);
              wx.setStorageSync('user', result.data.user);
              wx.hideLoading();
              wx.showToast({ title: '登录成功', icon: 'success' });
              setTimeout(function() {
                wx.switchTab({ url: '/pages/user/index' });
              }, 1000);
            } else {
              wx.hideLoading();
              wx.showToast({ title: result.message || '微信登录失败', icon: 'none' });
            }
          } catch (error) {
            wx.hideLoading();
            wx.showToast({ title: '网络异常', icon: 'none' });
          }
        } else {
          wx.showToast({ title: '微信登录失败', icon: 'none' });
        }
      },
      fail: function() {
        wx.showToast({ title: '微信登录失败', icon: 'none' });
      }
    });
  }
})