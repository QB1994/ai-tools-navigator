// AI工具数据
const aiToolsData = {
  "categories": [
    {
      "id": "chat",
      "name": "AI聊天",
      "icon": "💬",
      "tools": [
        {
          "name": "ChatGPT",
          "description": "OpenAI开发的大型语言模型，支持多轮对话、文本生成、代码编写等功能",
          "url": "https://chat.openai.com",
          "tags": ["对话", "文本生成", "代码"]
        },
        {
          "name": "文心一言",
          "description": "百度推出的知识增强大语言模型，基于飞桨深度学习平台和百度搜索的知识图谱",
          "url": "https://yiyan.baidu.com",
          "tags": ["对话", "知识问答", "中文"]
        },
        {
          "name": "豆包",
          "description": "字节跳动推出的AI助手，支持多种对话场景和任务处理",
          "url": "https://www.doubao.com",
          "tags": ["对话", "助手", "多场景"]
        },
        {
          "name": "Kimi",
          "description": "月之暗面开发的长文本处理AI助手，支持超长上下文理解",
          "url": "https://kimi.moonshot.cn",
          "tags": ["长文本", "理解", "助手"]
        }
      ]
    },
    {
      "id": "image",
      "name": "AI图像",
      "icon": "🎨",
      "tools": [
        {
          "name": "Midjourney",
          "description": "强大的AI图像生成工具，以艺术性和创意性著称",
          "url": "https://www.midjourney.com",
          "tags": ["图像生成", "艺术", "创意"]
        },
        {
          "name": "Stable Diffusion",
          "description": "开源的AI图像生成模型，支持本地部署和自定义训练",
          "url": "https://stability.ai",
          "tags": ["开源", "图像生成", "可定制"]
        },
        {
          "name": "DALL-E",
          "description": "OpenAI的图像生成AI，支持从文本描述创建图像",
          "url": "https://openai.com/dall-e",
          "tags": ["文本到图像", "创意", "生成"]
        },
        {
          "name": "Adobe Firefly",
          "description": "Adobe推出的创意生成式AI，集成在Creative Cloud套件中",
          "url": "https://firefly.adobe.com",
          "tags": ["创意", "设计", "集成"]
        }
      ]
    },
    {
      "id": "writing",
      "name": "AI写作",
      "icon": "✍️",
      "tools": [
        {
          "name": "Grammarly",
          "description": "智能语法和写作助手，提供语法检查、风格建议和语调调整",
          "url": "https://www.grammarly.com",
          "tags": ["语法检查", "写作助手", "英文"]
        },
        {
          "name": "科大讯飞星火",
          "description": "科大讯飞推出的AI写作助手，支持多种文体和风格的写作",
          "url": "https://xinghuo.xfyun.cn",
          "tags": ["中文写作", "多文体", "智能"]
        },
        {
          "name": "秘塔写作猫",
          "description": "AI写作工具，支持文案创作、文本润色和风格转换",
          "url": "https://xiezuocat.com",
          "tags": ["文案", "润色", "风格转换"]
        },
        {
          "name": "Jasper",
          "description": "面向企业的AI内容创作平台，支持多种营销文案生成",
          "url": "https://www.jasper.ai",
          "tags": ["企业", "营销", "内容创作"]
        }
      ]
    },
    {
      "id": "office",
      "name": "AI办公",
      "icon": "📊",
      "tools": [
        {
          "name": "WPS AI",
          "description": "WPS办公套件的AI功能，支持文档写作、表格分析和演示制作",
          "url": "https://ai.wps.cn",
          "tags": ["办公", "文档", "表格"]
        },
        {
          "name": "Gamma",
          "description": "AI驱动的演示文稿制作工具，快速生成专业的PPT",
          "url": "https://gamma.app",
          "tags": ["演示", "PPT", "专业"]
        },
        {
          "name": "通义听悟",
          "description": "阿里云推出的AI音频转写和分析工具，支持会议记录和音频分析",
          "url": "https://tingwu.aliyun.com",
          "tags": ["音频转写", "会议", "分析"]
        },
        {
          "name": "Notion AI",
          "description": "集成在Notion中的AI助手，支持内容生成和知识管理",
          "url": "https://www.notion.so/ai",
          "tags": ["知识管理", "内容生成", "协作"]
        }
      ]
    },
    {
      "id": "video",
      "name": "AI视频",
      "icon": "🎬",
      "tools": [
        {
          "name": "剪映",
          "description": "字节跳动推出的视频编辑工具，集成多种AI功能",
          "url": "https://www.capcut.com",
          "tags": ["视频编辑", "剪辑", "智能"]
        },
        {
          "name": "Runway",
          "description": "专业的AI视频生成和编辑平台，支持多种创意功能",
          "url": "https://runwayml.com",
          "tags": ["视频生成", "专业", "创意"]
        },
        {
          "name": "Pika",
          "description": "AI视频生成工具，从文本或图片生成短视频",
          "url": "https://pika.art",
          "tags": ["视频生成", "文本到视频", "短视频"]
        },
        {
          "name": "Sora",
          "description": "OpenAI的视频生成模型，能够创建逼真的视频内容",
          "url": "https://openai.com/sora",
          "tags": ["高质量", "逼真", "长视频"]
        }
      ]
    },
    {
      "id": "coding",
      "name": "AI编程",
      "icon": "💻",
      "tools": [
        {
          "name": "GitHub Copilot",
          "description": "GitHub和OpenAI合作开发的AI编程助手，支持多种编程语言",
          "url": "https://github.com/features/copilot",
          "tags": ["编程助手", "代码生成", "多语言"]
        },
        {
          "name": "Cursor",
          "description": "AI驱动的代码编辑器，专注于提高编程效率",
          "url": "https://cursor.sh",
          "tags": ["编辑器", "效率", "智能"]
        },
        {
          "name": "Codeium",
          "description": "免费的AI编程助手，支持多种IDE和编程语言",
          "url": "https://codeium.com",
          "tags": ["免费", "IDE", "助手"]
        },
        {
          "name": "Tabnine",
          "description": "基于AI的代码补全工具，提高开发者编程效率",
          "url": "https://www.tabnine.com",
          "tags": ["代码补全", "效率", "智能提示"]
        }
      ]
    },
    {
      "id": "search",
      "name": "AI搜索",
      "icon": "🔍",
      "tools": [
        {
          "name": "Perplexity",
          "description": "AI驱动的搜索引擎，提供准确和实时的答案",
          "url": "https://www.perplexity.ai",
          "tags": ["搜索", "实时", "准确"]
        },
        {
          "name": "Phind",
          "description": "专注于开发者的AI搜索引擎，提供技术问题的准确答案",
          "url": "https://www.phind.com",
          "tags": ["开发者", "技术", "编程"]
        },
        {
          "name": "You.com",
          "description": "结合AI和传统搜索的智能搜索平台",
          "url": "https://you.com",
          "tags": ["智能搜索", "综合", "AI驱动"]
        },
        {
          "name": "秘塔搜索",
          "description": "无广告的AI搜索引擎，专注于提供高质量搜索结果",
          "url": "https://metaso.cn",
          "tags": ["无广告", "高质量", "中文"]
        }
      ]
    },
    {
      "id": "tools",
      "name": "AI工具合集",
      "icon": "🛠️",
      "tools": [
        {
          "name": "AI工具集",
          "description": "收录各类AI工具的综合性导航平台",
          "url": "https://ai-bot.cn",
          "tags": ["导航", "综合", "工具集"]
        },
        {
          "name": "Future Tools",
          "description": "国外知名的AI工具收录和评测平台",
          "url": "https://www.futuretools.io",
          "tags": ["国外", "评测", "收录"]
        },
        {
          "name": "AI导航",
          "description": "专业的AI工具导航和推荐平台",
          "url": "https://www.ainav.cn",
          "tags": ["导航", "推荐", "专业"]
        },
        {
          "name": "ToolAI",
          "description": "AI工具发现和比较平台，帮助用户找到合适的AI工具",
          "url": "https://www.toolai.io",
          "tags": ["发现", "比较", "选择"]
        }
      ]
    }
  ]
};

