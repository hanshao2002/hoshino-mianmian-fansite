/* ============================================================================
   ★ 站点数据文件 ★
   这个文件就是网站的“数据清单”——改内容不用懂代码：
     ① 用记事本 / VS Code 打开本文件；
     ② 找到要改的位置，改文字或数字（注意：文字都要带英文引号 ''）；
     ③ 保存文件 → 刷新浏览器页面，立即生效。
   ⚠ 每条数据后面的英文逗号 , 必须保留，删了页面会白屏！
   ========================================================================== */

const SITE_DATA = {

  /* ─────────────────────────────────────────────
     一、基本信息（平时基本不用改）
     ───────────────────────────────────────────── */
  NAME: '蒋涵uu',                         // 主播昵称
  NAME_EN: 'HanaBun',            // 英文名 / ID
  SLOGANS: [                              // 首页打字机轮换标语（可增删，每条一行）
    '喜欢唱歌和打游戏的抽象唐人系主播',
    '今晚也想唱给你听',
    '游戏下饭，歌声治愈',
    '人送外号b站三傻之一',
    '怎么有人能睡20小时啊？',
  ],
  BIRTHDAY: '11月1日',
  DEBUT: '2025-07-01',                    // 首播日（用于自动计算直播天数，格式 YYYY-MM-DD）
  LIVE_URL: 'https://live.bilibili.com/12223836',   // 直播间链接

  FAN_NAME: '汉堡uu',

  // 档案卡内容
  PROFILE: {
    '昵称':'蒋涵uu','英文名':'HanaBun','生日':'11月1日',
    '出道日':'2025年7月1日','身高':'135cm？','应援色':'粉色',
    '喜欢的东西':'美美的衣服、唱歌、打王者、大雷、夸夸',
    '讨厌的东西':'苦的东西、断网、恐怖游戏、不来看我了',
    '擅长':'唱歌 / 游戏 / 杂谈','粉丝名':'汉堡uu',
  },

  // 档案卡装饰图：把图片放进 images\ 文件夹，路径填到下面引号里，会显示在档案卡
  // 渐变的下面（卡片左侧是白色、右侧透明，图片从右侧透出来做装饰）
  // 建议用横版图；留空 '' = 不显示
  PROFILE_BG: 'images/uu/资料卡.webp',

  // 档案卡旁边的自我介绍
  INTRO: '大家好呀，我是蒋涵uu～一位B站的全职主播。喜欢唱歌和打游戏，我不太聪明，但我也不太智慧，嗓子不算最好，但句句都是真心；操作不算强，但真的很菜。希望这个小小的网站，能成为我们之间的秘密基地。',

  /* ─────────────────────────────────────────────
     二、首页数据卡片
     粉丝数 / 投稿数由 data.json 自动更新（GitHub Actions），不用手改；
     直播时长没有自动接口，只能手动改下面的数字。
     ───────────────────────────────────────────── */
  STATS: [
    { label:'粉丝数', value:2927, suffix:'', key:'followers' },
    { label:'直播时长', value:9999, suffix:'h' },        // ← 手动改这里
    { label:'直播天数', value:'AUTO', suffix:'天' },     // 按首播日自动计算，别动
    { label:'投稿数', value:131, suffix:'', key:'videos' },
  ],

  /* ─────────────────────────────────────────────
     三、形象设计说明（三张卡片）
     ───────────────────────────────────────────── */
  DESIGN: [
    { title:'发型与发色', text:'粉白可爱短发，双马尾蝴蝶结，可爱的捏，头顶有一撮标志性的爱心呆毛。', image:'images/uu/发型.webp' },
    { title:'服装设计', text:'融合洛丽塔“层叠蕾丝”与“女仆装围裙”', image:'images/uu/服装.webp'  },
    { title:'配色与配饰', text:'低饱和度的粉色系为主导，搭配黑、白中性色的柔和甜系的风格', image:'images/uu/配饰和配色.webp' },
  ],

  /* ─────────────────────────────────────────────
     四、原画画廊（档案卡与周边之间的分区）
     按文件夹分组：一套图集 = images/图集/ 下的一个文件夹
     加画集：新建文件夹放图，再照最下面一组的格式添加（或让站长重新生成）
     ───────────────────────────────────────────── */
  GALLERY: [
    {
      title: '设定集 · 初见之形',
      desc: '私皮形象与服装设定',
      cover: 'images/uu/资料卡.webp',
      images: [
        { src:'images/uu/蒋涵uu头像.webp', title:'私皮立绘' },
        { src:'images/uu/资料卡.webp', title:'资料卡' },
        { src:'images/uu/发型.webp', title:'发型设定' },
        { src:'images/uu/服装.webp', title:'服装设计' },
        { src:'images/uu/配饰和配色.webp', title:'配色与配饰' },
      ],
    },
    {
      title: 'Q版表情包 · 憨包日常',
      desc: 'Q 版表情 14 张 + 立绘，聊天斗图必备',
      cover: 'images/图集/q版表情包/mua~-水印.webp',
      images: [
        { src:'images/图集/q版表情包/mua~-水印.webp', title:'mua~' },
        { src:'images/图集/q版表情包/加油！-水印.webp', title:'加油！' },
        { src:'images/图集/q版表情包/哭哭-水印.webp', title:'哭哭' },
        { src:'images/图集/q版表情包/干饭-水印.webp', title:'干饭' },
        { src:'images/图集/q版表情包/开心-水印.webp', title:'开心' },
        { src:'images/图集/q版表情包/无奈-水印.webp', title:'无奈' },
        { src:'images/图集/q版表情包/比心-水印.webp', title:'比心' },
        { src:'images/图集/q版表情包/点赞-水印.webp', title:'点赞' },
        { src:'images/图集/q版表情包/生气-水印.webp', title:'生气' },
        { src:'images/图集/q版表情包/睡觉-水印.webp', title:'睡觉' },
        { src:'images/图集/q版表情包/立绘-水印.webp', title:'立绘' },
        { src:'images/图集/q版表情包/要抱抱~-水印.webp', title:'要抱抱~' },
        { src:'images/图集/q版表情包/谢谢-水印.webp', title:'谢谢' },
        { src:'images/图集/q版表情包/？？？-水印.webp', title:'？？？' }
      ],
    },
    {
      title: '废稿回收站 · 落选也好看',
      desc: '没能入选正稿、但舍不得删的优质废稿',
      cover: 'images/图集/一些优质的废稿/image-1-水印.webp',
      images: [
        { src:'images/图集/一些优质的废稿/image-1-水印.webp', title:'image-1' },
        { src:'images/图集/一些优质的废稿/image-10-水印.webp', title:'image-10' },
        { src:'images/图集/一些优质的废稿/image-11-水印.webp', title:'image-11' },
        { src:'images/图集/一些优质的废稿/image-12-水印.webp', title:'image-12' },
        { src:'images/图集/一些优质的废稿/image-13-水印.webp', title:'image-13' },
        { src:'images/图集/一些优质的废稿/image-14-水印.webp', title:'image-14' },
        { src:'images/图集/一些优质的废稿/image-15-水印.webp', title:'image-15' },
        { src:'images/图集/一些优质的废稿/image-2-水印.webp', title:'image-2' },
        { src:'images/图集/一些优质的废稿/image-3-水印.webp', title:'image-3' },
        { src:'images/图集/一些优质的废稿/image-4-水印.webp', title:'image-4' },
        { src:'images/图集/一些优质的废稿/image-5-水印.webp', title:'image-5' },
        { src:'images/图集/一些优质的废稿/image-6-水印.webp', title:'image-6' },
        { src:'images/图集/一些优质的废稿/image-7-水印.webp', title:'image-7' },
        { src:'images/图集/一些优质的废稿/image-8-水印.webp', title:'image-8' },
        { src:'images/图集/一些优质的废稿/image-9-水印.webp', title:'image-9' },
        { src:'images/图集/一些优质的废稿/图片 6-水印.webp', title:'图片 6' },
        { src:'images/图集/一些优质的废稿/图片 9-水印.webp', title:'图片 9' },
        { src:'images/图集/一些优质的废稿/扑克牌？-水印.webp', title:'扑克牌？' }
      ],
    },
    {
      title: '午后茶歇 · 慵懒时光',
      desc: '阳光、茶点与无所事事的好天气',
      cover: 'images/图集/休闲午后/休闲的午后-1-水印.webp',
      images: [
        { src:'images/图集/休闲午后/休闲的午后-1-水印.webp', title:'休闲的午后-1' },
        { src:'images/图集/休闲午后/休闲的午后-2-水印.webp', title:'休闲的午后-2' },
        { src:'images/图集/休闲午后/休闲的午后-3-水印.webp', title:'休闲的午后-3' },
        { src:'images/图集/休闲午后/休闲的午后-4-水印.webp', title:'休闲的午后-4' },
        { src:'images/图集/休闲午后/休闲的午后-5-水印.webp', title:'休闲的午后-5' },
        { src:'images/图集/休闲午后/休闲的午后-6-水印.webp', title:'休闲的午后-6' }
      ],
    },
    {
      title: '暗夜哥特 · 睡衣物语',
      desc: '黑色蕾丝与蝴蝶结的哥特系睡衣',
      cover: 'images/图集/哥特睡衣/哥特睡衣 (1)-水印.webp',
      images: [
        { src:'images/图集/哥特睡衣/哥特睡衣 (1)-水印.webp', title:'哥特睡衣 (1)' },
        { src:'images/图集/哥特睡衣/哥特睡衣 (2)-水印.webp', title:'哥特睡衣 (2)' },
        { src:'images/图集/哥特睡衣/哥特睡衣 (3)-水印.webp', title:'哥特睡衣 (3)' },
        { src:'images/图集/哥特睡衣/哥特睡衣 (4)-水印.webp', title:'哥特睡衣 (4)' },
        { src:'images/图集/哥特睡衣/哥特睡衣 (5)-水印.webp', title:'哥特睡衣 (5)' }
      ],
    },
    {
      title: '雪夜圣诞 · 冬日礼赞',
      desc: '圣诞树与雪花，冬日限定造型',
      cover: 'images/图集/圣诞/圣诞 (1)-水印.webp',
      images: [
        { src:'images/图集/圣诞/圣诞 (1)-水印.webp', title:'圣诞 (1)' },
        { src:'images/图集/圣诞/圣诞 (2)-水印.webp', title:'圣诞 (2)' },
        { src:'images/图集/圣诞/圣诞 (3)-水印.webp', title:'圣诞 (3)' },
        { src:'images/图集/圣诞/圣诞 (4)-水印.webp', title:'圣诞 (4)' },
        { src:'images/图集/圣诞/圣诞 (5)-水印.webp', title:'圣诞 (5)' }
      ],
    },
    {
      title: '青春校园 · 同级生',
      desc: '如果和她是同班同学的话……',
      cover: 'images/图集/校园/校园 (1)-水印.webp',
      images: [
        { src:'images/图集/校园/校园 (1)-水印.webp', title:'校园 (1)' },
        { src:'images/图集/校园/校园 (2)-水印.webp', title:'校园 (2)' },
        { src:'images/图集/校园/校园 (3)-水印.webp', title:'校园 (3)' },
        { src:'images/图集/校园/校园 (4)-水印.webp', title:'校园 (4)' },
        { src:'images/图集/校园/校园 (5)-水印.webp', title:'校园 (5)' },
        { src:'images/图集/校园/校园 (6)-水印.webp', title:'校园 (6)' }
      ],
    },
    {
      title: '水彩森林 · 秘境漫步',
      desc: '水彩风森林幻想，含横版壁纸与无字版',
      cover: 'images/图集/水彩森林/水彩森林-1-水印.webp',
      images: [
        { src:'images/图集/水彩森林/水彩森林-1-水印.webp', title:'水彩森林-1' },
        { src:'images/图集/水彩森林/水彩森林-2-水印.webp', title:'水彩森林-2' },
        { src:'images/图集/水彩森林/水彩森林-3-水印.webp', title:'水彩森林-3' },
        { src:'images/图集/水彩森林/水彩森林-4-水印.webp', title:'水彩森林-4' },
        { src:'images/图集/水彩森林/水彩森林-5-水印.webp', title:'水彩森林-5' },
        { src:'images/图集/水彩森林/水彩森林-6-水印.webp', title:'水彩森林-6' },
        { src:'images/图集/水彩森林/水彩森林-横 (1)-水印.webp', title:'水彩森林-横 (1)' },
        { src:'images/图集/水彩森林/水彩森林-横 (2)-水印.webp', title:'水彩森林-横 (2)' },
        { src:'images/图集/水彩森林/水彩森林-横 (3)-水印.webp', title:'水彩森林-横 (3)' },
        { src:'images/图集/水彩森林/水彩森林-横 (4)-水印.webp', title:'水彩森林-横 (4)' },
        { src:'images/图集/水彩森林/水彩森林-横 (5)-水印.webp', title:'水彩森林-横 (5)' },
        { src:'images/图集/水彩森林/水彩森林，去文字 (1)-水印.webp', title:'水彩森林，去文字 (1)' },
        { src:'images/图集/水彩森林/水彩森林，去文字 (2)-水印.webp', title:'水彩森林，去文字 (2)' },
        { src:'images/图集/水彩森林/水彩森林，去文字 (3)-水印.webp', title:'水彩森林，去文字 (3)' }
      ],
    },
    {
      title: '盛夏沙滩 · 泳装假期',
      desc: '阳光、海浪与夏日限定泳装',
      cover: 'images/图集/沙滩泳装/沙滩泳装-5-水印.webp',
      images: [
        { src:'images/图集/沙滩泳装/沙滩泳装-5-水印.webp', title:'沙滩泳装-5' },
        { src:'images/图集/沙滩泳装/泳装沙滩-1-水印.webp', title:'泳装沙滩-1' },
        { src:'images/图集/沙滩泳装/泳装沙滩-2-水印.webp', title:'泳装沙滩-2' },
        { src:'images/图集/沙滩泳装/泳装沙滩-3-水印.webp', title:'泳装沙滩-3' },
        { src:'images/图集/沙滩泳装/泳装沙滩-4-水印.webp', title:'泳装沙滩-4' }
      ],
    },
    {
      title: '舞台之上 · 演出现场',
      desc: '演唱会舞台造型，为舞台而生',
      cover: 'images/图集/演出/演出-1-水印.webp',
      images: [
        { src:'images/图集/演出/演出-1-水印.webp', title:'演出-1' },
        { src:'images/图集/演出/演出-2-水印.webp', title:'演出-2' },
        { src:'images/图集/演出/演出-3-水印.webp', title:'演出-3' },
        { src:'images/图集/演出/演出-4-水印.webp', title:'演出-4' },
        { src:'images/图集/演出/演出-5-水印.webp', title:'演出-5' }
      ],
    },
    {
      title: '夏夜花火 · 烟火大会',
      desc: '花火与浴衣，夏夜最亮的一颗星',
      cover: 'images/图集/烟火晚会/烟火晚会-1-水印.webp',
      images: [
        { src:'images/图集/烟火晚会/烟火晚会-1-水印.webp', title:'烟火晚会-1' },
        { src:'images/图集/烟火晚会/烟火晚会-2-水印.webp', title:'烟火晚会-2' },
        { src:'images/图集/烟火晚会/烟火晚会-3-水印.webp', title:'烟火晚会-3' },
        { src:'images/图集/烟火晚会/烟火晚会-4-水印.webp', title:'烟火晚会-4' },
        { src:'images/图集/烟火晚会/烟火晚会-5-水印.webp', title:'烟火晚会-5' }
      ],
    },
    {
      title: '秘密特工 · 小汉堡出击',
      desc: 'Q 版小特工，可爱执行秘密任务',
      cover: 'images/图集/特工，可爱/特工-小汉堡 (1)-水印.webp',
      images: [
        { src:'images/图集/特工，可爱/特工-小汉堡 (1)-水印.webp', title:'特工-小汉堡 (1)' },
        { src:'images/图集/特工，可爱/特工-小汉堡 (2)-水印.webp', title:'特工-小汉堡 (2)' },
        { src:'images/图集/特工，可爱/特工-小汉堡 (3)-水印.webp', title:'特工-小汉堡 (3)' },
        { src:'images/图集/特工，可爱/特工-小汉堡 (4)-水印.webp', title:'特工-小汉堡 (4)' },
        { src:'images/图集/特工，可爱/特工-小汉堡 (5)-水印.webp', title:'特工-小汉堡 (5)' },
        { src:'images/图集/特工，可爱/特工-小汉堡 (6)-水印.webp', title:'特工-小汉堡 (6)' }
      ],
    },
    {
      title: '秘密特工 · 大姐姐版',
      desc: '成熟版特工造型，气场全开',
      cover: 'images/图集/特工，大姐姐/特工姐姐 (1)-水印.webp',
      images: [
        { src:'images/图集/特工，大姐姐/特工姐姐 (1)-水印.webp', title:'特工姐姐 (1)' },
        { src:'images/图集/特工，大姐姐/特工姐姐 (2)-水印.webp', title:'特工姐姐 (2)' },
        { src:'images/图集/特工，大姐姐/特工姐姐 (3)-水印.webp', title:'特工姐姐 (3)' },
        { src:'images/图集/特工，大姐姐/特工姐姐 (4)-水印.webp', title:'特工姐姐 (4)' },
        { src:'images/图集/特工，大姐姐/特工姐姐 (5)-水印.webp', title:'特工姐姐 (5)' },
        { src:'images/图集/特工，大姐姐/特工姐姐 (6)-水印.webp', title:'特工姐姐 (6)' }
      ],
    },
    {
      title: '遗迹探险 · 泳装特辑',
      desc: '古代遗迹中的清凉一夏',
      cover: 'images/图集/遗迹泳装/遗迹泳装-1-水印.webp',
      images: [
        { src:'images/图集/遗迹泳装/遗迹泳装-1-水印.webp', title:'遗迹泳装-1' },
        { src:'images/图集/遗迹泳装/遗迹泳装-2-水印.webp', title:'遗迹泳装-2' },
        { src:'images/图集/遗迹泳装/遗迹泳装-3-水印.webp', title:'遗迹泳装-3' },
        { src:'images/图集/遗迹泳装/遗迹泳装-4-水印.webp', title:'遗迹泳装-4' },
        { src:'images/图集/遗迹泳装/遗迹泳装-5-水印.webp', title:'遗迹泳装-5' }
      ],
    },
    {
      title: '演唱会门票 · 未来之约',
      desc: '一张来自未来的演唱会门票设计稿',
      cover: 'images/图集/门票/正面草图-水印.webp',
      images: [
        { src:'images/图集/门票/正面草图-水印.webp', title:'正面草图' },
        { src:'images/图集/门票/背面草图-水印.webp', title:'背面草图' },
        { src:'images/图集/门票/背面草图_Paz超分模型 2k-水印.webp', title:'背面草图_Paz超分模型 2k' },
        { src:'images/图集/门票/门票正面-水印.webp', title:'门票正面' },
        { src:'images/图集/门票/门票背面-水印.webp', title:'门票背面' }
      ],
    },
    {
      title: '闺房秘事 · 秘密时光',
      desc: '居家的私密小日常',
      cover: 'images/图集/闺房秘事/闺房秘事 (1)-水印.webp',
      images: [
        { src:'images/图集/闺房秘事/闺房秘事 (1)-水印.webp', title:'闺房秘事 (1)' },
        { src:'images/图集/闺房秘事/闺房秘事 (2)-水印.webp', title:'闺房秘事 (2)' },
        { src:'images/图集/闺房秘事/闺房秘事 (3)-水印.webp', title:'闺房秘事 (3)' },
        { src:'images/图集/闺房秘事/闺房秘事 (4)-水印.webp', title:'闺房秘事 (4)' },
        { src:'images/图集/闺房秘事/闺房秘事 (5)-水印.webp', title:'闺房秘事 (5)' }
      ],
    },
    {
      title: '闺房秘事 · 睡衣加更',
      desc: '睡衣版闺房时光，晚安前看一看',
      cover: 'images/图集/闺房秘事睡衣/闺房秘事-睡衣 (1)-水印.webp',
      images: [
        { src:'images/图集/闺房秘事睡衣/闺房秘事-睡衣 (1)-水印.webp', title:'闺房秘事-睡衣 (1)' },
        { src:'images/图集/闺房秘事睡衣/闺房秘事-睡衣 (2)-水印.webp', title:'闺房秘事-睡衣 (2)' },
        { src:'images/图集/闺房秘事睡衣/闺房秘事-睡衣 (3)-水印.webp', title:'闺房秘事-睡衣 (3)' },
        { src:'images/图集/闺房秘事睡衣/闺房秘事-睡衣 (4)-水印.webp', title:'闺房秘事-睡衣 (4)' },
        { src:'images/图集/闺房秘事睡衣/闺房秘事-睡衣 (5)-水印.webp', title:'闺房秘事-睡衣 (5)' }
      ],
    },
    {
      title: '九九×汉堡 · 圣诞合辑',
      desc: '九九与汉堡的双人圣诞主题图',
      cover: 'images/图集/九九汉堡，圣诞/image-1.webp',
      images: [
        { src:'images/图集/九九汉堡，圣诞/image-1.webp', title:'圣诞合辑-1' },
        { src:'images/图集/九九汉堡，圣诞/image-2.webp', title:'圣诞合辑-2' },
        { src:'images/图集/九九汉堡，圣诞/未命名媒体_智能编辑-1.webp', title:'圣诞合辑-3' },
        { src:'images/图集/九九汉堡，圣诞/未命名媒体_智能编辑-2.webp', title:'圣诞合辑-4' },
        { src:'images/图集/九九汉堡，圣诞/未命名媒体_智能编辑_智能编辑.webp', title:'圣诞合辑-5' },
        { src:'images/图集/九九汉堡，圣诞/未命名媒体_智能编辑_智能编辑_智能编辑.webp', title:'圣诞合辑-6' }
      ],
    },
    {
      title: '新春贺岁 · 年味正浓',
      desc: '新春主题贺图，红红火火过大年',
      cover: 'images/图集/春节/image.webp',
      images: [
        { src:'images/图集/春节/image.webp', title:'新春贺图-1' },
        { src:'images/图集/春节/图片 243.webp', title:'新春贺图-2' },
        { src:'images/图集/春节/图片 244_智能编辑.webp', title:'新春贺图-3' },
        { src:'images/图集/春节/图片 250.webp', title:'新春贺图-4' },
        { src:'images/图集/春节/未命名媒体_智能编辑.webp', title:'新春贺图-5' }
      ],
    },
    {
      title: '梦幻舞会 · 午夜圆舞',
      desc: '舞会主题造型，裙摆旋转的午夜',
      cover: 'images/图集/舞会/image-1.webp',
      images: [
        { src:'images/图集/舞会/image-1.webp', title:'梦幻舞会-1' },
        { src:'images/图集/舞会/image-2.webp', title:'梦幻舞会-2' },
        { src:'images/图集/舞会/image-3.webp', title:'梦幻舞会-3' },
        { src:'images/图集/舞会/图片 221_智能编辑.webp', title:'梦幻舞会-4' },
        { src:'images/图集/舞会/图片 226_智能编辑.webp', title:'梦幻舞会-5' },
        { src:'images/图集/舞会/图片 238_智能编辑.webp', title:'梦幻舞会-6' }
      ],
    },
    // 新画集：在 images/图集/ 下新建文件夹放图，然后照上面格式加一组（或让我帮你生成）
  ],
  /* ─────────────────────────────────────────────
     四点五、个人翻唱作品（画廊下方板块）
     加翻唱：复制一条，把 url 换成 B 站视频链接即可。
     封面不用一张张传：在网站文件夹里运行一次
       node scripts/update-covers.mjs
     脚本会自动抓取封面存进 covers.json（需随网站一起上传）。
     note 是卡片下方的小字（比如「直播切片」「投稿」），可留空 ''。
     ───────────────────────────────────────────── */
  COVERS: [
    { title:'《这世界那么多人》', url:'https://www.bilibili.com/video/BV1nRg36hEwd', note:'灯灯专属冠歌 · 6,058 播放' },
    { title:'《恨海情天》', url:'https://www.bilibili.com/video/BV1UXYt6jE6m', note:'少御音 · 5,660 播放' },
    { title:'《大喜》', url:'https://www.bilibili.com/video/BV1cQ8g6VEVP', note:'超甜翻唱 · 3,581 播放' },
    { title:'《无情画》', url:'https://www.bilibili.com/video/BV1MPno68Enf', note:'顶级少御音 · 3,519 播放' },
    { title:'《爱似水仙》', url:'https://www.bilibili.com/video/BV1P3Yy6JEwZ', note:'治愈翻唱 · 3,210 播放' },
    { title:'《明知故犯》', url:'https://www.bilibili.com/video/BV1UAno6FEMH', note:'深情翻唱 · 3,084 播放' },
    { title:'《坏女孩》', url:'https://www.bilibili.com/video/BV1YDgW6QEfT', note:'超甜翻唱 · 2,809 播放' },
    { title:'《在银河中孤独摇摆》', url:'https://www.bilibili.com/video/BV1hLtG6ZEqZ', note:'甜妹倾情 · 2,616 播放' },
  ],

  /* ════════════════════════════════════════════
     ★★★ 积分榜（最常改的就是这里）★★★
     ════════════════════════════════════════════ */
  // 「积分登记板」——每人一条，格式：
  //   { name:'昵称', points:积分, avatar:'🙂', image:'' },
  // · 改积分：直接改 points: 后面的数字
  // · 加人：复制一条粘到最下面（顺序无所谓，页面会自动按积分从高到低排）
  // · 删人：把那一整行删掉
  // · 有头像照片时：把图片放进 images\ 文件夹，image 填 'images/xxx.webp'；
  //   没照片就保持 image:''，会显示 avatar 里的 🙂 表情
  POINTS_BOARD: [
    { name:'uu噔登噔灯uu', points:2000, avatar:'🙂', image:'images/fans/登登.webp' },
    { name:'量子的赞歌', points:2000, avatar:'🙂', image:'images/fans/量子的赞歌.webp' },
    { name:'此生比嫁高锰酸钾', points:2000, avatar:'🙂', image:'images/fans/高锰酸钾.webp' },
    { name:'冷夜之殇', points:1500, avatar:'🙂', image:'images/fans/冷夜之殇.webp' },
    { name:'少卿sama', points:1500, avatar:'🙂', image:'' },
    { name:'余生不爱哭', points:1000, avatar:'🙂', image:'images/fans/余生不爱哭.webp' },
 ],

  /* ─────────────────────────────────────────────
     五、周边列表
     加周边：复制一条改内容；换图：image 填 'images/xxx.webp'
     多图翻页：把 image 换成 images:['图1.jpg','图2.jpg']（详情窗口可左右翻页）
     status 只能是：'现货' / '预售中' / '已售罄'
     （本应援站周边只凭积分兑换，不显示价格）
     ───────────────────────────────────────────── */
  GOODS: [
    { name:'蒋涵uu 1st 立牌·九九', points:200, category:'亚克力立牌', status:'现货', image:'images/周边/九九立牌.webp', desc:'出道纪念款立牌，九九经典造型，高约 15cm。' },
    { name:'汉堡立牌', points:200, category:'亚克力立牌', status:'现货', image:'images/周边/汉堡立牌.webp', desc:'汉堡主题立牌，干饭人必备桌面伙伴。' },
    { name:'表情包立牌', points:150, category:'亚克力立牌', status:'现货', image:'images/周边/表情包立牌.webp', desc:'Q 版表情包实体化立牌，摆在桌上天天好心情。' },
    { name:'夏日午后吧唧', points:100, category:'徽章', status:'现货', image:'images/周边/吧唧-夏日午后.webp', desc:'「休闲午后」主题徽章，阳光下会闪闪发光。' },
    { name:'汉堡异形抱枕', points:400, category:'抱枕', status:'预售中', image:'images/周边/抱枕.webp', desc:'40cm 汉堡造型抱枕，软到不想起床。' },
    { name:'泳装汉堡九九抱枕', points:400, category:'抱枕', status:'预售中', image:'images/周边/泳装汉堡九九.webp', desc:'沙滩泳装限定款抱枕，夏天抱刚刚好。' },
    { name:'烟火晚会明信片', points:50, category:'明信片', status:'现货', image:'images/周边/烟火晚会明信片.webp', desc:'「烟火晚会」主题明信片，夜空和花火都在上面。' },
    { name:'遗迹泳装明信片', points:50, category:'明信片', status:'现货', image:'images/周边/遗迹泳装明信片.webp', desc:'「遗迹泳装」主题明信片，神秘又清凉。' },
    { name:'蒋涵演唱会门票', points:600, category:'其他', status:'现货', images:['images/周边/门票正面.webp','images/周边/门票背面.webp'], desc:'一张来自未来的蒋涵演唱会门票（正反面展示），说不定还真能使用。' },
    { name:'表情包Vol.1', points:30, category:'数字周边', status:'现货', image:'images/周边/表情包.webp', desc:'初始版 Q 版表情包 14 张 + Q 版立绘，聊天必备。' },
  ],
  GOODS_CATEGORIES: ['全部','亚克力立牌','徽章','抱枕','明信片','数字周边','其他'],

  /* ─────────────────────────────────────────────
     六、留言箱配置（不改代码可跳过）
     embedCode 留空 = 显示「信箱筹备中」占位
     ───────────────────────────────────────────── */
  MAILBOX: {
    provider: 'jinshuju',   // 'jinshuju' 或 'tally'
    embedCode: '',          // 粘贴表单后台的完整嵌入代码；留空则显示「信箱筹备中」
    formUrl: 'https://jinshuju.example.com/f/mianmian',  // 表单直链（备用按钮，始终显示）
    height: 680,            // 嵌入容器高度（px），按实际表单调整
  },

  /* ─────────────────────────────────────────────
     七、公开留言墙（精选展示）
     加一条：复制一行改内容
     ───────────────────────────────────────────── */
  PUBLIC_MESSAGES: [
    { text:'汉堡的《不灵不灵》我听了整整一个礼拜！', from:'uu噔登噔灯uu' },
    { text:'第一次进直播间就被治愈了，以后要一直唱下去呀！', from:'ACG-777' },
    { text:'游戏下饭是真的，看你打 王者我多吃了一碗饭。', from:'暮雪' },
    { text:'出道1周年快乐！下一个1年也一起走吧。', from:'余生不爱哭' },
    { text:'觉得放着不管这孩子被人卖了还得帮人数钱。', from:'冷夜之殇' },
    { text:'汉堡憨包憨八嘎～可爱可耐老克爱～。', from:'少卿sama' },
    { text:'希望以后的路我们一起走下去。', from:'四月落雪' },
    { text:'很喜欢安安静静听汉堡唱歌，在这里觉得很放松。', from:'量子的赞歌' }, 
    { text:'唱的好里面最甜的，甜妹里唱的最好的。', from:'天际sama' },
  ],

  // —— 背景弹幕（粉丝留言会以弹幕形式在网站背景缓缓飘过）——
  DANMAKU: {
    enabled: true,              // 总开关：改成 false 可关闭弹幕背景
    showPublicMessages: true,   // true = 上面的留言内容也当弹幕；false = 只用下面的自定义弹幕
    extra: [                    // 自定义弹幕文字，想加几条加几条
      '下午 3 点，直播间不见不散 ☁',
      '蒋涵放心飞，汉堡永相随 🍔',
      '深夜歌回 yyds 🌸',
      '三傻三傻，你是最傻',
    ],
  },

  /* ─────────────────────────────────────────────
     背景音乐（右下角悬浮小唱片）
     把音频文件（mp3/ogg/m4a）放进 music 文件夹，在下面列表加一行：
       { src:'music/文件名.mp3', title:'歌名' },
     单击唱片 = 播放 / 暂停；双击唱片 = 切下一首；播完自动切下一首。
     ───────────────────────────────────────────── */
  MUSIC: {
    enabled: true,          // false = 隐藏唱片按钮
    tracks: [               // 播放列表，按顺序播放，可随意增删
      { src:'music/水为媒-翻唱.mp3', title:'《水为媒》翻唱' },
      { src:'music/柠檬物语.mp3',   title:'《柠檬物语》' },
      { src:'music/草莓物语.mp3',   title:'《草莓物语》' },
      { src:'music/蜜桃物语.mp3',   title:'《蜜桃物语》' },
    ],
  },

  /* ─────────────────────────────────────────────
     八、名人堂
     ───────────────────────────────────────────── */
  HALL_MOMENTS: [
    { date:'2025-07-01', title:'出道首播', desc:'什么都不懂的初配信，300 人见证了蒋涵uu的诞生。', image:'' },
    { date:'2025-10-06', title:'第一个中秋节！', desc:'粉丝怎么又是要月饼，又是张飞赏月，又是黑丝的。。。。', image:'' },
    { date:'2025-11-15', title:'100天庆典', desc:'不知不觉已经陪伴大家这么多天了。这一条动态竟然没人评论，伤心(ㄒoㄒ)', image:'' },
    { date:'2026-02-19', title:'直播的低谷', desc:'当一个涵无助的在用手机直播的时候没想到还有爱我的你们', image:'' },
    { date:'2026-05-20', title:'什么！竟然是520！', desc:'第一个和大家一起过的520。', image:'' },
    { date:'2026-07-17', title:'出道一周年纪念回', desc:'转眼间一周年啦，欢迎大家来捧场，谢谢大家的信件，感动得稀里哗啦的。', image:'' },
    { date:'2026-07-22', title:'谢谢大家的支持。我们有私皮了，今天是私皮回！', image:'' },
    { date:'2026-09-01', title:'今天是个很有纪念意义的一天。我们高峰期人气榜第一了！好多好多人！', image:'' },
    { date:'2026-10-31', title:'汉堡的生日！谢谢大家的陪伴！', image:'' },
  ],

  HALL_THANKS: [
    { name:'余生不爱哭', title:'黑粉', avatar:'🙂', image:'images/fans/余生不爱哭.webp', thanks:'我们第一个周年的之后才算是正式认识呢。' },
    { name:'uu噔登噔灯uu', title:'背の男人', avatar:'🙂', image:'images/fans/登登.webp', thanks:'什么，竟惹，竟惹是哪个男人！' },
    { name:'高锰酸钾', title:'有梦想的娃', avatar:'🙂', image:'images/fans/高锰酸钾.webp', thanks:'巴山楚水凄凉地。高锰酸钾制氧气' },
    { name:'冷夜之殇', title:'人妻票之王', avatar:'🙂', image:'images/fans/冷夜之殇.webp', thanks:'古希腊掌管人妻票的神' },
    { name:'少卿sama', title:'死变态', avatar:'🙂', image:'', thanks:'没素质的萝莉控死变态' },
    { name:'ACG-777', title:'神秘金主', avatar:'🙂', image:'images/fans/ACG-777.webp', thanks:'上古老资历！！77哥！' },
    { name:'量子的赞歌', title:'呆呆', avatar:'🙂', image:'images/fans/量子的赞歌.webp', thanks:'遍历万千路径，走向一场注定' },
    { name:'临江见暮雪', title:'神秘金主', avatar:'🙂', image:'images/fans/暮雪.webp', thanks:'暮雪宝宝永远开心！' },
    { name:'四月落雪', title:'叮叮当当', avatar:'🙂', image:'images/fans/暮雪.webp', thanks:'叮叮当当QQ响起竟是落雪nayo'},
    { name:'天际sama', title:'天际sama', avatar:'🙂', image:'images/fans/天际.webp', thanks:'我最爱汉堡了！'},
    { name:'挖机', title:'Burger lover', avatar:'🙂', image:'images/fans/挖机.webp', thanks:'世界第一蒋涵公主殿下!！'},
    { name:'纯钧亦为秋筠', title:'鞋袜品鉴官', avatar:'🙂', image:'images/fans/纯钧亦为秋筠.webp', thanks:'我爱白丝！！！我爱Loli！！'},
  ],

  /* ════════════════════════════════════════════
     ★★★ 直播日程（最常改的就是这里）★★★
     ════════════════════════════════════════════
     当前为每周固定直播（周一~周五 15:00，周六日 20:00，自动生成）。
     临时加场 / 活动 / 单独休息：在 SCHEDULE 列表里加带 date 的条目即可，
     会优先显示；休息日用 type:'rest'，会盖掉当天的直播标记。
     写法示例：
  SCHEDULE: [
    { date:'2026-12-25', title:'圣诞休息', type:'rest' },
    { date:'2026-12-26', time:'20:00', title:'周年特别歌回', type:'event' },
  ],
     ── 写法说明 ──
     单日条目：{ date:'2026-11-28', time:'20:00', title:'歌回', type:'live' }
       · date = 日期（年-月-日），time = 开播时间（可留空表示全天），title = 标题
       · type 三选一：live（直播·粉点）/ event（活动·蓝点）/ rest（休息·灰点+休字）
     每周固定条目：{ weekday:0~6, time:'15:00', title:'日常直播', type:'live', repeat:'weekly' }
       · weekday 0=周日 1=周一 … 6=周六；repeat:'weekly' 表示每周自动重复
     ─────────────────────────────────────────── */
  SCHEDULE: [
    { weekday:1, time:'15:00', title:'日常直播', type:'live', repeat:'weekly' },
    { weekday:2, time:'15:00', title:'日常直播', type:'live', repeat:'weekly' },
    { weekday:3, time:'15:00', title:'日常直播', type:'live', repeat:'weekly' },
    { weekday:4, time:'15:00', title:'日常直播', type:'live', repeat:'weekly' },
    { weekday:5, time:'15:00', title:'日常直播', type:'live', repeat:'weekly' },
    { weekday:6, time:'20:00', title:'周末直播', type:'live', repeat:'weekly' },
    { weekday:0, time:'20:00', title:'周末直播', type:'live', repeat:'weekly' },
  ],

  /* ─────────────────────────────────────────────
     固定休息日开关（每周自动重复，不用写进上面的日程列表）
     ───────────────────────────────────────────── */
  WEEKLY_REST: {
    enabled: false,        // true = 开启每周固定休息；false = 关闭
    weekday: 1,           // 周几休息：0=周日 1=周一 2=周二 … 6=周六
    title: '固定休息日',   // 日历上显示的名字
  },
};
