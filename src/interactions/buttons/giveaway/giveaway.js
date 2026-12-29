import {
  giveawayJoinHandler,
  giveawayEndHandler,
  giveawayRerollHandler,
  giveawayViewHandler,
} from '../../../handlers/giveawayButtons.js';
import { whenFeatureEnabled } from '../../../utils/featureGate.js';

function fromCustomId(handler) {
  return {
    name: handler.customId,
    execute: whenFeatureEnabled('giveaways', handler.execute),
  };
}

export default [
  fromCustomId(giveawayJoinHandler),
  fromCustomId(giveawayEndHandler),
  fromCustomId(giveawayRerollHandler),
  fromCustomId(giveawayViewHandler),
];
