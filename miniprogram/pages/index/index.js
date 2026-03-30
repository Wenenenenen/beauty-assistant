// pages/index/index.js
// 变美助手 - 首页

const api = require('../../utils/api');
const util = require('../../utils/util');

Page({
  data: {
    userInfo: null,
    hairstyleTemplates: [],
    bloggers: [],
    loading: false
  },

  onLoad() {
    this.loadData();
  },

  onShow() {
    // 刷新数据
  },

  // 加载数据
  async loadData() {
    this.setData({ loading: true });

    try {
      // 并行加载发型模板和博主推荐
      const [templates, bloggers] = await Promise.all([
        api.getHairstyleTemplates(),
        api.getBloggerList(1, 5)
      ]);

      this.setData({
        hairstyleTemplates: templates,
        bloggers: bloggers.list
      });
    } catch (error) {
      console.error('Load data error:', error);
      util.showToast('加载失败，请重试');
    } finally {
      this.setData({ loading: false });
    }
  },

  // 选择照片
  async choosePhoto() {
    try {
      const imagePath = await util.chooseImage(1);
      
      // 跳转到分析页面
      wx.navigateTo({
        url: `/pages/analyze/analyze?imagePath=${encodeURIComponent(imagePath)}`
      });
    } catch (error) {
      console.error('Choose photo error:', error);
    }
  },

  // 拍照
  takePhoto() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['camera'],
      success: (res) => {
        const imagePath = res.tempFiles[0].tempFilePath;
        wx.navigateTo({
          url: `/pages/analyze/analyze?imagePath=${encodeURIComponent(imagePath)}`
        });
      }
    });
  },

  // 选择发型模板
  selectTemplate(e) {
    const { id, name } = e.currentTarget.dataset;
    
    wx.navigateTo({
      url: `/pages/generate/generate?templateId=${id}&templateName=${name}`
    });
  },

  // 查看博主
  viewBlogger(e) {
    const { id } = e.currentTarget.dataset;
    
    wx.navigateTo({
      url: `/pages/blogger/blogger?id=${id}`
    });
  },

  // 查看更多博主
  viewMoreBloggers() {
    wx.switchTab({
      url: '/pages/blogger/blogger'
    });
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadData().finally(() => {
      wx.stopPullDownRefresh();
    });
  }
});
