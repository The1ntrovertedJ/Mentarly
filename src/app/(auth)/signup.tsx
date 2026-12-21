import { Link } from 'expo-router';
import { Text, View } from 'react-native';

const signup = () => {
	return (
		<View>
			<Text>SignUp</Text>
			<Link href="/(auth)/signin">Sign In</Link>
			<Link replace href="/">Go to Home</Link>
		</View>
	);
};

export default signup;