// 全局变量
let currentCategory = 'all';
let currentTags = [];
let searchQuery = '';
let allTools = [];
let allTags = [];

// DOM元素
const searchInput = document.getElementById('searchInput');
const toolsGrid = document.getElementById('toolsGrid');
const noResults = document.getElementById('noResults');
const totalToolsEl = document.getElementById('totalTools');
const currentToolsEl = document.getElementById('currentTools');
const themeToggle = document.getElementById('themeToggle');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const tagFilters = document.getElementById('tagFilters');

// 初始化应用
function initApp() {
    // 处理数据
    processData();
    
    // 渲染分类按钮
    renderCategoryButtons();
    
    // 渲染标签筛选
    renderTagFilters();
    
    // 初始渲染工具
    renderTools();
    
    // 绑定事件
    bindEvents();
    
    // 初始化主题
    initTheme();
    
    // 更新统计
    updateStats();
}

// 处理数据
function processData() {
    allTools = [];
    const tagSet = new Set();
    
    aiToolsData.categories.forEach(category => {
        category.tools.forEach(tool => {
            const toolWithCategory = {
                ...tool,
                category: category.id,
                categoryName: category.name,
                categoryIcon: category.icon
            };
            allTools.push(toolWithCategory);
            
            // 收集所有标签
            tool.tags.forEach(tag => tagSet.add(tag));
        });
    });
    
    allTags = Array.from(tagSet).sort();
}

