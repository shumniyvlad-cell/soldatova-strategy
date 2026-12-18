(() => {
  'use strict';

  const forceMotion = new URLSearchParams(location.search).get('motion') === '1';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const allowMotion = forceMotion || !prefersReduced;

  if (allowMotion) {
    document.documentElement.classList.add('motion-ready');
  }

  /* ------------------------------------------------------------------
     1. Verified Data
  ------------------------------------------------------------------ */
  const TG_MONTHS = [
    { m: 'Янв', full: 'Январь 2026', posts: 67, med: 138.0, err: '12,9%', anom: 12 },
    { m: 'Фев', full: 'Февраль 2026', posts: 61, med: 114.0, err: '10,7%', anom: 10 },
    { m: 'Мар', full: 'Март 2026', posts: 49, med: 101.0, err: '9,4%', anom: 8 },
    { m: 'Апр', full: 'Апрель 2026', posts: 39, med: 95.0, err: '8,9%', anom: 0 },
    { m: 'Май', full: 'Май 2026', posts: 43, med: 79.0, err: '7,4%', anom: 4 },
    { m: 'Июн', full: 'Июнь 2026', posts: 55, med: 70.0, err: '6,5%', anom: 3 },
    { m: 'Июл', full: 'Июль 2026', posts: 33, med: 76.0, err: '7,1%', anom: 5 },
    { m: 'Авг', full: 'Август 2026', posts: 64, med: 62.0, err: '5,8%', anom: 4 },
    { m: 'Сен', full: 'Сентябрь 2026', posts: 38, med: 56.5, err: '5,3%', anom: 6 },
    { m: 'Окт', full: 'Октябрь 2026', posts: 53, med: 53.0, err: '5,0%', anom: 4 },
    { m: 'Ноя', full: 'Ноябрь 2026', posts: 48, med: 58.5, err: '5,5%', anom: 0 },
    { m: 'Дек*', full: 'Декабрь 2026 (зрелые)', posts: 14, med: 51.5, err: '4,8%', anom: 0 },
  ];

  const VARIANTS = {
    A: {
      code: 'A',
      label: 'Вариант А',
      badge: 'Рекомендуемый фаворит',
      title: 'Сбросить броню',
      alt: 'Альтернатива названия: «На своих условиях»',
      price: '1 990 ₽',
      priceNote: 'до 30.12 · с 11.01 — 2 990 ₽',
      ladderSub: 'до 30.12 · с 11.01 — 2 990 ₽ · +бамп 790 ₽',
      aov: 1990,
      promise: '5-дневный карманный практикум в Telegram-боте по 8–10 минут в день (PDF-тетрадь + короткое аудио). Как выключить режим «я сама» в деле, делегировании, деньгах и отдыхе — в формате честного эксперимента перед 2027.',
      days: [
        { k: 'День 1', t: 'Режим директора', d: 'Где вы тащите чужую ответственность и держите всё в голове даже вечером.' },
        { k: 'День 2', t: 'Почему проще самой', d: 'Разбираем страх делегировать и пробуем передать 1 конкретную задачу без контроля.' },
        { k: 'День 3', t: 'Чек без оправданий', d: 'Где сливаете доход из-за желания докинуть бонус, сделать скидку или не отказать.' },
        { k: 'День 4', t: 'Телесная разгрузка', d: 'Короткая готовая практика, чтобы быстро снять напряжение из тела.' },
        { k: 'День 5', t: '3 правила на 2027', d: 'Вместо списка на 50 пунктов — свой рабочий план-эксперимент на январь.' },
      ],
      why: 'Прямое попадание в её ролик на 4 065 просмотров, соединяет 13 лет управления и 7 лет психологии, работает круглый год.',
      ready: 'Дни 1 и 4 закрываются готовыми аудио («Пауза перед ДА» и «Обновление») + свежий PDF.',
      effort: 'От Елены — 3 коротких голосовых по 5 минут (надиктовать за 15 минут).',
      shortLine: '«Сбросить броню» — 5-дневный практикум в боте по 8–10 минут в день (PDF + аудио) за 1 990 ₽ (до 30 декабря, потом 2 990 ₽). Как выключить режим «я сама» в деле, делегировании, деньгах и отдыхе, в формате живого эксперимента перед 2027.',
    },
    B: {
      code: 'Б',
      label: 'Вариант Б',
      badge: 'Лёгкий и вирусный',
      title: 'Тело в дело',
      alt: 'Перезапуск хита Елены с планкой и приседаниями',
      price: '990–1 490 ₽',
      priceNote: 'черновик · 7 дней в боте',
      ladderSub: '7 дней · челлендж + PDF-трекер · +бамп 790 ₽',
      aov: 990,
      promise: '7-дневный лёгкий челлендж в духе шоу «Натальная карта»: 3 минуты простого движения (планка, приседания, прыжки) + 1 вопрос дня про деньги и решения + PDF-трекер наблюдений. Без занудства и умного лица.',
      days: [
        { k: 'День 1', t: 'Точка старта', d: 'Планка 60 сек + фиксация состояния и запросов на неделю в трекере.' },
        { k: 'День 2', t: 'Опора в ногах', d: 'Приседания + 1 действие про деньги, которое откладывали месяц.' },
        { k: 'День 3', t: 'Сброс зажима', d: 'Прыжки и дыхание + упражнение «отказать без трёх абзацев оправданий».' },
        { k: 'День 4', t: 'Пауза и чек', d: 'Короткая телесная практика + проверка, где работаете сверх оплаченного.' },
        { k: 'День 5', t: 'Запрос помощи', d: 'Разминка + попросить об 1 реальной вещи и не перехватывать инициативу.' },
        { k: 'День 6', t: 'Энергия в дело', d: 'Комплекс 3 мин + 1 смелый контакт или предложение клиенту.' },
        { k: 'День 7', t: 'Итоги эксперимента', d: 'Сверяем, что реально сдвинулось за 7 дней по состоянию и заявкам.' },
      ],
      why: 'Мгновенно ломает образ «строгого преподавателя», идеально снимается в Reels и Threads сериалом «день 1, день 2…».',
      ready: 'Можно запустить сразу в боте с PDF-трекером; на чекауте — формулировка про тонус, энергию и финансовые решения.',
      effort: 'Отличный второй продукт или бесплатный контент-сериал на январь в паре с вариантом А.',
      shortLine: '«Тело в дело» — 7-дневный лёгкий челлендж в боте за 990–1 490 ₽ (перезапуск твоего формата с планкой/приседаниями и наблюдением за энергией и деньгами, с юмором и без занудства).',
    },
    C: {
      code: 'В',
      label: 'Вариант В',
      badge: 'Узкий B2B · для экспертов',
      title: 'Чек без оправданий',
      alt: 'Альтернатива названия: «Цена без вины»',
      price: '1 990–2 490 ₽',
      priceNote: 'черновик · PDF-система + 3 аудио',
      ladderSub: 'PDF + 3 аудио · прямой мост в пакеты от 50к ₽',
      aov: 1990,
      promise: 'Плотный практический пакет для экспертов и владелиц небольшого бизнеса: как называть цену без замирания, перестать перерабатывать после оплаты, отсеивать случайных и делегировать рутину.',
      days: [
        { k: 'Модуль 1', t: 'Где утекает чек', d: 'Чек-лист 7 ситуаций, в которых сильные специалисты работают бесплатно.' },
        { k: 'Модуль 2', t: 'Разговор о цене', d: 'Аудиопрактика и скрипты: как назвать стоимость и спокойно выдержать паузу.' },
        { k: 'Модуль 3', t: 'Фильтр клиентов', d: 'Позиция «хочу ли я с ней работать» и мягкий перевод новичков в дешёвый продукт.' },
        { k: 'Модуль 4', t: 'Шаг к делегированию', d: 'Снимаем роль «я сама лучше сделаю» и высвобождаем 5–8 часов в неделю.' },
      ],
      why: 'Самый короткий мост в пакеты от 50 000 ₽, но холодная аудитория в 5 раз уже (доказано её роликами: 58–128 просм.).',
      ready: 'Полностью собирается на базе её осенних разборов и 13-летнего управленческого опыта.',
      effort: 'Лучше ставить вторым продуктом во второй половине января, а сейчас оставить Днём 3 внутри варианта А.',
      shortLine: '«Чек без оправданий» — PDF-система + 3 аудио за 1 990–2 490 ₽ конкретно для экспертов про повышение цены, границы и отказ от лишней работы.',
    },
  };

  const STOP_WORDS = [
    { bad: 'Денежные законы / эгрегор', good: 'Финансовые и поведенческие стратегии' },
    { bad: 'Зимнее солнцестояние / магия', good: 'Итоги года и пересборка перед 2027' },
    { bad: 'Родовые программы / карма', good: 'Семейные и унаследованные модели поведения' },
    { bad: 'Гарантия дохода / выход на 300К', good: 'Разбор сценариев, удерживающих прежний чек' },
    { bad: 'Расстановка (в чеке оплаты)', good: 'Информационно-практические материалы' },
    { bad: 'Инструктор перепрошивки судьбы', good: 'Психолог, системный практик' },
  ];

  const CHECKLIST = [
    { id: 'ig_pro', when: 'Сегодня', text: 'Перевести Instagram @elena.priority из личного в Профессиональный и связать с Facebook Page' },
    { id: 'cover', when: 'Сегодня', text: 'Сменить обложку рилса с клипартом и опечаткой («приходится а выпрашивать?»)' },
    { id: 'pins', when: 'Сегодня', text: 'Снять из закрепов Telegram устаревшие и рисковые для эквайринга посты (включая обещания быстрого закрытия долгов)' },
    { id: 'nick', when: 'Сегодня', text: 'Исправить битый ник @Elen_sold_psy на @elen_sold_psyy в старом закрепе' },
    { id: 'links', when: 'Сегодня', text: 'Поставить единую ссылку на новый сайт/бот в шапки Instagram, Threads, Telegram и MAX' },
    { id: 'rutube', when: 'В пн', text: 'Скрыть по ссылке публичную 2-часовую запись платного курса на Rutube и вычистить служебные заметки из слайдов' },
  ];

  const CONTENT = {
    reels: [
      { shot: 'Спокойно пьёт кофе утром, смотрит в окно', text: '13 лет в управлении и 7 лет в психологии и знаешь от чего чаще всего выгорают сильные женщины', cta: 'В конце подписи: слово ТЕСТ' },
      { shot: 'Садится на диван, закрывает глаза на секунду', text: 'Самое страшное в декабре когда наконец села на диван а в голове пошла вторая рабочая смена', cta: 'Прямой повтор угла топ-рилса (4 065 просм.)' },
      { shot: 'Смотрит в камеру с лёгкой тёплой улыбкой', text: 'Я не хочу делать тебя ещё сильнее я хочу чтобы твоя сила перестала быть обязанностью', cta: 'Опорная фраза бренда · 7–8 секунд' },
      { shot: 'Закрывает ноутбук, надевает пальто', text: 'Ты спокойно ведёшь переговоры и клиентов а потом 20 минут переписываешь сообщение чтобы вежливо отказать', cta: 'В конце подписи: слово ПАУЗА' },
      { shot: 'Пишет в блокноте, откладывает ручку', text: 'Решила запустить на себе честный эксперимент без красивой картинки что реально работает когда силы на нуле', cta: 'Вход в живой сериал · 8–10 секунд' },
    ],
    threads: [
      { shot: 'Живое наблюдение · 2 строки', text: '13 лет работала в управлении с серьёзными мужчинами, потом 7 лет в психологии. сильнее всего в деньгах стопорятся женщины, которые привыкли всё тащить на себе', cta: 'Отвечать в комментах первые 60 мин' },
      { shot: 'Вопрос-узнавание · 1–2 строки', text: 'есть тут те, кто на работе спокойно решает любые задачи, а дома закипает от вопроса «а где у нас сковородка»?)', cta: 'Ссылку на бота давать только в ответах' },
      { shot: 'Боль экспертов · 1 строка', text: 'когда называешь клиенту цену и внутри сразу хочется добавить «но я ещё бонусом вот это сделаю» — у кого так?)', cta: 'Перевод откликнувшихся в тест' },
      { shot: 'Старт эксперимента · 2 строки', text: 'устала от психологии с умным лицом и советов «просто полюби себя». запускаю на себе короткий эксперимент: как слезть с режима директора за 5 дней. кто со мной?', cta: 'Подводка к варианту А' },
      { shot: 'Прямой призыв · 2 строки', text: 'сделала короткий тест на 4 вопроса: показывает, какая роль сейчас съедает твои деньги и силы (директор, удобная или боец). кому кинуть?', cta: 'Рабочий формат объявления' },
    ],
  };

  /* ------------------------------------------------------------------
     State
  ------------------------------------------------------------------ */
  let activeVariant = 'A';
  let activeContentTab = 'reels';
  let msgMode = 'all';
  let showAnomalies = false;
  let activeAov = 1990;
  let activeSales = 50;

  /* ------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------ */
  const fmtRub = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

  let toastTimer = null;
  function showToast(text = 'Скопировано') {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 1900);
  }

  async function copyText(str, label = 'Скопировано в буфер') {
    try {
      await navigator.clipboard.writeText(str);
      showToast(label);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(label);
    }
  }

  /* ------------------------------------------------------------------
     2. Interactive SVG Chart (TG 12 months)
  ------------------------------------------------------------------ */
  function renderChart() {
    const svg = document.getElementById('tgChart');
    const readout = document.getElementById('chartReadout');
    if (!svg) return;

    const W = 720, H = 290;
    const padL = 38, padR = 16, padT = 26, padB = 38;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const maxV = 150;
    const step = innerW / TG_MONTHS.length;
    const barW = Math.min(36, step * 0.62);

    const ns = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';

    const mk = (tag, attrs = {}) => {
      const el = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      return el;
    };

    // Grid lines
    [0, 50, 100, 150].forEach((val) => {
      const y = padT + innerH - (val / maxV) * innerH;
      svg.appendChild(mk('line', {
        x1: padL, x2: W - padR, y1: y, y2: y,
        stroke: val === 0 ? 'rgba(17,18,22,0.18)' : 'rgba(17,18,22,0.07)',
        'stroke-width': 1,
      }));
      const lbl = mk('text', {
        x: padL - 8, y: y + 4,
        'text-anchor': 'end',
        fill: '#747885',
        'font-family': 'Source Code Pro, monospace',
        'font-size': '11',
      });
      lbl.textContent = val;
      svg.appendChild(lbl);
    });

    // Trendline polyline
    const pts = TG_MONTHS.map((d, i) => {
      const cx = padL + i * step + step / 2;
      const cy = padT + innerH - (d.med / maxV) * innerH;
      return `${cx.toFixed(1)},${cy.toFixed(1)}`;
    }).join(' ');
    svg.appendChild(mk('polyline', {
      points: pts,
      fill: 'none',
      stroke: 'rgba(62, 45, 140, 0.30)',
      'stroke-width': '2',
      'stroke-dasharray': '4 4',
    }));

    TG_MONTHS.forEach((d, i) => {
      const cx = padL + i * step + step / 2;
      const x = cx - barW / 2;
      const h = (d.med / maxV) * innerH;
      const y = padT + innerH - h;
      const isPeak = i === 0;
      const isBounce = i === 6;
      const isLast = i === TG_MONTHS.length - 1;
      const hasAnom = showAnomalies && d.anom > 0;

      let fill = '#D8D7E4';
      if (isPeak) fill = '#3E2D8C';
      if (isBounce) fill = '#0E7460';
      if (isLast) fill = '#B42E2E';
      if (hasAnom) fill = '#7C6CD1';

      const g = mk('g', { style: 'cursor:pointer', tabindex: '0', role: 'button', 'aria-label': `${d.full}: медиана ${d.med}` });
      const hit = mk('rect', { x: padL + i * step, y: padT, width: step, height: innerH + padB, fill: 'transparent' });
      const rect = mk('rect', {
        x, y, width: barW, height: h, rx: 6, fill,
        style: 'transition: opacity 0.18s;',
      });
      const valTxt = mk('text', {
        x: cx, y: y - 7,
        'text-anchor': 'middle',
        fill: isLast ? '#B42E2E' : (isPeak ? '#3E2D8C' : '#484B55'),
        'font-family': 'Source Code Pro, monospace',
        'font-size': '11',
        'font-weight': (isPeak || isLast || isBounce) ? '600' : '500',
      });
      valTxt.textContent = Number.isInteger(d.med) ? d.med : String(d.med).replace('.', ',');

      const mTxt = mk('text', {
        x: cx, y: H - 14,
        'text-anchor': 'middle',
        fill: '#484B55',
        'font-family': 'Source Sans 3, sans-serif',
        'font-size': '12',
        'font-weight': (isPeak || isLast) ? '700' : '500',
      });
      mTxt.textContent = d.m;

      g.appendChild(hit);
      g.appendChild(rect);
      g.appendChild(valTxt);
      g.appendChild(mTxt);

      if (showAnomalies) {
        let ay = d.anom === 0
          ? padT + innerH - 14
          : padT + innerH - (d.anom / 14) * innerH * 0.78 - 14;
        // Keep anomaly circle cleanly below the bar-top label so it never overlaps
        if (Math.abs(ay - y) < 20) ay = Math.min(padT + innerH - 14, y + 22);
        const dot = mk('circle', {
          cx, cy: ay,
          r: 10,
          fill: d.anom === 0 ? '#111216' : '#B42E2E',
          stroke: '#FFFFFF',
          'stroke-width': 2,
        });
        const at = mk('text', {
          x: cx, y: ay + 3.6,
          'text-anchor': 'middle',
          fill: '#FFFFFF',
          'font-family': 'Source Code Pro, monospace',
          'font-size': '10',
          'font-weight': '600',
        });
        at.textContent = d.anom;
        g.appendChild(dot);
        g.appendChild(at);
      }

      const show = () => {
        readout.textContent = `${d.full} · ${d.posts} постов · медиана ${String(d.med).replace('.', ',')} · ERR ${d.err} · аномалий ≥35%: ${d.anom}`;
        svg.querySelectorAll('rect[rx]').forEach((r) => { r.style.opacity = r === rect ? '1' : '0.45'; });
      };
      g.addEventListener('mouseenter', show);
      g.addEventListener('focus', show);
      g.addEventListener('click', show);
      svg.appendChild(g);
    });
  }

  /* ------------------------------------------------------------------
     3. Variants Switcher
  ------------------------------------------------------------------ */
  function renderVariant() {
    const v = VARIANTS[activeVariant];
    const panel = document.getElementById('variantPanel');
    if (!panel) return;

    document.querySelectorAll('.vtab').forEach((btn) => {
      const on = btn.dataset.variant === activeVariant;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });

    document.getElementById('ladderCode').textContent = v.label;
    document.getElementById('ladderPrice').textContent = v.price;
    document.getElementById('ladderSub').textContent = v.ladderSub;
    document.getElementById('mmodeSingle').textContent = `Только вариант ${v.code}`;

    panel.innerHTML = `
      <div class="vp-top">
        <div>
          <span class="vp-tag">${v.badge}</span>
          <h3 class="vp-title">«${v.title}»</h3>
          <p class="vp-alt">${v.alt}</p>
        </div>
        <div class="vp-price-box">
          <span class="vp-price">${v.price}</span>
          <span class="vp-price-note">${v.priceNote}</span>
        </div>
      </div>
      <p class="vp-promise">${v.promise}</p>
      <div class="vp-days">
        ${v.days.map((d) => `
          <div class="vp-day">
            <span>${d.k}</span>
            <strong>${d.t}</strong>
            <p>${d.d}</p>
          </div>
        `).join('')}
      </div>
      <div class="vp-meta">
        <div class="vp-m"><span>Почему заходит</span><p>${v.why}</p></div>
        <div class="vp-m"><span>Что уже готово</span><p>${v.ready}</p></div>
        <div class="vp-m"><span>Роль в запуске</span><p>${v.effort}</p></div>
      </div>
    `;

    // Sync calculator AOV pill softly
    activeAov = v.aov;
    document.querySelectorAll('.aov-pill').forEach((p) => {
      p.classList.toggle('is-active', Number(p.dataset.aov) === activeAov);
    });
    renderCalc();
    renderMessage();
  }

  /* ------------------------------------------------------------------
     4. Commission Calculator
  ------------------------------------------------------------------ */
  function renderCalc() {
    const rev = activeSales * activeAov;
    const lead = Math.round(rev * 0.035);
    const plat = Math.round(rev * 0.13);
    const diff = plat - lead;
    document.getElementById('salesVal').textContent = `${activeSales} шт.`;
    document.getElementById('calcRev').textContent = fmtRub(rev);
    document.getElementById('calcLead').textContent = fmtRub(lead);
    document.getElementById('calcPlat').textContent = fmtRub(plat);
    document.getElementById('calcDiff').textContent = '+' + fmtRub(diff);
    document.getElementById('calcYear').textContent = `+${fmtRub(diff * 12)} за год`;
  }

  /* ------------------------------------------------------------------
     5. Stop-words Flip List
  ------------------------------------------------------------------ */
  function renderStopWords() {
    const grid = document.getElementById('swGrid');
    if (!grid) return;
    grid.innerHTML = STOP_WORDS.map((s, i) => `
      <button type="button" class="sw-item" data-sw="${i}" aria-pressed="false">
        <span class="sw-state">Убрать</span>
        <span class="sw-txt">${s.bad}</span>
      </button>
    `).join('');

    const toggleItem = (btn, forceState) => {
      const idx = Number(btn.dataset.sw);
      const next = typeof forceState === 'boolean' ? forceState : !btn.classList.contains('is-safe');
      btn.classList.toggle('is-safe', next);
      btn.setAttribute('aria-pressed', String(next));
      btn.querySelector('.sw-state').textContent = next ? 'Безопасно ✓' : 'Убрать';
      btn.querySelector('.sw-txt').textContent = next ? STOP_WORDS[idx].good : STOP_WORDS[idx].bad;
    };

    grid.querySelectorAll('.sw-item').forEach((btn) => {
      btn.addEventListener('click', () => toggleItem(btn));
    });

    const allBtn = document.getElementById('flipAllSw');
    if (allBtn) {
      allBtn.addEventListener('click', () => {
        const items = [...grid.querySelectorAll('.sw-item')];
        const anyUnsafe = items.some((b) => !b.classList.contains('is-safe'));
        items.forEach((b) => toggleItem(b, anyUnsafe));
        allBtn.textContent = anyUnsafe ? 'Вернуть исходные' : 'Заменить все';
      });
    }
  }

  /* ------------------------------------------------------------------
     6. Checklist (localStorage)
  ------------------------------------------------------------------ */
  function renderChecklist() {
    const grid = document.getElementById('checkGrid');
    if (!grid) return;
    const KEY = 'soldatova_strat_checks_v2';
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { saved = {}; }

    const updateMeter = () => {
      const done = CHECKLIST.filter((c) => saved[c.id]).length;
      document.getElementById('checkCount').textContent = `${done} / ${CHECKLIST.length}`;
      document.getElementById('checkFill').style.width = `${(done / CHECKLIST.length) * 100}%`;
    };

    grid.innerHTML = CHECKLIST.map((c) => `
      <label class="chk-item ${saved[c.id] ? 'is-done' : ''}">
        <input type="checkbox" data-cid="${c.id}" ${saved[c.id] ? 'checked' : ''}>
        <span class="chk-mark" aria-hidden="true">✓</span>
        <span class="chk-txt"><span class="chk-when">${c.when}</span>${c.text}</span>
      </label>
    `).join('');

    grid.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('change', () => {
        saved[inp.dataset.cid] = inp.checked;
        inp.closest('.chk-item').classList.toggle('is-done', inp.checked);
        try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch {}
        updateMeter();
      });
    });
    updateMeter();
  }

  /* ------------------------------------------------------------------
     7. Content Studio
  ------------------------------------------------------------------ */
  function renderContent() {
    const grid = document.getElementById('contentGrid');
    if (!grid) return;
    const list = CONTENT[activeContentTab];
    const isThread = activeContentTab === 'threads';

    grid.innerHTML = list.map((item, i) => `
      <article class="ccard">
        <div class="ccard-top">
          <div>
            <span class="ccard-num">${isThread ? 'ТРЕД' : 'REEL'} 0${i + 1}</span>
            <span class="ccard-shot"> · ${item.shot}</span>
          </div>
          <button type="button" class="btn-tiny" data-copy-idx="${i}">Копировать</button>
        </div>
        <p class="ccard-text ${isThread ? 'is-thread' : ''}">${item.text}</p>
        <span class="ccard-foot">${item.cta}</span>
      </article>
    `).join('');

    grid.querySelectorAll('[data-copy-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = list[Number(btn.dataset.copyIdx)];
        copyText(item.text, `${isThread ? 'Тред' : 'Хук'} скопирован`);
      });
    });
  }

  /* ------------------------------------------------------------------
     8. Dynamic Morning Message (golos.md clean)
  ------------------------------------------------------------------ */
  function buildMessage() {
    const v = VARIANTS[activeVariant];
    const blockProduct = msgMode === 'all'
      ? `2. Основной мини-продукт за 1 990 ₽ (до 30 декабря, потом 2 990 ₽), выбери один из трёх вариантов:
А) ${VARIANTS.A.shortLine}${activeVariant === 'A' ? ' (мой фаворит)' : ''}
Б) ${VARIANTS.B.shortLine}${activeVariant === 'B' ? ' (мой фаворит)' : ''}
В) ${VARIANTS.C.shortLine}${activeVariant === 'C' ? ' (мой фаворит)' : ''}`
      : `2. Основной мини-продукт: ${v.shortLine}`;

    const q1 = msgMode === 'all'
      ? '1. Какой вариант берём (А, Б или В) и ок ли по ценам?'
      : `1. Берём вариант «${v.title}» и ок ли по ценам?`;

    return `Лена, доброе утро! Ночью всё разобрал по твоим соцсетям и нашему разговору, и картинка сложилась очень крутая.

Главный инсайт по цифрам: в новой инсте твой короткий ролик на 7 секунд про то, что «невозможно расслабиться, когда всё держишь в голове», набрал 4 065 просмотров при 84 подписчиках, а длинные ролики про деньги и подарки набирают 60–120. Это и есть твоя сильная точка: 13 лет управления + 7 лет психологии, разговор на равных с женщинами, которые устали всё тащить на себе. Без глянца, без «строгого преподавателя» и в формате живого эксперимента.

Твой интенсив с Мариной на 21–23 декабря я вообще не трогаю, мы сделаем отдельную автономную систему: сайт-витрину (по структуре как у меня, тебе она вчера понравилась), телеграм-бота с бесплатным тестом, PDF-продуктами, автооплатой и фильтром на твою личную работу. Новички с маленьким чеком сразу будут уходить греться в дешёвый продукт и перестанут съедать твоё время.

Никаких живых вебинаров на выходных, всё будет работать само.

Предлагаю такую связку:
0. Бесплатный тест на 4 вопроса в боте + твоё готовое аудио «Пауза перед ДА» (или «Обновление»).
1. Входной PDF-гайд + аудио за 690–990 ₽ (как раз для тех, кому пока рано на пакет от 50к).
${blockProduct}

И важный момент по оплатам: я увидел, что у тебя на ИП уже работает LeadPay (там комиссия около 3–4%, встроенная касса с чеками и зарубежные карты, плюс ноль дней модерации). Вчера я говорил про Platega, но там около 13% по СБП и надо ждать проверку.

Чтобы я начал собирать всё прямо сегодня, напиши коротко 4 вещи:
${q1}
2. Кабинет LeadPay оформлен на тебя и есть ли туда вход (или он завязан на Марину)?
3. Не помешает ли, если мы на выходных аккуратно дадим анонс в твоём канале, или пока крутим только в инсту и Threads, чтобы не перебивать интенсив Марины?
4. Скинь 5–8 своих лучших студийных фото без текста, 3 коротких вертикальных видео (7–12 секунд, где просто пьёшь кофе/идёшь/смотришь в окно — без слов) и файл аудио «Пауза перед ДА».

Дальше я сам пришлю простую инструкцию на 2 минуты, как создать бота и переключить инсту в профессиональный аккаунт (сейчас она личная, поэтому автоответы и статистика закрыты). Поехали!`;
  }

  function renderMessage() {
    const body = document.getElementById('msgBody');
    if (body) body.textContent = buildMessage();
  }

  /* ------------------------------------------------------------------
     9. Scroll choreography, active nav, reveals, portrait tilt
  ------------------------------------------------------------------ */
  function initScrollAndMotion() {
    const bar = document.getElementById('progressBar');
    const topbar = document.getElementById('topbar');
    const hero = document.querySelector('.hero');
    const wm = document.getElementById('heroWatermark');
    const darkBands = [...document.querySelectorAll('.band-dark')];
    const sections = [...document.querySelectorAll('section[id]')];
    const navLinks = [...document.querySelectorAll('.nav a, .mob-dock a')];

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (bar) bar.style.transform = `scaleX(${Math.min(1, y / max)})`;

        if (topbar) {
          const mid = y + 74;
          const overDark = darkBands.some((b) => mid >= b.offsetTop && mid < b.offsetTop + b.offsetHeight);
          topbar.classList.toggle('is-light', !overDark);
        }
        if (allowMotion && wm && y < 1200) {
          wm.style.transform = `translate3d(${(-y * 0.08).toFixed(1)}px, ${(y * 0.06).toFixed(1)}px, 0)`;
        }

        // Active section
        let current = '';
        const probe = y + window.innerHeight * 0.34;
        for (const s of sections) {
          if (s.offsetTop <= probe) current = s.id;
        }
        navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.section === current));
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (allowMotion && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      document.querySelectorAll('.reveal').forEach((el, i) => {
        if (el.closest('.hero')) {
          el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`;
          el.classList.add('is-in');
        } else {
          io.observe(el);
        }
      });
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
    }

    // Subtle pointer tilt on desktop hero portrait (cached rect, zero layout thrash)
    const frame = document.getElementById('portraitFrame');
    if (allowMotion && frame && window.matchMedia('(pointer: fine)').matches) {
      let rect = null;
      frame.addEventListener('mouseenter', () => { rect = frame.getBoundingClientRect(); });
      frame.addEventListener('mousemove', (e) => {
        if (!rect) return;
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
        frame.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      frame.addEventListener('mouseleave', () => {
        rect = null;
        frame.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
      });
    }
  }

  /* ------------------------------------------------------------------
     10. Wire events & boot
  ------------------------------------------------------------------ */
  const tgChartEl = document.getElementById('tgChart');
  tgChartEl?.addEventListener('mouseleave', () => {
    tgChartEl.querySelectorAll('rect[rx]').forEach((r) => { r.style.opacity = '1'; });
    const readout = document.getElementById('chartReadout');
    if (readout) {
      readout.textContent = showAnomalies
        ? 'Красные точки — число постов с реакциями ≥35% от просмотров (нояб–дек: 0)'
        : 'Наведите или нажмите на любой столбец · зрелые посты декабря: 51,5 (ERR 4,8%)';
    }
  });

  document.getElementById('toggleAnomaly')?.addEventListener('change', (e) => {
    showAnomalies = e.target.checked;
    renderChart();
  });

  document.querySelectorAll('.vtab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeVariant = btn.dataset.variant;
      renderVariant();
    });
  });

  document.getElementById('salesRange')?.addEventListener('input', (e) => {
    activeSales = Number(e.target.value);
    renderCalc();
  });

  document.querySelectorAll('.aov-pill').forEach((p) => {
    p.addEventListener('click', () => {
      activeAov = Number(p.dataset.aov);
      document.querySelectorAll('.aov-pill').forEach((b) => b.classList.toggle('is-active', b === p));
      renderCalc();
    });
  });

  document.querySelectorAll('.stab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeContentTab = btn.dataset.ctab;
      document.querySelectorAll('.stab').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderContent();
    });
  });

  document.querySelectorAll('.mmode').forEach((btn) => {
    btn.addEventListener('click', () => {
      msgMode = btn.dataset.mode;
      document.querySelectorAll('.mmode').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderMessage();
    });
  });

  document.getElementById('copyMsgBtn')?.addEventListener('click', () => {
    copyText(buildMessage(), 'Письмо Елене скопировано');
  });

  renderChart();
  renderVariant();
  renderStopWords();
  renderChecklist();
  renderContent();
  initScrollAndMotion();
})();
