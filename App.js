import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="light" />

      <Text style={styles.title}>Perfil</Text>

      <View style={styles.main}>
        <Image
          source={{ uri: 'https://avatars.githubusercontent.com/u/62637265?v=4' }}
          style={styles.avatar}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: "#202024",
  },
  title: {
    fontSize: 40,
    color: "#fff",
    marginVertical: 24,
  },
  main: {
    flex: 1, // ocupa todo espaço disponível
    width: '100%',
    backgroundColor: '#121214',
  },
  avatar: {
    width: 148,
    height: 148,
    borderRadius: 148,
    borderWidth: 1, // largura da borda em px
    borderColor: '#ccc',
  },
});
