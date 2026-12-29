import verificationButtonHandler from '../../../handlers/verificationButtons.js';
import { whenFeatureEnabled } from '../../../utils/featureGate.js';

export default {
  name: verificationButtonHandler.customId,
  execute: whenFeatureEnabled('verification', verificationButtonHandler.execute),
};
