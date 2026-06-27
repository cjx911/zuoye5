// pages/hotel/index.js
Page({
  data: {
    activeFilter: '',
    hotels: [
      { id: 1, name: '古韵苗寨民宿', description: '百年古寨，宁静致远', rating: 4.8, price: 388, sales: 234, image: '/images/hotel/hotel1.jpg', facilities: ['免费WiFi', '空调', '热水', '早餐'] },
      { id: 2, name: '竹林雅居', description: '竹林深处，清幽雅致', rating: 4.7, price: 458, sales: 189, image: '/images/hotel/hotel2.jpg', facilities: ['免费WiFi', '空调', '热水', '早餐', '停车场'] },
      { id: 3, name: '山水人家', description: '依山傍水，风景如画', rating: 4.9, price: 528, sales: 156, image: '/images/hotel/hotel3.jpg', facilities: ['免费WiFi', '空调', '热水', '早餐', '停车场', '观景台'] },
      { id: 4, name: '云端客栈', description: '云雾缭绕，如梦似幻', rating: 4.8, price: 428, sales: 123, image: '/images/hotel/hotel1.jpg', facilities: ['免费WiFi', '空调', '热水', '早餐'] }
    ],
    originalHotels: [
      { id: 1, name: '古韵苗寨民宿', description: '百年古寨，宁静致远', rating: 4.8, price: 388, sales: 234, image: '/images/hotel/hotel1.jpg', facilities: ['免费WiFi', '空调', '热水', '早餐'] },
      { id: 2, name: '竹林雅居', description: '竹林深处，清幽雅致', rating: 4.7, price: 458, sales: 189, image: '/images/hotel/hotel2.jpg', facilities: ['免费WiFi', '空调', '热水', '早餐', '停车场'] },
      { id: 3, name: '山水人家', description: '依山傍水，风景如画', rating: 4.9, price: 528, sales: 156, image: '/images/hotel/hotel3.jpg', facilities: ['免费WiFi', '空调', '热水', '早餐', '停车场', '观景台'] },
      { id: 4, name: '云端客栈', description: '云雾缭绕，如梦似幻', rating: 4.8, price: 428, sales: 123, image: '/images/hotel/hotel1.jpg', facilities: ['免费WiFi', '空调', '热水', '早餐'] }
    ]
  },

  onLoad: function(options) {},

  switchFilter: function(e) {
    var filter = e.currentTarget.dataset.filter;
    var activeFilter = this.data.activeFilter;
    
    if (activeFilter === filter) {
      this.setData({ 
        activeFilter: '',
        hotels: this.data.originalHotels
      });
      return;
    }
    
    var hotels = this.data.originalHotels.slice();
    
    if (filter === 'price') {
      hotels.sort(function(a, b) { return a.price - b.price; });
    } else if (filter === 'rating') {
      hotels.sort(function(a, b) { return b.rating - a.rating; });
    } else if (filter === 'facility') {
      hotels.sort(function(a, b) { return b.facilities.length - a.facilities.length; });
    }
    
    this.setData({ 
      activeFilter: filter,
      hotels: hotels 
    });
  }
})