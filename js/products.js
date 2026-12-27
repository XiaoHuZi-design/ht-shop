(function (global) {
  'use strict';

  /**
   * ============================================================
   * HT-LIBRA 数字小店配置中心（改这一个文件即可管理全站商品与收款）
   * ============================================================
   * 上线收钱只需 2 步：
   * 1. 把你的微信/收款二维码放到 assets/wechat-qr.png，并把下方 qrImage 改成 './assets/wechat-qr.png'
   * 2. 填上你的 wechatId（或给每个商品填上小红书店铺 / 爱发电 / 闲鱼 / 面包多链接 buyUrl）
   */
  const SHOP_CONFIG = {
    creatorName: 'XiaoHuZi · 独立开发者',
    creatorRole: '全栈产品 / 跨端应用 / 爆款互动网页',
    creatorBio:
      '专注打造低成本、高颜值的轻量化数字产品：从 uni-app 跨端应用、爆款 H5 互动小游戏，到零服务器费用的个人站点矩阵。',

    // 联系方式（填上后会在收银弹窗自动展示，并随商品暗号一起复制）
    wechatId: '', // 例如：'ht_libra_dev'（填入后立即生效）
    xiaohongshu: '', // 例如：'小红书号：XXXXXX'
    email: '', // 例如：'hi@ht-libra.top'
    github: 'https://github.com/XiaoHuZi-design',

    // 二维码路径：把图片放进 assets/wechat-qr.png 后取消注释或填写路径
    qrImage: '', // 例如：'./assets/wechat-qr.png'
  };

  const CATEGORY_META = {
    source: { label: '📦 源码与模板', short: '源码模板' },
    course: { label: '🎓 专栏与教程', short: '实战教程' },
    service: { label: '🤝 咨询与定制', short: '定制咨询' },
  };

  const PRODUCTS = [
    {
      id: 'libra-game-source',
      code: 'HT-GAME-01',
      category: 'source',
      featuredFrom: 'game',
      badge: '🔥 小红书引流同款',
      hot: true,
      emoji: '⚖️',
      bg: 'linear-gradient(135deg, #FDF1DF 0%, #F8DFC0 100%)',
      title: '《别让天秤翻车》小红书爆款网页小游戏完整源码',
      summary:
        'game.ht-libra.top 正在运行的完整源码！原生 HTML5 Canvas 物理引擎 + 22 种打工人梗筹码 + 3:4 诊断书海报生成器，零后端秒部署。',
      price: '¥29',
      origPrice: '¥59',
      delivery: '⚡ 源码包 + 部署教程（支持二开改文案）',
      tags: ['纯前端零服务器', '自带海报裂变', 'WebAudio音效'],
      demoUrl: 'https://game.ht-libra.top/',
      buyUrl: '', // 可填爱发电 / 小红书店铺 / 闲鱼 / 面包多链接
      deliverables: [
        '完整无混淆 HTML / CSS / JS 源码（含物理引擎与触控适配）',
        '3:4 小红书《人生失衡诊断书》高分 Canvas 海报生成模块',
        '每日同款挑战确定性种子算法 + 22 种可自由替换的筹码词库',
        '《5分钟零成本部署到自己的域名 / GitHub Pages》图文指南',
      ],
    },
    {
      id: 'family-tree-app',
      code: 'HT-APP-02',
      category: 'source',
      badge: '🌳 跨端全栈成品',
      hot: true,
      emoji: '🌳',
      bg: 'linear-gradient(135deg, #E3F5EB 0%, #CBEAD9 100%)',
      title: 'uni-app 家族树 App + H5 完整前后端源码',
      summary:
        'Vue 3 + TypeScript + uniCloud 支付宝免费云空间！含智能辈分重排、多人协作认领、亲友动态、私聊与零成本安卓自动更新系统。',
      price: '¥49',
      origPrice: '¥129',
      delivery: '⚡ 完整工程源码 + 云数据库 Schema',
      tags: ['Vue 3 + TS', '支付宝免费云端', '安卓APK打包'],
      demoUrl: 'https://ht-libra.top/family-tree/',
      buyUrl: '',
      deliverables: [
        'uni-app 前端完整工程（适配 Android App / Web H5 / 微信小程序）',
        'uniCloud 支付宝免费版云对象（co-user / co-family / co-moments / co-chat）',
        '智能亲属辈分推算与动态树形重排算法源码',
        '零成本安卓静默检测更新模块（version.json + 下载页模板）',
        '全套 HBuilderX 云打包、图标配置与隐私合规配置清单',
      ],
    },
    {
      id: 'shop-template-source',
      code: 'HT-SHOP-03',
      category: 'source',
      badge: '🛍️ 本站同款',
      hot: false,
      emoji: '🛍️',
      bg: 'linear-gradient(135deg, #F4EFE6 0%, #E7DDD0 100%)',
      title: '独立开发者极简个人数字商店模板（本站同款）',
      summary:
        '不想给平台交高额抽成和年费？拿回去改 1 个 products.js 文件就能上线你的数字橱窗，自带来源联动欢迎条、分类搜索与暗号收银台。',
      price: '¥19',
      origPrice: '¥39',
      delivery: '⚡ 纯静态源码 · 1分钟改配置上线',
      tags: ['单文件配置', '零平台抽成', '手机电脑自适应'],
      demoUrl: 'https://shop.ht-libra.top/',
      buyUrl: '',
      deliverables: [
        '本站完整前端源码（零框架依赖，国内打开极快）',
        '单文件 products.js 集中配置商品、价格、二维码与外链店铺',
        '支持 URL 参数来源识别（如 ?from=game 自动置顶高亮商品）',
        '零成本绑定自定义子域名 + 自动 HTTPS 部署清单',
      ],
    },
    {
      id: 'domain-matrix-guide',
      code: 'HT-DOC-04',
      category: 'course',
      badge: '🎓 保姆级实战',
      hot: false,
      emoji: '🗺️',
      bg: 'linear-gradient(135deg, #E3EEFA 0%, #CEE0F7 100%)',
      title: '《1个域名 ¥0 搭建 7 站个人产品矩阵实战手册》',
      summary:
        '如何把吃灰的几十元域名榨干价值？手把手带你用阿里云 DNS + GitHub Pages + 免费云空间，搭出游戏/商店/AI/文档全套站点矩阵。',
      price: '¥39',
      origPrice: '¥79',
      delivery: '⚡ 图文电子手册 + 配置脚本模板',
      tags: ['域名零成本变现', 'DNS防劫持', '小红书引流闭环'],
      demoUrl: '',
      buyUrl: '',
      deliverables: [
        '阿里云 / Cloudflare 多子域名解析 + 防子域名劫持安全配置指南',
        'GitHub Pages 多仓库绑定子域名与自动 HTTPS 排坑合集',
        '“爆款引流站 → 个人收银台 → 微信沉淀” 完整冷启动打法拆解',
        '小红书发帖避坑指南（封面比例、评论区引流话术与复用模板）',
      ],
    },
    {
      id: 'dev-consult-1v1',
      code: 'HT-SRV-05',
      category: 'service',
      badge: '💬 本人1v1答疑',
      hot: false,
      emoji: '🧠',
      bg: 'linear-gradient(135deg, #F3E8FC 0%, #E4D2FA 100%)',
      title: '1v1 技术排坑 / 独立项目上线与架构咨询（45分钟）',
      summary:
        '卡在 uni-app 打包、云开发报错、个人网站上线、毕设答辩或不知道怎么把想法做成可上线产品？直接语音/远程帮你理清并当场解决。',
      price: '¥99',
      origPrice: '¥149',
      delivery: '📅 预约时间 · 腾讯会议 / 微信语音',
      tags: ['uni-app排坑', '独立开发规划', '毕设/项目指导'],
      demoUrl: '',
      buyUrl: '',
      deliverables: [
        '45 分钟一对一深度沟通 / 共享屏幕实战排查',
        '帮你把成本压到最低的技术选型与免费云方案规划',
        '会后附带一份文字版行动清单（明确每一步怎么做）',
        '未解决核心问题可免费延长或全额退还',
      ],
    },
    {
      id: 'custom-mvp-dev',
      code: 'HT-CUSTOM-06',
      category: 'service',
      badge: '🚀 轻量定制开发',
      hot: false,
      emoji: '🛠️',
      bg: 'linear-gradient(135deg, #FDE8E6 0%, #F9D2CE 100%)',
      title: '轻量定制开发：互动 H5 / 个人工具站 / 小程序 MVP',
      summary:
        '想做专属品牌引流小游戏、活动海报生成器、个人展示官网或内部轻应用？按功能模块透明报价，交付全部干净源码与上线部署。',
      price: '¥499起',
      origPrice: '',
      delivery: '🤝 先聊需求再报价 · 不满意不收费',
      tags: ['引流小游戏定制', 'H5/App开发', '源码全额交付'],
      demoUrl: '',
      buyUrl: '',
      deliverables: [
        '1v1 需求梳理与交互原型确认，避免做偏返工',
        '前后端完整源码交付（部署到你自己的域名与账号下）',
        '上线后 14 天免费 Bug 修复与基础使用指导',
        '支持按节点分阶段确认验收，安全透明',
      ],
    },
  ];

  const FAQS = [
    {
      q: '1. 购买源码或教程后怎么发货？',
      a: '如果商品已绑定第三方店铺链接，付款后自动发网盘链接；如果是微信直连，发送暗号付款后我会在 10 分钟内（夜间次日早 9 点前）直接发你完整源码压缩包 + 部署文档。',
    },
    {
      q: '2. 我是新手，买了源码不会部署怎么办？',
      a: '每份源码都配了保姆级图文部署清单（0 门槛、零服务器费）。如果你按步骤操作遇到报错，直接截图发我微信，我会帮你定位解决。',
    },
    {
      q: '3. 源码可以用于自己的商业项目或自媒体引流吗？',
      a: '完全可以！你可以改品牌名、改文案、挂自己的收款码或用于小红书/抖音引流。唯一限制是不能把原封不动的源码包直接挂闲鱼/淘宝二次倒卖。',
    },
    {
      q: '4. 为什么数字虚拟商品不支持无理由退款？',
      a: '源码与电子资料具有可复制性，发出后恕不支持无理由退款。所以每个核心作品我都提供了真实在线 Demo，强烈建议你先点开免费体验满意后再下单！',
    },
  ];

  global.HTShopData = {
    SHOP_CONFIG,
    CATEGORY_META,
    PRODUCTS,
    FAQS,
  };
})(window);
