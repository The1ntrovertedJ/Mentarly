import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

const symbols = {
	home: { ios: 'house.fill', android: 'home', web: 'home' },
	subscriptions: { ios: 'creditcard.fill', android: 'credit_card', web: 'credit_card' },
	insights: { ios: 'chart.bar.fill', android: 'bar_chart', web: 'bar_chart' },
	settings: { ios: 'gearshape.fill', android: 'settings', web: 'settings' },
} as const;

export function GlassTabIcon({
	name,
	focused,
	color,
}: {
	name: keyof typeof symbols;
	focused: boolean;
	color: string;
}) {
	return (
		<View style={[styles.pill, focused && styles.active]}>
			<SymbolView name={symbols[name]} tintColor={color} size={19} />
		</View>
	);
}

const styles = StyleSheet.create({
	pill: {
		width: 44,
		height: 30,
		borderRadius: 16,
		alignItems: 'center',
		justifyContent: 'center',
	},
	active: { backgroundColor: 'rgba(25, 168, 138, 0.17)' },
});
