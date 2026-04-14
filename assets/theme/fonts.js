import {
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';

// 🎧 Font mapping (internal name)
const fontType = {
  // Jakarta (branding)
  'Jakarta-SemiBold': PlusJakartaSans_600SemiBold,
  'Jakarta-Bold': PlusJakartaSans_700Bold,
  'Jakarta-ExtraBold': PlusJakartaSans_800ExtraBold,

  // Inter (UI)
  'Inter-Regular': Inter_400Regular,
  'Inter-Medium': Inter_500Medium,
  'Inter-SemiBold': Inter_600SemiBold,
};

// 🎨 Shortcut biar gampang dipakai
const fonts = {
  // 🎧 Branding
  logo: 'Jakarta-ExtraBold',
  heading: 'Jakarta-Bold',

  // 🎵 Content
  title: 'Inter-SemiBold',
  body: 'Inter-Regular',
  caption: 'Inter-Medium',
};

export { fonts };
export default fontType;