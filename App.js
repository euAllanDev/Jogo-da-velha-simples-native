import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native-web";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [player, setPlayer] = useState("X");

  function checkWinner(b) {
    const combos = [
      [0,1,2], [3,4,5], [6,7,8], 
      [0,3,6], [1,4,7], [2,5,8], 
      [0,4,8], [2,4,6]
    ];

    for (let combo of combos) {
      const [a, b1, c] = combo;
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        return b[a];
      }
    }
    return null;
  }

  const winner = checkWinner(board);

  function handlePress(index) {
    if (board[index] || checkWinner(board)) return;

    const newBoard = [...board];
    newBoard[index] = player;

    setBoard(newBoard);
    setPlayer(player === "X" ? "O" : "X");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jogo da Velha</Text>

      <View style={styles.board}>
        {board.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.cell}
            onPress={() => handlePress(index)}
          >
            <Text style={styles.cellText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.status}>
        {winner ? `Vencedor: ${winner}` : `Jogador: ${player}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    fontSize: 28,
    marginBottom: 20
  },
  board: {
    width: 300,
    flexDirection: "row",
    flexWrap: "wrap"
  },
  cell: {
    width: 100,
    height: 100,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  cellText: {
    fontSize: 32
  },
  status: {
    marginTop: 20,
    fontSize: 20
  }
});