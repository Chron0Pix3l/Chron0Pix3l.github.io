import { DiscordSDK } from '@discord/embedded-app-sdk';

if (new URLSearchParams(location.search).has('frame_id')) {
  const sdk = new DiscordSDK('1578132707844825272');
  sdk.ready().then(() => {
    window.dcInst = sdk.instanceId;
    window.dispatchEvent(new Event('dcready'));
  });
}
