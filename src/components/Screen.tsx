import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme/colors';

export function Screen({
	children,
	withTabBar = false,
}: {
	children: ReactNode;
	withTabBar?: boolean;
}) {
	const insets = useSafeAreaInsets();

	return (
		<ScrollView
			style={styles.screen}
			contentContainerStyle={[
				styles.content,
				{
					paddingTop: insets.top + 16,
					paddingBottom: insets.bottom + (withTabBar ? 96 : 24),
					paddingLeft: Math.max(insets.left, 22),
					paddingRight: Math.max(insets.right, 22),
				},
			]}
			showsVerticalScrollIndicator={false}
		>
			{children}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, backgroundColor: colors.background },
	content: { gap: 20, width: '100%', maxWidth: 680, alignSelf: 'center' },
});