// 渲染分类按钮
function renderCategoryButtons() {
    const categoryFilters = document.querySelector('.category-filters');
    
    // 保留"全部"按钮
    const allButton = categoryFilters.querySelector('[data-category="all"]');
    
    // 添加各分类按钮
    aiToolsData.categories.forEach(category => {
        const toolCount = category.tools.length;
        const button = document.createElement('button');
        button.className = 'category-btn';
        button.dataset.category = category.id;
        button.innerHTML = `
            <span class="category-icon">${category.icon}</span>
            <span class="category-name">${category.name}</span>
            <span class="category-count">${toolCount}</span>
        `;
        
        button.addEventListener('click', () => filterByCategory(category.id));
        categoryFilters.appendChild(button);
    });
}

// 渲染标签筛选
function renderTagFilters() {
    tagFilters.innerHTML = '';
    
    allTags.forEach(tag => {
        const button = document.createElement('button');
        button.className = 'tag-btn';
        button.dataset.tag = tag;
        button.textContent = tag;
        
        button.addEventListener('click', () => toggleTag(tag));
        tagFilters.appendChild(button);
    });
}

// 筛选工具
function filterTools() {
    let filteredTools = [...allTools];
    
    // 按分类筛选
    if (currentCategory !== 'all') {
        filteredTools = filteredTools.filter(tool => tool.category === currentCategory);
    }
    
    // 按标签筛选
    if (currentTags.length > 0) {
        filteredTools = filteredTools.filter(tool => 
            currentTags.some(tag => tool.tags.includes(tag))
        );
    }
    
    // 按搜索词筛选
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredTools = filteredTools.filter(tool => 
            tool.name.toLowerCase().includes(query) ||
            tool.description.toLowerCase().includes(query) ||
            tool.categoryName.toLowerCase().includes(query) ||
            tool.tags.some(tag => tag.toLowerCase().includes(query))
        );
    }
    
    return filteredTools;
}

// 渲染工具卡片
function renderTools() {
    const filteredTools = filterTools();
    
    if (filteredTools.length === 0) {
        toolsGrid.style.display = 'none';
        noResults.style.display = 'block';
    } else {
        toolsGrid.style.display = 'grid';
        noResults.style.display = 'none';
        
        toolsGrid.innerHTML = filteredTools.map(tool => createToolCard(tool)).join('');
        
        // 绑定卡片点击事件
        toolsGrid.querySelectorAll('.tool-card').forEach((card, index) => {
            card.addEventListener('click', () => {
                window.open(filteredTools[index].url, '_blank');
            });
            
            // 键盘支持
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    window.open(filteredTools[index].url, '_blank');
                }
            });
        });
    }
    
    updateStats(filteredTools.length);
}

