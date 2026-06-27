<template>
  <div class="community-page">
    <div class="page-header">
      <h1>社区论坛 - 乌东之家</h1>
      <p>分享旅行故事，交流非遗文化</p>
    </div>
    
    <!-- 发帖按钮 -->
    <div class="post-btn">
      <el-button type="primary" @click="showPostDialog = true">
        <el-icon><EditPen /></el-icon>
        发布帖子
      </el-button>
    </div>
    
    <!-- 搜索框 -->
    <div class="search-box">
      <el-input v-model="keyword" placeholder="搜索帖子" style="width: 300px;">
        <template #suffix>
          <el-icon @click="searchPosts"><Search /></el-icon>
        </template>
      </el-input>
      <el-select v-model="category" placeholder="分类">
        <el-option label="全部" value="" />
        <el-option label="游记分享" value="travel" />
        <el-option label="美食推荐" value="food" />
        <el-option label="非遗文化" value="culture" />
        <el-option label="求助问答" value="help" />
      </el-select>
    </div>
    
    <!-- 帖子列表 -->
    <div class="post-list">
      <div 
        v-for="post in posts" 
        :key="post.id" 
        class="post-card card"
        @click="goToPostDetail(post.id)"
      >
        <div class="author-info">
          <img :src="post.avatar" :alt="post.author" class="avatar">
          <div class="author-detail">
            <span class="author-name">{{ post.author }}</span>
            <span class="post-time">{{ post.time }}</span>
          </div>
        </div>
        <h3>{{ post.title }}</h3>
        <p class="content">{{ post.content }}</p>
        <div v-if="post.images.length" class="post-images">
          <img v-for="(img, index) in post.images" :key="index" :src="img" :alt="`图片${index+1}`">
        </div>
        <div class="post-tags">
          <el-tag v-for="tag in post.tags" :key="tag" size="small">{{ tag }}</el-tag>
        </div>
        <div class="post-stats">
          <span class="stat-item"><el-icon><View /></el-icon> {{ post.views }}</span>
          <span class="stat-item"><el-icon><Message /></el-icon> {{ post.comments }}</span>
          <span class="stat-item"><el-icon><Star /></el-icon> {{ post.likes }}</span>
        </div>
      </div>
    </div>
    
    <!-- 发布帖子弹窗 -->
    <el-dialog v-model="showPostDialog" title="发布帖子" width="600px">
      <el-form :model="postForm">
        <el-form-item label="标题">
          <el-input v-model="postForm.title" placeholder="请输入帖子标题" />
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="postForm.content" type="textarea" rows="5" placeholder="请输入帖子内容" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="postForm.category">
            <el-option label="游记分享" value="travel" />
            <el-option label="美食推荐" value="food" />
            <el-option label="非遗文化" value="culture" />
            <el-option label="求助问答" value="help" />
          </el-select>
        </el-form-item>
        <el-form-item label="标签">
          <el-tag v-for="tag in postForm.tags" :key="tag" closable @close="removeTag(tag)">
            {{ tag }}
          </el-tag>
          <el-input v-model="newTag" style="width: 100px;" @keyup.enter="addTag" placeholder="添加标签" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showPostDialog = false">取消</el-button>
        <el-button type="primary" @click="submitPost">发布</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Search, EditPen, View, Message, Star } from '@element-plus/icons-vue'
import { communityAPI } from '@/api'
import { ElMessage } from 'element-plus'

const router = useRouter()

const keyword = ref('')
const category = ref('')
const showPostDialog = ref(false)
const newTag = ref('')
const posts = ref([])

const postForm = reactive({
  title: '',
  content: '',
  category: 'travel',
  tags: []
})

