// pages/home/index.js
Page({
  data: {
    banners: [
      { id: 1, image: '/images/banner/banner1.jpg' },
      { id: 2, image: '/images/banner/banner2.jpg' },
      { id: 3, image: '/images/banner/banner3.jpg' }
    ],
    menus: [
      { id: 1, name: '衣', icon: '👕', path: '/pages/clothing/index', isTab: true },
      { id: 2, name: '食', icon: '🍜', path: '/pages/food/index', isTab: true },
      { id: 3, name: '住', icon: '🏨', path: '/pages/hotel/index', isTab: true },
      { id: 4, name: '行', icon: '🚗', path: '/pages/travel/index', isTab: false },
      { id: 5, name: '社区', icon: '👥', path: '/pages/community/index', isTab: false },
      { id: 6, name: '我的', icon: '👤', path: '/pages/user/index', isTab: true }
    ],
    recommendations: [
      { id: 1, title: '苗族银饰项链', price: 368, image: '/images/clothing/clothing1.jpg' },
      { id: 2, title: '苗族蜡染长裙', price: 298, image: '/images/clothing/clothing2.jpg' },
      { id: 3, title: '苗族刺绣手包', price: 168, image: '/images/clothing/clothing3.jpg' },
      { id: 4, title: '古韵苗寨民宿', price: 388, image: '/images/hotel/hotel1.jpg' },
      { id: 5, title: '乌东茶叶', price: 128, image: '/images/food/food1.jpg' },
      { id: 6, title: '乌东非遗文化一日游', price: 198, image: '/images/travel/travel1.jpg' },
      { id: 7, title: '苗家土菜馆', price: 88, image: '/images/food/food2.jpg' },
      { id: 8, title: '竹林雅居', price: 458, image: '/images/hotel/hotel2.jpg' }
    ],
    clothing: [
      { id: 1, title: '非遗传统刺绣围巾', price: 298, image: '/images/clothing/clothing1.jpg' },
      { id: 2, title: '苗族银饰项链', price: 368, image: '/images/clothing/clothing2.jpg' },
      { id: 3, title: '蓝印花布服饰', price: 598, image: '/images/clothing/clothing3.jpg' },
      { id: 4, title: '手工蜡染布艺', price: 188, image: '/images/clothing/clothing4.jpg' }
    ],
    food: [
      { id: 1, title: '乌东老字号餐厅', price: 88, image: '/images/food/food1.jpg' },
      { id: 2, title: '苗家土菜馆', price: 68, image: '/images/food/food2.jpg' },
      { id: 3, title: '茶香居', price: 128, image: '/images/food/food3.jpg' }
    ],
    hotels: [
      { id: 1, title: '古韵苗寨民宿', price: 388, image: '/images/hotel/hotel1.jpg' },
      { id: 2, title: '竹林雅居', price: 458, image: '/images/hotel/hotel2.jpg' },
      { id: 3, title: '山水人家', price: 528, image: '/images/hotel/hotel3.jpg' }
    ],
    routes: [
      { id: 1, title: '乌东非遗文化一日游', price: 198, image: '/images/travel/travel1.jpg' },
      { id: 2, title: '苗寨深度游', price: 388, image: '/images/travel/travel2.png' },
      { id: 3, title: '茶园采茶体验之旅', price: 268, image: '/images/banner/banner3.jpg' }
    ]
  },

  onLoad(options) {},

  goPage: function(e) {
    var item = e.currentTarget.dataset.item;
    if (item) {
      if (item.isTab) {
        wx.switchTab({
          url: item.path
        });
      } else {
        wx.navigateTo({
          url: item.path
        });
      }
    }
  }
})