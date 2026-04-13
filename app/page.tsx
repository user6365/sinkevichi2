"use client";

import { useState, useEffect } from "react";
import { Church, Menu, X, Phone } from "lucide-react";
import Image from "next/image";

const UNSPLASH_CHURCH = "/images/mokrovo_1.jpg";
const UNSPLASH_INTERIOR = "/images/mokrovo_2.jpg";
const UNSPLASH_CANDLES = "/images/kreshchenie.jpg";
const UNSPLASH_FOREST = "/images/mokrovo_5.jpg";
const UNSPLASH_WOOD = "/images/mokrovo_9.jpg";
const UNSPLASH_BELLS = "/images/pokrov.jpg";

const NAV_LINKS = [
  { label: "Главная", href: "#home" },
  { label: "История", href: "#history" },
  { label: "Расписание", href: "#schedule" },
  { label: "Духовенство", href: "#clergy" },
  { label: "Контакты", href: "#contacts" },
];

const NEWS = [
  { date: "19 января 2025", tag: "Праздник", title: "Крещение Господне", text: "Праздничные богослужения на Крещение, включая освящение воды. Приглашаем всех прихожан.", img: UNSPLASH_CANDLES },
  { date: "14 октября 2024", tag: "Праздник", title: "Покров Пресвятой Богородицы", text: "С большим и светлым праздником Покрова Пресвятой Богородицы!", img: UNSPLASH_BELLS },
  { date: "7 апреля 2024", tag: "Праздник", title: "Благовещение Пресвятой Богородицы", text: "Мира, любви и радости вашему дому! Праздник Благовещения.", img: "/images/blagoveshchenie_1.jpg" },
];

type ScheduleItem = {
  day: string;
  date: string;
  time: string;
  name: string;
  comment: string;
};

const SCHEDULE: ScheduleItem[] = [
  {
    day: "Воскресенье",
    date: "13 апреля",
    time: "9:00",
    name: "Божественная литургия",
    comment: "Главное богослужение недели",
  },
  {
    day: "Среда",
    date: "16 апреля",
    time: "17:00",
    name: "Вечернее богослужение",
    comment: "Вечерня и утреня",
  },
  {
    day: "Пятница",
    date: "18 апреля",
    time: "17:00",
    name: "Акафист Георгию Победоносцу",
    comment: "Чтение акафиста святому",
  },
  {
    day: "Суббота",
    date: "19 апреля",
    time: "17:00",
    name: "Всенощное бдение",
    comment: "Богослужение накануне воскресенья",
  },
];

const FACTS = [
  { num: "1992", label: "год постройки" },
  { num: "Лунинецкое", label: "благочиние" },
  { num: "Пинская", label: "епархия" },
];

const TOUR_PHOTOS = [
  { src: UNSPLASH_BELLS, caption: "Праздник Покрова" },
  { src: UNSPLASH_WOOD, caption: "Шатровый купол" },
  { src: UNSPLASH_FOREST, caption: "Вид храма" },
];

