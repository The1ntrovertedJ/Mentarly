const { getDefaultConfig } = require('expo/metro-config');
const { withNativewind } = require('nativewind/metro');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

const nativewindConfig = withNativewind(config);
const resolveNativewindRequest = nativewindConfig.resolver.resolveRequest;

nativewindConfig.resolver.resolveRequest = (context, moduleName, platform) => {
	// expo-asset needs React Native's AssetRegistry, which the global
	// NativeWind component wrapper does not export.
	if (
		moduleName === 'react-native' &&
		/[/\\]node_modules[/\\]expo-asset[/\\]/.test(context.originModulePath)
	) {
		return context.resolveRequest(context, moduleName, platform);
	}
	return resolveNativewindRequest(context, moduleName, platform);
};

module.exports = nativewindConfig;
