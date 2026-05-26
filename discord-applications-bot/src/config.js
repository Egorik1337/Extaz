import "dotenv/config";

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`В .env не указан ${name}`);
  }
  return value;
}

export const config = {
  token: requireEnv("DISCORD_TOKEN"),
  guildId: requireEnv("GUILD_ID"),
  panelChannelId: requireEnv("PANEL_CHANNEL_ID"),
  channels: {
    leader: requireEnv("LEADER_CHANNEL_ID"),
    helper: requireEnv("HELPER_CHANNEL_ID"),
    media: requireEnv("MEDIA_CHANNEL_ID"),
  },
  staffRoleIds: (process.env.STAFF_ROLE_IDS || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean),
};
