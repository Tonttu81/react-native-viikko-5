import { FlatList, Text, StyleSheet, TextInput, View, Pressable } from 'react-native';

import Item from './Item';
import { useTodos } from '../hooks/useTodos'

export default function List() {
  const { todos, dispatch, title, setTitle } = useTodos()

  return (
    <View style={styles.listContainer}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder='Enter task'
          onChangeText={setTitle}
          value={title}
        />
        <Pressable onPress={() => {
          dispatch({ type: 'ADD_TODO', title });
          setTitle('');
        }}>
          <Text style={styles.button}>Save</Text>
        </Pressable>
      </View>

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) =>
          <Item 
            id={item.id} 
            title={item.title} 
            done={item.done} 
            onClick={() => dispatch({type: 'TOGGLE_TODO', id: item.id})}
            onDelete={() => dispatch({type: 'DELETE_TODO', id: item.id})}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
    width: '100%',
    padding: 20,
    gap: 10
  },
  inputContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center'
  },
  input: {
    flex: 1,
    fontSize: 25
  },
  button: {
    fontSize: 25,
    color: 'blue'
  }
});