import { DiscordSDK } from '@discord/embedded-app-sdk';

const sdk = new DiscordSDK('1578132707844825272');

sdk.ready().then(() => {
  window.dcInst = sdk.instanceId;
  window.dispatchEvent(new Event('dcready'));
});
