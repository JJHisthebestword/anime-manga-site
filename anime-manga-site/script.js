// 全局变量
let allItems = [];
let filteredItems = [];
let currentPage = 1;
const itemsPerPage = 12;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// DOM 元素
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const genreFilter = document.getElementById('genreFilter');
const statusFilter = document.getElementById('statusFilter');
const itemsContainer = document.getElementById('itemsContainer');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const viewBtns = document.querySelectorAll('.view-btn');
const modal = document.getElementById('itemModal');
const closeModal = document.querySelector('.close');

// 示例数据
const sampleData = [
    {
        id: 1,
        title: "进击的巨人",
        type: "anime",
        genre: "action",
        status: "completed",
        rating: 9.2,
        description: "在巨人统治的世界中，人类为了生存而战斗的史诗故事。",
        image: "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2540924496.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep267851"
    },
    {
        id: 2,
        title: "鬼灭之刃",
        type: "anime",
        genre: "action",
        status: "ongoing",
        rating: 9.0,
        description: "炭治郎为了拯救变成鬼的妹妹而踏上的冒险之旅。",
        image: "https://picsum.photos/250/350?random=11",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep288052"
    },
    {
        id: 3,
        title: "一拳超人",
        type: "manga",
        genre: "comedy",
        status: "ongoing",
        rating: 8.8,
        description: "埼玉老师一拳解决所有敌人的搞笑英雄故事。",
        image: "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2455717680.jpg",
        watchUrl: "https://www.manhuagui.com/comic/19430/"
    },
    {
        id: 4,
        title: "你的名字",
        type: "anime",
        genre: "romance",
        status: "completed",
        rating: 9.5,
        description: "两个素不相识的少年少女交换身体的奇幻爱情故事。",
        image: "https://picsum.photos/250/350?random=12",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep113038"
    },
    {
        id: 5,
        title: "海贼王",
        type: "manga",
        genre: "action",
        status: "ongoing",
        rating: 9.3,
        description: "路飞和他的伙伴们寻找传说中的大秘宝ONE PIECE的冒险故事。",
        image: "https://picsum.photos/250/350?random=13",
        watchUrl: "https://www.manhuagui.com/comic/1304/"
    },
    {
        id: 6,
        title: "千与千寻",
        type: "anime",
        genre: "fantasy",
        status: "completed",
        rating: 9.7,
        description: "小女孩千寻在神秘世界中的成长冒险故事。",
        image: "https://picsum.photos/250/350?random=14",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep113643"
    },
    {
        id: 7,
        title: "火影忍者",
        type: "anime",
        genre: "action",
        status: "completed",
        rating: 8.9,
        description: "鸣人从吊车尾忍者成长为火影的励志故事。",
        image: "https://img9.doubanio.com/view/photo/s_ratio_poster/public/p2535922598.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep85227"
    },
    {
        id: 8,
        title: "死神",
        type: "manga",
        genre: "action",
        status: "completed",
        rating: 8.7,
        description: "黑崎一护获得死神力量后保护人类世界的故事。",
        image: "https://picsum.photos/250/350?random=15",
        watchUrl: "https://www.manhuagui.com/comic/1175/"
    },
    {
        id: 9,
        title: "我的英雄学院",
        type: "anime",
        genre: "action",
        status: "ongoing",
        rating: 8.6,
        description: "在超能力普及的世界中，无能力少年成为英雄的故事。",
        image: "https://picsum.photos/250/350?random=16",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep113038"
    },
    {
        id: 10,
        title: "东京喰种",
        type: "manga",
        genre: "horror",
        status: "completed",
        rating: 8.5,
        description: "半喰种金木研在人类与喰种之间挣扎求存的黑暗故事。",
        image: "https://picsum.photos/250/350?random=17",
        watchUrl: "https://www.manhuagui.com/comic/10808/"
    },
    {
        id: 11,
        title: "辉夜大小姐想让我告白",
        type: "anime",
        genre: "romance",
        status: "ongoing",
        rating: 8.8,
        description: "学生会长和副会长互相暗恋却不愿先告白的搞笑恋爱故事。",
        image: "https://picsum.photos/250/350?random=18",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep267851"
    },
    {
        id: 12,
        title: "约定的梦幻岛",
        type: "manga",
        genre: "drama",
        status: "completed",
        rating: 8.4,
        description: "孤儿院的孩子们发现真相后策划逃脱的惊悚故事。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2540924496.jpg",
        watchUrl: "https://www.manhuagui.com/comic/19430/"
    }
];

