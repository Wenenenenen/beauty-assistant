// utils/config.js
// 配置文件

const config = {
  // 后端 API 地址
  // HTTPS 生产环境（小程序要求 HTTPS）
  apiBase: 'https://beauty12138.duckdns.org',
  
  // HTTP 地址（仅调试用，小程序不支持）
  // apiBase: 'http://120.53.24.17:8888',
  
  // 本地开发环境
  // apiBase: 'http://localhost:3000',
  
  // API 端点
  api: {
    // 人脸检测
    faceAnalyze: '/api/face/analyze',
    suitableStyles: '/api/face/suitable-styles',
    
    // 图片生成
    text2img: '/api/generate/text2img',
    hairstyle: '/api/generate/hairstyle',
    queryTask: '/api/generate/task',
    hairstyleTemplates: '/api/generate/hairstyle-templates',
    
    // 博主
    bloggerRecommend: '/api/blogger/recommend',
    bloggerList: '/api/blogger/list',
    bloggerDetail: '/api/blogger',
    
    // 用户
    userProfile: '/api/user/profile',
    userPreferences: '/api/user/preferences',
    userHistory: '/api/user/history'
  },
  
  // 脸型选项
  faceShapes: ['圆脸', '方脸', '长脸', '瓜子脸', '鹅蛋脸', '心形脸'],
  
  // 风格选项
  styles: ['甜美', '韩系', '欧美', '日系', '复古', '运动', '职场', '简约']
};

module.exports = config;