// Hero: Classic Full Background Image
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden min-h-[600px]">
      <div className="absolute inset-0">
        <Image src={UNSPLASH_CHURCH} alt="" fill className="object-cover" priority />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.35)] via-[rgba(0,0,0,0.30)] to-[rgba(0,0,0,0.50)]" />
      <div className="relative max-w-[960px] mx-auto px-6 py-24 flex flex-col justify-center min-h-[600px]">
        <div className="mb-6">
          <span className="inline-block bg-gold/30 border border-gold/40 text-gold px-4 py-2 rounded-full font-merriweather text-sm backdrop-blur-sm">
            ☦ Храм Покрова Пресвятой Богородицы
          </span>
        </div>
        <h1 className="font-cormorant text-[clamp(2.5rem,7vw,4rem)] font-bold text-white leading-[1.1] mt-0 mb-4" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
          Свято-Покровская<br /><span className="text-[#d4a843]" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>церковь</span>
        </h1>
        <p className="font-merriweather text-lg text-white mb-6" style={{ textShadow: '0 1px 6px rgba(0,0,0,0.4)' }}>д. Мокрово, Лунинецкий район, Беларусь</p>
        <p className="font-merriweather text-base text-[rgba(255,255,255,0.90)] max-w-[540px] leading-[1.8] mb-10" style={{ textShadow: '0 1px 6px rgba(0,0,0,0.4)' }}>
          Духовный центр для верующих Лунинецкого района. Храм в стиле народного зодчества с шатровым куполом, возведённый в 1992 году.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#schedule" className="bg-gold text-white px-8 py-4 rounded-xl no-underline font-merriweather text-base font-medium hover:bg-[#7a5c12] transition-all shadow-lg hover:shadow-xl">
            Расписание богослужений
          </a>
          <a href="#history" className="bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-xl no-underline border border-white/30 font-merriweather text-base hover:bg-white/30 transition-all">
            История храма →
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3.5">
      <span className="text-gold text-base">☦</span>
      <h2 className="font-cormorant text-[clamp(1.2rem,3vw,1.55rem)] font-semibold text-text whitespace-nowrap m-0">{children}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-[#d4b870] to-transparent" />
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [donationAccordion, setDonationAccordion] = useState({ payment: false, rules: false });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-cream text-text">

      {/* NAV */}
      <nav className={`sticky top-0 z-50 bg-[rgba(255,252,248,0.97)] backdrop-blur-md border-b border-border ${scrolled ? "shadow-[0_2px_16px_rgba(0,0,0,0.07)]" : ""} transition-shadow duration-300`}>
        <div className="max-w-[960px] mx-auto px-5 flex items-center justify-between h-[58px]">
          <a href="#home" className="flex items-center gap-2.5 no-underline">
            <span className="text-gold text-xl">☦</span>
            <div>
              <div className="font-cormorant text-sm font-bold text-text leading-[1.2]">Свято-Покровская</div>
              <div className="font-merriweather text-[11px] text-gold tracking-[0.05em]">церковь в Мокрово</div>
            </div>
          </a>
          <div className="desk-nav hidden md:flex gap-[22px]">
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} className="font-merriweather text-base text-text no-underline hover:text-gold transition-colors font-medium">{l.label}</a>
            ))}
          </div>
          <button className="burger md:hidden bg-transparent border-0 cursor-pointer p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-5 h-5 text-text-muted" /> : <Menu className="w-5 h-5 text-text-muted" />}
          </button>
        </div>
        {menuOpen && (
          <div className="bg-[#fff8f0] border-t border-border px-5 py-2.5 md:hidden">
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
                className="block py-3 font-merriweather text-base text-text no-underline border-b border-[#f0e8d8] font-medium">{l.label}</a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <Hero />

      {/* FACTS */}
      <div className="bg-[#f5efe6] border-b border-border">
        <div className="max-w-[960px] mx-auto px-4 py-4.5 grid grid-cols-3 gap-2 text-center">
          {FACTS.map(f => (
            <div key={f.num}>
              <div className="font-cormorant text-[1.55rem] font-bold text-green">{f.num}</div>
              <div className="font-merriweather text-[11px] text-text tracking-[0.04em]">{f.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ICONS */}
      <section className="bg-white py-12 border-b border-border">
        <div className="max-w-[960px] mx-auto px-6">
          <SectionTitle>Иконы храма</SectionTitle>
          <div className="mt-5.5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-cream rounded-xl overflow-hidden border border-border-light">
              <div className="aspect-[4/3] relative">
                <Image src="/images/pokrov.jpg" alt="Покров Пресвятой Богородицы" fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-cormorant text-lg font-semibold text-green mb-2">Покров Пресвятой Богородицы</h3>
                <p className="font-merriweather text-sm text-text-light leading-[1.8]">Главный храмовый образ, в честь которого освящён храм.</p>
              </div>
            </div>
            <div className="bg-cream rounded-xl overflow-hidden border border-border-light">
              <div className="aspect-[4/3] relative">
                <Image src="/images/vozdvizhenie_1.jpg" alt="Жировичская икона Божией Матери" fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-cormorant text-lg font-semibold text-green mb-2">Жировичская икона Божией Матери</h3>
                <p className="font-merriweather text-sm text-text-light leading-[1.8]">Чтимая чудотворная икона Белорусской земли.</p>
              </div>
            </div>
            <div className="bg-cream rounded-xl overflow-hidden border border-border-light">
              <div className="aspect-[4/3] relative">
                <Image src="/images/blagoveshchenie_2.jpg" alt="Икона Божией Матери Всецарица" fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-cormorant text-lg font-semibold text-green mb-2">Икона Божией Матери "Всецарица"</h3>
                <p className="font-merriweather text-sm text-text-light leading-[1.8]">Икона, особо почитаемая при молитвах об исцелении.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <div className="max-w-[960px] mx-auto px-5 py-12">

        {/* HISTORY */}
        <section id="history" className="scroll-mt-[70px] mb-14">
          <SectionTitle>История храма</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5 mt-5.5">
            <div className="bg-white rounded-xl overflow-hidden border border-border-light shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <div className="relative h-[180px]">
                <Image src={UNSPLASH_INTERIOR} alt="Храм" fill className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-cormorant text-[17px] font-semibold text-green mb-2.5">Храм Покрова Пресвятой Богородицы</h3>
                <p className="font-merriweather text-sm leading-[1.85] text-text-muted">
                  Свято-Покровская церковь в деревне Мокрово — современный православный храм, возведённый в постсоветское время. Она относится к Лунинецкому благочинию Пинской епархии и действует по сей день.
                </p>
                <p className="font-merriweather text-sm leading-[1.85] text-text-muted mt-2.5">
                  Храм имеет арочные окна, массивный барабан и плоский шатровый купол, что соответствует традициям белорусского зодчества. Координаты: 52.2363° N, 27.2496° E.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {[
                ["📅 1938", "В деревне упоминается Свято-Покровский храм, служил священник Епифаний"],
                ["🏗️ 1992", "Построено новое здание церкви из силикатного кирпича в стиле народного зодчества"],
                ["⛪ 1995", "Возобновление регулярных богослужений после 25-летнего перерыва"],
                ["🔧 2018", "Ремонт и обновление облика церкви силами верующих"],
                ["✨ 2025", "Праздничные службы на Крещение, визиты святынь (Чернобыльский Спас)"],
                ["📍", "Лунинецкий район, Пинская епархия"],
              ].map(([icon, text]) => (
                <div key={text} className="bg-white rounded-lg px-4 py-3 flex gap-3 items-center border border-border-light">
                  <span className="text-[18px] shrink-0">{icon}</span>
                  <span className="font-merriweather text-sm text-text leading-[1.5]">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NEWS */}
        <section id="news" className="scroll-mt-[70px] mb-14">
          <SectionTitle>Новости прихода</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5.5">
            {NEWS.map(n => (
              <div key={n.title} className="bg-white rounded-xl overflow-hidden border border-border-light shadow-[0_2px_10px_rgba(0,0,0,0.04)] cursor-pointer transition-shadow hover:shadow-[0_6px_22px_rgba(0,0,0,0.09)]">
                <div className="relative h-[140px]">
                  <Image src={n.img} alt={n.title} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <div className="flex gap-2 items-center mb-2">
                    <span className="bg-[#f0e8d0] text-[#7a5c14] font-merriweather text-[11px] px-2 py-0.5 rounded-full">{n.tag}</span>
                    <span className="font-merriweather text-[11px] text-[#9a8878]">{n.date}</span>
                  </div>
                  <h3 className="font-cormorant text-[15px] font-semibold text-text mb-1.5">{n.title}</h3>
                  <p className="font-merriweather text-sm text-text-light leading-[1.7]">{n.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SCHEDULE */}
        <section id="schedule" className="scroll-mt-[70px] mb-14">
          <SectionTitle>Расписание богослужений</SectionTitle>
          <div className="mt-5.5 bg-white rounded-xl border border-border-light overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
            {SCHEDULE.map((s, i) => (
              <div key={s.day} className={`px-5 py-4 ${i < SCHEDULE.length - 1 ? "border-b border-border" : ""}`}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                  <div className="sm:w-36 shrink-0">
                    <div className="font-cormorant text-base font-semibold text-green">{s.day}</div>
                    {s.date && <div className="font-merriweather text-xs text-text-muted mt-0.5">{s.date}</div>}
                  </div>
                  <div className="bg-[#f0e8d0] text-[#7a5c14] font-merriweather text-sm font-medium px-3 py-1.5 rounded-md text-center sm:min-w-[65px] shrink-0">
                    {s.time}
                  </div>
                  <div className="flex-1">
                    <div className="font-merriweather text-sm text-text font-medium">{s.name}</div>
                    {s.comment && <p className="font-merriweather text-xs text-text-light mt-1">{s.comment}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CLERGY */}
        <section id="clergy" className="scroll-mt-[70px] mb-14">
          <SectionTitle>Настоятель</SectionTitle>
          <div className="mt-5.5 bg-white rounded-xl overflow-hidden border border-border-light shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col md:flex-row">
              <div className="relative h-[250px] md:h-auto md:w-[300px] shrink-0">
                <Image src="/images/otec.jpg" alt="Александр Вабищевич" fill className="object-cover" />
              </div>
              <div className="p-6 flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-cormorant font-bold text-base shrink-0" style={{ backgroundColor: "#2d5a3d" }}>АВ</div>
                  <div>
                    <div className="font-cormorant text-xl font-semibold text-text">Иерей Александр Вабищевич</div>
                    <div className="font-merriweather text-sm text-gold italic">Настоятель храма</div>
                  </div>
                </div>
                <p className="font-merriweather text-sm text-text-light leading-[1.8]">
                  Настоятель Свято-Покровской церкви. Принимает по вопросам духовного окормления и совершения таинств.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PARISH INFO */}
        <section className="scroll-mt-[70px] mb-14">
          <SectionTitle>География прихода</SectionTitle>
          <div className="mt-5.5 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-border-light shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <div className="p-5">
                <h3 className="font-cormorant text-base font-semibold text-green mb-4">Деревни прихода</h3>
                <p className="font-merriweather text-sm text-text-light leading-[1.8] mb-3">
                  Храм окормляет населённые пункты Синкевичского сельсовета Лунинецкого района:
                </p>
                <ul className="space-y-2 font-merriweather text-sm text-text">
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    <span>аг. Синкевичи</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    <span>д. Мокрово</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    <span>д. Намокрово</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    <span>д. Лутовень</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    <span>д. Острово</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-1">•</span>
                    <span>д. Ситницкий Двор</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-border-light shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <div className="p-5">
                <h3 className="font-cormorant text-base font-semibold text-green mb-4">Узнать подробности</h3>
                <p className="font-merriweather text-sm text-text-light leading-[1.8] mb-4">
                  Актуальное расписание богослужений, новости прихода и информацию о предстоящих событиях можно узнать:
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <div className="font-merriweather text-sm text-text font-medium">По телефону</div>
                      <div className="font-merriweather text-xs text-text-light">+375 XX XXX-XX-XX</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold text-lg shrink-0">📱</span>
                    <div>
                      <div className="font-merriweather text-sm text-text font-medium">В социальных сетях</div>
                      <div className="font-merriweather text-xs text-text-light">vk.com/mokrovo_church</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-gold text-lg shrink-0">📰</span>
                    <div>
                      <div className="font-merriweather text-sm text-text font-medium">На сайте</div>
                      <div className="font-merriweather text-xs text-text-light">mokrovo-church.by</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TOURS */}
        <section id="tours" className="scroll-mt-[70px] mb-20">
          <SectionTitle>О храме</SectionTitle>
          <div className="mt-5.5 rounded-xl overflow-hidden" style={{ backgroundColor: '#5a3a2a' }}>
            <div className="grid grid-cols-3 h-[150px]">
              {TOUR_PHOTOS.map(p => (
                <div key={p.src} className="relative overflow-hidden">
                  <div className="absolute inset-0">
                    <Image src={p.src} alt={p.caption} fill className="object-cover opacity-60" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-transparent to-[rgba(0,0,0,0.55)] px-2 py-1.5">
                    <span className="font-merriweather text-[11px] text-[#ccc] italic">{p.caption}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6">
              <h3 className="font-cormorant text-[19px] font-bold text-white mb-2.5">Современный храм в стиле народного зодчества</h3>
              <p className="font-merriweather text-sm leading-[1.8] mb-5 max-w-[540px]" style={{ color: '#c0b0a0' }}>
                Свято-Покровская церковь построена из силикатного кирпича в стиле народного зодчества с характерными арочными окнами, массивным барабаном и плоским шатровым куполом. Храм является духовным центром для верующих Лунинецкого района.
              </p>
              <p className="font-merriweather text-sm leading-[1.8] mb-5" style={{ color: '#c0b0a0' }}>
                Приглашаем всех желающих на богослужения и церковные праздники. Для уточнения расписания свяжитесь с нами по телефону.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a href="tel:+375" className="bg-gold text-white px-5.5 py-2.5 rounded-lg no-underline font-merriweather text-sm font-medium hover:bg-[#7a5c12] transition-colors flex items-center gap-2"><Phone className="w-4 h-4" /> Позвонить</a>
              </div>
            </div>
          </div>
        </section>

        {/* SHOP */}
        <section id="shop" className="scroll-mt-[70px] mb-14">
          <SectionTitle>Что можно приобрести в храме</SectionTitle>
          <div className="mt-5.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Иконы", img: "/images/shop/img.png", desc: "Различные размеры и образы" },
              { name: "Свечи", img: "/images/shop/img_1.png", desc: "Церковные и домашние" },
              { name: "Книги", img: "/images/shop/img_2.png", desc: "Духовная литература" },
              { name: "Кресты", img: "/images/shop/img_3.png", desc: "Нательные и наперсные" },
              { name: "Кадила", img: "/images/shop/img_4.png", desc: "Церковная утварь" },
              { name: "Ароматы", img: "/images/shop/img_5.png", desc: "Ладан и церковные благовония" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden border border-border-light shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                <div className="relative h-[140px]">
                  <Image src={item.img} alt={item.name} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-cormorant text-[15px] font-semibold text-text mb-1.5">{item.name}</h3>
                  <p className="font-merriweather text-sm text-text-light leading-[1.7]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 text-center">
            <a href="tel:+375" className="bg-gold text-white px-6 py-3 rounded-lg no-underline font-merriweather text-sm font-medium hover:bg-[#7a5c12] transition-colors inline-flex items-center gap-2">
              <Phone className="w-4 h-4" /> +375 XX XXX-XX-XX
            </a>
          </div>
        </section>

        {/* SOCIAL */}
        <section>
          <SectionTitle>Мы в социальных сетях</SectionTitle>
          <div className="flex flex-wrap gap-2.5 mt-5">
            {[
              { name: "ВКонтакте", bg: "#4a76a8" },
              { name: "Telegram", bg: "#2aabee" },
              { name: "Instagram", bg: "#c13584" },
              { name: "YouTube", bg: "#c4302b" },
            ].map(s => (
              <a key={s.name} href="#" className="text-white px-5 py-2.5 rounded-lg flex items-center gap-2 no-underline font-merriweather text-sm font-medium hover:opacity-90 transition-opacity" style={{ backgroundColor: s.bg }}>{s.name}</a>
            ))}
          </div>
        </section>

        {/* CONTACTS */}
        <section id="contacts" className="scroll-mt-[70px] mb-14">
          <SectionTitle>Контакты</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5.5">
            <div className="bg-white rounded-xl border border-border-light overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <div className="p-5">
                <h3 className="font-cormorant text-base font-semibold text-green mb-4">Адрес</h3>
                <p className="font-merriweather text-sm text-text leading-[1.7]">д. Мокрово, Лунинецкий район, Брестская область, Беларусь</p>
                <p className="font-merriweather text-sm text-text-light leading-[1.7] mt-2">Координаты: 52.2363° N, 27.2496° E</p>
                <h3 className="font-cormorant text-base font-semibold text-green mt-6 mb-4">Благочиние</h3>
                <p className="font-merriweather text-sm text-text leading-[1.7]">Лунинецкое благочиние Пинской епархии</p>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-border-light overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <div className="p-5">
                <h3 className="font-cormorant text-base font-semibold text-green mb-4">Настоятель</h3>
                <p className="font-merriweather text-sm text-text leading-[1.7]">Иерей Александр Вабищевич</p>
                <h3 className="font-cormorant text-base font-semibold text-green mt-6 mb-4">Телефон</h3>
                <p className="font-merriweather text-sm text-text">******</p>
                <h3 className="font-cormorant text-base font-semibold text-green mt-6 mb-4">E-mail</h3>
                <p className="font-merriweather text-sm text-text">******</p>
              </div>
            </div>
          </div>
        </section>

        {/* DONATIONS */}
        <section id="donations" className="scroll-mt-[70px] mb-14">
          <SectionTitle>Рекомендуемые пожертвования на требы</SectionTitle>
          <div className="mt-5.5 bg-white rounded-xl border border-border-light overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
            <div className="p-5">
              <h3 className="font-cormorant text-base font-semibold text-green mb-4">Название требы и сроки поминовения</h3>
              
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm font-merriweather">
                  <thead>
                    <tr className="border-b border-[#f5efe6]">
                      <th className="text-left py-2 px-3 text-text font-semibold">Название требы</th>
                      <th className="text-center py-2 px-3 text-text font-semibold">За одним</th>
                      <th className="text-center py-2 px-3 text-text font-semibold">40 дней</th>
                      <th className="text-center py-2 px-3 text-text font-semibold">6 месяцев</th>
                      <th className="text-center py-2 px-3 text-text font-semibold">1 год</th>
                      <th className="text-center py-2 px-3 text-text font-semibold">Длительное</th>
                    </tr>
                  </thead>
                  <tbody className="text-text-light">
                    <tr className="border-b border-[#f5efe6]">
                      <td className="py-2 px-3">Проскомидия и акафист перед Жировичской иконой Божией Матери (до 12 имен)</td>
                      <td className="text-center py-2 px-3">10 руб</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                    </tr>
                    <tr className="border-b border-[#f5efe6]">
                      <td className="py-2 px-3">Проскомидия и акафист перед иконой Божией Матери "Всецарица" (до 12 имен)</td>
                      <td className="text-center py-2 px-3">10 руб</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                    </tr>
                    <tr className="border-b border-[#f5efe6]">
                      <td className="py-2 px-3">Проскомидия и панихида (до 12 имен)</td>
                      <td className="text-center py-2 px-3">10 руб</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                    </tr>
                    <tr className="border-b border-[#f5efe6]">
                      <td className="py-2 px-3">Заказная проскомидия (1 имя)</td>
                      <td className="text-center py-2 px-3">45 руб</td>
                      <td className="text-center py-2 px-3">90 руб</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">80 руб/год</td>
                      <td className="text-center py-2 px-3">-</td>
                    </tr>
                    <tr className="border-b border-[#f5efe6]">
                      <td className="py-2 px-3">Сорокоуст за тяжелоболящего: проскомидия, ектения, акафист (1 имя)</td>
                      <td className="text-center py-2 px-3">25 руб</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                    </tr>
                    <tr className="border-b border-[#f5efe6]">
                      <td className="py-2 px-3">Заказной сорокоуст: проскомидия и ектения (1 имя)</td>
                      <td className="text-center py-2 px-3">20 руб</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                    </tr>
                    <tr className="border-b border-[#f5efe6]">
                      <td className="py-2 px-3">Заказной сорокоуст: проскомидия (1 имя)</td>
                      <td className="text-center py-2 px-3">12 руб</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                    </tr>
                    <tr className="border-b border-[#f5efe6]">
                      <td className="py-2 px-3">Псалтирь (1 имя)</td>
                      <td className="text-center py-2 px-3">12 руб</td>
                      <td className="text-center py-2 px-3">50 руб</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">100 руб</td>
                      <td className="text-center py-2 px-3">-</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3">Поминовение (1 имя)</td>
                      <td className="text-center py-2 px-3">25 руб</td>
                      <td className="text-center py-2 px-3">50 руб</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                      <td className="text-center py-2 px-3">-</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-4">
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-merriweather text-sm font-semibold text-text mb-3">Проскомидия и акафист перед Жировичской иконой Божией Матери (до 12 имен)</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-merriweather text-text-light">
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">За одним</div>
                      <div className="font-semibold">10 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">40 дней</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">6 месяцев</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">1 год</div>
                      <div className="font-semibold">-</div>
                    </div>
                  </div>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-merriweather text-sm font-semibold text-text mb-3">Проскомидия и акафист перед иконой Божией Матери "Всецарица" (до 12 имен)</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-merriweather text-text-light">
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">За одним</div>
                      <div className="font-semibold">10 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">40 дней</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">6 месяцев</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">1 год</div>
                      <div className="font-semibold">-</div>
                    </div>
                  </div>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-merriweather text-sm font-semibold text-text mb-3">Проскомидия и панихида (до 12 имен)</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-merriweather text-text-light">
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">За одним</div>
                      <div className="font-semibold">10 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">40 дней</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">6 месяцев</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">1 год</div>
                      <div className="font-semibold">-</div>
                    </div>
                  </div>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-merriweather text-sm font-semibold text-text mb-3">Заказная проскомидия (1 имя)</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-merriweather text-text-light">
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">За одним</div>
                      <div className="font-semibold">45 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">40 дней</div>
                      <div className="font-semibold">90 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">6 месяцев</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">1 год</div>
                      <div className="font-semibold">80 руб/год</div>
                    </div>
                  </div>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-merriweather text-sm font-semibold text-text mb-3">Сорокоуст за тяжелоболящего: проскомидия, ектения, акафист (1 имя)</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-merriweather text-text-light">
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">За одним</div>
                      <div className="font-semibold">25 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">40 дней</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">6 месяцев</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">1 год</div>
                      <div className="font-semibold">-</div>
                    </div>
                  </div>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-merriweather text-sm font-semibold text-text mb-3">Заказной сорокоуст: проскомидия и ектения (1 имя)</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-merriweather text-text-light">
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">За одним</div>
                      <div className="font-semibold">20 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">40 дней</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">6 месяцев</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">1 год</div>
                      <div className="font-semibold">-</div>
                    </div>
                  </div>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-merriweather text-sm font-semibold text-text mb-3">Заказной сорокоуст: проскомидия (1 имя)</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-merriweather text-text-light">
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">За одним</div>
                      <div className="font-semibold">12 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">40 дней</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">6 месяцев</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">1 год</div>
                      <div className="font-semibold">-</div>
                    </div>
                  </div>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-merriweather text-sm font-semibold text-text mb-3">Псалтирь (1 имя)</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-merriweather text-text-light">
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">За одним</div>
                      <div className="font-semibold">12 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">40 дней</div>
                      <div className="font-semibold">50 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">6 месяцев</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">1 год</div>
                      <div className="font-semibold">100 руб</div>
                    </div>
                  </div>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-merriweather text-sm font-semibold text-text mb-3">Поминовение (1 имя)</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-merriweather text-text-light">
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">За одним</div>
                      <div className="font-semibold">25 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">40 дней</div>
                      <div className="font-semibold">50 руб</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">6 месяцев</div>
                      <div className="font-semibold">-</div>
                    </div>
                    <div className="bg-[#f5efe6] p-2 rounded">
                      <div className="text-text-muted">1 год</div>
                      <div className="font-semibold">-</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion: Способы перевода */}
              <div className="mt-6 border-t border-border">
                <button
                  onClick={() => setDonationAccordion({ ...donationAccordion, payment: !donationAccordion.payment })}
                  className="w-full flex items-center justify-between py-4 text-left"
                >
                  <h3 className="font-cormorant text-base font-semibold text-green">Способы перевода пожертвований</h3>
                  <span className="text-gold text-xl">{donationAccordion.payment ? '−' : '+'}</span>
                </button>
                {donationAccordion.payment && (
                  <div className="space-y-4 font-merriweather text-sm text-text-light leading-[1.8] pb-4">
                    <div>
                      <h4 className="font-semibold text-text mb-2">Почтовый перевод</h4>
                      <p>Требу можно заказать, выслав перевод по почте на адрес: ******, ******, ******, ул. ******, монастырь, бухгалтеру ******</p>
                      <p className="mt-2">В переводе в графе "письменное обращение" указать: Молиться о здравии или упокоении, имена и на какую требу.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-text mb-2">Через систему ЕРИП</h4>
                      <p>Расположение услуги в древе ЕРИП:</p>
                      <ol className="list-decimal pl-5 mt-2 space-y-1">
                        <li>Благотворительность, общественные объединения</li>
                        <li>Религиозные объединения</li>
                        <li>****** ******</li>
                        <li>Пожертвование | код услуги ******</li>
                      </ol>
                      <p className="mt-2 text-xs italic">* При переводе суммы пожертвования через ЕРИП в графе ФИО указывать номер мобильного телефона для обратной связи.</p>
                      <p className="mt-2">После перевода записку и копию чека нужно отправить на электронный адрес: ******</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Accordion: Правила оформления */}
              <div className="border-t border-border">
                <button
                  onClick={() => setDonationAccordion({ ...donationAccordion, rules: !donationAccordion.rules })}
                  className="w-full flex items-center justify-between py-4 text-left"
                >
                  <h3 className="font-cormorant text-base font-semibold text-green">Правила оформления треб</h3>
                  <span className="text-gold text-xl">{donationAccordion.rules ? '−' : '+'}</span>
                </button>
                {donationAccordion.rules && (
                  <div className="space-y-2 font-merriweather text-sm text-text-light leading-[1.8] pb-4">
                    <p>1. Среди перечисленных имен должны быть указаны люди православного вероисповедания, не самоубийцы.</p>
                    <p>2. Имена нужно писать правильно, в соответствии с церковной традицией (например, не Коля, а Николай, не Руслан, а Ростислав, не Денис, а Дионисий, не Анжела, а Ангелина, не Алеся, а Александра и т. п.).</p>
                    <p>3. Людей католического вероисповедания можно подавать только на молебен и панихиду. Если подаете имя католика, обязательно указать после имени (католик).</p>
                    <p>4. Вопросы можно уточнить по тел. ****** (будние 9:00 - 17:00, выходные - сб, вс, церковные праздники).</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* NEIGHBOR CHURCH INFO - COMPACT */}
      <section className="bg-[#f5efe6] border-t border-border py-6">
        <div className="max-w-[960px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-full md:w-[200px] shrink-0">
              <div className="relative rounded-xl overflow-hidden shadow-sm">
                <div className="aspect-[4/3]">
                  <Image src="/images/img.png" alt="Свято-Георгиевская церковь" fill className="object-cover" />
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-gold text-sm">☦</span>
                <span className="font-merriweather text-xs text-text-muted">Основана в XVIII веке · Деревянное зодчество Полесья</span>
              </div>
              <h3 className="font-cormorant text-base font-semibold text-text mb-1">
                Свято-Георгиевская <span className="text-green">церковь</span>
              </h3>
              <p className="font-merriweather text-xs text-text-light max-w-[500px]">
                Уникальный деревянный храм в д. Синкевичи, построенный более 300 лет назад без единого гвоздя.
              </p>
            </div>
            <a href="https://sinkevichi.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-green text-xs font-merriweather hover:underline whitespace-nowrap">
              Узнать больше →
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1e2e1f] font-merriweather">
        <div className="max-w-[960px] mx-auto px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-5.5">
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-[#d4a843] text-lg">☦</span>
                <span className="font-cormorant text-sm font-bold text-[#e8d8b0]">Свято-Покровская</span>
              </div>
              <p className="text-sm leading-[1.75] text-[#6a8870] max-w-[200px]">д. Мокрово, Лунинецкий район · Храм Покрова Пресвятой Богородицы</p>
            </div>
            <div>
              <p className="text-[11px] text-[#889888] mb-2.5 tracking-[0.06em] uppercase">Контакты</p>
              {["📞 ******", "📍 д. Мокрово, Лунинецкий р-н", "✉ ******"].map(c => <p key={c} className="text-sm text-[#6a8870] mb-1.5">{c}</p>)}
            </div>
            <div>
              <p className="text-[11px] text-[#889888] mb-2.5 tracking-[0.06em] uppercase">Благочиние</p>
              {["Лунинецкое благочиние", "Пинская епархия"].map(s => <p key={s} className="text-sm text-[#6a8870] mb-1.5">{s}</p>)}
            </div>
          </div>
          <div className="border-t border-green pt-4 text-center text-xs text-[#4a6a4a]">
            © 2025 Свято-Покровская церковь в Мокрово
          </div>
        </div>
      </footer>

    </div>
  );
}
