const baseUrl = 'http://localhost:3000/api'

const request = (options) => {
  const token = wx.getStorageSync('token')
  
  return new Promise((resolve, reject) => {
    wx.request({
      url: baseUrl + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      success: (res) => {
        if (res.data.success) {
          resolve(res.data)
        } else {
          reject(res.data)
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

const auth = {
  login: (data) => request({ url: '/auth/login', method: 'POST', data }),
  register: (data) => request({ url: '/auth/register', method: 'POST', data }),
  wechatLogin: (data) => request({ url: '/auth/wechat-login', method: 'POST', data })
}

const user = {
  getProfile: () => request({ url: '/user/profile' }),
  updateProfile: (data) => request({ url: '/user/profile', method: 'PUT', data }),
  getOrders: (params) => request({ url: '/user/orders', data: params })
}

const clothing = {
  getList: (params) => request({ url: '/clothing/products', data: params }),
  getDetail: (id) => request({ url: `/clothing/products/${id}` }),
  getCategories: () => request({ url: '/clothing/categories' })
}

const food = {
  getRestaurants: (params) => request({ url: '/food/restaurants', data: params }),
  getRestaurantDetail: (id) => request({ url: `/food/restaurants/${id}` }),
  getFarmProducts: (params) => request({ url: '/food/farm-products', data: params })
}

const hotel = {
  getList: (params) => request({ url: '/hotel/list', data: params }),
  getDetail: (id) => request({ url: `/hotel/detail/${id}` }),
  getRooms: (hotelId) => request({ url: `/hotel/${hotelId}/rooms` })
}

const travel = {
  getRoutes: (params) => request({ url: '/travel/routes', data: params }),
  getRouteDetail: (id) => request({ url: `/travel/routes/${id}` }),
  getTickets: (params) => request({ url: '/travel/tickets', data: params })
}

const community = {
  getPosts: (params) => request({ url: '/community/posts', data: params }),
  getPostDetail: (id) => request({ url: `/community/posts/${id}` }),
  createPost: (data) => request({ url: '/community/posts', method: 'POST', data }),
  likePost: (id) => request({ url: `/community/posts/${id}/like`, method: 'POST' })
}

module.exports = {
  auth,
  user,
  clothing,
  food,
  hotel,
  travel,
  community
}