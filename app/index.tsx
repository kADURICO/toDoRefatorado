import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Botao } from '../components/Botao/Botao';
import { Tarefa } from '../components/Tarefa/Tarefa';

type TarefaType = {
  id: string;
  texto: string;
  concluida: boolean;
};

const AppContent = () => {
  const [textoInput, setTextoInput] = useState('');
  const [tarefas, setTarefas] = useState<TarefaType[]>([]);

  const handleAdicionarTarefa = () => {
    const novaTarefa: TarefaType = {
      id: String(Date.now()),
      texto: textoInput,
      concluida: false,
    };
    setTarefas(tarefasAnteriores => [...tarefasAnteriores, novaTarefa]);
    setTextoInput('');
  };

  const handleDeleteTarefa = (id: string) => {
    setTarefas(tarefasAnteriores =>
      tarefasAnteriores.filter(tarefa => tarefa.id !== id)
    );
  };

  const handleToggleConcluir = (id: string) => {
    setTarefas(tarefasAnteriores =>
      tarefasAnteriores.map(tarefa => {
        if (tarefa.id === id) {
          return { ...tarefa, concluida: !tarefa.concluida };
        }
        return tarefa;
      })
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>ToDo</Text>
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma nova tarefa..."
          placeholderTextColor="#888"
          value={textoInput}
          onChangeText={setTextoInput}
        />
        <Botao title="Adicionar" onPress={handleAdicionarTarefa} />
      </View>

      <FlatList
        data={tarefas}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Tarefa
            item={item}
            onDeletar={() => handleDeleteTarefa(item.id)}
            onConcluir={() => handleToggleConcluir(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
};

const App = () => (
  <SafeAreaProvider>
    <AppContent />
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B2027',
    paddingHorizontal: 20,
  },
  title: {
    color: '#F6F1D1',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  formContainer: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#1E3A4B',
    color: '#F6F1D1',
    paddingHorizontal: 15,
    borderRadius: 4,
    fontSize: 16,
    marginRight: 10,
  },
});

export default App;