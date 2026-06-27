const express = require('express');
const router = express.Router();

const mockRecommendations = {
  products: [
    { id: 1, title: '非遗传统刺绣围巾', price: 298, image: '/images/clothing/clothing1.jpg', sales: 156 },
    { id: 2, title: '苗族银饰项链', price: 368, image: '/images/clothing/clothing2.jpg', sales: 89 },
    { id: 3, title: '蓝印花布服饰', price: 598, image: '/images/clothing/clothing3.jpg', sales: 67 },
    { id: 4, title: '手工蜡染布艺', price: 188, image: '/images/clothing/clothing4.jpg', sales: 123 }
  ],
  restaurants: [
    { id: 1, name: '乌东老字号餐厅', rating: 4.8, image: '/images/food/food1.jpg', address: '乌东村老街128号' },
    { id: 2, name: '苗家土菜馆', rating: 4.6, image: '/images/food/food2.jpg', address: '乌东村田园路88号' },
    { id: 3, name: '茶香居', rating: 4.9, image: '/images/food/food3.jpg', address: '乌东村茶园路66号' }
  ],
  hotels: [
    { id: 1, name: '古韵苗寨民宿', rating: 4.8, image: '/images/hotel/hotel1.jpg', price: 388 },
    { id: 2, name: '竹林雅居', rating: 4.7, image: '/images/hotel/hotel2.jpg', price: 458 },
    { id: 3, name: '山水人家', rating: 4.9, image: '/images/hotel/hotel3.jpg', price: 528 }
  ],
  routes: [
    { id: 1, name: '乌东非遗文化一日游', price: 198, image: '/images/travel/travel1.jpg', duration: '1天' },
    { id: 2, name: '苗寨深度游', price: 388, image: '/images/travel/travel2.png', duration: '2天1晚' },
    { id: 3, name: '茶园采茶体验之旅', price: 268, image: '/images/banner/banner3.jpg', duration: '1天' }
  ],
  posts: [
    { id: 1, title: '乌东苗寨之旅，感受千年文化', content: '漫步在青石板路上，仿佛穿越回古代...', image: '/images/community/community1.jpg', likes: 234, nickname: '旅行达人', avatar: '/images/banner/banner1.jpg' },
    { id: 2, title: '非遗手工艺体验，收获满满', content: '亲手体验了刺绣技艺，感受到非遗的魅力...', image: '/images/clothing/clothing1.jpg', likes: 189, nickname: '文化爱好者', avatar: '/images/banner/banner2.jpg' },
    { id: 3, title: '苗寨风光摄影', content: '清晨的苗寨云雾缭绕，美不胜收...', image: '/images/banner/banner1.jpg', likes: 312, nickname: '摄影爱好者', avatar: '/images/banner/banner3.jpg' }
  ]
};

router.get('/', (req, res) => {
  res.json({
    success: true,
    data: mockRecommendations
  });
});

router.get('/products', (req, res) => {
  res.json({
    success: true,
    data: mockRecommendations.products
  });
});

router.get('/restaurants', (req, res) => {
  res.json({
    success: true,
    data: mockRecommendations.restaurants
  });
});

router.get('/hotels', (req, res) => {
  res.json({
    success: true,
    data: mockRecommendations.hotels
  });
});

router.get('/routes', (req, res) => {
  res.json({
    success: true,
    data: mockRecommendations.routes
  });
});

router.get('/posts', (req, res) => {
  res.json({
    success: true,
    data: mockRecommendations.posts
  });
});

module.exports = router;