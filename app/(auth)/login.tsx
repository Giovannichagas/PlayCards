import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { auth } from "../../src/services/firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  async function handleLogin() {
    if (!email.trim() || !pass) {
      Alert.alert("Atenção", "Preencha email e senha.");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email.trim(), pass);
      router.replace("/cards");
    } catch (e: any) {
      //Alert.alert("Erro", e?.message ?? "Falha ao entrar.");
    }
  }

  return (
    <LinearGradient colors={["#1f2327", "#f4eadc"]} style={styles.bg}>
      <View style={styles.card}>
        <Text style={styles.title}>Entrar</Text>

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

        <Pressable style={styles.primaryBtn} onPress={handleLogin}>
          <Text style={styles.primaryTxt}>Entrar</Text>
        </Pressable>

        <Pressable onPress={() => router.push("/register")} style={{ marginTop: 12 }}>
          <Text style={styles.link}>Não tem conta? Cadastrar</Text>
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
