// 模拟新闻数据
const generateMockNewsData = () => {
    const countries = [
        { code: 'kz', name: '哈萨克斯坦', flag: '🇰🇿' },
        { code: 'uz', name: '乌兹别克斯坦', flag: '🇺🇿' },
        { code: 'ru', name: '俄罗斯', flag: '🇷🇺' },
        { code: 'by', name: '白俄罗斯', flag: '🇧🇾' }
    ];
    
    const sources = [
        { name: 'kt.kz', country: 'kz', url: 'https://kt.kz' },
        { name: 'SMI24.kt', country: 'kz', url: 'https://SMI24.kt' },
        { name: 'Tengrinews.kz', country: 'kz', url: 'https://Tengrinews.kz' },
        { name: 'Podrobnosant.uz', country: 'uz', url: 'https://Podrobnosant.uz' },
        { name: 'Kun.uz', country: 'uz', url: 'https://Kun.uz' },
        { name: 'Kommersant.ru', country: 'ru', url: 'https://Kommersant.ru' },
        { name: '1Prime.ru', country: 'ru', url: 'https://1Prime.ru' },
        { name: 'RBC.ru', country: 'ru', url: 'https://RBC.ru' },
        { name: 'InfoTrans.by', country: 'by', url: 'https://InfoTrans.by' }
    ];
    
    const kazakhstanNewsTitles = [
        '哈萨克斯坦总统签署新经济改革法案',
        '阿斯塔纳举办国际能源论坛，多国代表参加',
        '哈萨克斯坦与中国签署新的贸易协定',
        '哈萨克斯坦央行调整基准利率应对通胀',
        '阿拉木图启动新的城市交通系统',
        '哈萨克斯坦农业部门实现数字化转型',
        '哈萨克斯坦加入国际空间站合作项目',
        '哈萨克斯坦推出新的教育改革计划',
        '哈萨克斯坦与欧盟加强能源合作',
        '哈萨克斯坦旅游业创历史新高'
    ];
    
    const uzbekistanNewsTitles = [
        '乌兹别克斯坦总统访问中国，深化双边合作',
        '塔什干举办国际投资论坛，吸引外资',
        '乌兹别克斯坦启动新的可再生能源项目',
        '乌兹别克斯坦与韩国签署科技合作协议',
        '撒马尔罕成为世界旅游组织年度会议举办地',
        '乌兹别克斯坦推出新的数字经济倡议',
        '乌兹别克斯坦农业出口创历史新高',
        '乌兹别克斯坦加入欧亚经济联盟谈判启动',
        '乌兹别克斯坦推出新的医疗改革计划',
        '乌兹别克斯坦与阿联酋签署能源合作协议'
    ];
    
    const russiaNewsTitles = [
        '俄罗斯总统发表年度国情咨文',
        '莫斯科举办国际经济论坛，讨论全球挑战',
        '俄罗斯与印度签署新的国防合作协议',
        '俄罗斯央行调整货币政策应对经济挑战',
        '圣彼得堡国际经济论坛吸引创纪录参与者',
        '俄罗斯推出新的科技发展计划',
        '俄罗斯能源部门实现重大技术突破',
        '俄罗斯与中国加强航天领域合作',
        '俄罗斯推出新的农业支持政策',
        '俄罗斯与非洲国家深化经贸合作'
    ];
    
    const belarusNewsTitles = [
        '白俄罗斯总统访问中国，加强战略伙伴关系',
        '明斯克举办国际工业博览会，展示最新技术',
        '白俄罗斯与俄罗斯深化联盟国家一体化',
        '白俄罗斯推出新的数字经济发展计划',
        '白俄罗斯农业部门实现现代化升级',
        '白俄罗斯加入欧亚经济联盟成果显著',
        '白俄罗斯推出新的教育改革措施',
        '白俄罗斯与巴基斯坦签署贸易协定',
        '白俄罗斯启动新的交通基础设施项目',
        '白俄罗斯举办国际文化节，促进多元交流'
    ];
    
    const newsData = [];
    const now = new Date();
    
    // 生成哈萨克斯坦新闻
    for (let i = 1; i <= 25; i++) {
        const sourceIndex = Math.floor(Math.random() * 3); // 前三个是哈萨克斯坦的站点
        const source = sources[sourceIndex];
        const titleIndex = Math.floor(Math.random() * kazakhstanNewsTitles.length);
        const title = kazakhstanNewsTitles[titleIndex];
        const heatScore = Math.floor(Math.random() * 1000) + 100;
        // 随机生成发布时间，50%是今天的新闻
        const isToday = Math.random() > 0.5;
        const publishTime = isToday ? 
            new Date(now - Math.floor(Math.random() * 12 * 60 * 60 * 1000)) : // 今天0-12小时内
            new Date(now - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)); // 过去7天内
        
        newsData.push({
            id: i,
            rank: i,
            country: countries.find(c => c.code === source.country),
            source: source.name,
            sourceUrl: source.url,
            title: title,
            summary: `这是来自${source.name}的新闻摘要，简要概述了新闻的主要内容和背景信息。`,
            heatScore: heatScore,
            publishTime: publishTime,
            isToday: isToday,
            remarks: `这是新闻${i}的中文备注，提供了对新闻内容的补充说明和背景解释。`,
            originalContent: `Это оригинальный контент новостного элемента ${i} с сайта ${source.name}. Он содержит полный текст статьи на исходном языке, предоставляя всестороннее освещение сообщаемого события или темы. Оригинальный контент включает подробную информацию, цитаты из релевантных источников и анализ от репортерской команды.`,
            originalUrl: `${source.url}/news/${i}`
        });
    }
    
    // 生成乌兹别克斯坦新闻
    for (let i = 26; i <= 50; i++) {
        const sourceIndex = 3 + Math.floor(Math.random() * 2); // 中间两个是乌兹别克斯坦的站点
        const source = sources[sourceIndex];
        const titleIndex = Math.floor(Math.random() * uzbekistanNewsTitles.length);
        const title = uzbekistanNewsTitles[titleIndex];
        const heatScore = Math.floor(Math.random() * 1000) + 100;
        const isToday = Math.random() > 0.5;
        const publishTime = isToday ? 
            new Date(now - Math.floor(Math.random() * 12 * 60 * 60 * 1000)) :
            new Date(now - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000));
        
        newsData.push({
            id: i,
            rank: i,
            country: countries.find(c => c.code === source.country),
            source: source.name,
            sourceUrl: source.url,
            title: title,
            summary: `这是来自${source.name}的新闻摘要，简要概述了新闻的主要内容和背景信息。`,
            heatScore: heatScore,
            publishTime: publishTime,
            isToday: isToday,
            remarks: `这是新闻${i}的中文备注，提供了对新闻内容的补充说明和背景解释。`,
            originalContent: `Bu ${source.name} saytidan ${i}-yangilik elementining asl tarkibi. U xabar qilingan hodisa yoki mavzuga to'liq yoritish beruvchi to'liq maqola matnini o'z ichiga oladi. Asl tarkibi tafsilotli ma'lumotlarni, tegishli manbalardan iqtiboslarni va hisobotlar jamoasining tahlilini o'z ichiga oladi.`,
            originalUrl: `${source.url}/news/${i}`
        });
    }
    
    // 生成俄罗斯新闻
    for (let i = 51; i <= 75; i++) {
        const sourceIndex = 5 + Math.floor(Math.random() * 3); // 中间三个是俄罗斯的站点
        const source = sources[sourceIndex];
        const titleIndex = Math.floor(Math.random() * russiaNewsTitles.length);
        const title = russiaNewsTitles[titleIndex];
        const heatScore = Math.floor(Math.random() * 1000) + 100;
        const isToday = Math.random() > 0.5;
        const publishTime = isToday ? 
            new Date(now - Math.floor(Math.random() * 12 * 60 * 60 * 1000)) :
            new Date(now - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000));
        
        newsData.push({
            id: i,
            rank: i,
            country: countries.find(c => c.code === source.country),
            source: source.name,
            sourceUrl: source.url,
            title: title,
            summary: `这是来自${source.name}的新闻摘要，简要概述了新闻的主要内容和背景信息。`,
            heatScore: heatScore,
            publishTime: publishTime,
            isToday: isToday,
            remarks: `这是新闻${i}的中文备注，提供了对新闻内容的补充说明和背景解释。`,
            originalContent: `Это оригинальный контент новостного элемента ${i} с сайта ${source.name}. Он содержит полный текст статьи на исходном языке, предоставляя всестороннее освещение сообщаемого события или темы. Оригинальный контент включает подробную информацию, цитаты из релевантных источников и анализ от репортерской команды.`,
            originalUrl: `${source.url}/news/${i}`
        });
    }
    
    // 生成白俄罗斯新闻
    for (let i = 76; i <= 100; i++) {
        const sourceIndex = 8; // 最后一个是白俄罗斯的站点
        const source = sources[sourceIndex];
        const titleIndex = Math.floor(Math.random() * belarusNewsTitles.length);
        const title = belarusNewsTitles[titleIndex];
        const heatScore = Math.floor(Math.random() * 1000) + 100;
        const isToday = Math.random() > 0.5;
        const publishTime = isToday ? 
            new Date(now - Math.floor(Math.random() * 12 * 60 * 60 * 1000)) :
            new Date(now - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000));
        
        newsData.push({
            id: i,
            rank: i,
            country: countries.find(c => c.code === source.country),
            source: source.name,
            sourceUrl: source.url,
            title: title,
            summary: `这是来自${source.name}的新闻摘要，简要概述了新闻的主要内容和背景信息。`,
            heatScore: heatScore,
            publishTime: publishTime,
            isToday: isToday,
            remarks: `这是新闻${i}的中文备注，提供了对新闻内容的补充说明和背景解释。`,
            originalContent: `Гэта арыгінальны кантэнт навіннага элемента ${i} з сайта ${source.name}. Ён змяшчае поўны тэкст артыкула на зыходнай мове, забяспечваючы ўсебаковае асвятленне паведамляемай падзеі або тэмы. Арыгінальны кантэнт уключае дэтальную інфармацыю, цытаты з рэлевантных крыніц і аналіз ад рэпарцёрскай каманды.`,
            originalUrl: `${source.url}/news/${i}`
        });
    }
    
    return newsData;
};