const mockPosts = [
  {
    id: 1,
    title: '乌东苗寨一日游，太美了！',
    content: '今天去了乌东苗寨，风景真的很美，苗族同胞也非常热情。特别是晚上的篝火晚会，让人印象深刻！',
    nickname: '旅游达人',
    avatar: '/images/community/user1.jpg',
    created_at: '2024-01-15 14:30',
    images: '["/images/banner/banner1.jpg"]',
    tags: ['游记分享', '苗寨'],
    views: 234,
    comments: 45,
    likes: 128
  },
  {
    id: 2,
    title: '推荐一家超级好吃的苗家菜馆',
    content: '在乌东村老街发现了一家老字号，酸汤鱼真的太正宗了！一定要来尝尝！',
    nickname: '美食家',
    avatar: '/images/community/user2.jpg',
    created_at: '2024-01-14 18:20',
    images: '["/images/food/food1.jpg"]',
    tags: ['美食推荐', '酸汤鱼'],
    views: 189,
    comments: 32,
    likes: 89
  },
  {
    id: 3,
    title: '苗族银饰制作工艺探秘',
    content: '参观了银饰制作工坊，了解了苗族银饰的制作过程，真的很震撼！每一件都是艺术品。',
    nickname: '文化爱好者',
    avatar: '/images/community/user1.jpg',
    created_at: '2024-01-13 10:15',
    images: '["/images/clothing/clothing1.jpg","/images/clothing/clothing2.png"]',
    tags: ['非遗文化', '银饰'],
    views: 312,
    comments: 56,
    likes: 178
  },
  {
    id: 4,
    title: '乌东茶园采茶体验',
    content: '春天来乌东采茶真是太棒了！满山的茶树，空气清新，体验了采茶和制茶的全过程。',
    nickname: '茶友',
    avatar: '/images/community/user2.jpg',
    created_at: '2024-01-12 09:00',
    images: '["/images/banner/banner3.jpg"]',
    tags: ['游记分享', '茶园'],
    views: 156,
    comments: 28,
    likes: 95
  },
  {
    id: 5,
    title: '求助：乌东住宿推荐',
    content: '下周要去乌东，请问哪家民宿环境好又实惠？求推荐！',
    nickname: '游客小白',
    avatar: '/images/community/user1.jpg',
    created_at: '2024-01-11 20:30',
    images: '[]',
    tags: ['求助问答', '住宿'],
    views: 89,
    comments: 15,
    likes: 12
  }
]

onMounted(async () => {
  await loadPosts()
})

const loadPosts = async () => {
  try {
    const res = await communityAPI.getPosts({ keyword: keyword.value, page: 1, limit: 20 })
    if (res.success && res.data.length > 0) {
      posts.value = res.data.map(p => ({
        ...p,
        author: p.nickname,
        time: p.created_at,
        images: p.images ? (typeof p.images === 'string' ? JSON.parse(p.images) : p.images) : [],
        comments: p.comments || 0
      }))
      return
    }
  } catch (e) { console.log('API不可用，使用模拟数据') }
  posts.value = mockPosts.map(p => ({
    ...p,
    author: p.nickname,
    time: p.created_at,
    images: typeof p.images === 'string' ? JSON.parse(p.images) : p.images
  }))
}

const searchPosts = () => {
  loadPosts()
}

const goToPostDetail = (id) => {
  router.push(`/community/post/${id}`)
}

const addTag = () => {
  if (newTag.value && !postForm.tags.includes(newTag.value)) {
    postForm.tags.push(newTag.value)
    newTag.value = ''
  }
}

const removeTag = (tag) => {
  postForm.tags = postForm.tags.filter(t => t !== tag)
}

const submitPost = async () => {
  if (!postForm.title || !postForm.content) {
    ElMessage.warning('请填写标题和内容')
    return
  }
  try {
    const res = await communityAPI.createPost({
      title: postForm.title,
      content: postForm.content,
      images: '[]',
      location: ''
    })
    if (res.success) {
      ElMessage.success('帖子发布成功！')
      showPostDialog.value = false
      postForm.title = ''
      postForm.content = ''
      postForm.tags = []
      await loadPosts()
    }
  } catch (e) {
    // API不可用时的本地模拟
    ElMessage.success('帖子发布成功！（模拟）')
    showPostDialog.value = false
    postForm.title = ''
    postForm.content = ''
    postForm.tags = []
  }
}
</script>

<style scoped>
.community-page {
  padding: 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 30px;
}

.page-header h1 {
  color: var(--color-primary);
  margin-bottom: 10px;
}

.page-header p {
  color: var(--color-text-secondary);
}

.post-btn {
  margin-bottom: 20px;
  text-align: right;
}

.search-box {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.post-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.post-card {
  padding: 20px;
  cursor: pointer;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.author-detail {
  display: flex;
  flex-direction: column;
}

.author-name {
  color: var(--color-text-primary);
  font-size: 14px;
}

.post-time {
  color: var(--color-text-tertiary);
  font-size: 12px;
}

.post-card h3 {
  color: var(--color-text-primary);
  margin-bottom: 10px;
}

.post-card .content {
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-images {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.post-images img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

.post-stats {
  display: flex;
  gap: 20px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--color-text-tertiary);
  font-size: 14px;
}

@media (max-width: 1200px) {
  .post-list { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .search-box { flex-direction: column; }
}
</style>