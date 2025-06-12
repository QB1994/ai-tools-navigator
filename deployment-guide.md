# 部署指南 📦

本文档提供了将AI工具导航项目部署到各种平台的详细步骤。

## 🚀 快速部署

### GitHub Pages (免费)

GitHub Pages是部署静态网站的最简单方式。

#### 步骤1: Fork项目

1. 访问项目地址：`https://github.com/your-username/ai-tools-navigator`
2. 点击右上角的 "Fork" 按钮
3. 选择您的账户作为目标仓库

#### 步骤2: 启用GitHub Pages

1. 进入您fork的仓库
2. 点击 "Settings" 选项卡
3. 在左侧菜单中找到 "Pages"
4. 在 "Source" 下选择 "Deploy from a branch"
5. 选择 `main` 分支和 `/ (root)` 目录
6. 点击 "Save"

#### 步骤3: 访问网站

几分钟后，您的网站将在以下地址可用：
```
https://your-username.github.io/ai-tools-navigator
```

#### 自定义域名（可选）

1. 在仓库根目录创建 `CNAME` 文件
2. 在文件中添加您的域名：`your-domain.com`
3. 在域名DNS设置中添加CNAME记录：
   ```
   CNAME record: your-domain.com -> your-username.github.io
   ```

### Vercel (推荐)

Vercel提供优秀的性能和开发体验。

#### 步骤1: 准备代码

```bash
git clone https://github.com/your-username/ai-tools-navigator.git
cd ai-tools-navigator
```

#### 步骤2: 部署到Vercel

**方法1: 使用Vercel CLI**

1. 安装Vercel CLI：
```bash
npm i -g vercel
```

2. 登录并部署：
```bash
vercel login
vercel --prod
```

**方法2: 使用Vercel网站**

1. 访问 [vercel.com](https://vercel.com)
2. 登录您的GitHub账户
3. 点击 "New Project"
4. 导入您的GitHub仓库
5. 配置项目设置（通常使用默认设置）
6. 点击 "Deploy"

#### 步骤3: 配置文件（可选）

创建 `vercel.json` 文件进行高级配置：

```json
{
  "version": 2,
  "builds": [
    {
      "src": "**/*",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### Netlify

Netlify提供简单的拖拽部署和强大的功能。

#### 方法1: 拖拽部署

1. 将项目文件打包成ZIP
2. 访问 [netlify.com](https://netlify.com)
3. 将ZIP文件拖拽到部署区域
4. 等待部署完成

#### 方法2: Git集成

1. 登录Netlify
2. 点击 "New site from Git"
3. 选择GitHub并授权
4. 选择您的仓库
5. 配置构建设置：
   - Build command: (留空)
   - Publish directory: (留空或 `.`)
6. 点击 "Deploy site"

#### 配置文件

创建 `netlify.toml` 文件：

```toml
[build]
  publish = "."
  command = "echo 'No build required'"

[[headers]]
  for = "/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000"
    
[[headers]]
  for = "*.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
  conditions = {Role = ["admin"]}
```

## 🔧 高级部署选项

### 使用CDN加速

#### Cloudflare

1. 注册Cloudflare账户
2. 添加您的域名
3. 更新DNS服务器
4. 启用缓存和优化功能

#### AWS CloudFront

1. 创建S3存储桶
2. 上传网站文件
3. 配置CloudFront分发
4. 设置自定义域名

### 服务器部署

#### Apache服务器

1. 上传文件到网站根目录
2. 创建 `.htaccess` 文件：

```apache
# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Cache control
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
</IfModule>
```

#### Nginx服务器

配置nginx.conf：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/ai-tools-navigator;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/css application/javascript text/javascript application/json;
    
    # Cache control
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 📊 性能优化

### 图片优化

使用WebP格式的图片以获得更好的压缩率：

```html
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="Description">
</picture>
```

### 资源压缩

#### 使用Gzip/Brotli压缩

大多数现代服务器支持自动压缩。确保启用：

- HTML文件：70-80%压缩率
- CSS文件：60-70%压缩率
- JavaScript文件：50-60%压缩率

#### 最小化文件

生产环境建议压缩CSS和JavaScript：

```bash
# 压缩CSS
npx clean-css-cli -o style.min.css style.css

# 压缩JavaScript
npx terser app.js -o app.min.js
```

### 缓存策略

设置适当的缓存头：

```
Cache-Control: public, max-age=31536000  # 静态资源（1年）
Cache-Control: public, max-age=3600      # HTML文件（1小时）
```

## 🔒 安全配置

### 安全头设置

添加重要的安全头：

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

### HTTPS配置

所有现代部署平台都默认提供HTTPS：

- GitHub Pages：自动启用
- Vercel：自动启用
- Netlify：自动启用
- Cloudflare：免费SSL证书

## 📈 监控和分析

### Google Analytics

在HTML文件中添加：

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

### 性能监控

使用Web Vitals监控性能：

```javascript
import {getCLS, getFID, getFCP, getLCP, getTTFB} from 'web-vitals';

function sendToAnalytics(metric) {
  // 发送数据到分析服务
  console.log(metric);
}

getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

## 🛠️ 故障排除

### 常见问题

#### 1. 页面无法加载

- 检查文件路径是否正确
- 确认服务器配置正确
- 查看浏览器控制台错误

#### 2. 样式未生效

- 检查CSS文件路径
- 确认MIME类型设置正确
- 清除浏览器缓存

#### 3. JavaScript错误

- 检查语法错误
- 确认所有依赖文件已加载
- 查看控制台错误信息

### 调试工具

使用以下工具进行调试：

- Chrome DevTools
- Firefox Developer Tools
- Lighthouse性能分析
- WebPageTest速度测试

## 📝 部署检查清单

部署前请确认：

- [ ] 所有文件路径正确
- [ ] 图片资源已优化
- [ ] JavaScript无语法错误
- [ ] CSS样式正常显示
- [ ] 响应式设计正常
- [ ] 所有链接可正常访问
- [ ] 搜索功能正常
- [ ] 主题切换正常
- [ ] 移动端菜单正常
- [ ] 浏览器兼容性测试通过
- [ ] 性能测试达标
- [ ] SEO优化完成

## 🎯 最佳实践

1. **使用版本控制**：始终通过Git管理代码
2. **测试后部署**：在本地充分测试后再部署
3. **监控性能**：定期检查网站性能指标
4. **备份数据**：定期备份重要数据
5. **更新依赖**：保持依赖库的最新版本
6. **文档更新**：保持部署文档的时效性

---

如果您在部署过程中遇到问题，请在GitHub Issues中提问，我们会尽快帮助您解决。