import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CarFront,
  ChevronDown,
  Clock3,
  MapPin,
  Menu,
  Package,
  Phone,
  ShieldCheck,
  Wrench,
  X,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import "./site.css";

const sitePath = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

type Item = {
  id: string;
  title: string;
  category: string;
  text: string;
  photo: number;
};
const make = (rows: string[][]): Item[] =>
  rows.map(([id, title, category, text], i) => ({
    id,
    title,
    category,
    text,
    photo: i % 3,
  }));
const services = make([
  [
    "maintenance",
    "Техническое обслуживание",
    "ТО",
    "Замена масла, фильтров и проверка состояния автомобиля.",
  ],
  [
    "exhaust",
    "Ремонт глушителей",
    "Выхлопная система",
    "Находим причину шума и проверяем герметичность выхлопной системы.",
  ],
  [
    "diagnostics",
    "Диагностика автомобиля",
    "Диагностика",
    "Проверяем основные системы и помогаем определить причину неисправности.",
  ],
  [
    "engine",
    "Ремонт двигателя",
    "Двигатель",
    "Диагностика двигателя и согласование необходимых работ.",
  ],
  [
    "suspension",
    "Ремонт подвески",
    "Подвеска",
    "Проверка ходовой, поиск люфтов и посторонних звуков.",
  ],
  [
    "brakes",
    "Ремонт тормозной системы",
    "Тормозная система",
    "Проверка тормозов, замена колодок и дисков.",
  ],
  [
    "electric",
    "Ремонт электрооборудования",
    "Электрика",
    "Поиск неисправностей в электрических системах автомобиля.",
  ],
  [
    "oil",
    "Замена масла",
    "ТО",
    "Подбор масла и фильтра по требованиям производителя.",
  ],
  [
    "alignment",
    "Развал-схождение",
    "Подвеска",
    "Проверка углов установки колёс.",
  ],
  [
    "tires",
    "Шиномонтаж",
    "Другие работы",
    "Уточните возможность сезонной замены и балансировки колёс.",
  ],
  [
    "mechanical",
    "Слесарные работы",
    "Другие работы",
    "Обсудим задачу и подходящие варианты ремонта.",
  ],
  [
    "timing",
    "Замена ГРМ",
    "Двигатель",
    "Проверим регламент замены для вашего автомобиля.",
  ],
]);
const equipment = make(
  [
    "Сигнализации и автозапуск",
    "Фаркопы",
    "Парктроники",
    "Видеорегистраторы",
    "Мультимедийные системы",
    "Автоакустика",
    "Камеры заднего вида",
    "Дополнительное освещение",
  ].map((x, i) => [
    `${i + 1}`,
    x,
    i < 2 ? "Оснащение" : i < 4 || i > 5 ? "Помощь водителю" : "Мультимедиа",
    "Демонстрационная категория. Уточните совместимость, возможность заказа и установки.",
  ]),
);
const offers = make([
  [
    "season",
    "Подготовка к сезону",
    "Демо",
    "Пример предложения по сезонной проверке автомобиля.",
  ],
  [
    "service",
    "Плановое обслуживание",
    "Демо",
    "Пример предложения по замене расходников.",
  ],
  [
    "inspect",
    "Проверка автомобиля",
    "Демо",
    "Пример предложения по диагностике основных систем.",
  ],
]);
const articles = make([
  [
    "oil",
    "Когда менять моторное масло?",
    "Обслуживание",
    "Как пользоваться регламентом и учитывать условия эксплуатации.",
  ],
  [
    "exhaust",
    "Почему глушитель стал громче?",
    "Ремонт",
    "Какие признаки указывают на проблемы с выхлопной системой.",
  ],
  [
    "trip",
    "Что проверить перед дальней поездкой?",
    "Советы",
    "Короткий список проверок, которые помогут подготовить автомобиль.",
  ],
]);
const works = [...services.slice(0, 6), equipment[0]]
  .filter((x) => x.id !== "diagnostics" && x.id !== "brakes")
  .map((x) => ({
    ...x,
    category: x.id === "1" ? "Дополнительное оборудование" : x.category,
    text: "Демонстрационный пример. Фотографии и описание заменят после получения материалов.",
  }));
