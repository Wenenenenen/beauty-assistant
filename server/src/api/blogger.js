/**
 * 博主推荐 API 路由
 */

const express = require('express');
const router = express.Router();
const bloggerService = require('../services/bloggerService');

/**
 * 获取博主推荐
 * GET /api/blogger/recommend
 */
router.get('/recommend', async (req, res) => {
  try {
    const { face_shape, style, limit } = req.query;

    const bloggers = await bloggerService.getRecommendations({
      faceShape: face_shape,
      style,
      limit: parseInt(limit) || 10
    });

    res.json({
      success: true,
      data: bloggers
    });
  } catch (error) {
    console.error('Get blogger recommendations error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * 获取博主列表
 * GET /api/blogger/list
 */
router.get('/list', async (req, res) => {
  try {
    const { page, limit, category, style } = req.query;

    const result = await bloggerService.getBloggers({
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 20,
      category,
      style
    });

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Get bloggers error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * 获取博主详情
 * GET /api/blogger/:id
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const blogger = await bloggerService.getBloggerById(id);

    if (!blogger) {
      return res.status(404).json({ error: '博主不存在' });
    }

    res.json({
      success: true,
      data: blogger
    });
  } catch (error) {
    console.error('Get blogger error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