// 加载扩展数据
let additionalData = [];

// data.js 已通过HTML中的script标签加载

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    // 合并所有数据
    setTimeout(() => {
        if (typeof extendedData !== 'undefined' && extendedData.length > 0) {
            allItems = [...sampleData, ...extendedData];
        } else {
            allItems = [...sampleData];
        }
        filteredItems = [...allItems];
        renderItems();
        setupEventListeners();
    }, 200); // 等待外部数据加载
});

// 设置事件监听器
function setupEventListeners() {
    // 搜索功能
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // 筛选按钮
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            applyFilters();
        });
    });

    // 下拉筛选
    genreFilter.addEventListener('change', applyFilters);
    statusFilter.addEventListener('change', applyFilters);

    // 视图切换
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            toggleView(this.dataset.view);
        });
    });

    // 加载更多
    loadMoreBtn.addEventListener('click', loadMoreItems);

    // 模态框
    closeModal.addEventListener('click', closeItemModal);
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeItemModal();
        }
    });

    // 导航链接
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const section = this.getAttribute('href').substring(1);
            if (section === 'favorites') {
                showFavorites();
            } else {
                showAllItems();
            }
        });
    });
}

// 搜索功能
function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (query) {
        filteredItems = allItems.filter(item => 
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        );
    } else {
        filteredItems = [...allItems];
    }
    currentPage = 1;
    renderItems();
}

// 应用筛选
function applyFilters() {
    const activeType = document.querySelector('.filter-btn.active').dataset.type;
    const selectedGenre = genreFilter.value;
    const selectedStatus = statusFilter.value;

    filteredItems = allItems.filter(item => {
        const typeMatch = activeType === 'all' || item.type === activeType;
        const genreMatch = !selectedGenre || item.genre === selectedGenre;
        const statusMatch = !selectedStatus || item.status === selectedStatus;
        
        return typeMatch && genreMatch && statusMatch;
    });

    currentPage = 1;
    renderItems();
}

