<template>
  <div class="detail-page">
    <div class="detail-header">
      <button class="back-btn" @click="goBack">← 返回</button>
      <div class="header-actions">
        <button class="action-btn" @click="sharePost">📤</button>
        <button class="action-btn" @click="toggleFavorite">
          {{ isFavorite ? '❤️' : '🤍' }}
        </button>
      </div>
    </div>
    
    <div class="post-detail">
      <div class="post-header">
        <div class="author-info">
          <div class="avatar">{{ post.author.charAt(0) }}</div>
          <div class="author-detail">
            <span class="author-name">{{ post.author }}</span>
            <span class="post-time">{{ post.time }}</span>
          </div>
        </div>
        <el-tag v-if="post.tag" type="primary">{{ post.tag }}</el-tag>
      </div>
      
      <h1 class="post-title">{{ post.title }}</h1>
      
      <div class="post-content">
        <p>{{ post.content }}</p>
        <div class="post-images" v-if="post.images && post.images.length">
          <img v-for="(img, idx) in post.images" :key="idx" :src="img" class="post-img" />
        </div>
      </div>
      
      <div class="post-stats">
        <span class="stat-item" @click="viewComments">
          💬 {{ post.comments }}评论
        </span>
        <span class="stat-item" @click="viewLikes">
          ❤️ {{ post.likes }}赞
        </span>
        <span class="stat-item">
          👁️ {{ post.views }}浏览
        </span>
      </div>
      
      <div class="post-tags">
        <el-tag v-for="tag in post.tags" :key="tag" size="small">{{ tag }}</el-tag>
      </div>
      
      <div class="action-buttons">
        <button class="btn-like" :class="{ liked: isLiked }" @click="toggleLike">
          <span>{{ isLiked ? '❤️' : '🤍' }}</span>
          {{ isLiked ? '已赞' : '点赞' }}
        </button>
        <button class="btn-comment" @click="focusComment">
          <span>💬</span>
          评论
        </button>
        <button class="btn-share" @click="sharePost">
          <span>📤</span>
          分享
        </button>
      </div>
    </div>
    
    <div class="comment-section">
      <div class="comment-header">
        <h3>评论 ({{ comments.length }})</h3>
      </div>
      
      <div class="comment-input">
        <input 
          ref="commentInput"
          v-model="newComment"
          placeholder="写下你的评论..."
          @keyup.enter="submitComment"
        />
        <button class="submit-btn" @click="submitComment">发送</button>
      </div>
      
      <div class="comment-list">
        <div v-for="comment in comments" :key="comment.id" class="comment-item">
          <div class="comment-avatar">{{ comment.author.charAt(0) }}</div>
          <div class="comment-content">
            <div class="comment-header">
              <span class="comment-author">{{ comment.author }}</span>
              <span class="comment-time">{{ comment.time }}</span>
            </div>
            <p>{{ comment.content }}</p>
            <div class="comment-actions">
              <span class="reply-btn" @click="replyComment(comment)">回复</span>
              <span class="like-btn" @click="likeComment(comment)">
                ❤️ {{ comment.likes }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { communityAPI } from '@/api'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()

const postId = ref(route.params.id)
const isFavorite = ref(false)
const isLiked = ref(false)
const newComment = ref('')
const commentInput = ref(null)
const postData = ref(null)
const comments = ref([])

const mockPosts = {
  1: {
    id: 1,
    title: '乌东苗寨一日游，太美了！',
    content: '今天去了乌东苗寨，风景真的很美！古老的吊脚楼，清澈的溪流，还有热情好客的苗族同胞。特别是晚上的篝火晚会，大家围着篝火唱歌跳舞，气氛非常热闹。银饰工坊的师傅还教我们体验了银饰制作，亲手做了一个小吊坠，非常有意义！推荐大家来乌东看看，绝对不会失望！',
    author: '旅游达人',
    time: '2024-01-15 14:30',
    tag: '游记',
    tags: ['游记', '美景'],
    images: ['/images/community/community1.jpg', '/images/travel/travel1.jpg'],
    comments: 234,
    likes: 45,
    views: 1286
  },
  2: {
    id: 2,
    title: '推荐一家超级好吃的苗家菜馆',
    content: '在乌东发现了一家超级好吃的苗家菜馆！酸汤鱼味道正宗，腊肉香气四溢，花糯米饭软糯香甜。老板人很热情，还送了我们自家酿的米酒。价格也很实惠，下次来乌东还会再来这家！地址在乌东村田园路88号，叫苗家土菜馆，一定要来尝尝！',
    author: '美食家',
    time: '2024-01-14 18:20',
    tag: '美食推荐',
    tags: ['美食', '推荐'],
    images: ['/images/food/food1.jpg'],
    comments: 169,
    likes: 32,
    views: 892
  },
  3: {
    id: 3,
    title: '苗族银饰制作工艺探秘',
    content: '今天参观了乌东的银饰工坊，了解了苗族银饰的制作工艺。银匠师傅告诉我们，一件银饰要经过熔银、锻打、錾刻、镶嵌等十几道工序，每一件都是艺术品。我们还亲手体验了锻打银片，看似简单的动作，其实需要很大的力气和技巧。苗族银饰真的是中华文化的瑰宝！',
    author: '文化爱好者',
    time: '2024-01-13 10:15',
    tag: '文化',
    tags: ['文化', '工艺'],
    images: ['/images/clothing/clothing1.jpg'],
    comments: 45,
    likes: 18,
    views: 567
  },
  4: {
    id: 4,
    title: '乌东茶园采茶体验',
    content: '春天来乌东采茶真是太美好了！满山的茶树绿油油的，空气清新。我们跟着茶农阿姨学习采茶，原来采茶还有这么多讲究。采完茶后还参观了茶叶加工厂，了解了茶叶的制作过程。最后品了一杯乌东名茶，茶香四溢，回味无穷。推荐喜欢茶文化的朋友来体验！',
    author: '茶友',
    time: '2024-01-12 09:30',
    tag: '体验',
    tags: ['茶园', '体验'],
    images: ['/images/food/food3.jpg'],
    comments: 89,
    likes: 25,
    views: 723
  }
}

const post = computed(() => {
  if (postData.value) return postData.value
  return mockPosts[postId.value] || mockPosts[1]
})

onMounted(async () => {
  await loadPost()
})

const loadPost = async () => {
  try {
    const res = await communityAPI.getPostDetail(postId.value)
    if (res.success && res.data) {
      const p = res.data
      postData.value = {
        ...p,
        author: p.nickname || '用户',
        time: p.created_at,
        images: p.images ? (typeof p.images === 'string' ? JSON.parse(p.images) : p.images) : [],
        tag: '游记',
        views: p.views || 0,
        comments: p.comments || 0,
        likes: p.likes || 0
      }
      comments.value = (p.comments || []).map(c => ({
        id: c.id,
        author: c.nickname || '用户',
        content: c.content,
        time: c.created_at,
        likes: 0
      }))
      return
    }
  } catch (e) {
    console.log('API不可用，使用模拟数据')
    comments.value = [
      { id: 1, author: '游客A', content: '真的很美，我也去过！', time: '2024-01-15 15:00', likes: 12 },
      { id: 2, author: '游客B', content: '银饰体验怎么样？难不难？', time: '2024-01-15 15:30', likes: 5 },
      { id: 3, author: '游客C', content: '篝火晚会一定很热闹！', time: '2024-01-15 16:00', likes: 8 },
      { id: 4, author: '游客D', content: '准备周末去，期待！', time: '2024-01-15 17:00', likes: 3 }
    ]
  }
}

const goBack = () => {
  router.back()
}

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
  if (isFavorite.value) {
    alert('已收藏')
  }
}

