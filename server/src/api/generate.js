/**
 * 图片生成 API 路由
 */

const express = require('express');
const router = express.Router();
const multer = require('multer');
const generateService = require('../services/generateService');

// 配置文件上传
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

/**
 * 文生图
 * POST /api/generate/text2img
 */
router.post('/text2img', async (req, res) => {
  try {
    const { prompt, style, size } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: '请提供提示词' });
    }

    const result = await generateService.text2img({
      prompt,
      style: style || '<auto>',
      size: size || '1024*1024'
    });

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Text2img error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * 图生图 - 换发型
 * POST /api/generate/hairstyle
 */
router.post('/hairstyle', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '请上传图片' });
    }

    const { style } = req.body;
    const imageBase64 = req.file.buffer.toString('base64');

    const result = await generateService.changeHairstyle({
      image: imageBase64,
      style: style || '长卷发'
    });

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Hairstyle generation error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * 查询任务状态
 * GET /api/generate/task/:taskId
 */
router.get('/task/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;
    const result = await generateService.queryTask(taskId);

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Query task error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * 发型模板列表
 * GET /api/generate/hairstyle-templates
 */
router.get('/hairstyle-templates', (req, res) => {
  const templates = generateService.getHairstyleTemplates();

  res.json({
    success: true,
    data: templates
  });
});

module.exports = router;