// 渲染项目
function renderItems() {
    const startIndex = 0;
    const endIndex = currentPage * itemsPerPage;
    const itemsToShow = filteredItems.slice(startIndex, endIndex);

    itemsContainer.innerHTML = '';

    itemsToShow.forEach(item => {
        const itemCard = createItemCard(item);
        itemsContainer.appendChild(itemCard);
    });

    // 更新加载更多按钮
    if (endIndex >= filteredItems.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// 创建项目卡片
function createItemCard(item) {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.onclick = () => openItemModal(item);

    const isFavorite = favorites.includes(item.id);
    const heartIcon = isFavorite ? 'fas fa-heart' : 'far fa-heart';

    card.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="item-image" onerror="this.src='https://via.placeholder.com/250x350/cccccc/666666?text=图片加载失败';this.onerror=null;">
        <div class="item-info">
            <h3 class="item-title">${item.title}</h3>
            <p class="item-description">${item.description}</p>
            <div class="item-meta">
                <span class="genre">${getGenreText(item.genre)}</span>
                <span class="status">${getStatusText(item.status)}</span>
                <span class="rating">★ ${item.rating}</span>
            </div>
        </div>
    `;

    return card;
}

// 获取类型文本
function getGenreText(genre) {
    const genreMap = {
        'action': '动作',
        'romance': '恋爱',
        'comedy': '喜剧',
        'drama': '剧情',
        'fantasy': '奇幻',
        'sci-fi': '科幻',
        'horror': '恐怖',
        'slice-of-life': '日常'
    };
    return genreMap[genre] || genre;
}

// 获取状态文本
function getStatusText(status) {
    const statusMap = {
        'ongoing': '连载中',
        'completed': '已完结',
        'upcoming': '即将上映'
    };
    return statusMap[status] || status;
}

// 切换视图
function toggleView(view) {
    if (view === 'list') {
        itemsContainer.classList.add('list-view');
    } else {
        itemsContainer.classList.remove('list-view');
    }
}

// 加载更多项目
function loadMoreItems() {
    currentPage++;
    renderItems();
}

// 打开项目模态框
function openItemModal(item) {
    document.getElementById('modalImage').src = item.image;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalDescription').textContent = item.description;
    document.getElementById('modalGenre').textContent = getGenreText(item.genre);
    document.getElementById('modalStatus').textContent = getStatusText(item.status);
    document.getElementById('modalRating').textContent = `★ ${item.rating}`;

    const watchBtn = document.getElementById('watchBtn');
    const favoriteBtn = document.getElementById('favoriteBtn');

    // 设置观看/阅读按钮
    watchBtn.innerHTML = item.type === 'anime' ? 
        '<i class="fas fa-play"></i> 观看' : 
        '<i class="fas fa-book-open"></i> 阅读';
    
    watchBtn.onclick = () => {
        window.open(item.watchUrl, '_blank');
    };

    // 设置收藏按钮
    const isFavorite = favorites.includes(item.id);
    favoriteBtn.innerHTML = isFavorite ? 
        '<i class="fas fa-heart"></i> 已收藏' : 
        '<i class="far fa-heart"></i> 收藏';
    
    favoriteBtn.onclick = () => toggleFavorite(item.id);

    modal.style.display = 'block';
}

// 关闭模态框
function closeItemModal() {
    modal.style.display = 'none';
}

// 切换收藏状态
function toggleFavorite(itemId) {
    const index = favorites.indexOf(itemId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(itemId);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    // 更新模态框中的收藏按钮
    const favoriteBtn = document.getElementById('favoriteBtn');
    const isFavorite = favorites.includes(itemId);
    favoriteBtn.innerHTML = isFavorite ? 
        '<i class="fas fa-heart"></i> 已收藏' : 
        '<i class="far fa-heart"></i> 收藏';
    
    // 如果当前显示的是收藏页面，重新渲染
    const activeFavLink = document.querySelector('.nav-link[href="#favorites"]');
    if (activeFavLink && activeFavLink.classList.contains('active')) {
        showFavorites();
    }
}

// 显示收藏
function showFavorites() {
    filteredItems = allItems.filter(item => favorites.includes(item.id));
    currentPage = 1;
    renderItems();
    
    // 更新页面标题
    document.querySelector('.section-header h3').textContent = '我的收藏';
}

// 显示所有项目
function showAllItems() {
    applyFilters();
    
    // 更新页面标题
    document.querySelector('.section-header h3').textContent = '热门推荐';
}

// 平滑滚动
function smoothScroll(target) {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth'
    });
}

// 添加滚动效果
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// 懒加载图片
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// 添加键盘快捷键
document.addEventListener('keydown', function(e) {
    // ESC 关闭模态框
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeItemModal();
    }
    
    // Ctrl+F 聚焦搜索框
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        searchInput.focus();
    }
});

// 添加触摸手势支持（移动端）
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', function(e) {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;
    
    // 左右滑动切换视图
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
            // 向右滑动 - 切换到网格视图
            document.querySelector('.view-btn[data-view="grid"]').click();
        } else {
            // 向左滑动 - 切换到列表视图
            document.querySelector('.view-btn[data-view="list"]').click();
        }
    }
});