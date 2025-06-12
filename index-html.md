# index.html

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI工具导航 - 精选优质AI工具</title>
    <meta name="description" content="收录最新最全的AI工具，包括AI聊天、AI图像、AI写作、AI办公等多个分类">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="app">
        <!-- 顶部导航栏 -->
        <header class="header">
            <div class="container">
                <div class="header-content">
                    <h1 class="logo">🤖 AI工具导航</h1>
                    <div class="header-actions">
                        <div class="search-container">
                            <input type="text" id="searchInput" placeholder="搜索AI工具..." class="search-input">
                            <span class="search-icon">🔍</span>
                        </div>
                        <button id="themeToggle" class="theme-toggle" title="切换主题">
                            <span class="theme-icon">🌙</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>

        <div class="main-content">
            <!-- 侧边栏 -->
            <aside class="sidebar" id="sidebar">
                <div class="sidebar-content">
                    <div class="category-filter">
                        <h3>分类筛选</h3>
                        <div id="categoryList" class="category-list">
                            <!-- 分类列表将通过JavaScript动态生成 -->
                        </div>
                    </div>
                    <div class="tag-filter">
                        <h3>标签筛选</h3>
                        <div id="tagList" class="tag-list">
                            <!-- 标签列表将通过JavaScript动态生成 -->
                        </div>
                    </div>
                </div>
                <div class="sidebar-footer">
                    <p>开源项目</p>
                    <a href="https://github.com/your-username/ai-tools-navigator" target="_blank" class="github-link">
                        ⭐ GitHub
                    </a>
                </div>
            </aside>

            <!-- 主内容区域 -->
            <main class="content" id="content">
                <div class="container">
                    <!-- 统计信息 -->
                    <div class="stats" id="stats">
                        <div class="stat-item">
                            <span class="stat-number" id="totalTools">0</span>
                            <span class="stat-label">AI工具</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number" id="totalCategories">0</span>
                            <span class="stat-label">分类</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number" id="filteredTools">0</span>
                            <span class="stat-label">当前显示</span>
                        </div>
                    </div>

                    <!-- 工具网格 -->
                    <div class="tools-grid" id="toolsGrid">
                        <!-- 工具卡片将通过JavaScript动态生成 -->
                    </div>

                    <!-- 无结果提示 -->
                    <div class="no-results" id="noResults" style="display: none;">
                        <div class="no-results-content">
                            <div class="no-results-icon">🔍</div>
                            <h3>未找到相关工具</h3>
                            <p>尝试调整搜索关键词或筛选条件</p>
                        </div>
                    </div>

                    <!-- 加载状态 -->
                    <div class="loading" id="loading">
                        <div class="loading-spinner"></div>
                        <p>加载中...</p>
                    </div>
                </div>
            </main>
        </div>

        <!-- 移动端菜单按钮 -->
        <button class="mobile-menu-toggle" id="mobileMenuToggle">
            <span></span>
            <span></span>
            <span></span>
        </button>

        <!-- 移动端侧边栏覆盖层 -->
        <div class="sidebar-overlay" id="sidebarOverlay"></div>
    </div>

    <script src="app.js"></script>
</body>
</html>
```