/**
 * 博主推荐服务
 */

const axios = require('axios');
const fs = require('fs');
const path = require('path');

class BloggerService {
  constructor() {
    // 种子博主数据
    this.seedDataPath = path.join(__dirname, '../../crawler/data/bloggers.json');
    this.bloggers = this.loadBloggers();
  }

  /**
   * 加载博主数据
   */
  loadBloggers() {
    try {
      if (fs.existsSync(this.seedDataPath)) {
        const data = fs.readFileSync(this.seedDataPath, 'utf8');
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Load bloggers error:', error);
    }
    
    // 返回示例数据
    return this.getMockBloggers();
  }

  /**
   * 获取博主推荐
   * @param {Object} options - 查询选项
   * @returns {Array} 博主列表
   */
  async getRecommendations({ faceShape, style, limit = 10 }) {
    let bloggers = [...this.bloggers];

    // 按脸型筛选
    if (faceShape) {
      bloggers = bloggers.filter(b => 
        b.face_shape && b.face_shape.includes(faceShape)
      );
    }

    // 按风格筛选
    if (style) {
      bloggers = bloggers.filter(b => 
        b.style_tags && b.style_tags.some(s => s.includes(style))
      );
    }

    // 按粉丝数排序
    bloggers.sort((a, b) => (b.followers || 0) - (a.followers || 0));

    return bloggers.slice(0, limit);
  }

  /**
   * 获取博主列表
   * @param {Object} options - 查询选项
   * @returns {Object} 分页结果
   */
  async getBloggers({ page = 1, limit = 20, category, style }) {
    let bloggers = [...this.bloggers];

    // 按分类筛选
    if (category) {
      bloggers = bloggers.filter(b => 
        b.category && b.category.includes(category)
      );
    }

    // 按风格筛选
    if (style) {
      bloggers = bloggers.filter(b => 
        b.style_tags && b.style_tags.some(s => s.includes(style))
      );
    }

    // 分页
    const total = bloggers.length;
    const startIndex = (page - 1) * limit;
    const list = bloggers.slice(startIndex, startIndex + limit);

    return {
      list,
      total,
      page,
      limit,
      hasMore: startIndex + limit < total
    };
  }

  /**
   * 根据 ID 获取博主
   * @param {string} id - 博主 ID
   * @returns {Object} 博主信息
   */
  async getBloggerById(id) {
    return this.bloggers.find(b => b.id === id || b.blogger_id === id);
  }

  /**
   * 获取示例博主数据
   */
  getMockBloggers() {
    return [
      {
        id: '1',
        platform: 'xiaohongshu',
        blogger_id: 'demo1',
        nickname: '小甜美穿搭',
        avatar: 'https://picsum.photos/200?random=1',
        followers: 150000,
        face_shape: ['圆脸', '鹅蛋脸'],
        style_tags: ['甜美', '韩系', '日常'],
        category: ['穿搭', '美妆'],
        representative_images: [
          'https://picsum.photos/400/600?random=1',
          'https://picsum.photos/400/600?random=2'
        ],
        profile_url: 'https://www.xiaohongshu.com/user/demo1',
        description: '分享日常穿搭和美妆心得'
      },
      {
        id: '2',
        platform: 'xiaohongshu',
        blogger_id: 'demo2',
        nickname: '职场穿搭师',
        avatar: 'https://picsum.photos/200?random=3',
        followers: 200000,
        face_shape: ['方脸', '长脸'],
        style_tags: ['职场', '简约', '气质'],
        category: ['穿搭'],
        representative_images: [
          'https://picsum.photos/400/600?random=3',
          'https://picsum.photos/400/600?random=4'
        ],
        profile_url: 'https://www.xiaohongshu.com/user/demo2',
        description: '专注职场穿搭，让你每天优雅上班'
      },
      {
        id: '3',
        platform: 'xiaohongshu',
        blogger_id: 'demo3',
        nickname: '发型设计小达人',
        avatar: 'https://picsum.photos/200?random=5',
        followers: 80000,
        face_shape: ['瓜子脸', '鹅蛋脸', '圆脸'],
        style_tags: ['发型', '时尚', '个性'],
        category: ['发型'],
        representative_images: [
          'https://picsum.photos/400/600?random=5',
          'https://picsum.photos/400/600?random=6'
        ],
        profile_url: 'https://www.xiaohongshu.com/user/demo3',
        description: '发型设计分享，帮你找到最适合的发型'
      },
      {
        id: '4',
        platform: 'xiaohongshu',
        blogger_id: 'demo4',
        nickname: '美妆博主小美',
        avatar: 'https://picsum.photos/200?random=7',
        followers: 300000,
        face_shape: ['圆脸', '方脸', '鹅蛋脸'],
        style_tags: ['美妆', '韩系', '日常'],
        category: ['美妆'],
        representative_images: [
          'https://picsum.photos/400/600?random=7',
          'https://picsum.photos/400/600?random=8'
        ],
        profile_url: 'https://www.xiaohongshu.com/user/demo4',
        description: '美妆教程，日常妆容分享'
      },
      {
        id: '5',
        platform: 'xiaohongshu',
        blogger_id: 'demo5',
        nickname: '复古风穿搭',
        avatar: 'https://picsum.photos/200?random=9',
        followers: 120000,
        face_shape: ['鹅蛋脸', '心形脸'],
        style_tags: ['复古', '优雅', '气质'],
        category: ['穿搭'],
        representative_images: [
          'https://picsum.photos/400/600?random=9',
          'https://picsum.photos/400/600?random=10'
        ],
        profile_url: 'https://www.xiaohongshu.com/user/demo5',
        description: '复古风穿搭，优雅永不过时'
      }
    ];
  }

  /**
   * 保存博主数据
   */
  saveBloggers(bloggers) {
    try {
      fs.writeFileSync(this.seedDataPath, JSON.stringify(bloggers, null, 2));
      this.bloggers = bloggers;
      return true;
    } catch (error) {
      console.error('Save bloggers error:', error);
      return false;
    }
  }
}

module.exports = new BloggerService();
