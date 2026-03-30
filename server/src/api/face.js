/**
 * 人脸检测 API 路由
 */

const express = require('express');
const router = express.Router();
const multer = require('multer');
const faceService = require('../services/faceService');

// 配置文件上传
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

/**
 * 分析人脸
 * POST /api/face/analyze
 */
router.post('/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '请上传图片' });
    }

    const imageBase64 = req.file.buffer.toString('base64');
    const result = await faceService.analyzeFace(imageBase64);

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Face analyze error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * 获取适合的发型
 * GET /api/face/suitable-styles
 */
router.get('/suitable-styles', (req, res) => {
  const { face_shape } = req.query;

  const styles = faceService.getSuitableStyles(face_shape);

  res.json({
    success: true,
    data: styles
  });
});

module.exports = router;
