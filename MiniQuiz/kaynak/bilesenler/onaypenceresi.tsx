import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';

import { colors } from '../sabitler/tema';
import { HudFrame } from './hudcerceve';
import { NeonButton } from './neonbuton';

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <HudFrame accent color={colors.pink} fill={colors.bgMid} cut={18} strokeWidth={2.5} style={styles.box}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.buttons}>
            <NeonButton label={cancelLabel} icon="play" color={colors.green} onPress={onCancel} />
            <NeonButton label={confirmLabel} icon="exit-outline" color={colors.pink} onPress={onConfirm} />
          </View>
        </HudFrame>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 8, 23, 0.82)',
    justifyContent: 'center',
    padding: 28,
  },
  box: { paddingHorizontal: 22, paddingTop: 30, paddingBottom: 22, gap: 14 },
  title: { color: colors.pink, fontSize: 22, fontWeight: '900', letterSpacing: 3, textAlign: 'center' },
  message: { color: colors.text, fontSize: 15, lineHeight: 22, textAlign: 'center' },
  buttons: { gap: 12, marginTop: 8 },
});
