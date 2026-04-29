import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Rounded, Shadows } from '../../theme/tokens';

const TOOLS = [
  { key: 'inspect', icon: '📷', label: '施工验收', color: '#0064e0' },
  { key: 'material', icon: '💰', label: '材料比价', color: '#008a05' },
  { key: 'contract', icon: '📊', label: '合同审查', color: '#7c3aed', pro: true },
  { key: 'enterprise', icon: '🏢', label: '装企查询', color: '#e07912' },
] as const;

export function HeroTools() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Hero search-style entry */}
      <Pressable
        style={styles.searchBar}
        onPress={() => router.push('/quote-upload')}
      >
        <View style={styles.searchIcon}>
          <Text style={styles.searchIconText}>📋</Text>
        </View>
        <View style={styles.searchText}>
          <Text style={styles.searchTitle}>上传报价单，AI帮你审</Text>
          <Text style={styles.searchSub}>
            识别增项陷阱 · 标注不合理收费 · 一键生成谈判要点
          </Text>
        </View>
      </Pressable>

      {/* Tool row */}
      <View style={styles.toolRow}>
        {TOOLS.map((tool) => (
          <Pressable key={tool.key} style={styles.toolBtn}>
            <View style={[styles.toolIcon, { backgroundColor: `${tool.color}15` }]}>
              <Text style={styles.toolIconText}>{tool.icon}</Text>
            </View>
            <Text style={styles.toolLabel}>{tool.label}</Text>
            {tool.pro && <Text style={styles.proBadge}>PRO</Text>}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.base, paddingTop: Spacing.sm },
  searchBar: {
    backgroundColor: Colors.canvas,
    borderRadius: Rounded.full,
    ...Shadows.card,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  searchIcon: {
    width: 36,
    height: 36,
    borderRadius: Rounded.full,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIconText: { color: Colors.onPrimary, fontSize: 16 },
  searchText: { flex: 1, gap: 2 },
  searchTitle: { ...Typography.caption, color: Colors.ink, fontWeight: '600' },
  searchSub: { ...Typography.badge, color: Colors.muted, lineHeight: 14 },
  toolRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: Spacing.base,
  },
  toolBtn: { alignItems: 'center', gap: Spacing.xs, width: 72 },
  toolIcon: {
    width: 48,
    height: 48,
    borderRadius: Rounded.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toolIconText: { fontSize: 22 },
  toolLabel: { ...Typography.badge, color: Colors.body },
  proBadge: {
    position: 'absolute',
    top: -2,
    right: 4,
    ...Typography.badge,
    color: Colors.proColor,
    fontSize: 9,
    fontWeight: '700',
  },
});
