# GitHub同步操作指南 📋

## 🎯 您需要做什么

这是一个完整的步骤清单，帮助您将AI工具导航项目同步到GitHub。

## 📋 准备工作

### 1. 准备GitHub账户
- 确保您有GitHub账户
- 如果没有，请访问 [github.com](https://github.com) 注册

### 2. 安装Git工具
**Windows用户:**
- 下载安装：[Git for Windows](https://git-scm.com/download/win)

**Mac用户:**
```bash
# 使用Homebrew安装
brew install git

# 或者从官网下载安装包
```

**Linux用户:**
```bash
# Ubuntu/Debian
sudo apt-get install git

# CentOS/RHEL
sudo yum install git
```

## 🚀 具体操作步骤

### 步骤1: 创建项目文件夹

在您的电脑上创建项目文件夹：

```bash
# 创建项目文件夹
mkdir ai-tools-navigator
cd ai-tools-navigator
```

### 步骤2: 创建项目文件

您需要创建以下文件，我已经为您准备好了内容：

1. **index.html** - 主页面文件
2. **style.css** - 样式文件  
3. **app.js** - JavaScript逻辑文件
4. **ai_tools_data.json** - AI工具数据文件
5. **README.md** - 项目说明文档
6. **CONTRIBUTING.md** - 贡献指南
7. **LICENSE** - 许可证文件
8. **.gitignore** - Git忽略文件
9. **deployment-guide.md** - 部署指南

### 步骤3: 复制文件内容

#### 3.1 创建 index.html
```bash
# 创建并编辑index.html
nano index.html
```
然后复制我之前提供的HTML内容到文件中。

#### 3.2 创建 style.css
```bash
# 创建并编辑style.css
nano style.css
```
复制我提供的CSS内容。

#### 3.3 创建 app.js
```bash
# 创建并编辑app.js
nano app.js
```
复制我提供的JavaScript内容。

#### 3.4 创建其他文件
按照同样的方式创建其他文件。

### 步骤4: 初始化Git仓库

```bash
# 初始化Git仓库
git init

# 配置Git用户信息（首次使用）
git config --global user.name "您的姓名"
git config --global user.email "您的邮箱"
```

### 步骤5: 在GitHub上创建仓库

1. 登录GitHub
2. 点击右上角的 "+" 按钮
3. 选择 "New repository"
4. 填写仓库信息：
   - Repository name: `ai-tools-navigator`
   - Description: `现代化的AI工具导航网站`
   - 选择 "Public"（公开仓库）
   - 不要勾选任何初始化选项
5. 点击 "Create repository"

### 步骤6: 将本地代码上传到GitHub

```bash
# 添加所有文件到Git
git add .

# 提交代码
git commit -m "🎉 初始提交：AI工具导航网站"

# 添加远程仓库地址
git remote add origin https://github.com/您的用户名/ai-tools-navigator.git

# 推送代码到GitHub
git push -u origin main
```

## 📁 完整的文件清单

确保您的项目包含以下文件：

```
ai-tools-navigator/
├── index.html                 ✅ 主页面
├── style.css                  ✅ 样式文件
├── app.js                     ✅ JavaScript文件
├── ai_tools_data.json         ✅ 数据文件
├── README.md                  ✅ 项目说明
├── CONTRIBUTING.md            ✅ 贡献指南
├── LICENSE                    ✅ 许可证
├── .gitignore                 ✅ Git忽略文件
└── deployment-guide.md        ✅ 部署指南
```

## 🔧 文件内容检查清单

### index.html 检查点：
- [ ] 包含完整的HTML结构
- [ ] 正确引用了style.css和app.js
- [ ] 包含搜索框和主题切换功能
- [ ] 响应式导航菜单

### style.css 检查点：
- [ ] 包含CSS变量定义
- [ ] 亮色和暗色主题样式
- [ ] 响应式设计媒体查询
- [ ] 现代化的卡片设计

### app.js 检查点：
- [ ] 包含完整的JavaScript类
- [ ] 搜索和筛选功能
- [ ] 主题切换逻辑
- [ ] 数据加载和渲染

### ai_tools_data.json 检查点：
- [ ] 包含8个分类
- [ ] 每个分类有4个工具
- [ ] 正确的JSON格式

## 🚀 启用GitHub Pages

上传完成后，启用GitHub Pages：

1. 进入您的GitHub仓库
2. 点击 "Settings" 选项卡
3. 在左侧菜单找到 "Pages"
4. 在 "Source" 下选择 "Deploy from a branch"
5. 选择 `main` 分支
6. 点击 "Save"

几分钟后，您的网站将在以下地址可用：
```
https://您的用户名.github.io/ai-tools-navigator
```

## 🔍 验证部署

访问您的网站并检查：

- [ ] 页面正常加载
- [ ] 搜索功能正常
- [ ] 分类筛选正常
- [ ] 主题切换正常
- [ ] 移动端适配正常
- [ ] 所有工具链接可用

## 📝 可选的改进

### 1. 自定义域名

如果您有自己的域名：

1. 在仓库根目录创建 `CNAME` 文件
2. 文件内容写入您的域名：`yourdomain.com`
3. 在域名DNS设置中添加CNAME记录

### 2. 添加Google Analytics

在 `index.html` 的 `<head>` 标签中添加：

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=您的GA ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '您的GA ID');
</script>
```

### 3. 添加网站图标

将favicon.ico文件放在根目录，并在HTML中添加：

```html
<link rel="icon" href="/favicon.ico" type="image/x-icon">
```

## 🆘 常见问题解决

### 问题1: Git推送失败
```bash
# 如果推送失败，可能需要设置认证
git config --global credential.helper store
```

### 问题2: 页面404错误
- 检查文件名是否为 `index.html`
- 确认GitHub Pages已正确配置
- 等待几分钟让部署生效

### 问题3: CSS样式不生效
- 检查文件路径是否正确
- 确认CSS文件格式正确
- 清除浏览器缓存重试

### 问题4: JavaScript功能不正常
- 打开浏览器开发者工具查看错误
- 检查JSON数据文件格式
- 确认所有文件都已上传

## 📞 获取帮助

如果遇到问题：

1. **查看GitHub帮助文档**：[docs.github.com](https://docs.github.com)
2. **搜索相关问题**：在Google或Stack Overflow搜索
3. **联系我**：在项目Issues中提问

## 🎉 完成后的检查

当您完成所有步骤后：

- [ ] GitHub仓库已创建
- [ ] 所有文件已上传
- [ ] GitHub Pages已启用
- [ ] 网站可正常访问
- [ ] 所有功能正常工作
- [ ] README文件已更新用户名
- [ ] 项目信息已个性化

恭喜！您已经成功将AI工具导航项目同步到GitHub并部署上线了！

## 🔄 后续维护

### 更新内容
```bash
# 修改文件后重新提交
git add .
git commit -m "更新描述"
git push
```

### 添加新工具
1. 编辑 `ai_tools_data.json`
2. 按照现有格式添加新工具
3. 提交并推送更改

### 备份项目
定期下载项目副本或克隆到其他位置作为备份。

---

按照这个指南，您就能轻松地将项目同步到GitHub了！如果有任何问题，随时联系我。