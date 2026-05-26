import { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } from "discord.js";

const styleMap = {
  1: TextInputStyle.Short,
  2: TextInputStyle.Paragraph,
};

export function buildApplicationModal(type) {
  const modal = new ModalBuilder()
    .setCustomId(`modal_${type.id}`)
    .setTitle(`Заявка: ${type.label}`);

  const rows = type.fields.slice(0, 5).map((field) => {
    const input = new TextInputBuilder()
      .setCustomId(field.id)
      .setLabel(field.label)
      .setPlaceholder(field.placeholder || "")
      .setRequired(field.required ?? true)
      .setStyle(styleMap[field.style] || TextInputStyle.Short);

    if (field.maxLength) input.setMaxLength(field.maxLength);

    return new ActionRowBuilder().addComponents(input);
  });

  modal.addComponents(...rows);
  return modal;
}
