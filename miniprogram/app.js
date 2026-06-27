App({
  onLaunch() {
    const token = wx.getStorageSync('token')
    if (token) {
      this.globalData.token = token
    }
  },
  
  globalData: {
    token: '',
    user: null,
    baseUrl: 'http://localhost:3000/api'
  }
})