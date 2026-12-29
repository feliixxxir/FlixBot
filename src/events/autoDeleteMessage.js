import { Events } from 'discord.js';

const AUTO_DELETE_CHANNEL_ID = '1587596469505097879';
const DELETE_AFTER_MS = 15_000; // 15 seconds

export default {
  name: Events.MessageCreate,
  async execute(message) {
    if (message.channelId !== AUTO_DELETE_CHANNEL_ID) return;
    if (message.author.bot) return; // remove this line if bot messages should be deleted too

    setTimeout(() => {
      message.delete().catch(() => {});
    }, DELETE_AFTER_MS);
  },
};
