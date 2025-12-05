import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, Image } from "react-native";
import { db } from "../firebaseConfig";
import { collection, addDoc, query, orderBy, onSnapshot } from "firebase/firestore";
import * as ImagePicker from "expo-image-picker";

export default function ChatScreen() {
  type Message = { id: string; text?: string; image?: string; createdAt?: any };
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const colRef = collection(db, "messages");

  useEffect(() => {
    const q = query(colRef, orderBy("createdAt", "asc"));
    const unsub = onSnapshot(q, snap => {
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const sendMsg = async () => {
    if (msg.trim()) {
      await addDoc(colRef, { text: msg, createdAt: new Date() });
      setMsg("");
    }
  };

  const uploadImg = async () => {
    const res = await ImagePicker.launchImageLibraryAsync();
    if (!res.canceled) {
      await addDoc(colRef, { image: res.assets[0].uri, createdAt: new Date() });
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList data={messages} keyExtractor={item => item.id} renderItem={({ item }) => (
        <View style={{ padding: 10 }}>
          {item.text && <Text>{item.text}</Text>}
          {item.image && <Image source={{ uri: item.image }} style={{ width: 150, height: 150 }} />}
        </View>
      )} />

      <View style={{ flexDirection: "row", padding: 10 }}>
        <TextInput style={{ flex: 1, borderWidth: 1, padding: 8 }} value={msg} onChangeText={setMsg} />
        <Button title="Send" onPress={sendMsg} />
        <Button title="📷" onPress={uploadImg} />
      </View>
    </View>
  );
}
