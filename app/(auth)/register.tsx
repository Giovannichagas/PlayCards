import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { auth } from "../../src/services/firebase";

export default function Register() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  async function handleRegister() {
    if (!email.trim() || !pass || !confirm) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }
    if (pass !== confirm) {
      Alert.alert("Atenção", "As senhas não coincidem.");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email.trim(), pass);
      router.replace("/cards"); // ✅ aqui é o que você pediu
    } catch (e: any) {
      Alert.alert("Erro", e?.message ?? "Falha ao cadastrar.");
    }
  }

  return (
    <LinearGradient colors={["#1f2327", "#f4eadc"]} style={styles.bg}>
      <View style={styles.card}>
        <Text style={styles.title}>Criar conta</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          secureTextEntry
          value={pass}
          onChangeText={setPass}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirmar senha"
          secureTextEntry
          value={confirm}
          onChangeText={setConfirm}
        />

        <Pressable style={styles.primaryBtn} onPress={handleRegister}>
          <Text style={styles.primaryTxt}>Cadastrar</Text>
        </Pressable>

        <Pressable onPress={() => router.back()} style={{ marginTop: 12 }}>
          <Text style={styles.link}>Voltar para login</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16 },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "rgba(255,255,255,0.65)",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.12)",
  },
  title: { fontSize: 22, fontWeight: "900", color: "#1b1b1b", marginBottom: 12, textAlign: "center" },
  input: {
    height: 46,
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: "rgba(255,255,255,0.85)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.15)",
    marginBottom: 10,
  },
  primaryBtn: {
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2c2f33",
    marginTop: 6,
  },
  primaryTxt: { color: "#fff", fontWeight: "900" },
  link: { textAlign: "center", color: "#2c2f33", fontWeight: "800" },
});
