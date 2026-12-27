# 🛍️ HT-LIBRA 数字小店 (`shop.ht-libra.top`)

> 零月租、零抽成的个人数字产品橱窗与技术咨询收银台。
> 线上传送门：**https://shop.ht-libra.top**

## 1 分钟配置你的收款与联系方式
所有商品、价格、二维码和店铺外链都集中在 [`js/products.js`](./js/products.js) 一个文件里：

1. **放上你的微信/收款二维码**：
   - 把二维码图片保存为 `assets/wechat-qr.png`；
   - 打开 `js/products.js`，把 `SHOP_CONFIG.qrImage` 改为 `'./assets/wechat-qr.png'`，把 `SHOP_CONFIG.wechatId` 填上你的微信号。
2. **接入自动发货平台（可选）**：
   - 如果你在 **小红书店铺 / 爱发电 / 闲鱼 / 面包多** 上架了对应商品，只需把商品链接填到 `PRODUCTS` 对应条目的 `buyUrl` 里，收银弹窗就会自动出现「前往自助下单（自动发货）」主按钮！
3. **新增 / 修改商品**：
   - 直接在 `js/products.js` 的 `PRODUCTS` 数组里增删改，推送 `main` 分支后 30 秒自动生效。

## 与其他子域名的引流联动
- 从 `game.ht-libra.top` 点击导流按钮进入 `https://shop.ht-libra.top/?from=game` 时，页面顶部会自动弹出欢迎条，并将《别让天秤翻车》同款源码置顶高亮，提升转化率。
- 支持直接定位具体商品：`https://shop.ht-libra.top/?item=family-tree-app`。
