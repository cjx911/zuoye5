// pages/travel/index.js
Page({
  data: {
    activeTab: 'routes',
    routes: [
      { id: 1, name: '乌东非遗文化一日游', duration: '1天', difficulty: '轻松', description: '探访苗寨古村，体验非遗手工艺', highlights: ['苗寨参观', '银饰体验', '特色午餐'], price: 198, sales: 345, image: '/images/travel/travel1.jpg' },
      { id: 2, name: '苗寨深度游', duration: '2天1晚', difficulty: '轻松', description: '深度体验苗族文化与生活', highlights: ['古寨夜游', '蜡染体验', '苗家晚宴'], price: 388, sales: 234, image: '/images/travel/travel2.png' },
      { id: 3, name: '茶园采茶体验之旅', duration: '1天', difficulty: '轻松', description: '漫步茶园，体验采茶制茶', highlights: ['茶园漫步', '采茶体验', '茶艺表演'], price: 268, sales: 189, image: '/images/banner/banner3.jpg' }
    ],
    tickets: [
      { id: 1, name: '乌东苗寨门票', description: '含苗寨观光车', validity: '有效期7天', stock: 500, price: 68, originalPrice: 88 },
      { id: 2, name: '非遗文化体验馆', description: '体验苗族银饰、蜡染工艺', validity: '有效期1天', stock: 200, price: 88 },
      { id: 3, name: '茶园观光门票', description: '参观乌东茶园，品茶观景', validity: '有效期1天', stock: 300, price: 48 }
    ]
  },

  onLoad: function(options) {},

  switchTab: function(e) {
    var tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab });
  }
})