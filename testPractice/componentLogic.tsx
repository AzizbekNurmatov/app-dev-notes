import { useState, useEffect } from 'react';
import { Text, Button } from 'react-native';

export default function LogicDemo() {
  // TypeScript Tip: Define type for complex state
  const [count, setCount] = useState<number>(0); 

  useEffect(() => {
    // Side Effect: Setting up a timer
    const interval = setInterval(() => {
      console.log('Tick...');
    }, 1000);

    // CLEANUP FUNCTION: Essential to prevent memory leaks!
    // This runs when the component unmounts.
    return () => clearInterval(interval);
  }, []); // Empty array = Runs once on mount

  const handlePress = () => {
    setCount(5);
    // ASYNC WARNING: This will log the OLD value (0), not 5.
    // The state updates on the NEXT render.
    console.log(count); 
  };

  return <Button title="Update" onPress={handlePress} />;
}