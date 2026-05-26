import {
  Client,
  GatewayIntentBits,
  Partials,
  ActivityType,
} from "discord.js";
import { config } from "./config.js";
import { handleInteraction } from "./handlers.js";
import { buildPanelMessage } from "./panel.js";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
  partials: [Partials.GuildMember],
});

client.once("ready", async () => {
  console.log(`✅ Бот запущен: ${client.user.tag}`);

  client.user.setActivity("заявки 24/7", { type: ActivityType.Watching });

  // Автоматически обновить панель в канале (если указан PANEL_CHANNEL_ID)
  try {
    const channel = await client.channels.fetch(config.panelChannelId);
    if (channel?.isTextBased()) {
      const messages = await channel.messages.fetch({ limit: 10 });
      const botPanel = messages.find(
        (m) => m.author.id === client.user.id && m.embeds[0]?.title === "📋 Подача заявок"
      );

      const payload = buildPanelMessage();

      if (botPanel) {
        await botPanel.edit(payload);
        console.log("📋 Панель обновлена в канале панели.");
      } else {
        await channel.send(payload);
        console.log("📋 Панель создана в канале панели.");
      }
    }
  } catch (err) {
    console.warn("⚠️ Не удалось обновить панель:", err.message);
  }
});

client.on("interactionCreate", (interaction) => {
  handleInteraction(interaction, client).catch((err) => {
    console.error("Ошибка обработки:", err);
    const reply = { content: "❌ Произошла ошибка. Попробуйте позже.", ephemeral: true };
    if (interaction.replied || interaction.deferred) {
      interaction.followUp(reply).catch(() => {});
    } else {
      interaction.reply(reply).catch(() => {});
    }
  });
});

client.login(config.token);