const toggleLike = async () => {
  isLiked.value = !isLiked.value
  try {
    if (isLiked.value) {
      await communityAPI.likePost(postId.value)
    }
  } catch (e) { /* ignore */ }
}

const sharePost = () => {
  alert('已复制链接')
}

const viewComments = () => {
  window.scrollTo({ top: document.querySelector('.comment-section').offsetTop, behavior: 'smooth' })
}

const viewLikes = () => {
  alert('查看点赞列表')
}

const focusComment = () => {
  commentInput.value?.focus()
}

const submitComment = async () => {
  if (!newComment.value.trim()) {
    ElMessage.warning('请输入评论内容')
    return
  }

  try {
    const res = await communityAPI.comment(postId.value, { content: newComment.value })
    if (res.success) {
      comments.value.unshift({
        id: Date.now(),
        author: '我',
        content: newComment.value,
        time: new Date().toLocaleString(),
        likes: 0
      })
      newComment.value = ''
      ElMessage.success('评论成功')
    }
  } catch (e) {
    // API不可用时的本地模拟
    comments.value.unshift({
      id: Date.now(),
      author: '我',
      content: newComment.value,
      time: new Date().toLocaleString(),
      likes: 0
    })
    newComment.value = ''
    ElMessage.success('评论成功（模拟）')
  }
}

