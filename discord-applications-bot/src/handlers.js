import {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  PermissionFlagsBits,
} from "discord.js";
import { config } from "./config.js";
import {
  applicationTypes,
  getTypeByButtonId,
  getTypeByModalId,
} from "./applications.js";
import { buildApplicationModal } from "./modals.js";
import { buildPanelMessage } from "./panel.js";

function canReview(interaction) {
  if (interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)) {
    return true;
  }
  if (!config.staffRoleIds.length) return false;
  return config.staffRoleIds.some((roleId) =>
    interaction.member?.roles?.cache?.has(roleId)
  );
}

function buildApplicationEmbed(type, user, answers) {
  const fields = type.fields.map((f) => ({
    name: f.label,
    value: answers[f.id]?.slice(0, 1024) || "—",
    inline: f.id === "age" || f.id === "time" || f.id === "subscribers",
  }));

  return new EmbedBuilder()
    .setTitle(`${type.emoji} Новая заявка: ${type.label}`)
    .setColor(type.color)
    .setAuthor({
      name: user.tag,
      iconURL: user.displayAvatarURL({ size: 64 }),
    })
    .addFields(
      { name: "Пользователь", value: `<@${user.id}>`, inline: true },
      { name: "ID", value: user.id, inline: true },
      ...fields
    )
    .setTimestamp()
    .setFooter({ text: `Тип: ${type.id}` });
}

export async function handleInteraction(interaction, client) {
  if (interaction.isChatInputCommand()) {
    if (interaction.commandName === "panel") {
      if (!interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)) {
        return interaction.reply({
          content: "❌ Только администратор может отправить панель.",
          ephemeral: true,
        });
      }
      const { embeds, components } = buildPanelMessage();
      await interaction.channel.send({ embeds, components });
      return interaction.reply({
        content: "✅ Панель заявок отправлена в этот канал.",
        ephemeral: true,
      });
    }
    return;
  }

  if (interaction.isButton()) {
    const type = getTypeByButtonId(interaction.customId);
    if (type) {
      return interaction.showModal(buildApplicationModal(type));
    }

    if (interaction.customId.startsWith("app_accept_") || interaction.customId.startsWith("app_reject_")) {
      if (!canReview(interaction)) {
        return interaction.reply({
          content: "❌ У вас нет прав принимать или отклонять заявки.",
          ephemeral: true,
        });
      }

      const accepted = interaction.customId.startsWith("app_accept_");
      const applicantId = interaction.customId.split("_").pop();
      const embed = EmbedBuilder.from(interaction.message.embeds[0])
        .setColor(accepted ? 0x57f287 : 0xed4245)
        .addFields({
          name: accepted ? "✅ Принято" : "❌ Отклонено",
          value: `<@${interaction.user.id}> — <t:${Math.floor(Date.now() / 1000)}:f>`,
        });

      await interaction.message.edit({ embeds: [embed], components: [] });

      try {
        const user = await client.users.fetch(applicantId);
        await user.send(
          accepted
            ? `✅ Ваша заявка **${interaction.message.embeds[0]?.title?.replace("Новая заявка: ", "") || ""}** на сервере **${interaction.guild.name}** принята!`
            : `❌ Ваша заявка на сервере **${interaction.guild.name}** отклонена. Можно подать снова позже.`
        );
      } catch {
        // ЛС закрыты — не критично
      }

      return interaction.reply({
        content: accepted ? "✅ Заявка принята." : "❌ Заявка отклонена.",
        ephemeral: true,
      });
    }
    return;
  }

  if (interaction.isModalSubmit()) {
    const type = getTypeByModalId(interaction.customId);
    if (!type) return;

    const answers = {};
    for (const field of type.fields) {
      answers[field.id] = interaction.fields.getTextInputValue(field.id);
    }

    const channelId = config.channels[type.channelKey];
    const channel = await interaction.guild.channels.fetch(channelId).catch(() => null);

    if (!channel?.isTextBased()) {
      return interaction.reply({
        content: "❌ Канал для заявок не настроен. Сообщите администратору.",
        ephemeral: true,
      });
    }

    const embed = buildApplicationEmbed(type, interaction.user, answers);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`app_accept_${interaction.user.id}`)
        .setLabel("Принять")
        .setStyle(ButtonStyle.Success)
        .setEmoji("✅"),
      new ButtonBuilder()
        .setCustomId(`app_reject_${interaction.user.id}`)
        .setLabel("Отклонить")
        .setStyle(ButtonStyle.Danger)
        .setEmoji("❌")
    );

    await channel.send({ embeds: [embed], components: [row] });

    return interaction.reply({
      content: `✅ Заявка **${type.label}** отправлена! Ожидайте ответа в личных сообщениях.`,
      ephemeral: true,
    });
  }
}
