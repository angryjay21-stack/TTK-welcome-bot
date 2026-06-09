const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  AttachmentBuilder
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

const TOKEN = process.env.DISCORD_TOKEN;
const WELCOME_CHANNEL_ID = process.env.WELCOME_CHANNEL_ID;
const VERIFY_CHANNEL_ID = process.env.VERIFY_CHANNEL_ID;
const RULES_CHANNEL_ID = process.env.RULES_CHANNEL_ID;
const TICKET_CHANNEL_ID = process.env.TICKET_CHANNEL_ID;

if (!TOKEN) throw new Error('DISCORD_TOKEN missing.');
if (!WELCOME_CHANNEL_ID) throw new Error('WELCOME_CHANNEL_ID missing.');
if (!VERIFY_CHANNEL_ID) throw new Error('VERIFY_CHANNEL_ID missing.');
if (!RULES_CHANNEL_ID) throw new Error('RULES_CHANNEL_ID missing.');
if (!TICKET_CHANNEL_ID) throw new Error('TICKET_CHANNEL_ID missing.');

client.once('ready', () => {
  console.log(`TTKRZ Welcome Bot online as ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {
  try {
    const channel = await member.guild.channels.fetch(WELCOME_CHANNEL_ID).catch(() => null);
    if (!channel) return;

    const logo = new AttachmentBuilder('./TTKRZ_LOGO.png', { name: 'TTKRZ_LOGO.png' });

    const embed = new EmbedBuilder()
      .setColor(0x9B30FF)
      .setAuthor({
        name: 'TTKRZ Welcome Bot',
        iconURL: 'attachment://TTKRZ_LOGO.png'
      })
      .setTitle('👋 Welcome to TTKRZ Red Zone')
      .setDescription(
        `👋 ${member}, welcome to **TTKRZ Red Zone**!\n\n` +
        `Please verify in <#${VERIFY_CHANNEL_ID}> so you can access the server.\n\n` +
        `Make sure you read <#${RULES_CHANNEL_ID}> before playing.\n\n` +
        `Need support? Make a ticket in <#${TICKET_CHANNEL_ID}>.\n\n` +
        `🟣 **Current Members:** ${member.guild.memberCount}`
      )
      .setThumbnail('attachment://TTKRZ_LOGO.png')
      .setImage('attachment://TTKRZ_LOGO.png')
      .setFooter({
        text: 'TTKRZ • Neon Purple Security',
        iconURL: 'attachment://TTKRZ_LOGO.png'
      })
      .setTimestamp();

    await channel.send({
      content: `👋 Welcome ${member}!`,
      embeds: [embed],
      files: [logo]
    });
  } catch (err) {
    console.error('Welcome message error:', err);
  }
});

client.login(TOKEN);
