export const pad2 = (n) => String(n).padStart(2, '0');

export const toDateKey = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
};

export const toHumanDate = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  return `${d.getFullYear()}年 ${d.getMonth() + 1}月 ${d.getDate()}日 (${['日','一','二','三','四','五','六'][d.getDay()]})`;
};

export const toShortDate = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  return `${d.getFullYear()} / ${pad2(d.getMonth() + 1)} / ${pad2(d.getDate())}`;
};

export const toMonthDayKey = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  return `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
};

export const formatSearchDate = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
};

export const sortDesc = (a, b) => new Date(b).getTime() - new Date(a).getTime();

export const startOfDay = (date) => {
  const d = date instanceof Date ? new Date(date) : new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

export const addDays = (date, amount) => {
  const d = new Date(date);
  d.setDate(d.getDate() + amount);
  return d;
};

export const sameDay = (a, b) => toDateKey(a) === toDateKey(b);

export const sameMonthDay = (a, b) => toMonthDayKey(a) === toMonthDayKey(b);

export const parseHtmlToText = (html = '') => {
  if (!html) return '';
  return html
    .replace(/<img\b[^>]*>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
};

export const truncatePreview = (text, limit = 20) => {
  if (!text) return ' ';
  if (text.length <= limit) return text;
  return `${text.slice(0, limit)}...`;
};

export const groupByDateKey = (cards) => {
  const map = new Map();
  [...cards]
    .sort((a, b) => sortDesc(a.createdAt, b.createdAt))
    .forEach((card) => {
      const key = toDateKey(card.createdAt);
      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key).push(card);
    });

  return [...map.entries()].map(([dateKey, data]) => ({
    dateKey,
    dateLabel: toHumanDate(dateKey),
    data,
  }));
};

export const calcStreak = (cards) => {
  const dates = new Set(cards.map((card) => toDateKey(card.createdAt)));
  let streak = 0;
  let cursor = startOfDay(new Date());

  while (dates.has(toDateKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }

  return streak;
};

export const uniqueTagsFromCards = (cards) => {
  const tags = new Set();
  cards.forEach((card) => card.tags.forEach((tag) => tags.add(tag)));
  return [...tags];
};

export const tagCountsFromCards = (cards) => {
  const counts = new Map();
  cards.forEach((card) => {
    [...new Set(card.tags)].forEach((tag) => {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    });
  });
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'zh-Hant'));
};
