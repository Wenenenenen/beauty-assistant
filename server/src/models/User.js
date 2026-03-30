/**
 * 用户模型
 */

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // 微信小程序用户 ID
  openid: {
    type: String,
    required: true,
    unique: true
  },
  
  // 用户基本信息
  nickname: {
    type: String,
    default: ''
  },
  
  avatar: {
    type: String,
    default: ''
  },
  
  // 用户偏好
  preferences: {
    faceShape: {
      type: String,
      enum: ['圆脸', '方脸', '长脸', '瓜子脸', '鹅蛋脸', '心形脸', null],
      default: null
    },
    
    stylePreferences: [{
      type: String,
      enum: ['甜美', '韩系', '欧美', '日系', '复古', '运动', '职场', '简约']
    }]
  },
  
  // 剩余生成次数
  credits: {
    type: Number,
    default: 3
  },
  
  // VIP 信息
  vip: {
    isVip: {
      type: Boolean,
      default: false
    },
    expireTime: {
      type: Date,
      default: null
    }
  },
  
  // 生成历史
  history: [{
    type: {
      type: String,
      enum: ['hairstyle', 'makeup', 'outfit']
    },
    style: String,
    originalImage: String,
    resultImage: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // 收藏的博主
  favoriteBloggers: [{
    type: String
  }],
  
  // 时间戳
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// 更新时间戳
userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// 方法：消耗生成次数
userSchema.methods.useCredit = function() {
  if (this.credits > 0) {
    this.credits -= 1;
    return true;
  }
  if (this.vip.isVip && this.vip.expireTime > new Date()) {
    return true;
  }
  return false;
};

// 方法：添加到历史记录
userSchema.methods.addToHistory = function(item) {
  this.history.push(item);
  // 只保留最近 50 条记录
  if (this.history.length > 50) {
    this.history = this.history.slice(-50);
  }
};

module.exports = mongoose.model('User', userSchema);