const replyComment = (comment) => {
  newComment.value = `@${comment.author} `
  commentInput.value?.focus()
}

const likeComment = (comment) => {
  comment.likes++
}
</script>

<style scoped>
.detail-page {
  padding-bottom: 30px;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: white;
  border-bottom: 1px solid #eee;
}

.back-btn {
  padding: 10px 20px;
  background: #f5f5f5;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.header-actions {
  display: flex;
  gap: 15px;
}

.action-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  font-size: 20px;
  cursor: pointer;
}

.post-detail {
  background: white;
  padding: 20px;
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.avatar, .comment-avatar {
  width: 50px;
  height: 50px;
  background: var(--color-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
  font-weight: bold;
}

.author-detail {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-weight: bold;
  color: var(--color-text-primary);
}

.post-time {
  font-size: 12px;
  color: var(--color-text-tertiary);
}

.post-title {
  font-size: 24px;
  color: var(--color-text-primary);
  margin-bottom: 20px;
}

.post-content p {
  line-height: 1.8;
  color: var(--color-text-secondary);
  margin-bottom: 20px;
}

.post-images {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.post-img {
  width: 100%;
  max-height: 400px;
  object-fit: contain;
  border-radius: 8px;
}

.post-stats {
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
}

.stat-item {
  font-size: 14px;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.action-buttons {
  display: flex;
  gap: 15px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.btn-like, .btn-comment, .btn-share {
  flex: 1;
  padding: 15px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-like.liked {
  color: #ef4444;
  border-color: #ef4444;
}

.comment-section {
  background: white;
  padding: 20px;
  margin-top: 20px;
}

.comment-header h3 {
  margin-bottom: 20px;
  color: var(--color-text-primary);
}

.comment-input {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.comment-input input {
  flex: 1;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 25px;
  font-size: 14px;
}

.submit-btn {
  padding: 15px 25px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
}

.comment-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.comment-item {
  display: flex;
  gap: 15px;
}

.comment-avatar {
  width: 45px;
  height: 45px;
  font-size: 16px;
}

.comment-content {
  flex: 1;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.comment-author {
  font-weight: bold;
  color: var(--color-text-primary);
}

.comment-time {
  font-size: 12px;
  color: var(--color-text-tertiary);
}

.comment-content p {
  color: var(--color-text-secondary);
  margin-bottom: 10px;
}

.comment-actions {
  display: flex;
  gap: 20px;
}

.reply-btn, .like-btn {
  font-size: 12px;
  color: var(--color-text-tertiary);
  cursor: pointer;
}

.like-btn {
  color: #ef4444;
}

@media (max-width: 768px) {
  .action-buttons {
    flex-direction: column;
  }
}
</style>