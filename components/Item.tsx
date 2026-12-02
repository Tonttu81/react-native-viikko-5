import { View, Pressable, StyleSheet, Text } from 'react-native';
import type { TodoItem } from '../hooks/useTodos';

// props are similar to todoitem reuse it
type TodoItemProps = TodoItem & {
  onClick: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function Item({ id, title, done, onClick, onDelete }: TodoItemProps) {
  // line-through styling was very inconsistent for some reason, the line was not showing for some items even when done was true
  // so used colors in addition to line-through to indicate when item is done
  return (
    <View style={[styles.container, done ? styles.done : styles.inProgress]}>
      <Pressable style={styles.pressable} onPress={() => onClick(id)}>
        <Text style={done ? styles.doneText : styles.inProgressText}>
          {title}
        </Text>
      </Pressable>

      <Pressable onPress={() => onDelete(id)}>
        <Text style={styles.delete}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inProgress: {
    backgroundColor: '#ffffff',
  },
  done: {
    backgroundColor: '#cccccc',
  },
  inProgressText: {
    fontSize: 25,
  },
  doneText: {
    fontSize: 25,
    color: '#7c7c7c'
  },
  pressable: {
    flex: 1
  },
  delete: {
    fontSize: 20,
    color: 'red'
  }
});