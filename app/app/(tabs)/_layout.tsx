import { Tabs } from 'expo-router';
import { Colors, Spacing } from '../../src/theme/tokens';

const TAB_CONFIG = [
  { name: 'index', title: '效果图', icon: 'color-palette' as const },
  { name: 'review', title: '审核', icon: 'document-text' as const },
  { name: 'construction', title: '施工', icon: 'construct' as const },
  { name: 'custom', title: '定制', icon: 'grid' as const },
  { name: 'profile', title: '我的', icon: 'person' as const },
];

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.canvas,
          borderTopColor: Colors.hairlineSoft,
          borderTopWidth: 1,
          height: 70,
          paddingTop: Spacing.sm,
          paddingBottom: Spacing.base,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.muted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
        },
      }}
    >
      {TAB_CONFIG.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => {
              const Icon = require('@expo/vector-icons').Ionicons;
              const iconName = focused ? tab.icon : `${tab.icon}-outline`;
              return (
                <Icon
                  name={iconName}
                  size={22}
                  color={focused ? Colors.primary : Colors.muted}
                />
              );
            },
          }}
        />
      ))}
    </Tabs>
  );
}
