import { Link, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

const SubscriptionDetails = () => {
	const { id } = useLocalSearchParams<{ id: string }>();
	return (
		<View>
			<Text className="font-sans">Subscription Details: {id}</Text>
			<Link className="font-sans" href="/">Go Back</Link>
		</View>
	);
};

export default SubscriptionDetails;