// 全局变量
let allNewsData = generateMockNewsData();
let currentPage = 1;
const itemsPerPage = 20;
let filteredNewsData = [...allNewsData];
let sortBy = 'ranking';
let autoRefreshTimer = null;
let countdownTimer = null;
let lastUpdateTime = new Date();
let settings = {
    autoRefresh: true,
    refreshInterval: 3600000, // 默认1小时
    notifications: true,
    sound: false
};

// DOM元素
const newsList = document.getElementById('news-list');
const regionFilter = document.getElementById('region-filter');
const sourceFilter = document.getElementById('source-filter');
const sortBySelect = document.getElementById('sort-by');
const refreshBtn = document.getElementById('refresh-btn');
const settingsBtn = document.getElementById('settings-btn');
const prevPageBtn = document.getElementById('prev-page');
const nextPageBtn = document.getElementById('next-page');
const pageInfo = document.getElementById('page-info');
const modal = document.getElementById('news-modal');
const settingsModal = document.getElementById('settings-modal');
const closeModal = document.querySelector('.close');
const closeSettingsModal = document.querySelector('.close-settings');
const lastUpdateSpan = document.getElementById('last-update');
const todayCountSpan = document.getElementById('today-count');
const totalCountSpan = document.getElementById('total-count');
const nextUpdateSpan = document.getElementById('next-update');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notification-text');
const closeNotificationBtn = document.getElementById('close-notification');

