# app.js

```javascript
// 应用程序主类
class AIToolsNavigator {
    constructor() {
        this.data = null;
        this.allTools = [];
        this.filteredTools = [];
        this.currentCategory = 'all';
        this.currentTags = new Set();
        this.searchQuery = '';
        
        this.init();
    }

    // 初始化应用
    async init() {
        try {
            await this.loadData();
            this.setupEventListeners();
            this.initializeTheme();
            this.renderCategories();
            this.renderTags();
            this.renderTools();
            this.updateStats();
            this.hideLoading();
        } catch (error) {
            console.error('初始化失败:', error);
            this.showError('加载数据失败，请刷新页面重试');
        }
    }

    // 加载数据
    async loadData() {
        try {
            const response = await fetch('ai_tools_data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.data = await response.json();
            
            // 展平所有工具数据
            this.allTools = [];
            this.data.categories.forEach(category => {
                category.tools.forEach(tool => {
                    this.allTools.push({
                        ...tool,
                        category: category.name,
                        categoryId: category.id,
                        categoryIcon: category.icon
                    });
                });
            });
            
            this.filteredTools = [...this.allTools];
            
        } catch (error) {
            console.error('数据加载失败:', error);
            throw error;
        }
    }

    // 设置事件监听器
    setupEventListeners() {
        // 搜索功能
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase().trim();
            this.filterTools();
        });

        // 主题切换
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });

        // 移动端菜单
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const sidebarOverlay = document.getElementById('sidebarOverlay');
        const sidebar = document.getElementById('sidebar');

        mobileMenuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
            sidebarOverlay.classList.toggle('active');
        });

        sidebarOverlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            sidebarOverlay.classList.remove('active');
        });

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K 聚焦搜索框
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                searchInput.focus();
            }
            
            // ESC 清空搜索或关闭移动端菜单
            if (e.key === 'Escape') {
                if (sidebar.classList.contains('open')) {
                    sidebar.classList.remove('open');
                    sidebarOverlay.classList.remove('active');
                } else if (searchInput.value) {
                    searchInput.value = '';
                    this.searchQuery = '';
                    this.filterTools();
                }
            }
        });

        // 窗口大小变化
        window.addEventListener('resize', this.debounce(() => {
            // 在大屏幕时关闭移动端菜单
            if (window.innerWidth > 768) {
                sidebar.classList.remove('open');
                sidebarOverlay.classList.remove('active');
            }
        }, 250));
    }

    // 初始化主题
    initializeTheme() {
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
        this.setTheme(theme);

        // 监听系统主题变化
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

    // 设置主题
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const themeIcon = document.querySelector('.theme-icon');
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        localStorage.setItem('theme', theme);
    }

    // 切换主题
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    // 渲染分类列表
    renderCategories() {
        const categoryList = document.getElementById('categoryList');
        
        // 添加"全部"选项
        const allCategory = this.createCategoryItem({
            id: 'all',
            name: '全部工具',
            icon: '🌟',
            count: this.allTools.length
        });
        categoryList.appendChild(allCategory);

        // 添加各个分类
        this.data.categories.forEach(category => {
            const categoryItem = this.createCategoryItem({
                id: category.id,
                name: category.name,
                icon: category.icon,
                count: category.tools.length
            });
            categoryList.appendChild(categoryItem);
        });
    }

    // 创建分类项元素
    createCategoryItem(category) {
        const item = document.createElement('div');
        item.className = 'category-item';
        item.dataset.category = category.id;
        
        if (category.id === this.currentCategory) {
            item.classList.add('active');
        }

        item.innerHTML = `
            <span class="category-icon">${category.icon}</span>
            <span class="category-name">${category.name}</span>
            <span class="category-count">${category.count}</span>
        `;

        item.addEventListener('click', () => {
            this.selectCategory(category.id);
        });

        return item;
    }

    // 选择分类
    selectCategory(categoryId) {
        this.currentCategory = categoryId;
        
        // 更新UI
        document.querySelectorAll('.category-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-category="${categoryId}"]`).classList.add('active');

        this.filterTools();
    }

    // 渲染标签列表
    renderTags() {
        const tagList = document.getElementById('tagList');
        const allTags = new Set();

        // 收集所有标签
        this.allTools.forEach(tool => {
            tool.tags.forEach(tag => allTags.add(tag));
        });

        // 按字母顺序排序
        const sortedTags = Array.from(allTags).sort();

        sortedTags.forEach(tag => {
            const tagItem = this.createTagItem(tag);
            tagList.appendChild(tagItem);
        });
    }

    // 创建标签项元素
    createTagItem(tag) {
        const item = document.createElement('span');
        item.className = 'tag-item';
        item.textContent = tag;
        item.dataset.tag = tag;

        item.addEventListener('click', () => {
            this.toggleTag(tag);
        });

        return item;
    }

    // 切换标签选择状态
    toggleTag(tag) {
        const tagElement = document.querySelector(`[data-tag="${tag}"]`);
        
        if (this.currentTags.has(tag)) {
            this.currentTags.delete(tag);
            tagElement.classList.remove('active');
        } else {
            this.currentTags.add(tag);
            tagElement.classList.add('active');
        }

        this.filterTools();
    }

    // 过滤工具
    filterTools() {
        this.filteredTools = this.allTools.filter(tool => {
            // 分类过滤
            const categoryMatch = this.currentCategory === 'all' || tool.categoryId === this.currentCategory;
            
            // 标签过滤
            const tagMatch = this.currentTags.size === 0 || 
                Array.from(this.currentTags).some(tag => tool.tags.includes(tag));
            
            // 搜索过滤
            const searchMatch = !this.searchQuery || 
                tool.name.toLowerCase().includes(this.searchQuery) ||
                tool.description.toLowerCase().includes(this.searchQuery) ||
                tool.tags.some(tag => tag.toLowerCase().includes(this.searchQuery));

            return categoryMatch && tagMatch && searchMatch;
        });

        this.renderTools();
        this.updateStats();
    }

    // 渲染工具列表
    renderTools() {
        const toolsGrid = document.getElementById('toolsGrid');
        const noResults = document.getElementById('noResults');

        if (this.filteredTools.length === 0) {
            toolsGrid.style.display = 'none';
            noResults.style.display = 'block';
            return;
        }

        toolsGrid.style.display = 'grid';
        noResults.style.display = 'none';
        toolsGrid.innerHTML = '';

        this.filteredTools.forEach(tool => {
            const toolCard = this.createToolCard(tool);
            toolsGrid.appendChild(toolCard);
        });
    }

    // 创建工具卡片
    createToolCard(tool) {
        const card = document.createElement('div');
        card.className = 'tool-card';

        const tagsHtml = tool.tags.map(tag => 
            `<span class="tool-tag">${tag}</span>`
        ).join('');

        card.innerHTML = `
            <div class="tool-header">
                <div class="tool-icon">${tool.categoryIcon}</div>
                <div class="tool-info">
                    <h3 class="tool-name">${this.highlightSearchTerm(tool.name)}</h3>
                    <span class="tool-category">${tool.category}</span>
                </div>
            </div>
            <p class="tool-description">${this.highlightSearchTerm(tool.description)}</p>
            <div class="tool-tags">${tagsHtml}</div>
            <a href="${tool.url}" target="_blank" rel="noopener noreferrer" class="tool-link">
                访问工具 →
            </a>
        `;

        // 添加点击事件
        card.addEventListener('click', (e) => {
            // 如果点击的不是链接，则打开工具链接
            if (!e.target.classList.contains('tool-link')) {
                window.open(tool.url, '_blank', 'noopener,noreferrer');
            }
        });

        return card;
    }

    // 高亮搜索词
    highlightSearchTerm(text) {
        if (!this.searchQuery) return text;
        
        const regex = new RegExp(`(${this.escapeRegExp(this.searchQuery)})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    }

    // 转义正则表达式特殊字符
    escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // 更新统计信息
    updateStats() {
        document.getElementById('totalTools').textContent = this.allTools.length;
        document.getElementById('totalCategories').textContent = this.data.categories.length;
        document.getElementById('filteredTools').textContent = this.filteredTools.length;
    }

    // 隐藏加载状态
    hideLoading() {
        const loading = document.getElementById('loading');
        loading.style.display = 'none';
    }

    // 显示错误信息
    showError(message) {
        const loading = document.getElementById('loading');
        loading.innerHTML = `
            <div class="error-content">
                <div class="error-icon">❌</div>
                <h3>加载失败</h3>
                <p>${message}</p>
                <button onclick="location.reload()" class="retry-button">重试</button>
            </div>
        `;
    }

    // 防抖函数
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// 添加必要的CSS样式
const additionalStyles = `
    <style>
        mark {
            background-color: rgba(255, 235, 59, 0.5);
            padding: 0.1em 0.2em;
            border-radius: 0.2em;
        }
        
        [data-theme="dark"] mark {
            background-color: rgba(255, 193, 7, 0.3);
        }
        
        .error-content {
            text-align: center;
            padding: 2rem;
        }
        
        .error-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .retry-button {
            background-color: var(--accent-color);
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 0.5rem;
            cursor: pointer;
            font-size: 0.875rem;
            margin-top: 1rem;
            transition: var(--transition);
        }
        
        .retry-button:hover {
            background-color: var(--accent-hover);
        }
        
        .tool-card {
            position: relative;
            overflow: hidden;
        }
        
        .tool-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--accent-color), var(--success-color));
            transform: scaleX(0);
            transition: transform 0.3s ease;
        }
        
        .tool-card:hover::before {
            transform: scaleX(1);
        }
        
        @media (max-width: 768px) {
            .mobile-menu-toggle.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .mobile-menu-toggle.active span:nth-child(2) {
                opacity: 0;
            }
            
            .mobile-menu-toggle.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
        
        .sidebar-content {
            max-height: calc(100vh - 120px);
            overflow-y: auto;
        }
        
        .sidebar-content::-webkit-scrollbar {
            width: 6px;
        }
        
        .sidebar-content::-webkit-scrollbar-track {
            background: var(--bg-secondary);
        }
        
        .sidebar-content::-webkit-scrollbar-thumb {
            background: var(--border-color);
            border-radius: 3px;
        }
        
        .sidebar-content::-webkit-scrollbar-thumb:hover {
            background: var(--border-hover);
        }
    </style>
`;

// 将额外样式添加到页面
document.head.insertAdjacentHTML('beforeend', additionalStyles);

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.aiToolsApp = new AIToolsNavigator();
});

// 导出用于模块化使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIToolsNavigator;
}
```