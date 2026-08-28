import { StatusBar } from 'expo-status-bar';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <KeyboardAvoidingView //usasdo para permitir o scroll enquanto o teclado estiver aberto
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
    style={styles.keyboardContainer}
    keyboardShouldPersistTaps="handled" // ao clicar fora do teclado, ele é fechado
    >
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar style="light" />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.containerScrollView}
        >

          <Text style={styles.title}>Perfil</Text>

          <View style={styles.main}>
            <TouchableOpacity
              activeOpacity={0.5}
              style={styles.btnAlterarFoto}
            >
              <Image
                source={{ uri: 'https://avatars.githubusercontent.com/u/143966201?v=4' }}
                style={styles.avatar}
              />

              <Text style={styles.txtAlterar}>Alterar foto</Text>
            </TouchableOpacity>

            <View style={styles.inputsContainer}>
              <TextInput
                style={styles.input}
                selectionColor="#00B37E" //seleciona cor do indicador de texto (barrinha)
                placeholder='Nome de usuário'
                placeholderTextColor='#7C7C8A'
                defaultValue='Dimitri Vieira'
              />

              <TextInput
                style={[styles.input, styles.inputDisable]} //mesclando estilos
                selectionColor="#00B37E" //seleciona cor do indicador de texto (barrinha)
                placeholderTextColor='#7C7C8A'
                defaultValue='dimitri@gmail.com'
                editable={false} //desabilita a edição do valor do inputdo usuário
              />
            </View>

            <View style={styles.inputsContainer}>

              <Text style={styles.label}>Alterar senha</Text>
              <TextInput
                style={styles.input}
                selectionColor="#00B37E" //seleciona cor do indicador de texto (barrinha)
                placeholder='Senha antiga'
                placeholderTextColor='#7C7C8A'
                secureTextEntry
              />

              <TextInput
                style={styles.input}
                selectionColor="#00B37E" //seleciona cor do indicador de texto (barrinha)
                placeholder='Senha nova'
                placeholderTextColor='#7C7C8A'
                secureTextEntry
              />
            </View>

            <TouchableOpacity style={styles.btn}><Text style={styles.label}>Atualizar</Text></TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: "#202024",
  },
  container: {
    flex: 1,
  },
  scrollView: {
    width: "100%",
  },
  containerScrollView: {
    alignItems: 'center',
    flexGrow: 1,
  },
  title: {
    fontSize: 20,
    color: "#fff",
    marginVertical: 24,
  },
  main: {
    flex: 1, // ocupa todo espaço disponível
    width: '100%',
    backgroundColor: '#121214',
    paddingTop: 24,
    paddingHorizontal: 40,
  },
  btnAlterarFoto: {
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 148,
    height: 148,
    borderRadius: 148,
    borderWidth: 1, // largura da borda em px
    borderColor: '#ccc',
  },
  txtAlterar: {
    color: "#00B37E",
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputsContainer: {
    gap: 16,
    marginTop: 36,

  },
  label: {
    color: '#fff',
    fontWeight: "500"
  },
  input: {
    backgroundColor: "#39393C",
    height: 56,
    borderRadius: 6,
    color: '#fff',
    fontSize: 16,
    paddingLeft: 16,
  },
  inputDisable: {
    backgroundColor: '#202024',
    color: '#7C7C8A'
  },
  btn: {
    height: 56,
    backgroundColor: '#00B37E',
    borderRadius: 8,
    marginTop: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
