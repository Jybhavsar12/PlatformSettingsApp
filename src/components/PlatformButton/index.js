import { Platform } from 'react-native';

const PlatformButton = Platform.select({
  ios: () => require('./PlatformButtom.ios').default,
  android: () => require('./PlatformButton.android').default,
})();

export default PlatformButton;