// 设置模态框元素
const autoRefreshToggle = document.getElementById('auto-refresh-toggle');
const refreshIntervalSelect = document.getElementById('refresh-interval');
const notificationToggle = document.getElementById('notification-toggle');
const soundToggle = document.getElementById('sound-toggle');
const saveSettingsBtn = document.getElementById('save-settings');
const resetSettingsBtn = document.getElementById('reset-settings');

// 初始化页面
document.addEventListener('DOMContentLoaded', () => {
    // 加载保存的设置
    loadSettings();
    
    // 应用设置到UI
    applySettingsToUI();
    
    // 渲染新闻表格
    renderNewsTable();
    updatePagination();
    updateStats();
    
    // 更新最后更新时间
    updateLastUpdateTime();
    
    // 启动自动更新
    if (settings.autoRefresh) {
        startAutoRefresh();
    }
    
    // 事件监听器
    regionFilter.addEventListener('change', filterNews);
    sourceFilter.addEventListener('change', filterNews);
    sortBySelect.addEventListener('change', sortNews);
    refreshBtn.addEventListener('click', refreshData);
    settingsBtn.addEventListener('click', openSettingsModal);
    prevPageBtn.addEventListener('click', goToPrevPage);
    nextPageBtn.addEventListener('click', goToNextPage);
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    closeSettingsModal.addEventListener('click', () => {
        settingsModal.style.display = 'none';
    });
    closeNotificationBtn.addEventListener('click', closeNotification);
    
    // 设置模态框事件
    saveSettingsBtn.addEventListener('click', saveSettings);
    resetSettingsBtn.addEventListener('click', resetSettings);
    
    // 点击模态框外部关闭
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
        if (e.target === settingsModal) {
            settingsModal.style.display = 'none';
        }
    });
    
    // 请求通知权限
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
});

