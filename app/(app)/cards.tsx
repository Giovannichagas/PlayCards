import { CardFlip } from "@/src/components/CardFlip";
import { PHRASES } from "@/src/constants/phrases";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

import { auth } from "@/src/services/firebase"; // ajuste se seu caminho for diferente
import { signOut } from "firebase/auth";

function pickDifferent(current: string, list: string[]) {
  if (list.length === 0) return "";
  if (list.length === 1) return list[0];

  let next = current;
  let tries = 0;
  while (next === current && tries < 10) {
    next = list[Math.floor(Math.random() * list.length)];
    tries++;
  }
  return next;
}

export default function CardsScreen() {
  const [phrase, setPhrase] = useState(
    PHRASES[0] ?? "Adicione suas frases em src/constants/phrases.ts"
  );
  const [flipped, setFlipped] = useState(false); // começa nas costas
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const subtitle = useMemo(
    () => "Clique para sortear uma carta. Ela vira por 10s e volta.",
    []
  );

  // ✅ evita timer “perdido” ao sair da tela
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleDraw = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    const next = pickDifferent(phrase, PHRASES);
    setPhrase(next);
    setFlipped(true);

    timerRef.current = setTimeout(() => {
      setFlipped(false);
      timerRef.current = null;
    }, 10_000);
  };

  // ✅ SAIR (logout + rota certa)
  const handleLogout = async () => {
    try {
      if (timerRef.current) clearTimeout(timerRef.current);
      await signOut(auth);

      // (auth) não aparece na URL, então é /login mesmo
      // use router.replace se você estiver usando expo-router router
      const { router } = await import("expo-router");
      router.replace("/login");
    } catch (e: any) {
      Alert.alert("Erro", e?.message ?? "Não foi possível sair.");
    }
  };

  return (
    <LinearGradient
      colors={["#1c2025", "#e9dcc8"]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.page}
    >
      <View style={styles.shell}>
        {/* HEADER com botão sair */}
        <View style={styles.headerRow}>
          <Text style={styles.title}>Play Cards</Text>

          <Pressable style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Sair</Text>
          </Pressable>
        </View>

        <Text style={styles.sub}>{subtitle}</Text>

        <View style={{ height: 18 }} />

        <CardFlip phrase={phrase} flipped={flipped} />

        <View style={{ height: 18 }} />

        <Pressable style={styles.btn} onPress={handleDraw}>
          <Text style={styles.btnText}>Sortear Carta</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 18, justifyContent: "center", alignItems: "center" },
  shell: {
    width: "100%",
    maxWidth: 520,
    alignItems: "center",
    padding: 18,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },

  headerRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: { fontSize: 26, fontWeight: "900", color: "rgba(255,255,255,0.92)" },
  sub: { marginTop: 8, textAlign: "center", color: "rgba(255,255,255,0.70)" },

  logoutBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
  },
  logoutText: { color: "rgba(255,255,255,0.92)", fontWeight: "900" },

  btn: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: "rgba(30,34,38,0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    alignItems: "center",
  },
  btnText: { color: "rgba(255,255,255,0.92)", fontWeight: "900", fontSize: 15 },
});
