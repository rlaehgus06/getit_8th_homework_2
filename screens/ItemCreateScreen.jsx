import { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import { createItem } from "../api/items";

export default function ItemCreateScreen({ navigation }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const submit = async () => {
    if (!name.trim()) return Alert.alert("알림", "이름을 입력하세요.");
    try {
      await createItem(
        name.trim(),
        description.trim(),
        Number(price),
      );
      Alert.alert("성공", "아이템이 생성되었습니다.");
      navigation.goBack();
    } catch (e) {
      Alert.alert("실패", e.message);
    }
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="이름" value={name} onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />
      <TextInput placeholder="설명" value={description} onChangeText={setDescription}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />
      <TextInput placeholder="가격" value={price} onChangeText={setPrice}
        keyboardType="numeric" style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />
      <Button title="저장" onPress={submit} />
    </View>
  );
}