import {
	GlassView,
	isGlassEffectAPIAvailable,
	isLiquidGlassAvailable,
} from 'expo-glass-effect';
import { Platform, StyleSheet, View } from 'react-native';

type GlassBackdropProps = {
	variant?: 'navigation' | 'primary' | 'secondary';
	radius?: number;
};

const supportsLiquidGlass =
	Platform.OS === 'ios' &&
	isGlassEffectAPIAvailable() &&
	isLiquidGlassAvailable();

export function GlassBackdrop({
	variant = 'navigation',
	radius = 32,
}: GlassBackdropProps) {
	const dark = variant === 'primary';
	const corners = { borderRadius: radius };

	return (
		<View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.clip, corners]}>
			{supportsLiquidGlass ? (
				<GlassView
					style={[StyleSheet.absoluteFill, corners]}
					glassEffectStyle="regular"
					colorScheme="light"
					tintColor={dark ? '#173B4F' : '#F5F8F7'}
					isInteractive={variant !== 'navigation'}
				/>
			) : null}
			<View
				style={[
					StyleSheet.absoluteFill,
					corners,
					{
						backgroundColor: supportsLiquidGlass
							? dark
								? 'rgba(23, 59, 79, 0.66)'
								: 'rgba(255, 255, 255, 0.22)'
							: dark
								? '#173B4F'
								: 'rgba(246, 250, 248, 0.97)',
					},
				]}
			/>
			{!supportsLiquidGlass ? <View style={[styles.reflection, dark && styles.darkReflection]} /> : null}
			<View
				style={[
					StyleSheet.absoluteFill,
					styles.edge,
					corners,
					!dark && styles.lightEdge,
				]}
			/>
			<View style={[styles.glint, dark && styles.darkGlint]} />
		</View>
	);
}

const styles = StyleSheet.create({
	clip: { overflow: 'hidden' },
	edge: {
		borderWidth: StyleSheet.hairlineWidth,
		borderColor: 'rgba(255, 255, 255, 0.65)',
	},
	lightEdge: { borderColor: '#CFDDD8' },
	glint: {
		position: 'absolute',
		top: 1,
		left: 20,
		right: 20,
		height: StyleSheet.hairlineWidth,
		backgroundColor: 'rgba(255, 255, 255, 0.9)',
	},
	reflection: {
		position: 'absolute',
		top: -15,
		left: 8,
		width: '58%',
		height: 26,
		borderRadius: 40,
		backgroundColor: 'rgba(255, 255, 255, 0.55)',
		transform: [{ rotate: '-8deg' }],
	},
	darkReflection: { backgroundColor: 'rgba(255, 255, 255, 0.12)' },
	darkGlint: { backgroundColor: 'rgba(255, 255, 255, 0.45)' },
});