// 渲染新闻表格
function renderNewsTable() {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentNewsData = filteredNewsData.slice(startIndex, endIndex);
    
    newsList.innerHTML = '';
    
    currentNewsData.forEach(news => {
        const row = document.createElement('tr');
        
        // 排行数字样式
        let rankClass = 'rank-11-100';
        if (news.rank === 1) rankClass = 'rank-1';
        else if (news.rank === 2) rankClass = 'rank-2';
        else if (news.rank === 3) rankClass = 'rank-3';
        else if (news.rank <= 10) rankClass = 'rank-4-10';
        
        // 格式化时间
        const timeString = formatTime(news.publishTime);
        
        row.innerHTML = `
            <td class="rank-col">
                <span class="rank-number ${rankClass}">${news.rank}</span>
            </td>
            <td class="source-col">
                <div>
                    <span class="country-flag">${news.country.flag}</span>
                    <div class="source-name">${news.source}</div>
                </div>
            </td>
            <td class="title-col">
                <div class="news-title" onclick="showNewsDetails(${news.id})">
                    ${news.title}
                    ${news.isToday ? '<span class="today-indicator">今日</span>' : ''}
                </div>
                <div class="news-summary">${news.summary}</div>
            </td>
            <td class="heat-col">
                <span class="heat-score">${news.heatScore}</span>
            </td>
            <td class="time-col">
                ${timeString}
            </td>
            <td class="actions-col">
                <button class="btn-view" onclick="showNewsDetails(${news.id})">查看详情</button>
            </td>
        `;
        
        newsList.appendChild(row);
    });
}

// 更新分页信息
function updatePagination() {
    const totalPages = Math.ceil(filteredNewsData.length / itemsPerPage);
    pageInfo.textContent = `第 ${currentPage} 页，共 ${totalPages} 页`;
    
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;
}

// 更新统计信息
function updateStats() {
    const todayCount = allNewsData.filter(news => news.isToday).length;
    todayCountSpan.textContent = todayCount;
    totalCountSpan.textContent = allNewsData.length;
}

// 更新最后更新时间
function updateLastUpdateTime() {
    const now = new Date();
    lastUpdateTime = now;
    lastUpdateSpan.textContent = `最后更新: ${formatDateTime(now)}`;
}

// 格式化时间
function formatTime(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) {
        return '刚刚';
    } else if (diffMins < 60) {
        return `${diffMins}分钟前`;
    } else if (diffMins < 1440) { // 24小时
        const diffHours = Math.floor(diffMins / 60);
        return `${diffHours}小时前`;
    } else {
        return formatDate(date);
    }
}