// 创建工具卡片HTML
function createToolCard(tool) {
    const highlightedName = highlightText(tool.name, searchQuery);
    const highlightedDescription = highlightText(tool.description, searchQuery);
    
    return `
        <div class="tool-card" tabindex="0" role="button" aria-label="访问 ${tool.name}">
            <div class="tool-header">
                <div class="tool-icon">${tool.categoryIcon}</div>
                <div class="tool-info">
                    <h3 class="tool-name">${highlightedName}</h3>
                    <span class="tool-category">${tool.categoryName}</span>
                </div>
            </div>
            <p class="tool-description">${highlightedDescription}</p>
            <div class="tool-tags">
                ${tool.tags.map(tag => `<span class="tool-tag">${highlightText(tag, searchQuery)}</span>`).join('')}
            </div>
        </div>
    `;
}

// 高亮搜索文本
function highlightText(text, query) {
    if (!query) return text;
    
    const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

// 转义正则表达式特殊字符
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 按分类筛选
function filterByCategory(categoryId) {
    currentCategory = categoryId;
    
    // 更新分类按钮状态
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === categoryId);
    });
    
    renderTools();
}

// 切换标签筛选
function toggleTag(tag) {
    const index = currentTags.indexOf(tag);
    if (index > -1) {
        currentTags.splice(index, 1);
    } else {
        currentTags.push(tag);
    }
    
    // 更新标签按钮状态
    document.querySelectorAll('.tag-btn').forEach(btn => {
        btn.classList.toggle('active', currentTags.includes(btn.dataset.tag));
    });
    
    renderTools();
}

// 搜索功能
function handleSearch(query) {
    searchQuery = query.trim();
    renderTools();
}

// 清除所有筛选
function clearAllFilters() {
    currentCategory = 'all';
    currentTags = [];
    searchQuery = '';
    
    // 重置UI状态
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === 'all');
    });
    
    document.querySelectorAll('.tag-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    searchInput.value = '';
    
    renderTools();
}

// 更新统计信息
function updateStats(currentCount = allTools.length) {
    if (currentToolsEl) {
        currentToolsEl.textContent = currentCount;
    }
}

// 主题切换
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-color-scheme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-color-scheme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// 初始化主题
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    document.documentElement.setAttribute('data-color-scheme', theme);
}

// 切换移动端侧边栏
function toggleMobileSidebar() {
    sidebar.classList.toggle('open');
    sidebarOverlay.classList.toggle('open');
    
    // 处理焦点管理
    if (sidebar.classList.contains('open')) {
        sidebar.querySelector('.category-btn').focus();
    }
}

// 绑定事件
function bindEvents() {
    // 搜索输入
    searchInput.addEventListener('input', (e) => {
        handleSearch(e.target.value);
    });
    
    // 键盘快捷键 Ctrl+K
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
        
        // ESC 键清除搜索
        if (e.key === 'Escape') {
            if (document.activeElement === searchInput) {
                searchInput.blur();
            } else if (sidebar.classList.contains('open')) {
                toggleMobileSidebar();
            }
        }
    });
    
    // 主题切换
    themeToggle.addEventListener('click', toggleTheme);
    
    // 移动端菜单切换
    mobileMenuToggle.addEventListener('click', toggleMobileSidebar);
    
    // 侧边栏遮罩层点击
    sidebarOverlay.addEventListener('click', toggleMobileSidebar);
    
    // 监听系统主题变化
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const theme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-color-scheme', theme);
        }
    });
    
    // 窗口大小变化时关闭移动端侧边栏
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            sidebar.classList.remove('open');
            sidebarOverlay.classList.remove('open');
        }
    });
}

// 全局函数，供HTML调用
window.clearAllFilters = clearAllFilters;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initApp);

// 导出供测试使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initApp,
        filterTools,
        highlightText,
        aiToolsData
    };
}