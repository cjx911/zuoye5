import request from './request'

export const adminAPI = {
  getDashboard: () => request.get('/admin/statistics'),
  getUsers: (params) => request.get('/admin/users', { params }),
  updateUserStatus: (id, status) => request.put(`/admin/users/${id}/status`, { status }),
  getMerchants: (params) => request.get('/admin/merchants', { params }),
  approveMerchant: (id, data) => request.put(`/admin/merchants/${id}/approve`, data),
  getOrders: (params) => request.get('/admin/orders', { params }),
  getPendingPosts: () => request.get('/admin/posts/pending'),
  auditPost: (id, status) => request.put(`/admin/posts/${id}/status`, { status }),
  login: (data) => request.post('/auth/login', data)
}
