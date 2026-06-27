// pages/register/index.js
const api = require('../../utils/api');

Page({
  data: {
    phone: '',
    code: '',
    password: '',
    confirmPassword: '',
    nickname: '',
    agree: false,
    countDown: 0,
    loading: false
  },

  onPhoneInput: function(e) {
    this.setData({ phone: e.detail.value });
  },

  onCodeInput: function(e) {
    this.setData({ code: e.detail.value });
  },

  onPasswordInput: function(e) {
    this.setData({ password: e.detail.value });
  },

  onConfirmPasswordInput: function(e) {
    this.setData({ confirmPassword: e.detail.value });
  },

  onNicknameInput: function(e) {
    this.setData({ nickname: e.detail.value });
  },

  toggleAgree: function() {
    this.setData({ agree: !this.data.agree });
  },

  goBack: function() {
    wx.navigateBack();
  },

  getCode: function() {
    var phone = this.data.phone;
    
    if (!phone) {
      wx.showToast({ title: '请输入手机号', icon: 'none' });
      return;
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({ title: '手机号格式不正确', icon: 'none' });
      return;
    }

    this.setData({ countDown: 60 });
    wx.showToast({ title: '验证码已发送', icon: 'none' });

    var timer = setInterval(function() {
      var countDown = this.data.countDown - 1;
      if (countDown <= 0) {
        clearInterval(timer);
        this.setData({ countDown: 0 });
      } else {
        this.setData({ countDown: countDown });
      }
    }.bind(this), 1000);
  },

  handleRegister: async function() {
    var phone = this.data.phone;
    var code = this.data.code;
    var password = this.data.password;
    var confirmPassword = this.data.confirmPassword;
    var nickname = this.data.nickname;

    if (!phone) {
      wx.showToast({ title: '请输入手机号', icon: 'none' });
      return;
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({ title: '手机号格式不正确', icon: 'none' });
      return;
    }

    if (!code) {
      wx.showToast({ title: '请输入验证码', icon: 'none' });
      return;
    }

    if (!password) {
      wx.showToast({ title: '请设置密码', icon: 'none' });
      return;
    }

    if (password.length < 6) {
      wx.showToast({ title: '密码长度不能少于6位', icon: 'none' });
      return;
    }

    if (password !== confirmPassword) {
      wx.showToast({ title: '两次密码不一致', icon: 'none' });
      return;
    }

    if (!this.data.agree) {
      wx.showToast({ title: '请同意服务协议', icon: 'none' });
      return;
    }

    this.setData({ loading: true });

    try {
      var res = await api.register({ 
        phone: phone, 
        password: password, 
        nickname: nickname || '游客' 
      });
      
      if (res.success) {
        wx.setStorageSync('token', res.data.token);
        wx.setStorageSync('user', res.data.user);
        
        wx.showToast({ title: '注册成功', icon: 'success' });
        
        setTimeout(function() {
          wx.switchTab({ url: '/pages/user/index' });
        }, 1000);
      } else {
        wx.showToast({ title: res.message || '注册失败', icon: 'none' });
      }
    } catch (error) {
      wx.showToast({ title: '网络异常', icon: 'none' });
    } finally {
      this.setData({ loading: false });
    }
  }
})