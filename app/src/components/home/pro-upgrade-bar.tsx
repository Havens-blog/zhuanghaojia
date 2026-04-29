import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Rounded } from '../../theme/tokens';

export function ProUpgradeBar() {
  return (
    <Pressable style={styles.container}>
      <View style={styles.textWrap}>
        <Text style={styles.text}>
          升级 <Text style={styles.bold}>Pro</Text>，解锁无限审核 + 详细报告
        </Text>
      </View>
      <View style={styles.btn}>
        <Text style={styles.btnText}>¥299/年</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: Spacing.base,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
    backgroundColor: '#f3eeff',
    borderRadius: Rounded.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
  },
  textWrap: { flex: 1 },
  text: { ...Typography.bodySm, color: Colors.body },
  bold: { color: Colors.proColor, fontWeight: '600' },
  btn: {
    backgroundColor: Colors.proColor,
    borderRadius: Rounded.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  btnText: { ...Typography.buttonSm, color: Colors.onPrimary },
});
