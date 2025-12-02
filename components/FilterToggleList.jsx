// components/FilterToggleList.jsx
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useState } from 'react';
import { TextInput } from 'react-native-web';
export default function FilterToggleList({ tasks}) {
  // showCompleted 상태에 따라 필터링
const [searchText, setSearchText] = useState('');

function handleSearchChange(text) {
    setSearchText(text);
}

  const [filterIdx, setFilterIdx] = useState(0);

  const titlelist = ['done','not done','all'];
  
   function handleTitleClick() {
    setFilterIdx((prev) => (prev + 1) % 3);
  }


  
  function titlechoose() {
    if (filterIdx === 0) {
      return '완료된 항목 보기';
    } else if (filterIdx === 1) {
        return '미완료만 보기';
    } else {
        return '전체 항목 보기';
    }   
    }

    let filtered = tasks;
if (filterIdx === 0) filtered = tasks.filter(task => task.done);
else if (filterIdx === 1) filtered = tasks.filter(task => !task.done);
  

filtered = filtered.filter(task => task.text.includes(searchText));

  return (
    <View style={styles.container}>
        <TextInput
    placeholder="검색어 입력"
    value={searchText}
    onChangeText={handleSearchChange}
  />
      <Button
        title={titlechoose()}
        onPress={handleTitleClick}
      />

      <View style={styles.list}>
        {filtered.map(item => (
          <Text
            key={item.id}
            style={[styles.item, item.done && styles.completedText]}
          >
            • {item.text}
          </Text>
        ))}
      </View>
    </View>
  );
  
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
  },
  list: {
    marginTop: 16,
  },
  item: {
    fontSize: 18,
    marginVertical: 4,
  },
  completedText: {
    color: 'gray',
    textDecorationLine: 'line-through',
  },
});
