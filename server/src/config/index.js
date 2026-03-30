/**
 * 配置文件
 */

module.exports = {
  // 服务器配置
  server: {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development'
  },

  // 通义万相 API 配置
  dashscope: {
    apiKey: process.env.DASHSCOPE_API_KEY,
    baseUrl: 'https://dashscope.aliyuncs.com/api/v1',
    models: {
      text2img: 'wanx-v1',
      text2imgV2: 'wanx-v2',
      styleRepaint: 'wanx-style-repaint-v1'
    }
  },

  // 火山方舟 API 配置
  volcengine: {
    apiKey: process.env.VOLCENGINE_API_KEY,
    baseUrl: 'https://ark.cn-beijing.volces.com/api/v3',
    models: {
      text2img: 'seedream-3.0',
      chat: 'doubao-pro-4k'
    }
  },

  // 百度人脸检测 API 配置
  baidu: {
    apiKey: process.env.BAIDU_API_KEY,
    secretKey: process.env.BAIDU_SECRET_KEY,
    baseUrl: 'https://aip.baidubce.com/rest/2.0/face/v3'
  },

  // MongoDB 配置
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/beauty-assistant'
  }
};
