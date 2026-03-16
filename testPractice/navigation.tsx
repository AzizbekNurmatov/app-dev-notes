import { Link, useRouter, useLocalSearchParams } from 'expo-router';
import { View, Button, Text } from 'react-native';

export default function NavigationDemo() {
  const router = useRouter(); // Imperative hook for code-based nav
  const { id } = useLocalSearchParams(); // Getting data from url (e.g., user/42)

  const handleLogin = () => {
    // Logic here (e.g., validate password)... then navigate
    // 'replace' swaps history so user can't click "Back" to return to login
    router.replace('/home'); 
  };

  return (
    <View>
      <Text>User ID from URL: {id}</Text>

      {/* Declarative Link: Standard UI based nav */}
      <Link href="/profile">Go to Profile</Link>

      {/* Link with asChild: Passes click event to the custom Button component */}
      <Link href="/settings" asChild>
        <Button title="Settings" />
      </Link>

      {/* Imperative: Triggered by code/functions */}
      <Button title="Log In" onPress={handleLogin} />
    </View>
  );
}