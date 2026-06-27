// pages/food/index.js
Page({
  data: {
    activeTab: 'restaurants',
    restaurants: [
      { id: 1, name: '乌东老字号餐厅', description: '正宗苗家风味，传承百年', rating: 4.8, price: 88, sales: 234, address: '乌东村老街128号', image: '/images/food/food1.jpg' },
      { id: 2, name: '苗家土菜馆', description: '原汁原味的农家菜肴', rating: 4.6, price: 68, sales: 189, address: '乌东村田园路88号', image: '/images/food/food2.jpg' },
      { id: 3, name: '茶香居', description: '品茶观景，美食相伴', rating: 4.9, price: 128, sales: 156, address: '乌东村茶园路66号', image: '/images/food/food3.jpg' },
      { id: 4, name: '竹林餐厅', description: '竹林环绕，清新自然', rating: 4.7, price: 98, sales: 123, address: '乌东村竹林路45号', image: '/images/food/food1.jpg' }
    ],
    foodProducts: [
      { id: 1, title: '乌东茶叶', description: '高山云雾茶，香气四溢', price: 128, image: '/images/food/food1.jpg' },
      { id: 2, title: '苗家腊肉', description: '传统工艺，风味独特', price: 68, image: '/images/food/food2.jpg' },
      { id: 3, title: '手工米粉', description: '口感爽滑，回味无穷', price: 38, image: '/images/food/food3.jpg' },
      { id: 4, title: '山珍礼盒', description: '多种野生菌菇组合', price: 198, image: '/images/food/food1.jpg' },
      { id: 5, title: '农家蜂蜜', description: '纯天然野生蜂蜜', price: 88, image: '/images/food/food2.jpg' },
      { id: 6, title: '腊味礼盒', description: '腊肉腊肠组合装', price: 158, image: '/images/food/food3.jpg' }
    ]
  },

  onLoad: function(options) {},

  switchTab: function(e) {
    var tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab });
  }
})