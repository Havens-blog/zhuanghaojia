import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Rounded } from '../../theme/tokens';
import { SectionHeader } from '../shared/section-header';

const AI_TOOLS = [
  {
    key: 'quote',
    icon: '📋',
    color: '#ff385c',
    title: '报价单审核',
    desc: 'AI识别增项陷阱\n标注不合理收费',
  },
  {
    key: 'inspect',
    icon: '📷',
    color: '#0064e0',
    title: '施工AI验收',
    desc: '拍照识别裂缝\n缝隙过大等问题',
  },
  {
    key: 'material',
    icon: '💰',
    color: '#008a05',
    title: '材料比价',
    desc: '同品牌跨渠道\n实时价格对比',
  },
  {
    key: 'contract',
    icon: '📊',
    color: '#7c3aed',
    title: '合同审查',
    desc: '标注霸王条款\n和缺失保障',
    pro: true,
  },
] as const;

export function AiToolsSection() {
  return (
    <View>
      <SectionHeader title="AI 智能工具" actionText="全部 ›" />
      <View style={styles.grid}>
        {AI_TOOLS.map((tool) => (
          <Pressable key={tool.key} style={styles.card}>
            <View style={[styles.cardIcon, { backgroundColor: `${tool.color}12` }]}>
              <Text style={{ fontSize: 24 }}>{tool.icon}</Text>
            </View>
            <Text style={styles.cardTitle}>{tool.title}</Text>
            <Text style={styles.cardDesc}>{tool.desc}</Text>
            {tool.pro && (
              <View style={styles.proTag}>
                <Text style={styles.proTagText}>PRO</Text>
              </View>
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.base,
    gap: Spacing.base,
  },
  card: {
    width: '46%',
    backgroundColor: Colors.surfaceSoft,
    borderRadius: Rounded.md,
    padding: Spacing.base,
    gap: Spacing.xs,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: Rounded.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  cardTitle: { ...Typography.titleMd, color: Colors.ink, fontSize: 15 },
  cardDesc: { ...Typography.badge, color: Colors.muted, lineHeight: 16 },
  proTag: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: '#f3eeff',
    borderRadius: Rounded.full,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  proTagText: { ...Typography.badge, color: Colors.proColor, fontSize: 9 },
});
