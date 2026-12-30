/* =========================================================
   JBH Eletricista Industrial — script.js
   Alinhado com style.css (fix do modal/overlay)
   ========================================================= */
(function () {
  'use strict';

  /* ---------- CONFIGURAÇÃO / DADOS ---------- */
  const COMPANY = {
    razaoSocial: 'Jbh Eletricista Industrial LTDA',
    cnpj: '09.488.740/0001-93',
    ie: '672.198.629.111',
    telefone: '(11) 4747-4932',
    email: 'felix.oliveira@hospitalsaosebastiao.com.br',
    endereco: 'Rua Maria Edvan de Oliveira Inacio, 162 — Vila Sol Nascente — Suzano/SP'
  };

  const CATEGORIES = [
    { id: 'disjuntores',  nome: 'Disjuntores',      icon: '🔌', desc: 'Proteção de circuitos' },
    { id: 'cabos',        nome: 'Cabos e Fios',     icon: '🧵', desc: 'Condutores' },
    { id: 'paineis',      nome: 'Painéis',          icon: '🗄️', desc: 'Quadros e distribuição' },
    { id: 'iluminacao',   nome: 'Iluminação',       icon: '💡', desc: 'LED e industrial' },
    { id: 'comandos',     nome: 'Comandos',         icon: '🎛️', desc: 'Contatores e relés' },
    { id: 'ferramentas',  nome: 'Ferramentas',      icon: '🛠️', desc: 'Equipamentos técnicos' },
    { id: 'tomadas',      nome: 'Tomadas',          icon: '🔗', desc: 'Pontos de conexão' },
    { id: 'epi',          nome: 'EPI / Segurança',  icon: '🦺', desc: 'Proteção individual' }
  ];

  const PRODUCTS = [
    { id: 1,  cat: 'disjuntores', nome: 'Disjuntor Monopolar 20A',       desc: 'Curva C, 220V, certificado INMETRO. Uso residencial e comercial.',      preco: 24.90,  icon: '🔌', badge: null },
    { id: 2,  cat: 'disjuntores', nome: 'Disjuntor Bipolar 40A',        desc: 'Curva C, 220V/380V. Ideal para circuitos de maior carga.',             preco: 58.50,  icon: '🔌', badge: 'Mais vendido' },
    { id: 3,  cat: 'disjuntores', nome: 'Disjuntor Tripolar 63A',       desc: 'Curva C, 380V. Aplicação industrial e quadros de distribuição.',       preco: 119.90, icon: '🔌', badge: null },
    { id: 4,  cat: 'cabos',       nome: 'Cabo Flexível 2,5mm (rolo 100m)', desc: 'Cobre nu, isolamento PVC 750V. Cor preta.',                        preco: 289.00, icon: '🧵', badge: 'Oferta' },
    { id: 5,  cat: 'cabos',       nome: 'Cabo Flexível 4,0mm (rolo 100m)', desc: 'Cobre nu, PVC 750V. Cor azul. Uso industrial.',                    preco: 412.00, icon: '🧵', badge: null },
    { id: 6,  cat: 'cabos',       nome: 'Cabo PP 3x2,5mm (rolo 100m)',  desc: 'Cabo paralelo, dupla isolação. Uso geral.',                            preco: 356.00, icon: '🧵', badge: null },
    { id: 7,  cat: 'paineis',     nome: 'Quadro de Distribuição 12 disj.', desc: 'Sobrepor, em chapa de aço. IP40. Trilho DIN incluído.',            preco: 189.00, icon: '🗄️', badge: null },
    { id: 8,  cat: 'paineis',     nome: 'Painel Elétrico Industrial IP65', desc: 'Sob medida, 60x80x30cm. Grau de proteção IP65.',                    preco: 1240.00, icon: '🗄️', badge: 'Sob consulta' },
    { id: 9,  cat: 'paineis',     nome: 'Barramento DIN 1 metro',       desc: 'Trilho DIN 35mm, alumínio, fixação universal.',                       preco: 42.00,  icon: '🗄️', badge: null },
    { id: 10, cat: 'iluminacao',  nome: 'Painel LED Industrial 150W',   desc: 'Luz branca 6000K. IP65. Alta eficiência energética.',                 preco: 429.00, icon: '💡', badge: 'Econômico' },
    { id: 11, cat: 'iluminacao',  nome: 'Lâmpada LED Tubular 18W',      desc: 'T8, 600mm, bivolt, vida útil 25.000h.',                               preco: 22.90,  icon: '💡', badge: null },
    { id: 12, cat: 'iluminacao',  nome: 'Refletor LED 100W',            desc: 'IP66, exterior, 6500K. Foco amplo.',                                  preco: 149.90, icon: '💡', badge: null },
    { id: 13, cat: 'comandos',    nome: 'Contator Tripolar 40A',        desc: 'Bobina 220V, 3 polos + 1 NA. Alta durabilidade.',                     preco: 178.50, icon: '🎛️', badge: null },
    { id: 14, cat: 'comandos',    nome: 'Relé Térmico 20-32A',          desc: 'Proteção de motores contra sobrecarga. Regulagem ajustável.',         preco: 215.00, icon: '🎛️', badge: null },
    { id: 15, cat: 'comandos',    nome: 'Inversor de Frequência 2CV',   desc: '220V monofásico. Entrada 220V/380V. Painel completo.',                preco: 1890.00, icon: '🎛️', badge: 'Premium' },
    { id: 16, cat: 'ferramentas', nome: 'Alicate Universal Isolado 8"', desc: 'Aço cromo-vanádio, isolação 1000V.',                                  preco: 68.90,  icon: '🛠️', badge: null },
    { id: 17, cat: 'ferramentas', nome: 'Buscador de Tensão Digital',   desc: 'Detecção sem contato. Faixa 12V-1000V AC.',                           preco: 89.00,  icon: '🛠️', badge: 'Novo' },
    { id: 18, cat: 'ferramentas', nome: 'Multímetro Digital Profissional', desc: 'True RMS, capacitância, temperatura e frequência.',                preco: 289.00, icon: '🛠️', badge: null },
    { id: 19, cat: 'tomadas',     nome: 'Tomada Industrial 2P+T 16A',   desc: 'IP44, sobrepor, com tampa.',                                          preco: 34.90,  icon: '🔗', badge: null },
    { id: 20, cat: 'tomadas',     nome: 'Tomada Dupla 2P+T 10A',        desc: 'Embutir, padrão brasileiro. Branca.',                                 preco: 18.90,  icon: '🔗', badge: null },
    { id: 21, cat: 'tomadas',     nome: 'Conjunto Tomada Industrial 32A', desc: 'Tipo ABNT, 3P+T, IP67. Alta resistência.',                          preco: 89.90,  icon: '🔗', badge: null },
    { id: 22, cat: 'epi',         nome: 'Capacete de Segurança Classe B', desc: 'Com aba, suspensão interna. Certificado CA.',                        preco: 32.00,  icon: '🦺', badge: null },
    { id: 23, cat: 'epi',         nome: 'Luva Isolante Classe 0',       desc: 'Para tensão até 1000V. Par. Certificada.',                            preco: 145.00, icon: '🦺', badge: null },
    { id: 24, cat: 'epi',         nome: 'Óculos de Proteção Antiembaçante', desc: 'Policarbonato, lente incolor, proteção UV.',                       preco: 24.50,  icon: '🦺', badge: null }
  ];

  /* ---------- HELPERS ---------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  const storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* silent */ }
    }
  };

  /* ---------- TOAST ----------
     O CSS cuida do show/hide via .is-visible.
     Aqui só alternamos a classe e agendamos a remoção. */
  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg, ms = 2200) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;               // rede de segurança: sem hidden
    // força reflow para a transição CSS funcionar
    void toastEl.offsetWidth;
    toastEl.classList.add('is-visible');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      // esconde de fato após a transição
      setTimeout(() => { toastEl.hidden = true; }, 320);
    }, ms);
  }

  /* =========================================================
     ESTADO
     ========================================================= */
  const state = {
    filter: 'all',
    query: '',
    cart: storage.get('jbh_cart', [])   // [{id, qty}]
  };

  /* =========================================================
     RENDER — CATEGORIAS
     ========================================================= */
  function renderCategories() {
    const grid = $('#categoriesGrid');
    if (!grid) return;
    grid.innerHTML = CATEGORIES.map(c => `
      <button class="category" data-cat="${c.id}" aria-label="Ver categoria ${c.nome}">
        <div class="category__icon" aria-hidden="true">${c.icon}</div>
        <h3>${c.nome}</h3>
        <span>${c.desc}</span>
      </button>
    `).join('');
  }

  /* =========================================================
     RENDER — FILTROS
     ========================================================= */
  function renderFilters() {
    const wrap = $('#filters');
    if (!wrap) return;
    const items = [{ id: 'all', nome: 'Todos' }, ...CATEGORIES];
    wrap.innerHTML = items.map(c => `
      <button class="filter ${state.filter === c.id ? 'is-active' : ''}"
              data-filter="${c.id}">${c.nome}</button>
    `).join('');
  }

  /* =========================================================
     RENDER — PRODUTOS
     ========================================================= */
  function getFilteredProducts() {
    const q = state.query.trim().toLowerCase();
    return PRODUCTS.filter(p => {
      const matchCat = state.filter === 'all' || p.cat === state.filter;
      const matchQ = !q || p.nome.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }

  function renderProducts() {
    const grid = $('#productsGrid');
    const empty = $('#emptyProducts');
    if (!grid) return;

    const list = getFilteredProducts();
    if (empty) empty.hidden = list.length > 0;

    grid.innerHTML = list.map(p => `
      <article class="product" data-id="${p.id}">
        <div class="product__media">
          ${p.badge ? `<span class="product__badge">${p.badge}</span>` : ''}
          <span aria-hidden="true">${p.icon}</span>
        </div>
        <div class="product__body">
          <span class="product__cat">${CATEGORIES.find(c => c.id === p.cat)?.nome || ''}</span>
          <h3 class="product__name">${p.nome}</h3>
          <p class="product__desc">${p.desc}</p>
          <div class="product__price">${brl.format(p.preco)}</div>
          <button class="product__add" data-add="${p.id}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            Adicionar
          </button>
        </div>
      </article>
    `).join('');
  }

  /* =========================================================
     CARRINHO
     ========================================================= */
  function cartCount() {
    return state.cart.reduce((s, it) => s + it.qty, 0);
  }

  function cartTotal() {
    return state.cart.reduce((s, it) => {
      const p = PRODUCTS.find(x => x.id === it.id);
      return s + (p ? p.preco * it.qty : 0);
    }, 0);
  }

  function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;
    const item = state.cart.find(i => i.id === id);
    if (item) item.qty += 1;
    else state.cart.push({ id, qty: 1 });

    storage.set('jbh_cart', state.cart);
    updateCartUI(true);
    toast(`${product.nome} adicionado ao carrinho ✅`);
  }

  function removeFromCart(id) {
    state.cart = state.cart.filter(i => i.id !== id);
    storage.set('jbh_cart', state.cart);
    updateCartUI();
    toast('Item removido do carrinho');
  }

  function updateCartUI(bump = false) {
    const countEl = $('#cartCount');
    const itemsEl = $('#cartItems');
    const totalEl = $('#cartTotal');

    if (countEl) {
      countEl.textContent = cartCount();
      if (bump) {
        countEl.classList.add('bump');
        setTimeout(() => countEl.classList.remove('bump'), 300);
      }
    }

    if (itemsEl) {
      if (state.cart.length === 0) {
        itemsEl.innerHTML = '<p class="cart__empty">Seu carrinho está vazio.</p>';
      } else {
        itemsEl.innerHTML = state.cart.map(it => {
          const p = PRODUCTS.find(x => x.id === it.id);
          if (!p) return '';
          return `
            <div class="cart-item">
              <div class="cart-item__icon" aria-hidden="true">${p.icon}</div>
              <div class="cart-item__info">
                <strong>${p.nome}</strong>
                <span>${it.qty} × ${brl.format(p.preco)}</span>
              </div>
              <button class="cart-item__remove" data-remove="${it.id}"
                      aria-label="Remover ${p.nome}">Remover</button>
            </div>
          `;
        }).join('');
      }
    }

    if (totalEl) totalEl.textContent = brl.format(cartTotal());
  }

  /* ---------- OPEN/CLOSE CARRINHO ----------
     Estado aberto = cart.is-open + overlay visível (sem hidden)
     Estado fechado = sem .is-open + overlay hidden
     O CSS tem display:none em .cart por padrão e display:flex
     em .cart.is-open. O overlay usa [hidden] direto. */
  function openCart() {
    const cart = $('#cart');
    const overlay = $('#overlay');
    if (!cart || !overlay) return;
    cart.classList.add('is-open');
    cart.setAttribute('aria-hidden', 'false');
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    const cart = $('#cart');
    const overlay = $('#overlay');
    if (!cart || !overlay) return;
    cart.classList.remove('is-open');
    cart.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
    document.body.style.overflow = '';
  }

  /* =========================================================
     MODAL DE PRIVACIDADE
     Mesma lógica do carrinho: .is-open + hidden sincronizados.
     ========================================================= */
  let lastFocus = null;

  function openPrivacy() {
    const modal = $('#privacyModal');
    if (!modal) return;

    lastFocus = document.activeElement;

    // Remove hidden E adiciona .is-open
    modal.hidden = false;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    // Data formatada pt-BR
    const dateEl = $('#privacyDate');
    if (dateEl) {
      dateEl.textContent = new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit', month: 'long', year: 'numeric'
      }).format(new Date());
    }

    // Foco no botão fechar
    const closeBtn = $('button[data-close-modal]', modal);
    if (closeBtn) closeBtn.focus();

    // Trava o foco dentro do modal
    modal.addEventListener('keydown', trapFocus);
  }

  function closePrivacy() {
    const modal = $('#privacyModal');
    if (!modal) return;

    modal.classList.remove('is-open');
    modal.hidden = true;
    document.body.style.overflow = '';

    modal.removeEventListener('keydown', trapFocus);
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    const modal = $('#privacyModal');
    const focusables = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal)
      .filter(el => !el.disabled && el.offsetParent !== null);
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* =========================================================
     FORMULÁRIO DE CONTATO
     ========================================================= */
  function setupForm() {
    const form = $('#contactForm');
    const feedback = $('#formFeedback');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = form.elements.nome;
      const email = form.elements.email;
      const tel = form.elements.telefone;
      const msg = form.elements.mensagem;

      let valid = true;

      if (nome.value.trim().length < 3) {
        nome.setCustomValidity('Informe seu nome completo (mínimo 3 caracteres).');
        valid = false;
      } else nome.setCustomValidity('');

      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email.value.trim())) {
        email.setCustomValidity('Informe um e-mail válido.');
        valid = false;
      } else email.setCustomValidity('');

      const telDigits = tel.value.replace(/\D/g, '');
      if (telDigits.length < 10) {
        tel.setCustomValidity('Informe um telefone com DDD (mínimo 10 dígitos).');
        valid = false;
      } else tel.setCustomValidity('');

      if (msg.value.trim().length < 10) {
        msg.setCustomValidity('Descreva sua solicitação (mínimo 10 caracteres).');
        valid = false;
      } else msg.setCustomValidity('');

      if (!valid) {
        form.reportValidity();
        if (feedback) {
          feedback.textContent = '⚠️ Verifique os campos destacados.';
          feedback.className = 'form__feedback err';
        }
        return;
      }

      if (feedback) {
        feedback.textContent = '✅ Solicitação enviada! Retornaremos em até 24h úteis.';
        feedback.className = 'form__feedback ok';
      }
      form.reset();
      toast('Obrigado pelo contato! Em breve retornamos 🚀');
    });

    ['nome', 'email', 'telefone', 'mensagem'].forEach(name => {
      const field = form.elements[name];
      if (field) {
        field.addEventListener('input', () => field.setCustomValidity(''));
      }
    });
  }

  /* =========================================================
     HEADER / NAV MOBILE
     ========================================================= */
  function setupNav() {
    const hamburger = $('#hamburger');
    const nav = $('#nav');
    if (!hamburger || !nav) return;

    hamburger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', String(open));
    });

    nav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* =========================================================
     BUSCA
     O searchBar usa apenas [hidden] — funciona porque a
     rede de segurança no CSS garante display:none em [hidden].
     ========================================================= */
  function setupSearch() {
    const toggle = $('#searchToggle');
    const bar = $('#searchBar');
    const input = $('#searchInput');
    const closeBtn = $('#searchClose');
    if (!toggle || !bar || !input) return;

    toggle.addEventListener('click', () => {
      bar.hidden = !bar.hidden;
      if (!bar.hidden) input.focus();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        bar.hidden = true;
        input.value = '';
        state.query = '';
        renderProducts();
      });
    }

    let debounceTimer;
    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        state.query = input.value;
        renderProducts();
      }, 200);
    });
  }

  /* =========================================================
     EVENTOS GLOBAIS (delegação)
     ========================================================= */
  function setupEventDelegation() {
    document.body.addEventListener('click', (e) => {
      // Categoria
      const cat = e.target.closest('[data-cat]');
      if (cat) {
        state.filter = cat.dataset.cat;
        state.query = '';
        const searchInput = $('#searchInput');
        if (searchInput) searchInput.value = '';
        renderFilters();
        renderProducts();
        document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      // Filtro
      const filterBtn = e.target.closest('[data-filter]');
      if (filterBtn) {
        state.filter = filterBtn.dataset.filter;
        renderFilters();
        renderProducts();
        return;
      }

      // Adicionar ao carrinho
      const addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        const id = Number(addBtn.dataset.add);
        addToCart(id);
        addBtn.classList.add('is-added');
        addBtn.innerHTML = '✓ Adicionado';
        setTimeout(() => {
          addBtn.classList.remove('is-added');
          addBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 5v14M5 12h14"/>
            </svg> Adicionar`;
        }, 1400);
        return;
      }

      // Remover do carrinho
      const removeBtn = e.target.closest('[data-remove]');
      if (removeBtn) {
        removeFromCart(Number(removeBtn.dataset.remove));
        return;
      }

      // Fechar modal de privacidade
      if (e.target.matches('[data-close-modal]')) {
        closePrivacy();
        return;
      }
    });
  }

  /* =========================================================
     INICIALIZAÇÃO
     ========================================================= */
  function init() {
    // Ano no footer
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    renderCategories();
    renderFilters();
    renderProducts();
    updateCartUI();

    setupNav();
    setupSearch();
    setupForm();
    setupEventDelegation();

    // Botões do carrinho
    $('#cartToggle')?.addEventListener('click', openCart);
    $('#cartClose')?.addEventListener('click', closeCart);
    $('#overlay')?.addEventListener('click', closeCart);
    $('#cartCheckout')?.addEventListener('click', () => {
      closeCart();
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Modal de privacidade (botão no footer)
    $('#openPrivacy')?.addEventListener('click', (e) => {
      e.preventDefault();
      openPrivacy();
    });

    // ESC fecha carrinho / modal / busca
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeCart();
      closePrivacy();
      const bar = $('#searchBar');
      if (bar && !bar.hidden) bar.hidden = true;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
