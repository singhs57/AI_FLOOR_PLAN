import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useState } from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SettingsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);
  const [cloudSyncEnabled, setCloudSyncEnabled] = useState(true);

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <ThemedText type="title" style={styles.title}>
          Settings
        </ThemedText>

        <ThemedView style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            Notifications
          </ThemedText>
          <View style={styles.settingRow}>
            <ThemedText style={styles.settingLabel}>Enable Notifications</ThemedText>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
            />
          </View>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            Display
          </ThemedText>
          <View style={styles.settingRow}>
            <ThemedText style={styles.settingLabel}>Dark Mode</ThemedText>
            <Switch
              value={darkModeEnabled}
              onValueChange={setDarkModeEnabled}
            />
          </View>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            Data & Privacy
          </ThemedText>
          <View style={styles.settingRow}>
            <ThemedText style={styles.settingLabel}>Auto-save Projects</ThemedText>
            <Switch
              value={autoSaveEnabled}
              onValueChange={setAutoSaveEnabled}
            />
          </View>
          <View style={styles.settingRow}>
            <ThemedText style={styles.settingLabel}>Cloud Synchronization</ThemedText>
            <Switch
              value={cloudSyncEnabled}
              onValueChange={setCloudSyncEnabled}
            />
          </View>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            About
          </ThemedText>
          <ThemedText style={styles.text}>
            App Version: 1.0.0{'\n'}
            Build: 1{'\n'}
            Developer: Your Team
          </ThemedText>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  title: {
    marginVertical: 16,
    marginHorizontal: 16,
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  sectionTitle: {
    marginBottom: 12,
    fontSize: 16,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  settingLabel: {
    fontSize: 14,
    flex: 1,
  },
  text: {
    fontSize: 14,
    lineHeight: 22,
  },
});
