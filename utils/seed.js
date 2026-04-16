import { addDays, toDateKey } from './dates';

const now = new Date();

const makeCard = ({ id, createdAt, contentHtml, tags, images = [] }) => ({
  id,
  createdAt,
  updatedAt: createdAt,
  contentHtml,
  tags,
  images,
});

export const createSeedCards = () => {
  const today = now;
  const yesterday = addDays(today, -1);
  const twoDaysAgo = addDays(today, -2);
  const lastYearSameDay = new Date(today);
  lastYearSameDay.setFullYear(today.getFullYear() - 1);

  return [
    makeCard({
      id: `card-${toDateKey(today)}-1`,
      createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 30, 0, 0).toISOString(),
      contentHtml: '<p>忘記帶傘了，明天記得看天氣。</p>',
      tags: ['雨天'],
      images: [],
    }),
    makeCard({
      id: `card-${toDateKey(today)}-2`,
      createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 45, 0, 0).toISOString(),
      contentHtml: '<p>Duolingo 1000 天紀錄！我還是常常卡關，但有在前進。</p>',
      tags: ['Duo'],
      images: [],
    }),
    makeCard({
      id: `card-${toDateKey(yesterday)}-1`,
      createdAt: new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 18, 5, 0, 0).toISOString(),
      contentHtml: '<p>下課的時候天突然變灰了，但風涼涼的，意外地舒服。</p>',
      tags: ['天氣'],
      images: [],
    }),
    makeCard({
      id: `card-${toDateKey(twoDaysAgo)}-1`,
      createdAt: new Date(twoDaysAgo.getFullYear(), twoDaysAgo.getMonth(), twoDaysAgo.getDate(), 20, 15, 0, 0).toISOString(),
      contentHtml: '<p>你知道為什麼飛機都飛不到星星嗎？因為它會閃喔。</p>',
      tags: ['笑話'],
      images: [],
    }),
    makeCard({
      id: `card-${toDateKey(lastYearSameDay)}-1`,
      createdAt: new Date(lastYearSameDay.getFullYear(), lastYearSameDay.getMonth(), lastYearSameDay.getDate(), 14, 0, 0, 0).toISOString(),
      contentHtml: '<p>去年今天，我好像還在煩考試。現在回頭看，真的過得很快。</p>',
      tags: ['心事'],
      images: [],
    }),
  ];
};
