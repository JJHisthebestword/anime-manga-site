// 扩展的动漫漫画资源数据
const extendedData = [
    // 热门动漫
    {
        id: 13,
        title: "咒术回战",
        type: "anime",
        genre: "action",
        status: "ongoing",
        rating: 9.1,
        description: "虎杖悠仁吞下诅咒之王的手指后，与诅咒师们一起战斗的超自然故事。",
        image: "https://picsum.photos/250/350?random=1",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep394758"
    },
    {
        id: 14,
        title: "间谍过家家",
        type: "anime",
        genre: "comedy",
        status: "ongoing",
        rating: 8.9,
        description: "间谍、杀手和超能力者组成的假家庭的温馨搞笑日常。",
        image: "https://picsum.photos/250/350?random=2",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep477122"
    },
    {
        id: 15,
        title: "链锯人",
        type: "anime",
        genre: "action",
        status: "ongoing",
        rating: 8.7,
        description: "电次与链锯恶魔合体后成为恶魔猎人的黑暗冒险。",
        image: "https://picsum.photos/250/350?random=3",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep706015"
    },
    {
        id: 16,
        title: "紫罗兰永恒花园",
        type: "anime",
        genre: "drama",
        status: "completed",
        rating: 9.4,
        description: "退役女兵薇尔莉特成为代笔人，学会理解爱与情感的感人故事。",
        image: "https://picsum.photos/250/350?random=4",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep199233"
    },
    {
        id: 17,
        title: "天气之子",
        type: "anime",
        genre: "romance",
        status: "completed",
        rating: 8.8,
        description: "少年帆高与能够操控天气的少女阳菜的奇幻爱情故事。",
        image: "https://picsum.photos/250/350?random=5",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep291914"
    },
    {
        id: 18,
        title: "石纪元",
        type: "anime",
        genre: "sci-fi",
        status: "ongoing",
        rating: 8.6,
        description: "全人类石化后，千空用科学重建文明的冒险故事。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2564371039.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep250435"
    },
    
    // 热门漫画
    {
        id: 19,
        title: "名侦探柯南",
        type: "manga",
        genre: "drama",
        status: "ongoing",
        rating: 9.0,
        description: "高中生侦探工藤新一变小后以江户川柯南身份破案的推理故事。",
        image: "https://picsum.photos/250/350?random=6",
        watchUrl: "https://www.manhuagui.com/comic/1128/"
    },
    {
        id: 20,
        title: "龙珠",
        type: "manga",
        genre: "action",
        status: "completed",
        rating: 9.2,
        description: "孙悟空收集龙珠并不断变强的经典冒险故事。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2535922598.jpg",
        watchUrl: "https://www.manhuagui.com/comic/1061/"
    },
    {
        id: 21,
        title: "全职猎人",
        type: "manga",
        genre: "action",
        status: "ongoing",
        rating: 9.3,
        description: "小杰寻找父亲并成为猎人的冒险旅程。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2535922598.jpg",
        watchUrl: "https://www.manhuagui.com/comic/1049/"
    },
    {
        id: 22,
        title: "银魂",
        type: "manga",
        genre: "comedy",
        status: "completed",
        rating: 8.9,
        description: "坂田银时在江户时代与外星人共存世界中的搞笑日常。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2535922598.jpg",
        watchUrl: "https://www.manhuagui.com/comic/1127/"
    },
    {
        id: 23,
        title: "进击的巨人",
        type: "manga",
        genre: "action",
        status: "completed",
        rating: 9.5,
        description: "人类与巨人战斗的史诗级黑暗幻想作品。",
        image: "https://picsum.photos/250/350?random=7",
        watchUrl: "https://www.manhuagui.com/comic/4681/"
    },
    {
        id: 24,
        title: "七大罪",
        type: "manga",
        genre: "fantasy",
        status: "completed",
        rating: 8.4,
        description: "被诬陷的七位骑士为了拯救王国而战斗的奇幻冒险。",
        image: "https://picsum.photos/250/350?random=8",
        watchUrl: "https://www.manhuagui.com/comic/15770/"
    },
    
    // 经典作品
    {
        id: 25,
        title: "钢之炼金术师",
        type: "anime",
        genre: "action",
        status: "completed",
        rating: 9.6,
        description: "爱德华兄弟寻找贤者之石恢复身体的炼金术冒险。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2535922598.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep113038"
    },
    {
        id: 26,
        title: "死亡笔记",
        type: "anime",
        genre: "drama",
        status: "completed",
        rating: 9.1,
        description: "夜神月获得死神笔记后与L展开的智力对决。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2535922598.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep113038"
    },
    {
        id: 27,
        title: "幽游白书",
        type: "manga",
        genre: "action",
        status: "completed",
        rating: 8.8,
        description: "浦饭幽助死后复活成为灵界侦探的超自然冒险。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2535922598.jpg",
        watchUrl: "https://www.manhuagui.com/comic/1175/"
    },
    {
        id: 28,
        title: "城市猎人",
        type: "manga",
        genre: "action",
        status: "completed",
        rating: 8.6,
        description: "冴羽獠作为城市清道夫解决各种委托的都市动作故事。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2535922598.jpg",
        watchUrl: "https://www.manhuagui.com/comic/1128/"
    },
    
    // 新兴作品
    {
        id: 29,
        title: "无职转生",
        type: "anime",
        genre: "fantasy",
        status: "ongoing",
        rating: 8.5,
        description: "34岁尼特族转生到异世界重新开始人生的奇幻冒险。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2624531405.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep394758"
    },
    {
        id: 30,
        title: "关于我转生变成史莱姆这档事",
        type: "anime",
        genre: "fantasy",
        status: "ongoing",
        rating: 8.3,
        description: "上班族转生成史莱姆后在异世界建立国家的轻松冒险。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2529394568.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep250435"
    },
    {
        id: 31,
        title: "86-不存在的战区-",
        type: "anime",
        genre: "sci-fi",
        status: "completed",
        rating: 8.7,
        description: "被歧视的86区战士与指挥官蕾娜的战争科幻故事。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2868892220.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep477122"
    },
    {
        id: 32,
        title: "国王排名",
        type: "anime",
        genre: "fantasy",
        status: "completed",
        rating: 8.9,
        description: "聋哑王子波吉追求成为最强国王的温馨成长故事。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2878060467.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep706015"
    },
    
    // 少女漫画
    {
        id: 33,
        title: "水果篮子",
        type: "anime",
        genre: "romance",
        status: "completed",
        rating: 8.8,
        description: "本田透与被诅咒的草摩家族成员的治愈系恋爱故事。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2455050536.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep199233"
    },
    {
        id: 34,
        title: "美少女战士",
        type: "anime",
        genre: "fantasy",
        status: "completed",
        rating: 8.4,
        description: "月野兔变身美少女战士保护地球的魔法少女经典。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2564371039.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep291914"
    },
    {
        id: 35,
        title: "橘子酱男孩",
        type: "manga",
        genre: "romance",
        status: "completed",
        rating: 8.2,
        description: "小光在理想男友和现实恋人之间的青春恋爱纠葛。",
        image: "https://picsum.photos/250/350?random=9",
        watchUrl: "https://www.manhuagui.com/comic/10808/"
    },
    
    // 恐怖悬疑
    {
        id: 36,
        title: "寄生兽",
        type: "anime",
        genre: "horror",
        status: "completed",
        rating: 9.0,
        description: "新一与寄生在右手的米奇共同对抗其他寄生兽的黑暗故事。",
        image: "https://picsum.photos/250/350?random=10",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep113643"
    },
    {
        id: 37,
        title: "怪物",
        type: "manga",
        genre: "horror",
        status: "completed",
        rating: 9.2,
        description: "天马医生追捕连环杀手约翰的心理惊悚杰作。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2535922598.jpg",
        watchUrl: "https://www.manhuagui.com/comic/19430/"
    },
    {
        id: 38,
        title: "地狱少女",
        type: "anime",
        genre: "horror",
        status: "completed",
        rating: 8.1,
        description: "阎魔爱帮助怨恨者复仇的超自然恐怖故事。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2535922598.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep85227"
    },
    
    // 日常系
    {
        id: 39,
        title: "日常",
        type: "anime",
        genre: "slice-of-life",
        status: "completed",
        rating: 8.3,
        description: "时定高中学生们的超现实搞笑日常生活。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2540924496.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep267851"
    },
    {
        id: 40,
        title: "轻音少女",
        type: "anime",
        genre: "slice-of-life",
        status: "completed",
        rating: 8.5,
        description: "高中女生们组建轻音部的温馨校园日常。",
        image: "https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2540924496.jpg",
        watchUrl: "https://www.bilibili.com/bangumi/play/ep113038"
    }
];

