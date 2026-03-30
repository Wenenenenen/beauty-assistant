/**
 * 博主模型
 */

const mongoose = require('mongoose');

const bloggerSchema = new mongoose.Schema({
  // 平台信息
  platform: {
    type: String,
    enum: ['xiaohongshu', 'douyin', 'weibo', 'bilibili'],
    required: true
  },
  
  blogger_id: {
    type: String,
    required: true
  },
  
  // 基本信息
  nickname: {
    type: String,
    required: true
  },
  
  avatar: String,
  
  followers: {
    type: Number,
    default: 0
  },
  
  // 脸型标签
  face_shape: [{
    type: String,
    enum: ['圆脸', '方脸', '长脸', '瓜子脸', '鹅蛋脸', '心形脸']
  }],
  
  // 风格标签
  style_tags: [{
    type: String,
    enum: ['甜美', '韩系', '欧美', '日系', '复古', '运动', '职场', '简约', '性感', '可爱']
  }],
  
  // 分类
  category: [{
    type: String,
    enum: ['穿搭', '美妆', '发型', '护肤', '健身']
  }],
  
  // 代表图片
  representative_images: [String],
  
  // 主页链接
  profile_url: String,
  
  // 描述
  description: String,
  
  // 统计数据
  notes_count: {
    type: Number,
    default: 0
  },
  
  likes_count: {
    type: Number,
    default: 0
  },
  
  // 时间戳
  crawl_time: Date,
  
  update_time: {
    type: Date,
    default: Date.now
  },
  
  created_at: {
    type: Date,
    default: Date.now
  }
});

// 索引
bloggerSchema.index({ platform: 1, blogger_id: 1 }, { unique: true });
bloggerSchema.index({ face_shape: 1 });
bloggerSchema.index({ style_tags: 1 });
bloggerSchema.index({ followers: -1 });

// 方法：计算匹配分数
bloggerSchema.methods.calculateMatchScore = function(userPreferences) {
  let score = 0;
  
  // 脸型匹配
  if (userPreferences.faceShape && this.face_shape.includes(userPreferences.faceShape)) {
    score += 30;
  }
  
  // 风格匹配
  const matchedStyles = this.style_tags.filter(s => 
    userPreferences.stylePreferences?.includes(s)
  );
  score += matchedStyles.length * 20;
  
  // 粉丝数权重
  if (this.followers > 100000) score += 10;
  if (this.followers > 500000) score += 10;
  
  return score;
};

module.exports = mongoose.model('Blogger', bloggerSchema);
