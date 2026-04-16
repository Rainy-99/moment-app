import { addDays, toDateKey } from "./dates";




const makeCard = ({ id, createdAt, contentHtml, tags, images = [] }) => ({
  id,
  createdAt,
  updatedAt: createdAt,
  contentHtml,
  tags,
  images,
});

export const createSeedCards = () => {
  const now = new Date();
  const today = now;
  const yesterday = addDays(today, -1);
  const twoDaysAgo = addDays(today, -2);
  const threeDaysAgo = addDays(today, -3);
  const lastWeek = addDays(today, -7);

  const lastYearSameDay = new Date(today);
  lastYearSameDay.setFullYear(today.getFullYear() - 1);

  return [
    makeCard({
      id: `card-${toDateKey(today)}-1`,
      createdAt: new Date(
        yesterday.getFullYear(),
        yesterday.getMonth(),
        yesterday.getDate(),
        9,
        30,
      ).toISOString(),
      contentHtml: "<p>忘記帶傘了，明天記得看天氣。</p>",
      tags: ["雨天"],
    }),
    makeCard({
      id: `card-${toDateKey(today)}-2`,
      createdAt: new Date(
        yesterday.getFullYear(),
        yesterday.getMonth(),
        yesterday.getDate(),
        10,
        45,
      ).toISOString(),
      contentHtml: "<p>Duolingo 1000 天紀錄！還在努力中。</p>",
      tags: ["學習"],
    }),
    makeCard({
      id: `card-${toDateKey(today)}-3`,
      createdAt: new Date(
        twoDaysAgo.getFullYear(),
        twoDaysAgo.getMonth(),
        twoDaysAgo.getDate(),
        22,
        10,
      ).toISOString(),
      contentHtml: "<p>晚上散步的時候風很舒服，有點不想回家。</p>",
      tags: ["生活"],
    }),

    makeCard({
      id: `card-${toDateKey(yesterday)}-1`,
      createdAt: new Date(
        threeDaysAgo.getFullYear(),
        threeDaysAgo.getMonth(),
        threeDaysAgo.getDate(),
        18,
        5,
      ).toISOString(),
      contentHtml: "<p>下課後去買飲料，店員今天突然跟我聊天。</p>",
      tags: ["日常"],
    }),

    makeCard({
      id: `card-${toDateKey(twoDaysAgo)}-1`,
      createdAt: new Date(
        twoDaysAgo.getFullYear(),
        twoDaysAgo.getMonth(),
        twoDaysAgo.getDate(),
        20,
        15,
      ).toISOString(),
      contentHtml: "<p>突然很想寫點什麼，但又不知道寫什麼。</p>",
      tags: ["心情"],
    }),
    makeCard({
      id: `card-${toDateKey(threeDaysAgo)}-1`,
      createdAt: new Date(
        threeDaysAgo.getFullYear(),
        threeDaysAgo.getMonth(),
        threeDaysAgo.getDate(),
        14,
        20,
      ).toISOString(),
      contentHtml: "<p>圖書館待了一整個下午，看了一半的書。</p>",
      tags: ["學習"],
    }),

    makeCard({
      id: `card-${toDateKey(lastWeek)}-1`,
      createdAt: new Date(
        lastWeek.getFullYear(),
        lastWeek.getMonth(),
        lastWeek.getDate(),
        16,
        40,
      ).toISOString(),
      contentHtml: "<p>久違地跟阿芯見面，聊了很多以前的事情。</p>",
      tags: ["朋友"],
    }),

    makeCard({
      id: `card-${toDateKey(lastYearSameDay)}-1`,
      createdAt: new Date(
        lastYearSameDay.getFullYear(),
        lastYearSameDay.getMonth(),
        lastYearSameDay.getDate(),
        14,
        0,
      ).toISOString(),
      contentHtml: "<p>期中大爆炸，好多事情擠在一起。</p>",
      tags: ["大學"],
    }),
    makeCard({
      id: `card-${toDateKey(lastYearSameDay)}-1`,
      createdAt: new Date(
        lastYearSameDay.getFullYear(),
        lastYearSameDay.getMonth(),
        lastYearSameDay.getDate(),
        20,
        0,
      ).toISOString(),
      contentHtml: "<p>今天嘗試了新的運動--匹克球，感覺很棒。</p>",
      tags: ["運動"],
    }),

    makeCard({
      id: `card-${toDateKey(today)}-multi-tag`,
      createdAt: new Date(
        yesterday.getFullYear(),
        yesterday.getMonth(),
        yesterday.getDate(),
        15,
        30,
      ).toISOString(),
      contentHtml: "<p>今天邊聽LOFI邊寫作業，效率還不錯。</p>",
      tags: ["學習", "音樂"],
    }),
  ];
};