// 免费观看网站推荐
const freeWatchSites = [
    {
        name: "哔哩哔哩",
        url: "https://www.bilibili.com/anime/",
        description: "国内最大的动漫平台，大量免费正版动漫",
        type: "anime"
    },
    {
        name: "腾讯视频动漫",
        url: "https://v.qq.com/channel/cartoon",
        description: "腾讯官方动漫频道，部分免费内容",
        type: "anime"
    },
    {
        name: "爱奇艺动漫",
        url: "https://www.iqiyi.com/dongman/",
        description: "爱奇艺动漫频道，有免费专区",
        type: "anime"
    },
    {
        name: "优酷动漫",
        url: "https://list.youku.com/category/show/c_96.html",
        description: "优酷动漫分类，包含免费动漫内容",
        type: "anime"
    },
    {
        name: "漫画柜",
        url: "https://www.manhuagui.com/",
        description: "免费漫画阅读网站，资源丰富",
        type: "manga"
    },
    {
        name: "动漫之家",
        url: "https://www.dmzj.com/",
        description: "老牌免费漫画网站，更新及时",
        type: "manga"
    },
    {
        name: "腾讯动漫",
        url: "https://ac.qq.com/",
        description: "腾讯官方漫画平台，部分免费内容",
        type: "manga"
    },
    {
        name: "哔哩哔哩漫画",
        url: "https://manga.bilibili.com/",
        description: "B站官方漫画平台，有免费区域",
        type: "manga"
    },
    {
        name: "快看漫画",
        url: "https://www.kuaikanmanhua.com/",
        description: "移动端漫画平台，部分免费内容",
        type: "manga"
    },
    {
        name: "咚漫",
        url: "https://www.dongmanmanhua.cn/",
        description: "韩国漫画平台，有免费作品",
        type: "manga"
    }
];

// 数据已通过全局变量暴露给浏览器环境