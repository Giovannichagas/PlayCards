import React, { useEffect, useMemo, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

type Props = {
  phrase: string;
  flipped: boolean; // true = frente (frase), false = costas (quadriculado)
};

export function CardFlip({ phrase, flipped }: Props) {
  const anim = useRef(new Animated.Value(0)).current; // 0 = costas | 1 = frente

  useEffect(() => {
    Animated.timing(anim, {
      toValue: flipped ? 1 : 0,
      duration: 650,
      useNativeDriver: true,
    }).start();
  }, [flipped, anim]);

  const rotateFront = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ["180deg", "360deg"], // frente aparece quando anim=1
  });

  const rotateBack = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"], // costas aparecem quando anim=0
  });

  const perspective = useMemo(() => ({ perspective: 900 }), []);

  return (
    <View style={styles.wrap}>
      {/* COSTAS */}
      <Animated.View
        style={[
          styles.card,
          { transform: [perspective, { rotateY: rotateBack }] },
        ]}
      >
        <Checkerboard />
        <View style={styles.backOverlay}>
          <Text style={styles.backTitle}>Play Cards</Text>
        </View>
      </Animated.View>

      {/* FRENTE */}
      <Animated.View
        style={[
          styles.card,
          styles.cardFront,
          { transform: [perspective, { rotateY: rotateFront }] },
        ]}
      >
        <Text style={styles.phrase}>{phrase}</Text>
      </Animated.View>
    </View>
  );
}

/** Padrão quadriculado (sem imagem) */
function Checkerboard() {
  const rows = 10;
  const cols = 7;
  const total = rows * cols;

  return (
    <View style={styles.board}>
      {Array.from({ length: total }).map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const dark = (r + c) % 2 === 0;

        return <View key={i} style={[styles.square, dark ? styles.sqDark : styles.sqLight]} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 260,
    height: 380,
  },
  card: {
    position: "absolute",
    inset: 0,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "rgba(0,0,0,0.25)",
    backfaceVisibility: "hidden",
    backgroundColor: "rgba(255,255,255,0.92)",
    alignItems: "center",
    justifyContent: "center",
  },
  cardFront: {
    padding: 18,
  },
  phrase: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: "800",
    textAlign: "center",
    color: "#1f2328",
  },

  // quadriculado
  board: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  square: {
    width: `${100 / 7}%`,
    height: `${100 / 10}%`,
  },
  sqDark: {
    backgroundColor: "rgba(30,34,38,0.85)",
  },
  sqLight: {
    backgroundColor: "rgba(235,224,205,0.95)",
  },

  backOverlay: {
    position: "absolute",
    bottom: 14,
    left: 14,
    right: 14,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.22)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  backTitle: {
    textAlign: "center",
    color: "rgba(255,255,255,0.9)",
    fontWeight: "900",
    letterSpacing: 0.6,
  },
});
