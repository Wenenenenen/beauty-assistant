// pages/generate/generate.js
// 变美助手 - 生成效果页

const api = require('../../utils/api');
const util = require('../../utils/util');

Page({
  data: {
    imagePath: '',
    style: '',
    generating: false,
    progress: 0,
    progressText: '',
    taskId: null,
    resultImage: null,
    bloggers: []
  },

  onLoad(options) {
    const imagePath = decodeURIComponent(options.imagePath || '');
    const style = decodeURIComponent(options.style || '');
    
    this.setData({ imagePath, style });
    
    if (imagePath && style) {
      this.startGenerate();
    }
  },

  // 开始生成
  async startGenerate() {
    this.setData({ generating: true, progress: 0, progressText: '正在提交任务...' });

    try {
      // 调用换发型接口
      const result = await api.changeHairstyle(this.data.imagePath, this.data.style);
      
      this.setData({ 
        taskId: result.task_id,
        progress: 20,
        progressText: 'AI 正在生成...'
      });

      // 等待任务完成
      const finalResult = await api.waitForTask(result.task_id, (status, elapsed) => {
        const progress = 20 + Math.min(elapsed * 2, 70);
        this.setData({ 
          progress,
          progressText: `AI 正在生成... (${elapsed}秒)`
        });
      });

      // 任务完成
      if (finalResult.results && finalResult.results.length > 0) {
        this.setData({
          resultImage: finalResult.results[0].url,
          progress: 100,
          progressText: '生成完成！'
        });

        // 加载推荐博主
        this.loadBloggers();
      } else {
        throw new Error('生成失败，未返回结果');
      }
    } catch (error) {
      console.error('Generate error:', error);
      util.showToast(error.message || '生成失败，请重试');
    } finally {
      this.setData({ generating: false });
    }
  },

  // 加载推荐博主
  async loadBloggers() {
    try {
      const bloggers = await api.getBloggerRecommend(this.data.style);
      this.setData({ bloggers: bloggers.slice(0, 5) });
    } catch (error) {
      console.error('Load bloggers error:', error);
    }
  },

  // 保存图片
  async saveImage() {
    if (!this.data.resultImage) {
      util.showToast('暂无图片可保存');
      return;
    }

    try {
      util.showLoading('保存中...');
      
      // 下载图片
      const downloadResult = await new Promise((resolve, reject) => {
        wx.downloadFile({
          url: this.data.resultImage,
          success: resolve,
          fail: reject
        });
      });

      // 保存到相册
      await util.saveImageToPhotosAlbum(downloadResult.tempFilePath);
      
      util.hideLoading();
      util.showSuccess('保存成功');
    } catch (error) {
      util.hideLoading();
      
      if (error.errMsg && error.errMsg.includes('auth deny')) {
        wx.showModal({
          title: '提示',
          content: '需要授权保存图片到相册',
          success: (res) => {
            if (res.confirm) {
              wx.openSetting();
            }
          }
        });
      } else {
        util.showToast('保存失败');
      }
    }
  },

  // 分享
  onShareAppMessage() {
    return {
      title: '我用变美助手换了发型，快来看看效果！',
      path: '/pages/index/index',
      imageUrl: this.data.resultImage
    };
  },

  // 查看博主
  viewBlogger(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/blogger/blogger?id=${id}`
    });
  },

  // 重新生成
  regenerate() {
    this.startGenerate();
  }
});
