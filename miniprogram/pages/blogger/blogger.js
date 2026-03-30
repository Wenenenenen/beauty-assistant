// pages/blogger/blogger.js
const api = require('../../utils/api');
const util = require('../../utils/util');

Page({
  data: {
    bloggers: [],
    loading: false,
    page: 1,
    hasMore: true,
    activeCategory: '',
    activeStyle: '',
    categories: ['全部', '穿搭', '美妆', '发型'],
    styles: ['全部', '甜美', '韩系', '欧美', '职场', '复古']
  },

  onLoad() {
    this.loadBloggers();
  },

  // 加载博主
  async loadBloggers(append = false) {
    if (this.data.loading) return;
    
    this.setData({ loading: true });

    try {
      const { page, activeCategory, activeStyle } = this.data;
      const result = await api.getBloggerList(
        append ? page : 1,
        20,
        activeCategory === '全部' ? '' : activeCategory,
        activeStyle === '全部' ? '' : activeStyle
      );

      this.setData({
        bloggers: append ? [...this.data.bloggers, ...result.list] : result.list,
        page: result.page,
        hasMore: result.hasMore
      });
    } catch (error) {
      console.error('Load bloggers error:', error);
      util.showToast('加载失败');
    } finally {
      this.setData({ loading: false });
    }
  },

  // 选择分类
  selectCategory(e) {
    const { category } = e.currentTarget.dataset;
    this.setData({ activeCategory: category });
    this.loadBloggers();
  },

  // 选择风格
  selectStyle(e) {
    const { style } = e.currentTarget.dataset;
    this.setData({ activeStyle: style });
    this.loadBloggers();
  },

  // 查看博主详情
  viewBlogger(e) {
    const { id } = e.currentTarget.dataset;
    // TODO: 跳转到博主详情页
    util.showToast('博主详情页开发中');
  },

  // 加载更多
  loadMore() {
    if (this.data.hasMore && !this.data.loading) {
      this.setData({ page: this.data.page + 1 });
      this.loadBloggers(true);
    }
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadBloggers().finally(() => wx.stopPullDownRefresh());
  },

  // 触底加载
  onReachBottom() {
    this.loadMore();
  }
});