// 格式化日期时间
function formatDateTime(date) {
    const options = { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    };
    return date.toLocaleString('zh-CN', options);
}

// 格式化日期
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('zh-CN', options);
}

// 筛选新闻
function filterNews() {
    const region = regionFilter.value;
    const source = sourceFilter.value;
    
    // 先按地区筛选
    if (region === 'all') {
        filteredNewsData = [...allNewsData];
    } else {
        filteredNewsData = allNewsData.filter(news => news.country.code === region);
    }
    
    // 再按站点筛选
    if (source !== 'all') {
        filteredNewsData = filteredNewsData.filter(news => news.source === source);
    }
    
    currentPage = 1;
    sortNews();
}

// 排序新闻
function sortNews() {
    sortBy = sortBySelect.value;
    
    switch(sortBy) {
        case 'ranking':
            filteredNewsData.sort((a, b) => a.rank - b.rank);
            break;
        case 'heat':
            filteredNewsData.sort((a, b) => b.heatScore - a.heatScore);
            break;
        case 'time':
            filteredNewsData.sort((a, b) => b.publishTime - a.publishTime);
            break;
        case 'today':
            // 先按是否是今天的新闻排序，然后按热度
            filteredNewsData.sort((a, b) => {
                if (a.isToday && !b.isToday) return -1;
                if (!a.isToday && b.isToday) return 1;
                return b.heatScore - a.heatScore;
            });
            break;
    }
    
    renderNewsTable();
    updatePagination();
}

// 刷新数据
function refreshData() {
    refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 刷新中...';
    refreshBtn.disabled = true;
    
    // 模拟数据刷新
    setTimeout(() => {
        const oldNewsData = [...allNewsData];
        allNewsData = generateMockNewsData();
        
        // 检查是否有新新闻
        const newNewsCount = allNewsData.filter(news => 
            news.isToday && !oldNewsData.some(oldNews => 
                oldNews.id === news.id && oldNews.title === news.title
            )
        ).length;
        
        filterNews();
        updateStats();
        updateLastUpdateTime();
        
        // 重启自动更新计时器
        if (settings.autoRefresh) {
            restartAutoRefresh();
        }
        
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> 刷新数据';
        refreshBtn.disabled = false;
        
        // 显示通知
        if (newNewsCount > 0 && settings.notifications) {
            showNotification(`发现 ${newNewsCount} 条新新闻`);
            
            // 浏览器通知
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('新闻聚合', {
                    body: `发现 ${newNewsCount} 条新新闻`,
                    icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMjJjMS4xIDAgMi0uOSAyLTJoLTRjMCAxLjEuOSAyIDIgMnptNi02djYgSC42di02YzAtMy4xIDItNS44IDQuNi02LjZMMTIgMmwxLjQgNy40QzE2IDkuOSAxOCAxMi42IDE4IDE1LjZ6Ii8+PC9zdmc+'
                });
            }
            
            // 播放声音
            if (settings.sound) {
                playNotificationSound();
            }
        }
    }, 1000);
}

// 上一页
function goToPrevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderNewsTable();
        updatePagination();
    }
}

// 下一页
function goToNextPage() {
    const totalPages = Math.ceil(filteredNewsData.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderNewsTable();
        updatePagination();
    }
}

// 显示新闻详情
function showNewsDetails(newsId) {
    const news = allNewsData.find(n => n.id === newsId);
    if (!news) return;
    
    document.getElementById('modal-title').textContent = news.title;
    document.getElementById('modal-source').textContent = `来源: ${news.source} (${news.country.name})`;
    document.getElementById('modal-time').textContent = `发布时间: ${formatDateTime(news.publishTime)}`;
    document.getElementById('modal-heat').textContent = `热度: ${news.heatScore}`;
    document.getElementById('modal-remarks').textContent = news.remarks;
    document.getElementById('modal-original-content').innerHTML = `<p>${news.originalContent}</p>`;
    document.getElementById('modal-original-link').href = news.originalUrl;
    
    // 显示今日新闻标记
    const todayBadge = document.getElementById('modal-today');
    if (news.isToday) {
        todayBadge.style.display = 'inline-block';
    } else {
        todayBadge.style.display = 'none';
    }
    
    modal.style.display = 'block';
}

