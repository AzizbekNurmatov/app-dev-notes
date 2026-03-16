// app/_layout.tsx
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Layout() {
  return (
    // The Layout persists (doesn't unmount) when switching tabs
    <Tabs>
      {/* Home Tab */}
      <Tabs.Screen 
        name="index" // Must match filename "index.tsx"
        options={{ 
          title: 'Home Feed', // Changes header text
          // Render a custom icon
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />
        }} 
      />

      {/* Profile Tab */}
      <Tabs.Screen 
        name="profile" 
        options={{ 
          headerShown: false // Hides the top bar completely (Full screen)
        }} 
      />
    </Tabs>
  );
}