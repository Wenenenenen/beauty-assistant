// utils/api.js
// API 接口封装

const config = require('./config');

/**
 * 封装请求方法
 */
function request(options) {
  const { url, method = 'GET', data, header = {} } = options;
  
  return new Promise((resolve, reject) => {
    wx.request({
      url: config.apiBase + url,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...header
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data.success) {
          resolve(res.data.data);
        } else {
          reject(new Error(res.data.error || '请求失败'));
        }
      },
      fail: (err) => {
        reject(new Error(err.errMsg || '网络请求失败'));
      }
    });
  });
}

/**
 * 上传 文件
 */
function uploadFile(filePath, url) {
  return new Promise((resolve, reject) => {
    wx.uploadFile({
      url: config.apiBase + url,
      filePath: filePath,
      name: 'image',
      success: (res) => {
        const data = JSON.parse(res.data);
        if (data.success) {
          resolve(data.data);
        } else {
          reject(new Error(data.error || '上传失败'));
        }
      },
      fail: reject
    });
  });
}

// ==================== 人脸检测 API ====================

/**
 * 分析人脸
 */
function analyzeFace(imagePath) {
  return uploadFile(imagePath, config.api.faceAnalyze);
}

/**
 * 获取适合的发型
 */
function getSuitableStyles(faceShape) {
  return request({
    url: config.api.suitableStyles,
    data: { face_shape: faceShape }
  });
}

// ==================== 图片生成 API ====================

/**
 * 文生图
 */
function text2img(prompt, style, size) {
  return request({
    url: config.api.text2img,
    method: 'POST',
    data: { prompt, style, size }
  });
}

/**
 * 换发型
 */
function changeHairstyle(imagePath, style) {
  return new Promise((resolve, reject) => {
    wx.uploadFile({
      url: config.apiBase + config.api.hairstyle,
      filePath: imagePath,
      name: 'image',
      formData: { style },
      success: (res) => {
        const data = JSON.parse(res.data);
        if (data.success) {
          resolve(data.data);
        } else {
          reject(new Error(data.error || '换发型失败'));
        }
      },
      fail: reject
    });
  });
}

/**
 * 查询任务状态
 */
function queryTask(taskId) {
  return request({
    url: `${config.api.queryTask}/${taskId}`
  });
}

/**
 * 等待任务完成
 */
async function waitForTask(taskId, onProgress) {
  const maxWait = 120; // 最多等待 120 秒
  const interval = 3; // 每 3 秒查询一次
  
  for (let i = 0; i < maxWait / interval; i++) {
    const result = await queryTask(taskId);
    
    if (onProgress) {
      onProgress(result.task_status, i * interval);
    }
    
    if (result.task_status === 'SUCCEEDED') {
      return result;
    }
    
    if (result.task_status === 'FAILED') {
      throw new Error('任务失败');
    }
    
    // 等待 3 秒
    await new Promise(resolve => setTimeout(resolve, interval * 1000));
  }
  
  throw new Error('任务超时');
}

/**
 * 获取发型模板列表
 */
function getHairstyleTemplates() {
  return request({
    url: config.api.hairstyleTemplates
  });
}

// ==================== 博主 API ====================

/**
 * 获取博主推荐
 */
function getBloggerRecommend(faceShape, style, limit = 10) {
  return request({
    url: config.api.bloggerRecommend,
    data: { face_shape: faceShape, style, limit }
  });
}

/**
 * 获取博主列表
 */
function getBloggerList(page = 1, limit = 20, category, style) {
  return request({
    url: config.api.bloggerList,
    data: { page, limit, category, style }
  });
}

/**
 * 获取博主详情
 */
function getBloggerDetail(id) {
  return request({
    url: `${config.api.bloggerDetail}/${id}`
  });
}

// ==================== 用户 API ====================

/**
 * 获取用户信息
 */
function getUserProfile() {
  return request({
    url: config.api.userProfile
  });
}

/**
 * 更新用户偏好
 */
function updateUserPreferences(faceShape, stylePreferences) {
  return request({
    url: config.api.userPreferences,
    method: 'PUT',
    data: { faceShape, stylePreferences }
  });
}

/**
 * 获取用户历史
 */
function getUserHistory() {
  return request({
    url: config.api.userHistory
  });
}

module.exports = {
  // 人脸检测
  analyzeFace,
  getSuitableStyles,
  
  // 图片生成
  text2img,
  changeHairstyle,
  queryTask,
  waitForTask,
  getHairstyleTemplates,
  
  // 博主
  getBloggerRecommend,
  getBloggerList,
  getBloggerDetail,
  
  // 用户
  getUserProfile,
  updateUserPreferences,
  getUserHistory
};
