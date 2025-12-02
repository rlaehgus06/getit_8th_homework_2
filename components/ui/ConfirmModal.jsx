import { Modal, View, Text, StyleSheet, Pressable } from 'react-native';

export default function ConfirmModal({ visible, title = '확인', message, onCancel, onConfirm }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          {!!message && <Text style={styles.msg}>{message}</Text>}
          <View style={styles.row}>
            <Pressable style={[styles.btn, styles.cancel]} onPress={onCancel}>
              <Text>취소</Text>
            </Pressable>
            <Pressable style={[styles.btn, styles.danger]} onPress={onConfirm}>
              <Text style={{ color: '#fff' }}>삭제</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    width: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {

    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  msg: {
    fontSize: 16,

    marginBottom: 20,
    color: '#333',
  },
  row: {
    flexDirection: 'row',

    justifyContent: 'flex-end',
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,

    marginLeft: 12,
  },
  cancel: {
    backgroundColor: '#eee',
  },

  danger: {
    backgroundColor: '#d9534f',
  },
});

