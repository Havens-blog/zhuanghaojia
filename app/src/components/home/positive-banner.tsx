import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Rounded } from '../../theme/tokens';

export function PositiveBanner() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🎉</Text>
      <View style={styles.textWrap}>
        <Text style={styles.title}>已有 12,580 位业主通过审核节省了预算</Text>
        <Text style={styles.subtitle}>平均每户节省 ¥18,600</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: '#fff8f0',
    marginHorizontal: Spacing.base,
    marginTop: Spacing.base,
    padding: Spacing.base,
    borderRadius: Rounded.md,
  },
  icon: { fontSize: 28 },
  textWrap: { flex: 1 },
  title: { ...Typography.bodySm, color: Colors.ink, fontWeight: '600' },
  subtitle: { ...Typography.badge, color: Colors.muted, marginTop: 2 },
});
