import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function AboutScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <ThemedText type="title" style={styles.title}>
          About aiFloorPlan
        </ThemedText>
        
        <ThemedText type="subtitle" style={styles.subtitle}>
          Version 1.0.0
        </ThemedText>

        <ThemedView style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            Overview
          </ThemedText>
          <ThemedText style={styles.text}>
            aiFloorPlan is a React Native application built with Expo that helps you create and manage floor plans efficiently.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            Features
          </ThemedText>
          <ThemedText style={styles.text}>
            • Create custom floor plans{'\n'}
            • AI-powered room detection{'\n'}
            • Real-time measurement tools{'\n'}
            • Multiple file format support{'\n'}
            • Cloud synchronization{'\n'}
            • Collaborative editing
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
            Contact
          </ThemedText>
          <ThemedText style={styles.text}>
            Email: support@aifloorplan.com{'\n'}
            Website: www.aifloorplan.com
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
  subtitle: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  sectionTitle: {
    marginBottom: 8,
    fontSize: 16,
  },
  text: {
    fontSize: 14,
    lineHeight: 24,
  },
});
