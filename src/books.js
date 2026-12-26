export const books = [
  { id: 1, title: 'Атомные привычки', author: 'Джеймс Клир', category: 'Психология', price: 89000, cover: 'cover-green', coverTitle: 'АТОМНЫЕ\nПРИВЫЧКИ' },
  { id: 2, title: 'Думай медленно… решай быстро', author: 'Даниэль Канеман', category: 'Психология', price: 112000, cover: 'cover-orange', coverTitle: 'ДУМАЙ\nМЕДЛЕННО' },
  { id: 3, title: 'Самый богатый человек в Вавилоне', author: 'Джордж Клейсон', category: 'Бизнес', price: 76000, cover: 'cover-blue', coverTitle: 'ВАВИЛОН' },
  { id: 4, title: 'Маленький принц', author: 'Антуан де Сент-Экзюпери', category: 'Художественная', price: 54000, cover: 'cover-cream', coverTitle: 'МАЛЕНЬКИЙ\nПРИНЦ' },
  { id: 5, title: 'Краткая история времени', author: 'Стивен Хокинг', category: 'Наука', price: 98000, cover: 'cover-purple', coverTitle: 'ИСТОРИЯ\nВРЕМЕНИ' },
  { id: 6, title: 'Магия утра', author: 'Хэл Элрод', category: 'Бизнес', price: 68000, cover: 'cover-pink', coverTitle: 'МАГИЯ\nУТРА' },
];
export function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU').format(price) + ' сум';
}
