(function (global) {
  'use strict';

  /**
   * ============================================================
   * HT-LIBRA 数字小店配置中心（当前处于“筹备中”状态，橱窗已清空）
   * ============================================================
   * 以后准备好上架付费产品与收款方式时，只需：
   * 1. 填好下方的 wechatId / qrImage（或爱发电 / 小红书店铺 / 闲鱼链接）
   * 2. 把商品对象加进 PRODUCTS 数组（下面保留了 1 条注释模板）
   */
  const SHOP_CONFIG = {
    creatorName: 'XiaoHuZi · 独立开发者',
    creatorRole: '全栈产品 / 跨端应用 / 效率工具',
    creatorBio:
      '正在打磨 HT-LIBRA 个人产品矩阵。已开源的小工具与网页小游戏均可免费体验，后续将在这里陆续上架原创数字作品、精选专栏与工具服务。',

    // 支付与联系方式（以后正式开业时填写）
    wechatId: '',
    xiaohongshu: '',
    email: '',
    github: 'https://github.com/XiaoHuZi-design',
    qrImage: '', // 例如：'./assets/wechat-qr.png'
  };

  const CATEGORY_META = {
    source: { label: '📦 源码与模板', short: '源码模板' },
    course: { label: '🎓 专栏与教程', short: '实战教程' },
    service: { label: '🤝 咨询与定制', short: '定制咨询' },
  };

  /**
   * 商品列表（当前已全部下架，后续有正式商品与收款方式后再添加）
   *
   * 示例模板（需要上架时取消注释并修改即可）：
   * {
   *   id: 'demo-item-1',
   *   code: 'HT-01',
   *   category: 'source', // 'source' | 'course' | 'service'
   *   badge: '🔥 首发',
   *   hot: true,
   *   emoji: '⚡',
   *   bg: 'linear-gradient(135deg, #FDF1DF 0%, #F8DFC0 100%)',
   *   title: '你的正式商品名称',
   *   summary: '一句话说明解决了什么问题、包含哪些内容。',
   *   price: '¥29',
   *   origPrice: '¥59',
   *   delivery: '⚡ 自动发货 / 微信发货',
   *   tags: ['标签1', '标签2'],
   *   demoUrl: '',
   *   buyUrl: '', // 小红书店铺 / 爱发电 / 闲鱼 / 面包多链接
   *   deliverables: ['交付内容 1', '交付内容 2'],
   * }
   */
  const PRODUCTS = [];

  const FAQS = [
    {
      q: '1. 为什么橱窗里暂时没有商品？',
      a: '目前正在筹备首批真正值得付费的原创数字产品，并同步对接更省心的收款与自动发货方式。已经开源的作品（如家族树、天秤小游戏）都可以在下方「旗下站点矩阵」与 GitHub 免费使用。',
    },
    {
      q: '2. 以后会上架哪些类型的内容？',
      a: '计划陆续推出独立开发的精选效率工具、深度实战专栏/笔记、以及面向具体场景的付费模板与轻量定制服务。',
    },
    {
      q: '3. 以后会支持哪些支付与发货方式？',
      a: '正式开业后会接入小红书店铺 / 爱发电等自动发货通道，并支持微信/支付宝直连，确保下单即可拿到资源。',
    },
    {
      q: '4. 想提前交流或有合作想法怎么联系？',
      a: '可以通过右上角进入主站或 GitHub（XiaoHuZi-design）留言联系，正式联系方式也会随首批作品一起上线。',
    },
  ];

  global.HTShopData = {
    SHOP_CONFIG,
    CATEGORY_META,
    PRODUCTS,
    FAQS,
  };
})(window);
