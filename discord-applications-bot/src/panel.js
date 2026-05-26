import {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} from "discord.js";
import { applicationTypes } from "./applications.js";

export function buildPanelMessage() {
  const embed = new EmbedBuilder()
    .setTitle("📋 Подача заявок")
    .setDescription(
      "Выберите тип заявки и заполните форму.\n\n" +
        "• **Лидер** — заявка на должность лидера\n" +
        "• **Хелпер** — заявка на помощника / модератора\n" +
        "• **Медиа** — заявка в медиа-отдел\n\n" +
        "После отправки заявка попадёт в канал администрации. Ожидайте ответа."
    )
    .setColor(0x5865f2)
    .setFooter({ text: "Заполняйте честно и подробно" });

  const row = new ActionRowBuilder().addComponents(
    ...Object.values(applicationTypes).map((type) =>
      new ButtonBuilder()
        .setCustomId(type.buttonCustomId)
        .setLabel(type.label)
        .setEmoji(type.emoji)
        .setStyle(ButtonStyle.Primary)
    )
  );

  return { embeds: [embed], components: [row] };
}
