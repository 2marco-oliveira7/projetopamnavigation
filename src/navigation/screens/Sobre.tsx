import { Text } from '@react-navigation/elements';
import { StyleSheet, View } from 'react-native';
import { StaticScreenProps } from '@react-navigation/native';

type Props = StaticScreenProps<{
  user: string;
}>;

export function Sobre({ route }: Props) {
  return (
    <View style={styles.container}>
      <Text>{route.params.user}'s page</Text>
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
