import { Text, StyleSheet, View } from "react-native";
import BasicText from "@/components/BasicText";
import AdvancedText from "@/components/AdvancedText";

export default function Index() {
  return (
    <View style={styles.viewContainer}>
      <BasicText/>
      <AdvancedText/>
    </View>
  );
}

const styles = StyleSheet.create({
  viewContainer: {
    backgroundColor: 'white',
    flexDirection: 'column',
    marginBottom: 20,
    gap: 200,
  },
});