// pages/analyze/analyze.js
// 变美助手 - 分析结果页

const api = require('../../utils/api');
const util = require('../../utils/util');

Page({
  data: {
    imagePath: '',
    analyzing: false,
    analyzeResult: null,
    suitableStyles: [],
    selectedStyle: null
  },

  onLoad(options) {
    const imagePath = decodeURIComponent(options.imagePath || '');
    
    if (imagePath) {
      this.setData({ imagePath });
      this.analyzeFace(imagePath);
    } else {
      util.showToast('请先选择照片');
      setTimeout(() => wx.navigateBack(), 1500);
    }
  },

  // 分析人脸
  async analyzeFace(imagePath) {
    this.setData({ analyzing: true });

    try {
      // 调用分析接口
      const result = await api.analyzeFace(imagePath);
      
      this.setData({
        analyzeResult: result,
        suitableStyles: result.suitable_styles || []
      });
    } catch (error) {
      console.error('Analyze face error:', error);
      util.showToast('分析失败，请重试');
    } finally {
      this.setData({ analyzing: false });
    }
  },

  // 选择风格
  selectStyle(e) {
    const { index } = e.currentTarget.dataset;
    const style = this.data.suitableStyles[index];
    
    this.setData({ selectedStyle: style });
  },

  // 开始变美
  startGenerate() {
    const { imagePath, selectedStyle } = this.data;
    
    if (!selectedStyle) {
      util.showToast('请先选择一个发型风格');
      return;
    }

    wx.navigateTo({
      url: `/pages/generate/generate?imagePath=${encodeURIComponent(imagePath)}&style=${encodeURIComponent(selectedStyle.name)}`
    });
  },

  // 重新选择照片
  rechoosePhoto() {
    wx.navigateBack();
  }
});
