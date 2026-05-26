import { REST, Routes, SlashCommandBuilder } from "discord.js";
import { config } from "./config.js";

const commands = [
  new SlashCommandBuilder()
    .setName("panel")
    .setDescription("Отправить панель подачи заявок в текущий канал")
    .toJSON(),
];

const rest = new REST({ version: "10" }).setToken(config.token);

const app = await rest.get(Routes.oauth2CurrentApplication());
await rest.put(Routes.applicationGuildCommands(app.id, config.guildId), {
  body: commands,
});

console.log("✅ Команды зарегистрированы на сервере.");
