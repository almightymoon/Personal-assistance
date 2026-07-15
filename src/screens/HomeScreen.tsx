import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

const UPCOMING_MODULES = [
  { title: "Smart Email & Calendar Alerts", desc: "Quiz/deadline detection and reminders." },
  { title: "AI Tool Usage Tracker", desc: "Track Claude/ChatGPT limit resets." },
  { title: "Phone Activity & Wellbeing", desc: "Daily screen-time summary and nudges." },
  { title: "Health & Movement Tracking", desc: "Steps, GPS, and a daily health score." },
  { title: "Priority Alerts (In-App Call)", desc: "Full-screen ringing alert for urgent items." },
  { title: "Auto Timetable & Coaching", desc: "Daily schedule generated from your habits." },
  { title: "Skill-Learning Path", desc: "Adaptive daily lessons (e.g. Python)." },
  { title: "Productivity & Freelance Assistant", desc: "Proposal drafting and productivity tips." },
  { title: "Daily Recap & Streaks", desc: "End-of-day summary and streak tracking." },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Personal Life Co-Pilot</Text>
      <Text style={styles.subtitle}>
        The Ledger tab is live. Everything below is on the roadmap.
      </Text>

      {UPCOMING_MODULES.map((m) => (
        <View key={m.title} style={styles.card}>
          <Text style={styles.cardTitle}>{m.title}</Text>
          <Text style={styles.cardDesc}>{m.desc}</Text>
          <Text style={styles.badge}>Planned</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: "800", color: "#1F3864", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#8A97A6", marginBottom: 20 },
  card: {
    borderWidth: 1,
    borderColor: "#EEF1F5",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 15, fontWeight: "700", color: "#1F2933", marginBottom: 4 },
  cardDesc: { fontSize: 13, color: "#556070", marginBottom: 8 },
  badge: {
    alignSelf: "flex-start",
    fontSize: 11,
    fontWeight: "700",
    color: "#B45309",
    backgroundColor: "#FEF3E2",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: "hidden",
  },
});
