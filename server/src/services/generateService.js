/**
 * 图片生成服务
 * 集成通义万相 API
 */

const axios = require('axios');
const config = require('../config');

class GenerateService {
  constructor() {
    this.dashscopeConfig = config.dashscope;
    this.volcengineConfig = config.volcengine;
  }

  /**
   * 文生图
   * @param {Object} options - 生成选项
   * @returns {Object} 任务信息
   */
  async text2img({ prompt, style, size }) {
    const url = `${this.dashscopeConfig.baseUrl}/services/aigc/text2image/image-synthesis`;
    
    const headers = {
      'Authorization': `Bearer ${this.dashscopeConfig.apiKey}`,
      'Content-Type': 'application/json',
      'X-DashScope-Async': 'enable'
    };

    const data = {
      model: this.dashscopeConfig.models.text2img,
      input: {
        prompt: prompt
      },
      parameters: {
        style: style || '<auto>',
        size: size || '1024*1024',
        n: 1
      }
    };

    try {
      const response = await axios.post(url, data, { headers });
      
      return {
        task_id: response.data.output.task_id,
        task_status: response.data.output.task_status,
        request_id: response.data.request_id
      };
    } catch (error) {
      console.error('Text2img error:', error.response?.data || error.message);
      throw new Error(`图片生成失败: ${error.response?.data?.message || error.message}`);
    }
  }

  /**
   * 换发型
   * @param {Object} options - 生成选项
   * @returns {Object} 任务信息
   */
  async changeHairstyle({ image, style }) {
    // 通义万相的图像编辑模型
    const url = `${this.dashscopeConfig.baseUrl}/services/aigc/image-generation/generation`;
    
    const headers = {
      'Authorization': `Bearer ${this.dashscopeConfig.apiKey}`,
      'Content-Type': 'application/json',
      'X-DashScope-Async': 'enable'
    };

    // 构建提示词
    const prompt = this.buildHairstylePrompt(style);

    const data = {
      model: 'wanx-style-repaint-v1',
      input: {
        image_url: image.startsWith('http') ? image : undefined,
        image: !image.startsWith('http') ? image : undefined,
        prompt: prompt
      },
      parameters: {
        n: 1
      }
    };

    try {
      const response = await axios.post(url, data, { headers });
      
      return {
        task_id: response.data.output.task_id,
        task_status: response.data.output.task_status,
        request_id: response.data.request_id,
        style: style
      };
    } catch (error) {
      console.error('Change hairstyle error:', error.response?.data || error.message);
      throw new Error(`换发型失败: ${error.response?.data?.message || error.message}`);
    }
  }

  /**
   * 查询任务状态
   * @param {string} taskId - 任务 ID
   * @returns {Object} 任务结果
   */
  async queryTask(taskId) {
    const url = `${this.dashscopeConfig.baseUrl}/tasks/${taskId}`;
    
    const headers = {
      'Authorization': `Bearer ${this.dashscopeConfig.apiKey}`
    };

    try {
      const response = await axios.get(url, { headers });
      
      const output = response.data.output;
      
      return {
        task_id: output.task_id,
        task_status: output.task_status,
        submit_time: output.submit_time,
        end_time: output.end_time,
        results: output.results || [],
        error: output.task_status === 'FAILED' ? output.message : null
      };
    } catch (error) {
      console.error('Query task error:', error.response?.data || error.message);
      throw new Error(`查询任务失败: ${error.response?.data?.message || error.message}`);
    }
  }

  /**
   * 等待任务完成
   * @param {string} taskId - 任务 ID
   * @param {number} maxWait - 最大等待时间（秒）
   * @returns {Object} 任务结果
   */
  async waitForTask(taskId, maxWait = 120) {
    const startTime = Date.now();
    
    while (Date.now() - startTime < maxWait * 1000) {
      const result = await this.queryTask(taskId);
      
      if (result.task_status === 'SUCCEEDED') {
        return result;
      }
      
      if (result.task_status === 'FAILED') {
        throw new Error(`任务失败: ${result.error}`);
      }
      
      // 等待 3 秒后重试
      await new Promise(resolve => setTimeout(resolve, 3000));
    }
    
    throw new Error('任务超时');
  }

  /**
   * 构建发型提示词
   * @param {string} style - 发型风格
   * @returns {string} 提示词
   */
  buildHairstylePrompt(style) {
    const stylePrompts = {
      '长卷发': '黑色长卷发，自然飘逸，温柔气质',
      '长直发': '黑色长直发，柔顺光泽，清纯气质',
      '短发': '黑色短发，干练利落，时尚气质',
      '波波头': '黑色波波头短发，内扣，可爱减龄',
      '锁骨发': '黑色锁骨发，中长发，自然优雅',
      '大波浪': '黑色大波浪卷发，性感迷人',
      '空气刘海': '空气刘海，黑色长发，清新可爱',
      '中分长发': '中分黑色长发，气质优雅',
      '侧分长发': '侧分黑色长发，成熟知性',
      '高马尾': '高马尾发型，活力青春',
      '丸子头': '丸子头发型，可爱俏皮'
    };

    return stylePrompts[style] || `换成${style}发型，自然好看`;
  }

  /**
   * 获取发型模板列表
   * @returns {Array} 发型模板
   */
  getHairstyleTemplates() {
    return [
      {
        id: 'long_curly',
        name: '长卷发',
        category: '长发',
        description: '温柔气质，适合圆脸和方脸',
        icon: '💇‍♀️',
        tags: ['温柔', '气质', '长发']
      },
      {
        id: 'long_straight',
        name: '长直发',
        category: '长发',
        description: '清纯气质，百搭发型',
        icon: '💇‍♀️',
        tags: ['清纯', '气质', '长发']
      },
      {
        id: 'short_bob',
        name: '波波头',
        category: '短发',
        description: '可爱减龄，适合长脸',
        icon: '💇‍♀️',
        tags: ['可爱', '减龄', '短发']
      },
      {
        id: 'short_hair',
        name: '短发',
        category: '短发',
        description: '干练利落，时尚百搭',
        icon: '💇‍♀️',
        tags: ['干练', '时尚', '短发']
      },
      {
        id: 'shoulder_length',
        name: '锁骨发',
        category: '中发',
        description: '优雅气质，百搭发型',
        icon: '💇‍♀️',
        tags: ['优雅', '气质', '中发']
      },
      {
        id: 'big_waves',
        name: '大波浪',
        category: '长发',
        description: '性感迷人，适合瓜子脸',
        icon: '💇‍♀️',
        tags: ['性感', '迷人', '长发']
      },
      {
        id: 'bangs_air',
        name: '空气刘海',
        category: '刘海',
        description: '清新可爱，适合长脸',
        icon: '💇‍♀️',
        tags: ['清新', '可爱', '刘海']
      },
      {
        id: 'ponytail',
        name: '高马尾',
        category: '扎发',
        description: '活力青春，适合圆脸',
        icon: '💇‍♀️',
        tags: ['活力', '青春', '扎发']
      }
    ];
  }
}

module.exports = new GenerateService();
