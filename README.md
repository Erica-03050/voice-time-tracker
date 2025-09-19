# 🎯 语音时间记录器

一个极简的个人时间记录工具，主要面向手机用户，支持语音输入快速记录时间分配。

![预览图](https://via.placeholder.com/400x300/3B82F6/FFFFFF?text=时间记录器)

## ✨ 功能特点

- **⏱️ 极简操作**：3秒完成一次时间记录
- **🎤 语音输入**：利用手机键盘的语音输入功能
- **📱 PWA应用**：可添加到手机桌面，支持离线使用
- **📊 数据可视化**：今日统计和历史记录查看
- **📤 数据导出**：支持CSV格式导出
- **🔒 隐私安全**：所有数据存储在本地

## 🚀 在线体验

**部署链接**：即将部署到 Vercel

## 📱 使用方法

### 基础记录流程
1. 点击"🎯 开始记录"按钮 → 开始计时
2. 点击"⏹️ 结束记录"按钮 → 弹出活动输入框
3. 点击输入框，使用手机语音输入说出活动内容
4. 点击"保存记录"完成

### 功能模块

#### ⏱️ 计时器
- 实时显示计时时长
- 大按钮设计，适合手机操作
- 支持快速标签选择

#### 📊 今日统计
- 当日时间分布可视化
- 各活动用时统计
- 最近记录快速查看

#### 📝 历史记录
- 按日期分组显示
- 支持编辑和删除记录
- CSV数据导出功能

## 🛠️ 技术栈

- **前端框架**：React 18 + TypeScript + Vite
- **样式框架**：Tailwind CSS
- **PWA支持**：vite-plugin-pwa
- **数据存储**：localStorage
- **图表库**：Chart.js + react-chartjs-2
- **UUID生成**：uuid

## 📦 本地开发

### 环境要求
- Node.js >= 16
- npm >= 7

### 安装和运行
```bash
# 克隆项目
git clone https://github.com/your-username/voice-time-tracker.git
cd voice-time-tracker

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

### 局域网访问
```bash
# 启动支持局域网访问的开发服务器
npm run dev -- --host

# 然后在手机浏览器访问：http://你的IP:5173
```

## 🌐 部署指南

### Vercel部署（推荐）
1. Fork这个仓库到您的GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 连接GitHub仓库
4. 自动部署，获得永久链接

### Netlify部署
1. 构建项目：`npm run build`
2. 将 `dist` 文件夹拖拽到 [netlify.com](https://netlify.com)

### GitHub Pages部署
1. 构建项目：`npm run build`
2. 将 `dist` 内容推送到 `gh-pages` 分支

## 📱 PWA安装

### iOS (Safari)
1. 打开应用链接
2. 点击分享按钮
3. 选择"添加到主屏幕"

### Android (Chrome)
1. 打开应用链接
2. 点击菜单按钮
3. 选择"安装应用"或"添加到主屏幕"

## 💾 数据结构

### 时间记录
```typescript
interface TimeRecord {
  id: string;
  startTime: string; // ISO string
  endTime: string;   // ISO string
  duration: number;  // 秒
  activity: string;
  note?: string;
  createdAt: string; // ISO string
}
```

### 用户设置
```typescript
interface UserSettings {
  customTags: string[];
  language: string;
  theme: 'light' | 'dark';
}
```

## 🎨 设计理念

- **移动优先**：专为手机屏幕设计
- **极简操作**：减少用户认知负担
- **语音友好**：充分利用手机语音输入
- **离线可用**：PWA技术保证离线体验

## 🔧 自定义配置

### 预设活动标签
在 `src/types/index.ts` 中修改 `DEFAULT_TAGS` 常量：
```typescript
export const DEFAULT_TAGS = [
  '工作', '学习', '娱乐', '休息', 
  '吃饭', '运动', '通勤', '睡觉',
  // 添加您的自定义标签
];
```

### 主题色彩
在 `tailwind.config.js` 中修改颜色配置：
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // 自定义主色调
      }
    }
  }
}
```

## 📊 使用建议

### 最佳实践
- 养成及时记录的习惯
- 使用简短明确的活动名称
- 定期查看统计数据，了解时间分配
- 适当添加备注，便于后续回顾

### 活动分类建议
- **工作**：具体项目或任务
- **学习**：读书、课程、技能练习
- **生活**：吃饭、购物、家务
- **娱乐**：游戏、电影、社交
- **健康**：运动、休息、医疗

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

### 开发规范
- 使用TypeScript
- 遵循ESLint规则
- 组件使用函数式编程
- 优先考虑移动端体验

## 📄 许可证

MIT License

## 🙏 致谢

感谢所有开源项目的贡献者！

---

**开始高效的时间记录吧！** 🎯

如果觉得有用，请给个 ⭐ Star！