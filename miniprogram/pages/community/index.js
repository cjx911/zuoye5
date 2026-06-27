// pages/community/index.js
Page({
  data: {
    posts: [
      { id: 1, title: '乌东苗寨一日游', content: '太美了！这里的风景真的让人流连忘返，苗族同胞非常热情好客，一定要体验一下！', nickname: '张三', time: '2小时前', images: ['/images/banner/banner1.jpg'], location: '乌东苗寨', likes: 45, comments: 12, shares: 8 },
      { id: 2, title: '苗族银饰工艺探秘', content: '参观了银饰制作工坊，了解了苗族银饰的制作过程，真的很震撼！每一件都是艺术品。', nickname: '李四', time: '5小时前', images: ['/images/clothing/clothing1.jpg'], location: '乌东村', likes: 32, comments: 8, shares: 5 },
      { id: 3, title: '茶园采茶体验', content: '春天来乌东采茶真是太棒了！满山的茶树，空气清新，体验了采茶和制茶的全过程。', nickname: '王五', time: '1天前', images: ['/images/banner/banner3.jpg'], location: '乌东茶园', likes: 28, comments: 6, shares: 3 }
    ]
  },

  onLoad: function(options) {},

  like: function(e) {
    var id = e.currentTarget.dataset.id;
    var posts = this.data.posts.map(function(post) {
      if (post.id === id) {
        return Object.assign({}, post, { likes: post.likes + 1 });
      }
      return post;
    });
    this.setData({ posts: posts });
  }
})