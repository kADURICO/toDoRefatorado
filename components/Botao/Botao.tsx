import React from 'react';
import { Pressable, StyleSheet, Text, } from 'react-native';

type BotaoProps = {
  title: string;
  onPress: () => void;
};

export const Botao = ({ onPress, title }: BotaoProps) => {
    return (
        <Pressable style={styles.botao} onPress={onPress}>
            <Text style={styles.titulo}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    botao: {
        backgroundColor: '#F6F1D1',
        paddingVertical: 12,
        paddingHorizontal: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4,
    },
    titulo: {
        color: '#0B2027',
        fontWeight: 'bold',
        fontSize: 16,
    },
})