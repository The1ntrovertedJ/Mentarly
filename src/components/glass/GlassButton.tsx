import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/colors';
import { GlassBackdrop } from './GlassBackdrop';

type GlassButtonProps = {
	label: string;
	onPress: () => void;
	variant?: 'primary' | 'secondary';
	icon?: ReactNode;
	disabled?: boolean;
};

export function GlassButton({
	label,
	onPress,
	variant = 'secondary',
	icon,
	disabled = false,
}: GlassButtonProps) {
	return (
		<Pressable
			accessibilityRole="button"
			accessibilityState={{ disabled }}
			disabled={disabled}
			onPress={onPress}
			style={({ pressed }) => [
				styles.button,
				pressed && styles.pressed,
				disabled && styles.disabled,
			]}
		>
			<GlassBackdrop variant={variant} radius={28} />
			<View style={styles.content}>
				{icon}
				<Text style={[styles.label, variant === 'primary' && styles.lightLabel]}>
					{label}
				</Text>
			</View>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	button: {
		minHeight: 52,
		borderRadius: 28,
		justifyContent: 'center',
		shadowColor: colors.primary,
		shadowOpacity: 0.12,
		shadowRadius: 8,
		shadowOffset: { width: 0, height: 3 },
		elevation: 2,
	},
	content: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 8,
		paddingHorizontal: 16,
		paddingVertical: 12,
	},
	label: { color: colors.primary, fontSize: 15, fontFamily: 'sans-bold' },
	lightLabel: { color: '#FFFFFF' },
	pressed: { transform: [{ scale: 0.97 }] },
	disabled: { opacity: 0.55 },
});
