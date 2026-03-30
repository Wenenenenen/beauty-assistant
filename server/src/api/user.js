/**
 * 用户 API 路由
 */

const express = require('express');
const router = express.Router();

/**
 * 获取用户信息
 * GET /api/user/profile
 */
router.get('/profile', (req, res) => {
  // TODO: 实现用户认证
  res.json({
    success: true,
    data: {
      id: 'demo',
      nickname: '游客用户',
      avatar: null,
      remainingCredits: 3
    }
  });
});

/**
 * 更新用户偏好
 * PUT /api/user/preferences
 */
router.put('/preferences', (req, res) => {
  const { faceShape, stylePreferences } = req.body;

  // TODO: 保存到数据库

  res.json({
    success: true,
    message: '偏好设置已保存'
  });
});

/**
 * 获取用户历史记录
 * GET /api/user/history
 */
router.get('/history', (req, res) => {
  // TODO: 从数据库获取历史记录

  res.json({
    success: true,
    data: []
  });
});

module.exports = router;
