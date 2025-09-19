# 🚀 部署指南

## 免费云端部署方案

### 方案一：Vercel（推荐）
1. 访问 https://vercel.com
2. 用GitHub账号登录
3. 点击 "New Project"
4. 导入这个项目
5. 自动部署，获得永久链接

### 方案二：Netlify
1. 访问 https://netlify.com
2. 注册账号
3. 拖拽 `dist` 文件夹到网站
4. 获得永久链接

### 方案三：GitHub Pages
1. 将项目上传到GitHub
2. 在仓库设置中启用GitHub Pages
3. 选择 `gh-pages` 分支
4. 获得 `.github.io` 链接

## 本地部署

### 构建生产版本
```bash
npm run build
```

### 部署到任何Web服务器
将 `dist` 文件夹内容上传到任何Web服务器即可。

## 手机访问

部署完成后，您将获得一个永久链接，比如：
- `https://your-app.vercel.app`
- `https://your-app.netlify.app`

在手机浏览器打开链接，然后：
1. 点击浏览器菜单
2. 选择"添加到主屏幕"
3. 就像原生APP一样使用！

## PWA特性

这个应用支持PWA（渐进式Web应用）：
- ✅ 可安装到手机桌面
- ✅ 离线使用
- ✅ 原生APP体验
- ✅ 数据本地存储

