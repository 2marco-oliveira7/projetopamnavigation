import { Text } from '@react-navigation/elements';
import { StyleSheet, View } from 'react-native';

export function Contato() {
  return (
    <View style={styles.container}>
      <Text>Contato Page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
});
