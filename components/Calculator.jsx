// components/Calculator.jsx
import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert } from 'react-native';

export default function Calculator() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const sum = parseFloat(num1) + parseFloat(num2);
    if (isNaN(sum)) {
      Alert.alert('입력 오류', '유효한 숫자를 입력해주세요');
      return;
    }
    setResult(sum);
  };

  const calculate2 = () => {
    const difference = parseFloat(num1) - parseFloat(num2); 
    if (isNaN(difference)) {
        Alert.alert('입력 오류', '유효한 숫자를 입력해주세요'); 
        return;
    }
    setResult(difference);
    };

    const calculate3 = () => {
        const product = parseFloat(num1) * parseFloat(num2);
        if (isNaN(product)) {
            Alert.alert('입력 오류', '유효한 숫자를 입력해주세요'); 
            return;
        }  
        setResult(product)     
    };
    
    const calculate4 = () => {  
        const quotient = parseFloat(num1) / parseFloat(num2);
        if (isNaN(quotient)) {
            Alert.alert('입력 오류', '유효한 숫자를 입력해주세요'); 
            return;
        }       
        if(parseFloat(num2) === 0){ 
            Alert.alert('수학 오류', '0으로 나눌 수 없습니다');
            return;
        }
        setResult(quotient);
    };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="숫자 1"
        value={num1}
        onChangeText={setNum1}
      />
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="숫자 2"
        value={num2}
        onChangeText={setNum2}
      />
      <Button title="+" onPress={calculate} />
      <Button title="-" onPress={calculate2}/>
        <Button title="*" onPress={calculate3}/>
        <Button title="/" onPress={calculate4}/>
      {result !== null && <Text style={styles.result}>결과: {result}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    marginBottom: 10,
    borderRadius: 4,
  },
  result: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
