export type TimelineIcon =
  | "guests"
  | "rings"
  | "dinner"
  | "cake"
  | "sparkles";

export interface TimelineItem {
  time: string;
  title: string;
  note?: string;
  icon: TimelineIcon;
}

export const wedding = {
  groom: { short: "Ваня", full: "Иван" },
  bride: { short: "Тося", full: "Антонина" },

  /** Moscow time — St. Petersburg is UTC+3 all year. */
  dateISO: "2027-08-15T15:20:00+03:00",
  dateParts: { day: "15", month: "08", year: "2027" },
  city: "Санкт-Петербург",

  rsvpDeadline: "1 июля 2027",
  rsvpEmail: "marikyan.tosya@gmail.com",
  /**
   * Public Web3Forms access key. Safe to keep in the frontend.
   * Create it at https://web3forms.com with rsvpEmail and paste it here.
   */
  rsvpAccessKey: "0c7f4d40-8098-4e1c-8c38-abeda9c51471",

  timeline: [
    { time: "15:00", title: "Сбор гостей", icon: "guests" },
    { time: "15:20", title: "Торжественная регистрация", icon: "rings" },
    {
      time: "17:00",
      title: "Праздничный ужин",
      icon: "dinner",
    },
    { time: "21:00", title: "Торт", icon: "cake" },
    { time: "23:00", title: "Окончание", icon: "sparkles" },
  ] as TimelineItem[],

  dressCode: {
    text: "Мы будем очень рады, если вы поддержите цветовую гамму нашего праздника в своих нарядах.",
    note: "Если вам ближе другой цвет — пожалуйста, выбирайте его. Нам важно, чтобы вам было комфортно.",
  },

  /** Dress-code palette shown in the invitation. */
  palette: [
    { color: "#aec0d8", name: "небо" },
    { color: "#d8bc78", name: "золото" },
    { color: "#a8122e", name: "гранат" },
    { color: "#12503f", name: "бутылочный" },
    { color: "#0e3347", name: "чернила" },
    { color: "#1a1a1a", name: "чёрный" },
  ],

  memories: {
    title: "Воспоминания",
    text: "Чтобы ни один трогательный момент этого дня не потерялся, мы создали Telegram-группу, где вы сможете делиться фотографиями и видео.",
    cta: "Вступить в группу",
    /** Replace with the real invite link when ready. */
    url: "https://t.me/+lg0qKmg8Gl40N2Qy",
  },

  details: [
    {
      title: "Без «Горько»",
      text: "Просим не кричать «Горько!» — мы хотим сохранить момент тёплым и уютным для всех гостей.",
    },
  ],

  alcoholOptions: ["Шампанское", "Вино", "Коньяк", "Водка", "Не пью алкоголь"],
};
