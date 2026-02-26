const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);
const { assetExts } = defaultConfig.resolver;

const config = {
    resolver: {
        // Ajoute les extensions audio gérées par Metro
        assetExts: [...assetExts, 'wav', 'mp3'],
    },
};

module.exports = mergeConfig(defaultConfig, config);
