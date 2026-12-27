(function () {
  'use strict';

  const { SHOP_CONFIG, CATEGORY_META, PRODUCTS, FAQS } = window.HTShopData;

  const elProductGrid = document.getElementById('product-grid');
  const elComingSoonPanel = document.getElementById('coming-soon-panel');
  const elEmptyState = document.getElementById('empty-state');
  const elFilterBar = document.getElementById('filter-bar');
  const elSearchInput = document.getElementById('search-input');
  const elSearchBox = elSearchInput ? elSearchInput.closest('.search-box') : null;
  const elFaqList = document.getElementById('faq-list');

  const elCreatorName = document.getElementById('creator-name');
  const elCreatorRole = document.getElementById('creator-role');
  const elCreatorBio = document.getElementById('creator-bio');
  const elBtnHeroContact = document.getElementById('btn-hero-contact');

  const elReferralBanner = document.getElementById('referral-banner');
  const elReferralText = document.getElementById('referral-text');
  const elBtnJumpFeatured = document.getElementById('btn-jump-featured');

  // Modal elements
  const elModal = document.getElementById('checkout-modal');
  const elBtnModalClose = document.getElementById('btn-modal-close');
  const elModalTag = document.getElementById('modal-tag');
  const elModalTitle = document.getElementById('modal-title');
  const elModalPrice = document.getElementById('modal-price');
  const elModalOrigPrice = document.getElementById('modal-orig-price');
  const elModalDelivery = document.getElementById('modal-delivery');
  const elModalDesc = document.getElementById('modal-desc');
  const elModalDeliverables = document.getElementById('modal-deliverables');
  const elExternalWrap = document.getElementById('external-buy-wrap');
  const elBtnExternalBuy = document.getElementById('btn-external-buy');
  const elModalQrImg = document.getElementById('modal-qr-img');
  const elModalQrPlaceholder = document.getElementById('modal-qr-placeholder');
  const elQrContactHint = document.getElementById('qr-contact-hint');
  const elModalContactMeta = document.getElementById('modal-contact-meta');
  const elBtnCopyOrder = document.getElementById('btn-copy-order');
  const elBtnModalDemo = document.getElementById('btn-modal-demo');
  const elToast = document.getElementById('toast');

  let activeCat = 'all';
  let searchTerm = '';
  let activeProduct = null;
  let highlightedId = null;

  function showToast(msg) {
    elToast.textContent = msg;
    elToast.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      elToast.classList.add('hidden');
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Init creator profile
  function initProfile() {
    elCreatorName.textContent = SHOP_CONFIG.creatorName;
    elCreatorRole.textContent = SHOP_CONFIG.creatorRole;
    elCreatorBio.textContent = SHOP_CONFIG.creatorBio;
  }

  // Detect referral source (?from=game or ?item=...)
  function initReferral() {
    const params = new URLSearchParams(window.location.search);
    const from = (params.get('from') || '').toLowerCase();
    const itemId = params.get('item');

    if (from.startsWith('game')) {
      const gameProduct = PRODUCTS.find((p) => p.featuredFrom === 'game');
      if (gameProduct) {
        highlightedId = gameProduct.id;
        elReferralText.textContent = '🎉 欢迎从《别让天秤翻车》来访！相关作品已为你置顶高亮';
        elReferralBanner.classList.remove('hidden');
        elBtnJumpFeatured.addEventListener('click', () => {
          const card = document.querySelector(`[data-product-id="${highlightedId}"]`);
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => openCheckoutModal(highlightedId), 350);
          }
        });
      } else {
        elReferralText.textContent = '🎉 欢迎从《别让天秤翻车》来访！小店正在筹备首批新作，先逛逛旗下免费站点吧';
        elBtnJumpFeatured.textContent = '看旗下站点 ↓';
        elReferralBanner.classList.remove('hidden');
        elBtnJumpFeatured.addEventListener('click', () => {
          const sec = document.getElementById('matrix');
          if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    } else if (itemId) {
      const exists = PRODUCTS.find((p) => p.id === itemId);
      if (exists) {
        highlightedId = itemId;
        setTimeout(() => openCheckoutModal(itemId), 260);
      }
    }
  }

  // Render product grid
  function renderProducts() {
    if (PRODUCTS.length === 0) {
      elProductGrid.innerHTML = '';
      elProductGrid.classList.add('hidden');
      elEmptyState.classList.add('hidden');
      elFilterBar.classList.add('hidden');
      if (elSearchBox) elSearchBox.classList.add('hidden');
      if (elComingSoonPanel) elComingSoonPanel.classList.remove('hidden');
      return;
    }

    elProductGrid.classList.remove('hidden');
    elFilterBar.classList.remove('hidden');
    if (elSearchBox) elSearchBox.classList.remove('hidden');
    if (elComingSoonPanel) elComingSoonPanel.classList.add('hidden');

    const q = searchTerm.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catOk = activeCat === 'all' || p.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.summary} ${p.tags.join(' ')} ${p.code}`.toLowerCase();
      return hay.includes(q);
    });

    // Float highlighted item to top when browsing all
    if (highlightedId && activeCat === 'all' && !q) {
      list = [...list].sort((a, b) => (a.id === highlightedId ? -1 : b.id === highlightedId ? 1 : 0));
    }

    elProductGrid.innerHTML = '';
    if (list.length === 0) {
      elEmptyState.classList.remove('hidden');
      return;
    }
    elEmptyState.classList.add('hidden');

    list.forEach((p) => {
      const catInfo = CATEGORY_META[p.category] || { short: '作品' };
      const card = document.createElement('article');
      card.className = 'product-card' + (p.id === highlightedId ? ' is-highlighted' : '');
      card.dataset.productId = p.id;

      card.innerHTML = `
        <div class="card-cover" style="background:${p.bg}">
          <span class="cover-emoji">${p.emoji}</span>
          <div class="cover-meta">
            ${p.badge ? `<span class="pill-badge ${p.hot ? 'pill-hot' : ''}">${escapeHtml(p.badge)}</span>` : ''}
            <span class="pill-cat">${escapeHtml(catInfo.short)}</span>
          </div>
        </div>
        <h3 class="card-title">${escapeHtml(p.title)}</h3>
        <p class="card-summary">${escapeHtml(p.summary)}</p>
        <div class="card-tags">
          ${p.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="card-bottom">
          <div class="price-wrap">
            <span class="price-now">${escapeHtml(p.price)}</span>
            ${p.origPrice ? `<span class="price-orig">${escapeHtml(p.origPrice)}</span>` : ''}
          </div>
          <button class="buy-btn" type="button" data-open="${p.id}">查看 / 获取</button>
        </div>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openCheckoutModal(p.id);
      });

      elProductGrid.appendChild(card);
    });
  }

  function buildContactSummary() {
    const lines = [];
    if (SHOP_CONFIG.wechatId) lines.push(`微信：${SHOP_CONFIG.wechatId}`);
    if (SHOP_CONFIG.xiaohongshu) lines.push(`${SHOP_CONFIG.xiaohongshu}`);
    if (SHOP_CONFIG.email) lines.push(`邮箱：${SHOP_CONFIG.email}`);
    if (lines.length === 0) {
      lines.push(`GitHub：${SHOP_CONFIG.github}`);
    }
    return lines.join(' · ');
  }

  function openCheckoutModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    activeProduct = product;

    const catInfo = CATEGORY_META[product.category] || { label: '数字作品' };
    elModalTag.textContent = `${catInfo.label} · 编号 ${product.code}`;
    elModalTitle.textContent = product.title;
    elModalPrice.textContent = product.price;
    elModalOrigPrice.textContent = product.origPrice || '';
    elModalDelivery.textContent = product.delivery;
    elModalDesc.textContent = product.summary;

    elModalDeliverables.innerHTML = product.deliverables
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    if (product.buyUrl) {
      elBtnExternalBuy.href = product.buyUrl;
      elExternalWrap.classList.remove('hidden');
    } else {
      elExternalWrap.classList.add('hidden');
    }

    if (SHOP_CONFIG.qrImage) {
      elModalQrImg.src = SHOP_CONFIG.qrImage;
      elModalQrImg.classList.remove('hidden');
      elModalQrPlaceholder.classList.add('hidden');
    } else {
      elModalQrImg.classList.add('hidden');
      elModalQrPlaceholder.classList.remove('hidden');
      elQrContactHint.textContent = SHOP_CONFIG.wechatId
        ? `微信搜索 ${SHOP_CONFIG.wechatId}`
        : '点击下方按钮复制暗号联系作者';
    }

    elModalContactMeta.textContent = `暗号：【${product.code}】 · ${buildContactSummary()}`;

    if (product.demoUrl) {
      elBtnModalDemo.href = product.demoUrl;
      elBtnModalDemo.classList.remove('hidden');
    } else {
      elBtnModalDemo.classList.add('hidden');
    }

    elModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    elModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  async function copyOrderSnippet() {
    if (!activeProduct) return;
    const contact = buildContactSummary();
    const text = `你好！我从 shop.ht-libra.top 看到【${activeProduct.code}】《${activeProduct.title}》（${activeProduct.price}），想咨询获取/购买～\n联系方式参考：${contact}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('已复制商品暗号！直接发给作者即可快速获取');
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('已复制商品暗号！直接发给作者即可快速获取');
    }
  }

  // Render FAQ
  function renderFaq() {
    elFaqList.innerHTML = FAQS.map(
      (item) => `
      <div class="faq-item">
        <h3 class="faq-q">${escapeHtml(item.q)}</h3>
        <p class="faq-a">${escapeHtml(item.a)}</p>
      </div>
    `
    ).join('');
  }

  // Event listeners
  elFilterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    activeCat = btn.dataset.cat;
    elFilterBar.querySelectorAll('.filter-chip').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    renderProducts();
  });

  elSearchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderProducts();
  });

  if (elBtnHeroContact) {
    elBtnHeroContact.addEventListener('click', () => {
      openCheckoutModal('custom-mvp-dev');
    });
  }

  elBtnModalClose.addEventListener('click', closeModal);
  elModal.addEventListener('click', (e) => {
    if (e.target === elModal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !elModal.classList.contains('hidden')) {
      closeModal();
    }
  });
  elBtnCopyOrder.addEventListener('click', copyOrderSnippet);

  // Boot
  initProfile();
  initReferral();
  renderProducts();
  renderFaq();
})();
