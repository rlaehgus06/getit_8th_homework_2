// screens/HomeScreen.jsx
import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import Card from '../components/Card';
import StyledCard from '../components/StyledCard';

const DATA = [
	{ id: '1', title: '사과' },
	{ id: '2', title: '바나나' },
	{ id: '3', title: '포도' },
];

export default function HomeScreen({ navigation }) {
	return (
		<View style={{ flex: 1, paddingTop: 60 }}>
			<Card title="카드제목" content="ㅎㅎ"/>
			<StyledCard/>
		</View>
	);
}
