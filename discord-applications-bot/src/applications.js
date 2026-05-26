export const applicationTypes = {
  leader: {
    id: "leader",
    label: "Лидер",
    emoji: "👑",
    color: 0xf1c40f,
    channelKey: "leader",
    buttonCustomId: "apply_leader",
    fields: [
      { id: "nickname", label: "Никнейм в игре", placeholder: "Steve", required: true, maxLength: 32 },
      { id: "age", label: "Возраст", placeholder: "16", required: true, maxLength: 3 },
      { id: "experience", label: "Опыт лидерства", placeholder: "Где и сколько времени был лидером", required: true, style: 2, maxLength: 1000 },
      { id: "why", label: "Почему хотите стать лидером?", placeholder: "Мотивация, планы", required: true, style: 2, maxLength: 1000 },
      { id: "time", label: "Онлайн в сутки", placeholder: "4-6 часов", required: true, maxLength: 100 },
    ],
  },
  helper: {
    id: "helper",
    label: "Хелпер",
    emoji: "🛡️",
    color: 0x3498db,
    channelKey: "helper",
    buttonCustomId: "apply_helper",
    fields: [
      { id: "nickname", label: "Никнейм в игре", placeholder: "Steve", required: true, maxLength: 32 },
      { id: "age", label: "Возраст", placeholder: "16", required: true, maxLength: 3 },
      { id: "experience", label: "Опыт модерации / помощи", placeholder: "Серверы, должности", required: true, style: 2, maxLength: 1000 },
      { id: "why", label: "Почему хотите стать хелпером?", placeholder: "Чем можете помочь проекту", required: true, style: 2, maxLength: 1000 },
      { id: "time", label: "Онлайн в сутки", placeholder: "3-5 часов", required: true, maxLength: 100 },
    ],
  },
  media: {
    id: "media",
    label: "Медиа",
    emoji: "🎬",
    color: 0xe91e63,
    channelKey: "media",
    buttonCustomId: "apply_media",
    fields: [
      { id: "nickname", label: "Никнейм / канал", placeholder: "YouTube: MyChannel", required: true, maxLength: 64 },
      { id: "platform", label: "Платформа", placeholder: "YouTube, TikTok, Twitch", required: true, maxLength: 100 },
      { id: "subscribers", label: "Подписчики / охваты", placeholder: "1000 подписчиков", required: true, maxLength: 100 },
      { id: "content", label: "Тематика контента", placeholder: "Minecraft, обзоры сервера", required: true, style: 2, maxLength: 1000 },
      { id: "links", label: "Ссылки на соцсети", placeholder: "https://...", required: true, style: 2, maxLength: 1000 },
    ],
  },
};

export function getTypeByButtonId(customId) {
  return Object.values(applicationTypes).find((t) => t.buttonCustomId === customId);
}

export function getTypeByModalId(customId) {
  return Object.values(applicationTypes).find((t) => customId === `modal_${t.id}`);
}