// 自动更新功能
function startAutoRefresh() {
    if (autoRefreshTimer) {
        clearInterval(autoRefreshTimer);
    }
    
    if (countdownTimer) {
        clearInterval(countdownTimer);
    }
    
    // 设置自动更新定时器
    autoRefreshTimer = setInterval(() => {
        refreshData();
    }, settings.refreshInterval);
    
    // 设置倒计时定时器
    updateCountdown();
    countdownTimer = setInterval(updateCountdown, 1000);
}

function restartAutoRefresh() {
    if (settings.autoRefresh) {
        startAutoRefresh();
    }
}

function stopAutoRefresh() {
    if (autoRefreshTimer) {
        clearInterval(autoRefreshTimer);
        autoRefreshTimer = null;
    }
    
    if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
    }
    
    nextUpdateSpan.textContent = '--:--:--';
}

function updateCountdown() {
    const now = new Date();
    const nextUpdate = new Date(lastUpdateTime.getTime() + settings.refreshInterval);
    const diffMs = nextUpdate - now;
    
    if (diffMs <= 0) {
        nextUpdateSpan.textContent = '更新中...';
        return;
    }
    
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
    
    nextUpdateSpan.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// 设置功能
function openSettingsModal() {
    settingsModal.style.display = 'block';
}

function saveSettings() {
    settings.autoRefresh = autoRefreshToggle.checked;
    settings.refreshInterval = parseInt(refreshIntervalSelect.value);
    settings.notifications = notificationToggle.checked;
    settings.sound = soundToggle.checked;
    
    // 保存到本地存储
    localStorage.setItem('newsAggregatorSettings', JSON.stringify(settings));
    
    // 应用设置
    if (settings.autoRefresh) {
        startAutoRefresh();
    } else {
        stopAutoRefresh();
    }
    
    // 更新状态显示
    updateAutoRefreshStatus();
    
    // 关闭模态框
    settingsModal.style.display = 'none';
    
    // 显示保存成功通知
    showNotification('设置已保存');
}

function resetSettings() {
    settings = {
        autoRefresh: true,
        refreshInterval: 3600000, // 1小时
        notifications: true,
        sound: false
    };
    
    applySettingsToUI();
    saveSettings();
}

function loadSettings() {
    const savedSettings = localStorage.getItem('newsAggregatorSettings');
    if (savedSettings) {
        settings = JSON.parse(savedSettings);
    }
}

function applySettingsToUI() {
    autoRefreshToggle.checked = settings.autoRefresh;
    refreshIntervalSelect.value = settings.refreshInterval;
    notificationToggle.checked = settings.notifications;
    soundToggle.checked = settings.sound;
    
    updateAutoRefreshStatus();
}

function updateAutoRefreshStatus() {
    const statusElement = document.getElementById('auto-refresh-status');
    if (settings.autoRefresh) {
        statusElement.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> 自动更新已启用';
        statusElement.style.color = '#2ecc71';
    } else {
        statusElement.innerHTML = '<i class="fas fa-pause"></i> 自动更新已禁用';
        statusElement.style.color = '#e74c3c';
    }
}

// 通知功能
function showNotification(message) {
    notificationText.textContent = message;
    notification.classList.add('show');
    
    // 5秒后自动关闭
    setTimeout(() => {
        closeNotification();
    }, 5000);
}

function closeNotification() {
    notification.classList.remove('show');
}

function playNotificationSound() {
    // 创建一个简单的音频上下文来播放通知声音
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // 创建振荡器
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    // 连接节点
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // 设置声音参数
    oscillator.frequency.value = 800; // 频率
    oscillator.type = 'sine'; // 波形类型
    
    // 设置音量
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    // 播放声音
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}