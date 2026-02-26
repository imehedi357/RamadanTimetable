const IS_DEV = process.env.APP_VARIANT === 'development';

export default {
  expo: {
    name: IS_DEV ? 'Ramadan Timetable (Dev)' : 'Ramadan Timetable 2026',
    slug: 'ramadan-timetable',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    scheme: 'ramadan',
    userInterfaceStyle: 'dark',
    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#0D1B0F',
    },
    ios: {
      supportsTablet: false,
      bundleIdentifier: 'com.liquidluck.ramadantimetable',
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#0D1B0F',
      },
      package: 'com.liquidluck.ramadantimetable',
      versionCode: 1,
      permissions: [
        'ACCESS_COARSE_LOCATION',
        'ACCESS_FINE_LOCATION',
        'RECEIVE_BOOT_COMPLETED',
        'VIBRATE',
        'SCHEDULE_EXACT_ALARM',
        'POST_NOTIFICATIONS',
      ],
    },
    web: {
      bundler: 'metro',
      output: 'static',
      favicon: './assets/favicon.png',
    },
    plugins: [
      'expo-router',
      [
        'expo-font',
        {
          fonts: [
            './assets/fonts/Amiri-Regular.ttf',
            './assets/fonts/Amiri-Bold.ttf',
            './assets/fonts/ScheherazadeNew-Regular.ttf',
          ],
        },
      ],
      [
        'expo-sqlite',
        {
          enableFTS: false,
        },
      ],
      [
        'expo-notifications',
        {
          icon: './assets/icon.png',
          color: '#C9A84C',
          sounds: ['./assets/sounds/adhan.mp3'],
        },
      ],
      [
        'expo-location',
        {
          locationAlwaysAndWhenInUsePermission: 'Allow Ramadan Timetable to use your location for accurate prayer times.',
          locationWhenInUsePermission: 'Allow Ramadan Timetable to use your location for accurate prayer times.',
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      eas: {
        projectId: '6f8354d9-14cd-4533-a9bb-27814473ba88',
      },
    },
  },
};
