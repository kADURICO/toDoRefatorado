import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Botao } from '../Botao/Botao';

type TarefaProps = {
  item: {
    id: string;
    texto: string;
    concluida: boolean;
  };
  onDeletar: () => void;
  onConcluir: () => void;
};

export const Tarefa = ({ item, onDeletar, onConcluir }: TarefaProps) => {
  return (
    <View style={[styles.container, item.concluida && styles.containerConcluido]}>
      <Text style={[styles.texto, item.concluida && styles.textoConcluido]}>
        {item.texto}
      </Text>
      <View style={styles.botoesContainer}>
        {item.concluida ? null : <Botao title="Concluir" onPress={onConcluir} />}
        <Botao title="Deletar" onPress={onDeletar} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 15,
    borderRadius: 4,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  containerConcluido: {
    backgroundColor: 'rgba(0, 100, 0, 0.3)',
  },
  texto: {
    color: '#F6F1D1',
    fontSize: 18,
    flex: 1,
    marginRight: 10,
  },
  textoConcluido: {
    textDecorationLine: 'line-through',
    color: '#AAA',
  },
  botoesContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});