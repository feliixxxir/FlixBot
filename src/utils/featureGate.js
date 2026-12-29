import { MessageFlags } from 'discord.js';
import { getBotMessage, isFeatureEnabled } from '../config/bot.js';

/** Buttons on old panels outlive their feature, so answer them instead of running the handler. */
export function whenFeatureEnabled(featureKey, execute) {
  return async (interaction, ...rest) => {
    if (!isFeatureEnabled(featureKey)) {
      await interaction.reply({ content: getBotMessage('commandDisabled'), flags: MessageFlags.Ephemeral });
      return;
    }
    await execute(interaction, ...rest);
  };
}
