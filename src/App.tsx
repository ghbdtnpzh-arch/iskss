import { useState, useEffect, useCallback } from 'react';

/* ═══ TABS ═══ */
type Tab = 'main' | 'about' | 'services' | 'partners' | 'licenses';

export function App() {
  const [tab, setTab] = useState<Tab>('main');
  const [modal, setModal] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const switchTab = useCallback((t: Tab) => {
    if (t === tab) return;
    setAnimKey(k => k + 1);
    setTab(t);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [tab]);

  /* 3D mouse parallax on floating shapes */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      document.querySelectorAll<HTMLElement>('.floating-shape').forEach((el, i) => {
        const intensity = 1 + i * 0.25;
        el.style.transform = `rotateX(${y * 20 * intensity}deg) rotateY(${x * 20 * intensity}deg) translateZ(${50 - i * 4}px)`;
      });
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'main', label: 'Главная' },
    { id: 'about', label: 'О нас' },
    { id: 'services', label: 'Услуги' },
    { id: 'partners', label: 'Партнёры' },
    { id: 'licenses', label: 'Лицензии' },
  ];

  return (
    <>
      {/* ═══ FLOATING 3D SHAPES ═══ */}
      <div className="floating-elements">
        {['s1','s2','s3','s4','s5','s6','s7','s8','s9','s10','s11','s12','s13','s14','s15'].map(c => (
          <div key={c} className={`floating-shape ${c}`} />
        ))}
      </div>

      {/* ═══ HEADER ═══ */}
      <header className="site-header">
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem 1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 800, background: 'linear-gradient(135deg, #ACE5EE, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: 2, textTransform: 'uppercase' }}>
            ИСК СтройСити
          </div>
          <nav className="nav-wrap" style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {tabs.map(t => (
              <button
                key={t.id}
                className={`nav-btn ${tab === t.id ? 'active' : ''}`}
                onClick={() => switchTab(t.id)}
              >
                {t.label}
              </button>
            ))}
            <button className="nav-btn" onClick={() => setModal(true)}>
              Контакты
            </button>
          </nav>
        </div>
      </header>

      {/* ═══ CONTACTS MODAL ═══ */}
      {modal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setModal(false)}>
          <div className="modal-box">
            <button className="modal-close" onClick={() => setModal(false)}>&times;</button>
            <h2>📞 Контакты</h2>
            <p><strong>📍 Адрес:</strong><br />Город Москва, улица Дубнинская, дом 79, эт/пом/ком 2/V/28-30</p>
            <p><strong>📮 Почтовый адрес:</strong><br />123060, Город Москва, а/я № 37</p>
            <p><strong>📞 Телефон:</strong><br />+7 (499) 673-45-09</p>
            <p><strong>✉️ Email:</strong><br />info@iskss.pro</p>
            <p><strong>🌐 Веб-сайт:</strong><br />iskss.pro</p>
            <p><strong>📅 Основана:</strong><br />2011 год</p>
          </div>
        </div>
      )}

      {/* ═══ MAIN / HERO ═══ */}
      {tab === 'main' && (
        <section className="hero-section" key={`hero-${animKey}`}>
          <h1 className="hero-title">ИСК СтройСити</h1>
          <p className="hero-subtitle">
            Инвестиционно-строительная компания — общестроительные работы, дорожное строительство и инфраструктура связи
          </p>
          <div className="hero-buttons">
            <button className="btn-hero" onClick={() => switchTab('services')}>Наши услуги</button>
            <button className="btn-hero" onClick={() => switchTab('about')}>О компании</button>
          </div>
        </section>
      )}

      {/* ═══ ABOUT ═══ */}
      {tab === 'about' && (
        <section className="content-section" key={`about-${animKey}`}>
          <div className="section-container">
            <h2 className="section-title">О компании</h2>
            <p className="section-subtitle">Информация об организации</p>

            <div className="text-block">
              <h3>📋 Полное наименование</h3>
              <p><strong style={{ color: '#ACE5EE' }}>Общество с ограниченной ответственностью «Инвестиционно-строительная компания СтройСити»</strong></p>
              <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>Limited Liability Investment and Development Company StroyCity</p>
            </div>

            <div className="contact-grid">
              <div className="contact-card">
                <h4>📍 Регион</h4>
                <p>Москва</p>
              </div>
              <div className="contact-card">
                <h4>🏠 Адрес</h4>
                <p>Город Москва, улица Дубнинская, дом 79, эт/пом/ком 2/V/28-30</p>
              </div>
              <div className="contact-card">
                <h4>📮 Почтовый адрес</h4>
                <p>123060, Город Москва, а/я № 37</p>
              </div>
              <div className="contact-card">
                <h4>📞 Телефон</h4>
                <p>+7 (499) 673-45-09</p>
              </div>
              <div className="contact-card">
                <h4>✉️ Email</h4>
                <p>info@iskss.pro</p>
              </div>
              <div className="contact-card">
                <h4>🌐 Веб-сайт</h4>
                <p>iskss.pro</p>
              </div>
              <div className="contact-card">
                <h4>📅 Основана</h4>
                <p>2011 год</p>
              </div>
            </div>

            <div className="text-block">
              <h3>📝 Основная деятельность</h3>
              <p>ООО «ИСК СтройСити» — основным видом деятельности является <strong style={{ color: '#ACE5EE' }}>«Производство общестроительных работ»</strong>.</p>
              <p>Организация также осуществляет деятельность по следующим направлениям:</p>
              <ul>
                <li>Производство общестроительных работ по возведению зданий</li>
                <li>Строительство мостов, надземных автомобильных дорог, тоннелей и подземных дорог</li>
                <li>Прокладка магистральных трубопроводов, линий связи и линий электропередачи</li>
                <li>Монтаж зданий и сооружений из сборных конструкций</li>
                <li>Строительство дорог, аэродромов и спортивных сооружений</li>
                <li>Производство бетонных и железобетонных работ</li>
                <li>Монтаж металлических строительных конструкций</li>
                <li>Производство электромонтажных работ</li>
                <li>Производство штукатурных работ</li>
                <li>Аренда строительных машин и оборудования с оператором</li>
              </ul>
            </div>
          </div>
        </section>
      )}

