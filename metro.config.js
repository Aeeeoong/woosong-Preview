const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

config.resolver.assetExts.push('cjs');

// 경로 alias 지원
config.resolver.alias = {
  '@': path.resolve(__dirname, '.'),
  '@src': path.resolve(__dirname, 'src'),
  '@components': path.resolve(__dirname, 'src/components'),
  '@hooks': path.resolve(__dirname, 'src/hooks'),
  '@context': path.resolve(__dirname, 'src/context'),
  '@data': path.resolve(__dirname, 'src/data'),
  '@styles': path.resolve(__dirname, 'src/styles'),
  '@screens': path.resolve(__dirname, 'src/screens'),
};

module.exports = config;