const nav = [
  ["/", "Главная"],
  ["/uslugi", "Услуги"],
  ["/equipment", "Доп. оборудование"],
  ["/akcii", "Акции"],
  ["/stati", "Статьи"],
  ["/reviews", "Отзывы"],
  ["/works", "Наши работы"],
  ["/contacts", "Контакты"],
];
const tel = "tel:+79315337080",
  phone = "+7 (931) 533-70-80",
  vk = "https://vk.ru/autocentr_autoprofi",
  addr = "Гатчина, Вырицкое шоссе, 13",
  map = "https://yandex.ru/maps/?text=" + encodeURIComponent(addr),
  gis = "https://2gis.ru/search/" + encodeURIComponent(addr),
  wa = "https://wa.me/79315337080",
  tg = "https://t.me/+79315337080";
const perks = [
  [Clock3, "12 лет опыта", "Знаем, как найти причину неисправности"],
  [CarFront, "Все марки авто", "Обслуживаем легковые автомобили"],
  [Package, "Запчасти под заказ", "Поможем подобрать нужные детали"],
  [ShieldCheck, "Лояльные цены", "Обсудим работы до начала ремонта"],
] as const;
const questions = [
  ["Какие автомобили вы обслуживаете?", "Легковые автомобили всех марок."],
  [
    "Можно ли заранее записаться?",
    "Да, позвоните нам, чтобы согласовать удобное время.",
  ],
  [
    "Можно ли заказать запчасти?",
    "Да, поможем подобрать и заказать детали для вашего автомобиля.",
  ],
  [
    "Как узнать стоимость ремонта?",
    "Позвоните и расскажите о задаче. Перечень работ и стоимость уточняются после осмотра.",
  ],
  ["Где находится автосервис?", addr],
  [
    "Какой график работы?",
    "Понедельник — суббота с 10:00 до 21:00. Воскресенье — выходной.",
  ],
];
function Photo({
  n = -1,
  label = "",
  className = "",
}: {
  n?: number;
  label?: string;
  className?: string;
}) {
  const [bad, setBad] = useState(false);
  return (
    <div
      className={`photo ${className} ${n >= 0 ? "crop" : ""}`}
      style={{ "--crop": `${n * 50}%` } as React.CSSProperties}
    >
      {bad ? (
        <span>Фото недоступно</span>
      ) : (
        <img
          src={n < 0 ? sitePath("/workshop.png") : sitePath("/services.png")}
          alt={label}
          onError={() => setBad(true)}
        />
      )}
    </div>
  );
}
function Heading({
  tag,
  title,
  text,
}: {
  tag: string;
  title: string;
  text?: string;
}) {
  return (
    <>
      <div className="eyebrow">{tag}</div>
      <h2>{title}</h2>
      {text && <p className="intro">{text}</p>}
    </>
  );
}
function Section({
  children,
  tone = "",
}: {
  children: React.ReactNode;
  tone?: string;
}) {
  return (
    <section className={"section " + tone}>
      <div className="wrap">{children}</div>
    </section>
  );
}
function Brand() {
  return (
    <a href={sitePath("/")} className="brand">
      <span className="brand-icon">
        <Wrench size={22} />
      </span>
      <span>
        АВТО<span>ПРОФИ</span>
        <small>АВТОСЕРВИС В ГАТЧИНЕ</small>
      </span>
    </a>
  );
}
function Cards({
  items,
  base,
  onPick,
  verb = "Подробнее",
}: {
  items: Item[];
  base?: string;
  onPick?: (i: Item) => void;
  verb?: string;
}) {
  return (
    <div className="cards">
      {items.map((i) => (
        <article key={i.id} className="card">
          <Photo n={i.photo} />
          <div className="card-body">
            <div className="kicker">{i.category}</div>
            <h3>{i.title}</h3>
            <p>{i.text}</p>
            {base ? (
              <a className="textlink" href={sitePath(`${base}/${i.id}`)}>
                {verb}
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <button className="textlink" onClick={() => onPick?.(i)}>
                {verb}
                <ArrowUpRight size={16} />
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
function FAQ() {
  return (
    <Section tone="soft">
      <Heading tag="ПОЛЕЗНАЯ ИНФОРМАЦИЯ" title="Частые вопросы" />
      <div className="faq">
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <ChevronDown size={18} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
function Advantages() {
  return (
    <div className="perks">
      {perks.map(([Icon, title, text]) => (
        <div key={title}>
          <span className="perk-icon">
            <Icon size={23} />
          </span>
          <span>
            <strong>{title}</strong>
            <small>{text}</small>
          </span>
        </div>
      ))}
    </div>
  );
}
function ContactBlock() {
  return (
    <div className="split contact">
      <div>
        <p>
          <MapPin size={19} />
          {addr}
        </p>
        <p>
          <Phone size={19} />
          <a href={tel}>{phone}</a>
        </p>
        <p>
          <Phone size={19} />
          <a href="tel:+79006264766">+7 (900) 626-47-66</a>
        </p>
        <p>
          <Clock3 size={19} />
          ПН–СБ 10:00–21:00 · ВС выходной
        </p>
        <div className="actions">
          <a href={vk}>ВКонтакте ↗</a>
          <a href={wa}>WhatsApp ↗</a>
          <a href={tg}>Telegram ↗</a>
        </div>
      </div>
      <a className="map" href={map}>
        <svg
          aria-hidden="true"
          viewBox="0 0 580 250"
          preserveAspectRatio="none"
        >
          <rect width="580" height="250" fill="#e6ece9" />
          <path
            d="M-30 195L210 96 610 140M95-20l110 300M370-20L230 270M-30 47l650 165M460-20l-55 300"
            stroke="#fff"
            strokeWidth="13"
            fill="none"
          />
          <path
            d="M-20 235L197 121 580 40"
            stroke="#f7bc83"
            strokeWidth="8"
            fill="none"
          />
        </svg>
        <span>
          <MapPin size={24} /> Вырицкое шоссе, 13 <b>Построить маршрут ↗</b>
        </span>
      </a>
    </div>
  );
}
function Form({
  callback = false,
  service = "",
}: {
  callback?: boolean;
  service?: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <p className="muted">
        Демонстрационная форма: данные не отправляются. Для записи позвоните в
        сервис.
      </p>
      <label>
        Имя
        <input
          name="name"
          autoComplete="name"
          required
          placeholder="Как к вам обращаться"
        />
      </label>
      <label>
        Телефон
        <input
          name="tel"
          type="tel"
          autoComplete="tel"
          pattern={"[+0-9 ()\\-]{10,18}"}
          title="Введите телефон: от 10 до 18 символов"
          required
          placeholder="+7 (___) ___-__-__"
        />
      </label>
      {!callback && (
        <>
          <label>
            Марка и модель автомобиля
            <input name="car" placeholder="Необязательно" />
          </label>
          <label>
            Интересующая услуга
            <input name="service" defaultValue={service} />
          </label>
          <label>
            Комментарий
            <textarea name="comment" rows={2} />
          </label>
        </>
      )}
      <label className="consent">
        <input type="checkbox" required />
        Согласен с условиями обработки данных
      </label>
      <button className="btn primary">
        {callback ? "Перезвоните мне" : "Отправить заявку"}
      </button>
      {done && (
        <p role="status" className="notice">
          Данные прошли проверку. Заявка не отправлена.{" "}
          <a href={tel}>Позвонить в сервис</a>
        </p>
      )}
    </form>
  );
}
function Catalog({
  items,
  base,
  onPick,
  verb,
}: {
  items: Item[];
  base?: string;
  onPick?: (i: Item) => void;
  verb?: string;
}) {
  const [query, Q] = useState(""),
    [cat, C] = useState("Все");
  const list = items.filter(
    (i) =>
      (cat === "Все" || cat === i.category) &&
      `${i.title} ${i.text}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <label className="search">
        <Search size={19} />
        <input
          type="search"
          aria-label="Поиск по каталогу"
          placeholder="Поиск по каталогу"
          value={query}
          onChange={(e) => Q(e.target.value)}
        />
      </label>
      <div className="filters">
        <SlidersHorizontal size={18} />
        {["Все", ...new Set(items.map((i) => i.category))].map((c) => (
          <button key={c} aria-pressed={c === cat} onClick={() => C(c)}>
            {c}
          </button>
        ))}
      </div>
      {list.length ? (
        <Cards items={list} base={base} onPick={onPick} verb={verb} />
      ) : (
        <p role="status">
          Ничего не найдено. Попробуйте изменить запрос или категорию.
        </p>
      )}
    </>
  );
}

export default function App() {
  const basePath = import.meta.env.BASE_URL;

  const currentPath = location.pathname.startsWith(basePath)
    ? `/${location.pathname.slice(basePath.length)}`
    : location.pathname;

  const [base = "", id] = currentPath.split("/").filter(Boolean);
  const [open, Open] = useState(""),
    [mobile, Mobile] = useState(false),
    [modal, M] = useState<{
      title: string;
      item?: Item;
      form?: boolean;
      photo?: boolean;
    } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (modal && !dialog.current?.open) dialog.current?.showModal();
    if (!modal && dialog.current?.open) dialog.current.close();
  }, [modal]);
  const book = (title = "Записаться на обслуживание", item?: Item) =>
    M({ title, item, form: true });
  const pick = (item: Item) =>
    M({ title: item.title, item, photo: base === "works" || !base });
  const booking = (
    <button className="btn primary" onClick={() => book()}>
      <CalendarDays size={17} />
      Записаться на обслуживание
    </button>
  );
  const call = (
    <a className="btn outline" href={tel}>
      <Phone size={17} />
      Позвонить
    </a>
  );
  const titles: Record<string, string> = {
    uslugi: "Услуги автосервиса в Гатчине",
    equipment: "Установка дополнительного оборудования в Гатчине",
    akcii: "Акции и специальные предложения Автопрофи",
    stati: "Полезные статьи для автомобилистов",
    reviews: "Отзывы клиентов Автопрофи",
    works: "Примеры наших работ",
    contacts: "Контакты автосервиса Автопрофи",
    design: "Дизайн-система",
    privacy: "Конфиденциальность и обработка данных",
  };
  const detail = (
    base === "uslugi" ? services : base === "stati" ? articles : []
  ).find((i) => i.id === id);
  const title = detail?.title || titles[base] || "Страница не найдена";
  useEffect(() => {
    document.title = base
      ? `${title} — СТО Автопрофи`
      : "СТО Автопрофи — автосервис в Гатчине";
  }, [base, title]);
  const cta = (
    <Section tone="dark">
      <div className="section-head">
        <div>
          <Heading
            tag="СВЯЗАТЬСЯ С НАМИ"
            title="Запланируйте визит в Автопрофи"
            text="Расскажите о задаче — подберём удобное время."
          />
        </div>
        <div className="actions">
          {booking}
          {call}
        </div>
      </div>
    </Section>
  );
  const review = (
    <div className="panel">
      <h3>Отзывы на картах</h3>
      <p>
        Подтверждённые отзывы и актуальный рейтинг пока не добавлены. Найдите
        автосервис по адресу на картах, чтобы посмотреть или оставить отзыв.
      </p>
      <div className="actions">
        <a className="btn outline" href={map}>
          Яндекс Карты ↗
        </a>
        <a className="btn outline" href={gis}>
          2ГИС ↗
        </a>
        <a className="btn primary" href={map}>
          Оставить отзыв ↗
        </a>
      </div>
    </div>
  );
  const links = nav.map(([href, label]) => {
    const mega = href === "/uslugi" || href === "/equipment";

    return (
      <div className="nav-item" key={href}>
        <a
          aria-current={href === `/${base}` ? "page" : undefined}
          href={sitePath(href)}
          onClick={() => Mobile(false)}
        >
          {label}
        </a>

        {mega && (
          <button
            aria-label={`Категории: ${label}`}
            aria-expanded={open === href}
            onClick={() => Open(open === href ? "" : href)}
          >
            <ChevronDown size={14} />
          </button>
        )}
      </div>
    );
  });
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            Open("");
            Mobile(false);
          }
        }}
      >
        <div className="top">
          <div className="wrap">
            <span>
              <MapPin size={15} />
              г. {addr}
            </span>
            <span>
              <Clock3 size={15} />
              ПН–СБ 10:00–21:00
            </span>
            <a href={map}>
              На карте <ArrowUpRight size={14} />
            </a>
            <a className="vk" href={vk} aria-label="ВКонтакте">
              ВК
            </a>
          </div>
        </div>
        <div className="wrap main-nav">
          <Brand />
          <nav aria-label="Основное меню" className={mobile ? "visible" : ""}>
            {links}
          </nav>
          <a className="header-phone" href={tel}>
            <Phone size={16} />
            <span>{phone}</span>
          </a>
          <button className="btn primary header-book" onClick={() => book()}>
            Записаться <ArrowUpRight size={16} />
          </button>
          <button
            className="burger"
            aria-expanded={mobile}
            aria-label="Меню"
            onClick={() => {
              Mobile(!mobile);
              Open("");
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="mega wrap">
            <a className="textlink" href={sitePath(open)}>
              Весь каталог <ArrowRight size={16} />
            </a>
            <div>
              {(open === "/uslugi" ? services : equipment).map((i) =>
                open === "/uslugi" ? (
                  <a key={i.id} href={sitePath(`${open}/${i.id}`)}>
                    {i.title}
                  </a>
                ) : (
                  <button
                    key={i.id}
                    onClick={() => {
                      Open("");
                      M({ title: i.title, item: i });
                    }}
                  >
                    {i.title}
                  </button>
                ),
              )}
            </div>
          </div>
        )}
      </header>
      <main>
        {!base ? (
          <>
            <section className="hero">
              <div className="hero-media">
                <Photo label="Иллюстрация: автомобиль на подъёмнике в ремонтной мастерской" />
              </div>
              <div className="wrap hero-inner">
                <div className="hero-copy">
                  <div className="eyebrow">
                    <MapPin size={15} /> ГАТЧИНА · ЛЕНИНГРАДСКАЯ ОБЛАСТЬ
                  </div>
                  <h1>
                    Профессиональный автосервис
                    <br /> <em>в Гатчине</em>
                  </h1>
                  <p>
                    Техническое обслуживание и ремонт автомобилей всех марок.
                    Качественные работы, лояльные цены и индивидуальный подход.
                  </p>
                  <div className="actions">
                    {booking}
                    {call}
                  </div>
                </div>
                <div className="hero-caption">
                  <span>01</span> / СТО АВТОПРОФИ
                </div>
              </div>
            </section>
            <div className="benefits">
              <div className="wrap">
                <Advantages />
              </div>
            </div>
            <Section>
              <div className="section-head">
                <div>
                  <Heading
                    tag="01 / КАТАЛОГ УСЛУГ"
                    title="Услуги автосервиса"
                    text="Обслуживаем и ремонтируем легковые автомобили всех марок."
                  />
                </div>
                <a className="btn outline" href={sitePath("/uslugi")}>
                  Все услуги <ArrowRight size={17} />
                </a>
              </div>
              <Cards items={services.slice(0, 6)} base="/uslugi" />
            </Section>
            <Section tone="soft">
              <div className="section-head">
                <div>
                  <Heading
                    tag="02 / ОСНАЩЕНИЕ"
                    title="Установка дополнительного оборудования"
                    text="Поможем обсудить подбор и заказ оборудования для вашего автомобиля."
                  />
                </div>
                <a className="btn outline" href={sitePath("/equipment")}>
                  Посмотреть оборудование <ArrowRight size={17} />
                </a>
              </div>
              <div className="tiles">
                {equipment.slice(0, 6).map((i) => (
                  <button
                    key={i.id}
                    onClick={() => M({ title: i.title, item: i })}
                  >
                    <Wrench size={20} />
                    {i.title}
                    <ArrowUpRight size={16} />
                  </button>
                ))}
              </div>
            </Section>
            <Section>
              <Heading
                tag="03 / ПОЧЕМУ АВТОПРОФИ"
                title="Качественный ремонт без переплаты за бренд"
              />
              <div className="split">
                <div className="panel">
                  <h3>Официальный дилер</h3>
                  <p>
                    Условия обслуживания, ассортимент запчастей и цены уточняйте
                    у конкретного дилера.
                  </p>
                </div>
                <div className="panel dark">
                  <h3>Автопрофи</h3>
                  <p>
                    Все марки легковых автомобилей, запчасти под заказ, лояльные
                    цены и индивидуальный подход.
                  </p>
                </div>
              </div>
            </Section>
            <Section tone="soft">
              <div className="section-head">
                <div>
                  <Heading
                    tag="04 / АКЦИИ"
                    title="Специальные предложения"
                    text="Демонстрационные карточки, не действующие акции."
                  />
                </div>
                <a className="btn outline" href={sitePath("/akcii")}>
                  Все предложения <ArrowRight size={17} />
                </a>
              </div>
              <Cards
                items={offers}
                onPick={(i) => M({ title: i.title, item: i })}
              />
            </Section>
            <Section>
              <Heading
                tag="05 / КАК МЫ РАБОТАЕМ"
                title="Простой процесс обслуживания"
              />
              <div className="steps">
                {[
                  "Вы звоните в автосервис",
                  "Согласовываем время и задачу",
                  "Проводим обслуживание или ремонт",
                  "Вы получаете обслуженный автомобиль",
                ].map((s, i) => (
                  <div key={s}>
                    <b>0{i + 1}</b>
                    <h3>{s}</h3>
                  </div>
                ))}
              </div>
            </Section>
            <Section tone="dark">
              <div className="split about">
                <Photo />
                <div>
                  <Heading
                    tag="06 / О СЕРВИСЕ"
                    title="12 лет заботы о вашем автомобиле"
                  />
                  <p>
                    СТО «Автопрофи» в Гатчине обслуживает легковые автомобили
                    всех марок. Выполняем плановое ТО и ремонт, помогаем с
                    заказом запчастей и установкой дополнительного оборудования.
                  </p>
                  {call}
                </div>
              </div>
            </Section>
            <Section>
              <Heading
                tag="07 / ФОТОГАЛЕРЕЯ"
                title="Наш автосервис изнутри"
                text="Иллюстративные фотографии. Заменим их снимками автосервиса после получения материалов."
              />
              <div className="gallery">
                {[-1, 0, 1].map((n) => (
                  <button
                    key={n}
                    aria-label={`Открыть фото ${n + 2}`}
                    onClick={() =>
                      M({
                        title: "Иллюстративная фотография",
                        photo: true,
                        item: {
                          id: String(n),
                          title: "",
                          text: "",
                          category: "",
                          photo: n,
                        },
                      })
                    }
                  >
                    <Photo n={n} />
                  </button>
                ))}
              </div>
            </Section>
            <Section tone="soft">
              <div className="section-head">
                <div>
                  <Heading
                    tag="08 / ПРИМЕРЫ"
                    title="Примеры выполненных работ"
                  />
                </div>
                <a className="btn outline" href={sitePath("/works")}>
                  Все работы <ArrowRight size={17} />
                </a>
              </div>
              <Cards items={works.slice(0, 3)} onPick={pick} />
            </Section>
            <Section>
              <Heading tag="09 / ОТЗЫВЫ" title="Что говорят наши клиенты" />
              {review}
            </Section>
            <Section tone="soft">
              <div className="section-head">
                <div>
                  <Heading
                    tag="10 / АВТОЖУРНАЛ"
                    title="Полезные статьи для автомобилистов"
                  />
                </div>
                <a className="btn outline" href={sitePath("/stati")}>
                  Все статьи <ArrowRight size={17} />
                </a>
              </div>
              <Cards items={articles} base="/stati" verb="Читать" />
            </Section>
            <Section tone="dark">
              <Heading
                tag="ОБСУДИМ ЗАДАЧУ"
                title="Нужна предварительная оценка ремонта?"
                text="Отправьте фотографии неисправности или автомобиля — обсудим возможные варианты ремонта. Точную стоимость уточним после осмотра."
              />
              <div className="actions">
                <a className="btn primary" href={wa}>
                  WhatsApp ↗
                </a>
                <a className="btn outline" href={tg}>
                  Telegram ↗
                </a>
              </div>
            </Section>
            <FAQ />
            <Section>
              <Heading tag="11 / КОНТАКТЫ" title="Ждём вас в Автопрофи" />
              <ContactBlock />
            </Section>
          </>
        ) : (
          <>
            <div className="page-head soft">
              <div className="wrap">
                <div className="crumb">
                  <a href={sitePath("/")}>Главная</a>
                  <span>/</span>
                  {detail && (
                    <>
                      <a href={sitePath("/" + base)}>
                        {base === "uslugi" ? "Услуги" : "Статьи"}
                      </a>
                      <span>/</span>
                    </>
                  )}
                  {title}
                </div>
                <h1>{title}</h1>
                <p>
                  {detail?.text ||
                    (
                      {
                        uslugi:
                          "Обслуживаем и ремонтируем легковые автомобили всех марок.",
                        equipment:
                          "Категории приведены для примера. Наличие, совместимость и возможность установки уточняйте у мастера.",
                        akcii:
                          "Демонстрационные предложения. Действующие условия уточняйте по телефону.",
                        stati: "Практические советы по уходу за автомобилем.",
                      } as Record<string, string>
                    )[base]}
                </p>
              </div>
            </div>
            {detail && base === "uslugi" ? (
              <>
                <Section>
                  <div className="split about">
                    <Photo n={detail.photo} />
                    <div>
                      <h2>Когда стоит обратиться</h2>
                      <p>
                        {detail.text} Если заметили посторонние звуки,
                        предупреждение на панели или изменения в работе
                        автомобиля, расскажите нам об этом при записи.
                      </p>
                      <h3>Что входит в работу</h3>
                      <p>
                        Уточняем симптомы, проверяем состояние узлов и
                        согласовываем перечень работ и детали.
                      </p>
                      <h3>Стоимость</h3>
                      <p>
                        Прайс не опубликован. Стоимость уточняется по модели
                        автомобиля и результатам осмотра.
                      </p>
                      <button
                        className="btn primary"
                        onClick={() => book(undefined, detail)}
                      >
                        Записаться на обслуживание
                      </button>
                    </div>
                  </div>
                </Section>
                <Section tone="soft">
                  <Heading tag="АВТОПРОФИ" title="Преимущества сервиса" />
                  <Advantages />
                </Section>
                <FAQ />
                <Section>
                  <div className="split">
                    <div>
                      <Heading tag="ЗАПИСЬ" title="Обсудим обслуживание" />
                      <Photo n={detail.photo} />
                      <p className="muted">
                        Иллюстрация процесса, не фото выполненной работы.
                      </p>
                    </div>
                    <Form service={detail.title} />
                  </div>
                </Section>
                <Section tone="soft">
                  <Heading tag="КАТАЛОГ" title="Похожие услуги" />
                  <Cards
                    items={services
                      .filter((i) => i.id !== id)
                      .sort(
                        (a, b) =>
                          Number(b.category === detail.category) -
                          Number(a.category === detail.category),
                      )
                      .slice(0, 3)}
                    base="/uslugi"
                  />
                </Section>
              </>
            ) : detail ? (
              <>
                <Section>
                  <div className="reading">
                    <Photo n={detail.photo} />
                    <div className="panel">
                      <h3>Содержание</h3>
                      <a href="#check">Что проверить</a> ·{" "}
                      <a href="#expert">Когда обратиться в сервис</a>
                    </div>
                    <h2 id="check">Что проверить</h2>
                    <p>
                      {id === "oil"
                        ? "Сверьте срок и пробег с регламентом производителя. Короткие поездки, пробки и холодные пуски могут считаться тяжёлыми условиями эксплуатации. Следите за уровнем масла по инструкции к автомобилю."
                        : id === "exhaust"
                          ? "Повышенный шум, дребезг или запах выхлопа могут указывать на повреждение креплений или соединений. Не пытайтесь осматривать горячую систему и не залезайте под автомобиль без профессионального подъёмника."
                          : "Проверьте давление в холодных шинах, состояние протектора, световые приборы и уровни жидкостей по инструкции. Убедитесь, что в машине есть необходимые документы и аварийный комплект."}
                    </p>
                    <h2 id="expert">Когда обратиться в сервис</h2>
                    <p>
                      Если появились предупреждения на панели, утечки или
                      непривычные звуки, согласуйте осмотр. Опишите, когда
                      появился симптом и при каких условиях он повторяется.
                    </p>
                  </div>
                </Section>
                <Section tone="soft">
                  <Heading tag="АВТОЖУРНАЛ" title="Похожие материалы" />
                  <Cards
                    items={articles.filter((i) => i.id !== id)}
                    base="/stati"
                    verb="Читать"
                  />
                </Section>
                {cta}
              </>
            ) : base === "uslugi" ? (
              <>
                <Section>
                  <Catalog items={services} base="/uslugi" />
                </Section>
                <Section tone="soft">
                  <Heading tag="АВТОПРОФИ" title="Почему выбирают Автопрофи" />
                  <Advantages />
                </Section>
                {cta}
                <FAQ />
                <Section>
                  <ContactBlock />
                </Section>
              </>
            ) : base === "equipment" ? (
              <>
                <Section>
                  <Catalog items={equipment} onPick={pick} />
                </Section>
                <Section tone="soft">
                  <div className="split">
                    <div>
                      <Heading
                        tag="ЗАКАЗ И УСТАНОВКА"
                        title="Подберём решение под автомобиль"
                        text="Сообщите марку, модель и задачу. Обсудим совместимость, заказ деталей и перечень работ."
                      />
                      <button
                        className="btn primary"
                        onClick={() => book("Уточнить стоимость")}
                      >
                        Уточнить стоимость
                      </button>
                    </div>
                    <Form />
                  </div>
                </Section>
              </>
            ) : base === "akcii" ? (
              <>
                <Section>
                  <Cards items={offers} onPick={pick} />
                </Section>
                {cta}
              </>
            ) : base === "stati" ? (
              <>
                <Section>
                  <div className="split about featured">
                    <Photo n={0} />
                    <div>
                      <Heading
                        tag="ВЫБОР РЕДАКЦИИ"
                        title={articles[0].title}
                        text={articles[0].text}
                      />
                      <a className="btn primary" href={sitePath("/stati/oil")}>
                        Читать статью <ArrowRight size={17} />
                      </a>
                    </div>
                  </div>
                  <Catalog items={articles} base="/stati" verb="Читать" />
                </Section>
              </>
            ) : base === "works" ? (
              <Section>
                <Catalog items={works} onPick={pick} />
              </Section>
            ) : base === "reviews" ? (
              <Section>{review}</Section>
            ) : base === "contacts" ? (
              <>
                <Section>
                  <ContactBlock />
                </Section>
                <Section tone="soft">
                  <div className="split">
                    <Heading
                      tag="ОБРАТНАЯ СВЯЗЬ"
                      title="Заказать обратный звонок"
                    />
                    <Form callback />
                  </div>
                </Section>
              </>
            ) : base === "design" ? (
              <Section>
                <Heading
                  tag="ТОКЕНЫ"
                  title="Палитра и типографика"
                  text="Onest · Шкала отступов: 8, 16, 24, 32, 48, 72 px"
                />
                <div className="swatches">
                  {["#101D32", "#172B47", "#F47B20", "#F3F5F7", "#FFFFFF"].map(
                    (color) => (
                      <span key={color} style={{ borderTopColor: color }}>
                        {color}
                      </span>
                    ),
                  )}
                </div>
                <div className="actions">
                  {booking}
                  {call}
                </div>
                <Advantages />
                <Cards
                  items={[services[0], articles[0], offers[0]]}
                  onPick={pick}
                />
                {review}
                <Form />
              </Section>
            ) : base === "privacy" ? (
              <Section>
                <p>
                  В демонстрационной версии данные из форм не отправляются и не
                  сохраняются. При переходе в мессенджер или на карты действуют
                  правила соответствующего сервиса. Документы для рабочего сайта
                  необходимо утвердить перед подключением отправки заявок.
                </p>
              </Section>
            ) : (
              <Section>
                <a href={sitePath("/")}>Вернуться на главную</a>
              </Section>
            )}
          </>
        )}
      </main>
      <footer className="dark">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Brand />
              <p>
                Обслуживание и ремонт легковых автомобилей всех марок в Гатчине.
              </p>
            </div>
            <nav aria-label="Навигация в подвале">
              {nav.slice(1).map(([href, label]) => (
                <a key={href} href={sitePath(href)}>
                  {label}
                </a>
              ))}
            </nav>
            <div>
              <a href={tel}>{phone}</a>
              <a href="tel:+79006264766">+7 (900) 626-47-66</a>
              <p>
                {addr}
                <br />
                ПН–СБ 10:00–21:00 · ВС выходной
              </p>
              <a href={vk}>ВКонтакте ↗</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} СТО «Автопрофи»</span>
            <a href={sitePath("/privacy")}>Политика конфиденциальности</a>
            <a href={sitePath("/privacy")}>Обработка персональных данных</a>
            <a href={sitePath("/design")}>Дизайн-система</a>
          </div>
        </div>
      </footer>
      <div className="mobile-bar">
        {call}
        <button className="btn primary" onClick={() => book()}>
          <CalendarDays size={17} />
          Записаться
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="modal-title"
        onClose={() => M(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) M(null);
        }}
      >
        {modal && (
          <div className="dialog-inner">
            <button
              className="close"
              aria-label="Закрыть"
              onClick={() => M(null)}
            >
              <X />
            </button>
            <h2 id="modal-title">{modal.title}</h2>
            {modal.form ? (
              <Form service={modal.item?.title} />
            ) : (
              <>
                {modal.photo && <Photo n={modal.item?.photo} />}
                <p>{modal.item?.text}</p>
                {base === "equipment" && (
                  <button
                    className="btn primary"
                    onClick={() => book("Уточнить стоимость", modal.item)}
                  >
                    Уточнить стоимость
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
