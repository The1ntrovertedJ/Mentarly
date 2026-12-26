import { Link } from 'expo-router';
import { Text, View } from 'react-native';

const signin = () => {
	return (
		<View>
			<Text className="font-sans">SignIn</Text>
			<Link className="font-sans" href="/(auth)/signup">Create Account</Link>
		</View>
	);
};

export default signin;
