/**
 * 人脸检测服务
 */

const axios = require('axios');
const config = require('../config');

class FaceService {
  constructor() {
    this.baiduConfig = config.baidu;
  }

  /**
   * 分析人脸
   * @param {string} imageBase64 - Base64 编码的图片
   * @returns {Object} 分析结果
   */
  async analyzeFace(imageBase64) {
    // 如果没有配置百度 API，返回模拟数据
    if (!this.baiduConfig.apiKey) {
      return this.mockAnalyzeFace();
    }

    try {
      // 获取百度 API Access Token
      const token = await this.getBaiduAccessToken();

      // 调用百度人脸检测 API
      const response = await axios.post(
        `${this.baiduConfig.baseUrl}/detect?access_token=${token}`,
        {
          image: imageBase64,
          image_type: 'BASE64',
          face_field: 'age,beauty,expression,face_shape,gender,glasses,landmark,race,quality'
        }
      );

      const face = response.data.result?.face_list?.[0];
      if (!face) {
        throw new Error('未检测到人脸');
      }

      return {
        face_shape: this.mapFaceShape(face.face_shape?.type),
        gender: face.gender?.type === 'male' ? '男' : '女',
        age: face.age,
        beauty: face.beauty,
        features: {
          face_width: face.face_probability,
          face_height: face.face_probability
        },
        suitable_styles: this.getSuitableStyles(this.mapFaceShape(face.face_shape?.type))
      };
    } catch (error) {
      console.error('Baidu API error:', error.message);
      // 如果 API 失败，返回模拟数据
      return this.mockAnalyzeFace();
    }
  }

  /**
   * 获取百度 API Access Token
   */
  async getBaiduAccessToken() {
    const response = await axios.post(
      'https://aip.baidubce.com/oauth/2.0/token',
      null,
      {
        params: {
          grant_type: 'client_credentials',
          client_id: this.baiduConfig.apiKey,
          client_secret: this.baiduConfig.secretKey
        }
      }
    );

    return response.data.access_token;
  }

  /**
   * 映射脸型
   */
  mapFaceShape(type) {
    const shapeMap = {
      'square': '方脸',
      'triangle': '瓜子脸',
      'oval': '鹅蛋脸',
      'heart': '心形脸',
      'round': '圆脸',
      'oblong': '长脸'
    };
    return shapeMap[type] || '鹅蛋脸';
  }

  /**
   * 获取适合的发型
   */
  getSuitableStyles(faceShape) {
    const styles = {
      '圆脸': [
        { name: '高马尾', description: '拉长脸部线条', icon: '💇‍♀️' },
        { name: '侧分长发', description: '修饰脸型', icon: '💇‍♀️' },
        { name: '长卷发', description: '增加层次感', icon: '💇‍♀️' },
        { name: '中分锁骨发', description: '显瘦显气质', icon: '💇‍♀️' }
      ],
      '方脸': [
        { name: '波浪卷发', description: '柔和下颌线条', icon: '💇‍♀️' },
        { name: '侧分刘海', description: '修饰脸型', icon: '💇‍♀️' },
        { name: '锁骨发', description: '优雅气质', icon: '💇‍♀️' },
        { name: '长直发', description: '拉长脸型', icon: '💇‍♀️' }
      ],
      '长脸': [
        { name: '齐刘海', description: '缩短脸型', icon: '💇‍♀️' },
        { name: '短发内扣', description: '增加宽度感', icon: '💇‍♀️' },
        { name: '波波头', description: '可爱减龄', icon: '💇‍♀️' },
        { name: '空气刘海', description: '自然修饰', icon: '💇‍♀️' }
      ],
      '瓜子脸': [
        { name: '任意发型', description: '完美脸型，随便搭', icon: '✨' },
        { name: '大波浪', description: '性感迷人', icon: '💇‍♀️' },
        { name: '高马尾', description: '活力十足', icon: '💇‍♀️' },
        { name: '短发', description: '干练利落', icon: '💇‍♀️' }
      ],
      '鹅蛋脸': [
        { name: '任意发型', description: '标准脸型，百搭', icon: '✨' },
        { name: '黑长直', description: '清纯气质', icon: '💇‍♀️' },
        { name: '法式卷发', description: '浪漫优雅', icon: '💇‍♀️' },
        { name: '丸子头', description: '可爱俏皮', icon: '💇‍♀️' }
      ],
      '心形脸': [
        { name: '中分长发', description: '平衡额头宽度', icon: '💇‍♀️' },
        { name: '侧分卷发', description: '修饰脸型', icon: '💇‍♀️' },
        { name: '齐肩发', description: '自然好看', icon: '💇‍♀️' },
        { name: '空气刘海', description: '柔和额头', icon: '💇‍♀️' }
      ]
    };

    return styles[faceShape] || styles['鹅蛋脸'];
  }

  /**
   * 模拟分析人脸（无 API 时使用）
   */
  mockAnalyzeFace() {
    const faceShapes = ['圆脸', '方脸', '长脸', '瓜子脸', '鹅蛋脸', '心形脸'];
    const randomShape = faceShapes[Math.floor(Math.random() * faceShapes.length)];

    return {
      face_shape: randomShape,
      gender: '女',
      age: Math.floor(Math.random() * 15) + 20,
      beauty: Math.floor(Math.random() * 20) + 80,
      features: {
        face_width: 0.85,
        face_height: 0.90
      },
      suitable_styles: this.getSuitableStyles(randomShape),
      _mock: true
    };
  }
}

module.exports = new FaceService();
