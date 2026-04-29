import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing } from '../../src/theme/tokens';
import { HeroTools } from '../../src/components/home/hero-tools';
import { PositiveBanner } from '../../src/components/home/positive-banner';
import { AiToolsSection } from '../../src/components/home/ai-tools-section';
import { PriceInsight } from '../../src/components/home/price-insight';
import { CaseSection } from '../../src/components/home/case-section';
import { ProUpgradeBar } from '../../src/components/home/pro-upgrade-bar';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        {/* App Header */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <Text style={styles.logoIcon}>🏠</Text>
            <Text style={styles.logoText}>装好家</Text>
          </View>
          <Pressable hitSlop={12}>
            <Text style={styles.bell}>🔔</Text>
          </Pressable>
        </View>

        {/* Hero Tools */}
        <HeroTools />

        {/* Positive Banner */}
        <PositiveBanner />

        {/* AI Tools Grid */}
        <AiToolsSection />

        {/* Local Price Insight */}
        <PriceInsight />

        {/* Case Cards */}
        <CaseSection />

        {/* Pro Upgrade */}
        <ProUpgradeBar />

        {/* Bottom spacer for tab bar */}
        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.canvas },
  scrollView: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.canvas,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  logoIcon: { fontSize: 24 },
  logoText: { ...Typography.displaySm, color: Colors.ink, fontSize: 22 },
  bell: { fontSize: 22 },
  spacer: { height: 24 },
});
