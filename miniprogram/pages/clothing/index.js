// pages/clothing/index.js
Page({
  data: {
    activeCategory: 'all',
    categories: ['all', 'silver', 'embroidery', 'batik', 'cloth'],
    products: [
      { id: 1, title: '非遗传统刺绣围巾', description: '手工刺绣，精美绝伦', price: 298, sales: 156, image: '/images/clothing/clothing1.jpg', category: 'embroidery' },
      { id: 2, title: '苗族银饰项链', description: '纯银打造，匠心工艺', price: 368, sales: 89, image: '/images/clothing/clothing2.jpg', category: 'silver' },
      { id: 3, title: '蓝印花布服饰', description: '传统工艺，独特风格', price: 598, sales: 67, image: '/images/clothing/clothing3.jpg', category: 'cloth' },
      { id: 4, title: '手工蜡染布艺', description: '天然植物染料，环保健康', price: 188, sales: 123, image: '/images/clothing/clothing4.jpg', category: 'batik' },
      { id: 5, title: '苗族银手镯', description: '手工雕刻，精美花纹', price: 268, sales: 78, image: '/images/clothing/clothing1.jpg', category: 'silver' },
      { id: 6, title: '刺绣手包', description: '小巧精致，携带方便', price: 168, sales: 95, image: '/images/clothing/clothing2.jpg', category: 'embroidery' },
      { id: 7, title: '蜡染围巾', description: '民族特色，时尚百搭', price: 228, sales: 112, image: '/images/clothing/clothing3.jpg', category: 'batik' },
      { id: 8, title: '织锦腰带', description: '传统织锦工艺', price: 198, sales: 63, image: '/images/clothing/clothing4.jpg', category: 'cloth' }
    ],
    originalProducts: [
      { id: 1, title: '非遗传统刺绣围巾', description: '手工刺绣，精美绝伦', price: 298, sales: 156, image: '/images/clothing/clothing1.jpg', category: 'embroidery' },
      { id: 2, title: '苗族银饰项链', description: '纯银打造，匠心工艺', price: 368, sales: 89, image: '/images/clothing/clothing2.jpg', category: 'silver' },
      { id: 3, title: '蓝印花布服饰', description: '传统工艺，独特风格', price: 598, sales: 67, image: '/images/clothing/clothing3.jpg', category: 'cloth' },
      { id: 4, title: '手工蜡染布艺', description: '天然植物染料，环保健康', price: 188, sales: 123, image: '/images/clothing/clothing4.jpg', category: 'batik' },
      { id: 5, title: '苗族银手镯', description: '手工雕刻，精美花纹', price: 268, sales: 78, image: '/images/clothing/clothing1.jpg', category: 'silver' },
      { id: 6, title: '刺绣手包', description: '小巧精致，携带方便', price: 168, sales: 95, image: '/images/clothing/clothing2.jpg', category: 'embroidery' },
      { id: 7, title: '蜡染围巾', description: '民族特色，时尚百搭', price: 228, sales: 112, image: '/images/clothing/clothing3.jpg', category: 'batik' },
      { id: 8, title: '织锦腰带', description: '传统织锦工艺', price: 198, sales: 63, image: '/images/clothing/clothing4.jpg', category: 'cloth' }
    ]
  },

  onLoad: function(options) {},

  switchCategory: function(e) {
    var category = e.currentTarget.dataset.category;
    this.setData({ activeCategory: category });
    
    if (category === 'all') {
      this.setData({ products: this.data.originalProducts });
    } else {
      var filtered = this.data.originalProducts.filter(function(item) {
        return item.category === category;
      });
      this.setData({ products: filtered });
    }
  }
})