import { useMemo, useState } from 'react';
import { books, formatPrice } from './books.js';
import './App.css';

const categories = ['Все', 'Бизнес', 'Художественная', 'Психология', 'Наука'];

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все');
  const [cart, setCart] = useState([]);
  const [notice, setNotice] = useState('');
  const filtered = useMemo(() => books.filter((book) =>
    (category === 'Все' || book.category === category) &&
    (book.title + ' ' + book.author).toLowerCase().includes(query.toLowerCase())
  ), [category, query]);

  function addToCart(book) {
    setCart((items) => [...items, book]);
    setNotice('Добавлено: ' + book.title);
    window.setTimeout(() => setNotice(''), 2200);
  }

  return <div className="shop">
    <header className="header"><a className="brand" href="#home"><b>K</b> kitob<span>shop</span></a><nav><a href="#catalog">Каталог</a><a href="#about">О магазине</a><a href="#footer">Контакты</a></nav><a className="cart" href="#catalog">Корзина <strong>{cart.length}</strong></a></header>
    <main id="home">
      <section className="hero"><div className="hero-copy"><div className="eyebrow">✳ МАГАЗИН КНИГ ДЛЯ ТЕХ, КТО РАСТЁТ</div><h1>Открой мир<br/>на <em>каждой</em><br/>странице.</h1><p>Большие идеи, новые истории и знания, которые остаются с тобой. Найди следующую любимую книгу.</p><a className="cta" href="#catalog">Выбрать книгу ↗</a><small>ЧИТАЙ. МЕЧТАЙ. СОЗДАВАЙ.</small></div><div className="hero-art"><div className="sun"/><div className="book back">THE ART OF<br/>THINKING</div><div className="book middle">IDEAS<br/>THAT LAST</div><div className="book front">НОВЫЕ<br/>ГОРИЗОНТЫ</div><span>A GOOD BOOK IS A NEW JOURNEY.</span></div><div className="hero-foot"><span>01 / 03</span><span>ПОДБОРКА НЕДЕЛИ</span><span>↓ ЛИСТАЙТЕ НИЖЕ</span></div></section>
      <section className="catalog section" id="catalog"><div className="section-head"><div className="eyebrow">01 / НАША КОЛЛЕКЦИЯ</div><h2>Книги, которые<br/><em>меняют взгляд.</em></h2><p>От первых страниц до больших открытий — здесь найдётся история для каждого.</p></div><div className="tools"><div className="filters">{categories.map((item)=><button key={item} className={category===item?'selected':''} onClick={()=>setCategory(item)}>{item}</button>)}</div><input aria-label="Поиск книг" placeholder="Найти книгу или автора…" value={query} onChange={(e)=>setQuery(e.target.value)}/></div><div className="grid">{filtered.map((book)=><article className="book-card" key={book.id}><div className={'cover '+book.cover}><small>K.</small><strong>{book.coverTitle}</strong><span>{book.author}</span></div><label>{book.category}</label><h3>{book.title}</h3><p>{book.author}</p><div className="buy"><b>{formatPrice(book.price)}</b><button aria-label={'Добавить '+book.title+' в корзину'} onClick={()=>addToCart(book)}>+</button></div></article>)}</div>{filtered.length===0&&<p className="empty">Ничего не найдено. Попробуйте другой запрос.</p>}</section>
      <section className="quote" id="about"><b>“</b><blockquote>Книга — это мечта, которую вы держите в руках.</blockquote><small>— НЕИЗВЕСТНЫЙ АВТОР</small></section>
      <section className="benefits section"><div className="eyebrow">02 / ПОЧЕМУ KITOBSHOP</div><h2>Больше, чем<br/><em>просто книги.</em></h2><div className="benefit-grid"><article><b>01</b><h3>Выбор с идеей</h3><p>Книги, которые вдохновляют учиться, думать и открывать новое.</p></article><article><b>02</b><h3>Легко найти</h3><p>Удобный каталог и поиск помогают быстро найти нужную историю.</p></article><article><b>03</b><h3>Читай с интересом</h3><p>Создавай свою библиотеку и возвращайся за новыми открытиями.</p></article></div></section>
    </main>
    <footer id="footer"><a className="brand" href="#home"><b>K</b> kitob<span>shop</span></a><p>Каждая книга — новое начало.</p><small>© 2026 KITOBSHOP</small></footer>
    {notice&&<div className="toast" role="status">{notice}</div>}
  </div>;
}