{/* ═══ SERVICES ═══ */}
{tab === 'services' && (
  <section className="content-section" key={`services-${animKey}`}>
    <div className="section-container">
      <h2 className="section-title">Наши услуги</h2>
      <p className="section-subtitle">Полный спектр услуг в строительстве и благоустройстве</p>

      <div className="cards-grid">
        {[
          {
            title: 'Общестроительные работы',
            desc: 'Профессиональное выполнение всех видов строительных работ с соблюдением сроков и качества.',
            tag: 'Основное направление',
            img: '/photos/gcw.jpg',
            emoji: '🏗️', // Добавил emoji на случай ошибки
          },
          {
            title: 'Дорожные работы',
            desc: 'Строительство и ремонт дорог любой сложности, асфальтирование дворов и площадок.',
            tag: 'Специализация',
            img: '/photos/doroga.jpg',
            emoji: '🛣️',
          },
          {
            title: 'Брусчатка и покрытия',
            desc: 'Укладка брусчатки на различные основания. Создание уникальных вариантов для любых условий.',
            tag: 'Премиум услуга',
            img: '/photos/brusko.jpg',
            emoji: '🧱',
          },
          {
            title: 'Благоустройство территорий',
            desc: 'Полный спектр услуг от ландшафтного дизайна до асфальтировки и озеленения.',
            tag: 'Комплексная услуга',
            img: '/photos/Blago.jpeg',
            emoji: '🌳',
          },
          {
            title: 'Инфраструктура связи',
            desc: 'Строительство инфраструктуры для операторов связи, прокладка кабельных трасс.',
            tag: 'Партнёрство',
            img: '/photos/Montage.jpg',
            emoji: '📡',
          },
          {
            title: 'Фундаментные работы',
            desc: 'Строительство фундаментов, бурение скважин и подготовка площадок.',
            tag: 'Специальные работы',
            // ВАЖНО: Переименуйте файл на диске, убрав пробел!
            img: '/photos/foundation.jpg', 
            emoji: '🕳️',
          },
        ].map((s, i) => (
          <div key={i} className="card">
            <div className="card-image">
              <img
                src={s.img}
                alt={s.title}
                onError={(e) => {
                  // Скрываем битую картинку и показываем fallback
                  (e.target as HTMLImageElement).style.display = 'none';
                  const parent = (e.target as HTMLImageElement).parentElement!;
                  parent.classList.add('img-fallback');
                  // Добавляем emoji, если картинка не загрузилась
                  parent.innerHTML = `<span class="fallback-emoji">${s.emoji}</span>`;
                }}
              />
            </div>
            <div className="card-body">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="card-tag">{s.tag}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="text-block">
        <h3>О нашем подходе</h3>
        <p>Высокие показатели стали достижимы благодаря применяемой технологии управления проектами...</p>
      </div>
    </div>
  </section>
)}

{/* ═══ PARTNERS ═══ */}
{tab === 'partners' && (
  <section className="content-section" key={`partners-${animKey}`}>
    <div className="section-container">
      <h2 className="section-title">Наши партнёры</h2>
      <p className="section-subtitle">Ведущие компании телекоммуникационной отрасли</p>

      <div className="cards-grid">
        {[
          {
            name: 'ОАО «МегаФон»',
            desc: 'Один из крупнейших сотовых операторов России.',
            tag: 'Москва, Россия',
            logo: '/photos/i.webp',
            // Данные для заглушки, если логотип не загрузится:
            color: '#009739',
            letter: 'М' 
          },
          {
            name: 'ОАО «МТС»',
            desc: 'Ведущий телекоммуникационный оператор в России и странах СНГ.',
            tag: 'Москва, Россия',
            logo: '/photos/16801688641844776610.jpg',
            color: '#E30613',
            letter: 'M'
          },
          {
            name: 'Huawei',
            desc: 'Ведущий мировой поставщик телекоммуникационных решений.',
            tag: 'Шэньчжэнь, КНР',
            logo: '/photos/huawei-logo-brand-phone-symbol-with-name-white-design-china-mobile-illustration-with-black-background-free-vector.jpg',
            color: '#CF0A2C',
            letter: 'H'
          },
          {
            name: 'Nokia Siemens Networks',
            desc: 'Крупнейший поставщик телекоммуникационного оборудования.',
            tag: 'Эспо, Финляндия',
            logo: '/photos/nokia-1-63fb9164bb1a3.jpg',
            color: '#124191',
            letter: 'N'
          },
        ].map((p, i) => (
          <div key={i} className="card">
            <div className="card-image partner-logo">
              <img
                src={p.logo}
                alt={p.name}
                onError={(e) => {
                  // Скрываем картинку
                  (e.target as HTMLImageElement).style.display = 'none';
                  const parent = (e.target as HTMLImageElement).parentElement!;
                  
                  // Создаем красивую заглушку с буквой и цветом
                  parent.innerHTML = `
                    <div class="logo-text" style="
                      background: ${p.color}; 
                      color: #fff; 
                      width: 80px; 
                      height: 80px; 
                      border-radius: 20px; 
                      display: flex; 
                      align-items: center; 
                      justify-content: center; 
                      font-size: 1.8rem; 
                      font-weight: 900;
                      margin: 0 auto;
                    ">
                      ${p.letter}
                    </div>
                  `;
                }}
              />
            </div>
            <div className="card-body">
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <span className="card-tag">{p.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)}

{/* ═══ LICENSES ═══ */}
{tab === 'licenses' && (
  <section className="content-section" key={`licenses-${animKey}`}>
    <div className="section-container">
      <h2 className="section-title">Лицензии</h2>
      <p className="section-subtitle">Документы, подтверждающие квалификацию компании</p>

      <div className="licenses-grid">
        {/* Лицензия ПИР */}
        <div className="license-card-full">
          <div className="license-header-bar">
            <div className="license-icon-small">📐</div>
            <div>
              <h3>Лицензия ПИР</h3>
              <p>Проектно-изыскательские работы</p>
            </div>
          </div>

          <div className="license-pdf-container">
            <iframe src="/docs/license-pir.pdf" className="license-pdf-frame" title="Лицензия ПИР" />
          </div>

          <div className="license-actions">
            <a href="/docs/license-pir.pdf" target="_blank" rel="noopener noreferrer" className="btn-download">📥 Открыть PDF</a>
          </div>

          <span className="card-tag">Проектирование</span>
        </div>

        {/* Лицензия СМР */}
        <div className="license-card-full">
          <div className="license-header-bar">
            <div className="license-icon-small">🏗️</div>
            <div>
              <h3>Лицензия СМР</h3>
              <p>Строительно-монтажные работы</p>
            </div>
          </div>

          <div className="license-pdf-container">
            <iframe src="/docs/license-smr.pdf" className="license-pdf-frame" title="Лицензия СМР" />
          </div>

          <div className="license-actions">
            <a href="/docs/license-smr.pdf" target="_blank" rel="noopener noreferrer" className="btn-download">📥 Открыть PDF</a>
          </div>

          <span className="card-tag">Строительство</span>
        </div>
      </div>
    </div>
  </section>
)}
      {/* ═══ FOOTER ═══ */}
      <footer className="site-footer">
        <div className="footer-links">
          {tabs.map(t => (
            <button key={t.id} className="footer-link" onClick={() => switchTab(t.id)}>{t.label}</button>
          ))}
          <button className="footer-link" onClick={() => setModal(true)}>Контакты</button>
        </div>
        <p style={{ color: '#c8d0e8', fontSize: '0.85rem' }}>&copy; 2019–2025 ООО «ИСК СтройСити». Все права защищены.</p>
        <p style={{ marginTop: '0.4rem', fontSize: '0.8rem', color: '#ACE5EE' }}>iskss.pro</p>
      </footer>
    </>
  );
}
