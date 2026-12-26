import { Link } from 'expo-router';
import { Text, View } from 'react-native';

const signup = () => {
	return (
		<View>
			<Text className="font-sans">SignUp</Text>
			<Link className="font-sans" href="/(auth)/signin">Sign In</Link>
			<Link className="font-sans" replace href="/">Go to Home</Link>
		</View>
	);
};

export default signup;
