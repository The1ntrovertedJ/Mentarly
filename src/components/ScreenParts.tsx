import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/colors';

export function ScreenHeading({ title, subtitle }: { title: string; subtitle?: string }) {
	return (
		<View style={styles.heading}>
			<Text accessibilityRole="header" style={styles.title}>{title}</Text>
			{subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
		</View>
	);
}

export function EmptyState({
	icon,
	title,
	description,
}: {
	icon: ReactNode;
	title: string;
	description: string;
}) {
	return (
		<View style={styles.empty}>
			<View style={styles.emptyIcon}>{icon}</View>
			<View style={styles.emptyCopy}>
				<Text style={styles.emptyTitle}>{title}</Text>
				<Text style={styles.subtitle}>{description}</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	heading: { gap: 5 },
	title: { color: colors.primary, fontSize: 30, fontFamily: 'sans-extrabold', letterSpacing: -1.1 },
	subtitle: { color: '#586B74', fontSize: 15, lineHeight: 21, fontFamily: 'sans-regular' },
	empty: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 14,
		padding: 18,
		borderRadius: 22,
		borderWidth: 1,
		borderColor: colors.border,
		backgroundColor: colors.card,
	},
	emptyIcon: {
		width: 44,
		height: 44,
		borderRadius: 15,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: colors.muted,
	},
	emptyCopy: { flex: 1, gap: 3 },
	emptyTitle: { color: colors.foreground, fontSize: 16, fontFamily: 'sans-bold' },
});
