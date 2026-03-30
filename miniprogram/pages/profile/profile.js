// pages/profile/profile.js
const app = getApp();

Page({
  data: {
    userInfo: null,
    credits: 3,
    isVip: false,
    menuItems: [
      { icon: '⭐', title: '我的收藏', path: '' },
      { icon: '🕐', title: '历史记录', path: '' },
      { icon: '⚙️', title: '设置', path: '' },
      { icon: '💬', title: '意见反馈', path: '' },
      { icon: '📋', title: '关于我们', path: '' }
    ]
  },

  onLoad() {
    this.loadUserInfo();
  },

  onShow() {
    this.loadUserInfo();
  },

  // 加载用户信息
  async loadUserInfo() {
    const userInfo = wx.getStorageSync('userInfo');
    this.setData({ userInfo });
  },

  // 登录
  async login() {
    try {
      const userInfo = await app.getUserInfo();
      this.setData({ userInfo });
    } catch (error) {
      console.error('Login error:', error);
    }
  },

  // 点击菜单项
  onMenuTap(e) {
    const { index } = e.currentTarget.dataset;
    const item = this.data.menuItems[index];
    
    wx.showToast({
      title: `${item.title} 开发中`,
      icon: 'none'
    });
  },

  // VIP 升级
  upgradeVip() {
    wx.showToast({
      title: 'VIP 功能开发中',
      icon: 'none'
    });
  }
});
