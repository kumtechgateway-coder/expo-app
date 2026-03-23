import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, type ReactNode } from 'react';
import {
  Animated,
  Image,
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

// Core profile data rendered on the one-page portfolio screen.
const PROFILE = {
  name: 'Geh Fabris Kum',
  title: 'Frontend Developer & Software Engineering Student',
  location: 'Yaounde, Cameroon',
  bio: 'I am a software engineering student and frontend developer passionate about building clean, user-friendly digital products. I focus on solving real-world problems through code and continuously improving my skills. I am also the founder of Kumtech Gateway, where I work on web development, design, and digital systems.',
  email: 'gehfabriskum237@gmail.com',
  phone: '679 796 638',
  skills: ['HTML', 'CSS', 'JavaScript', 'React', 'UI/UX Design', 'Figma'],
  hobbies: ['Coding', 'Designing', 'Entrepreneurship', 'Learning new technologies'],
  quote: 'Building digital solutions that solve real problems.',
};

// Portfolio projects shown in the Featured Projects section.
// Each item includes a local cover image and short stack tags.
const PROJECTS = [
  {
    title: 'Travel Booking App',
    summary: 'A smooth booking flow with destination highlights and mobile-first interactions.',
    stack: ['React', 'UI/UX', 'Responsive Design'],
    image: require('@/assets/images/projects/project-booking.png'),
  },
  {
    title: 'Sales Dashboard',
    summary: 'A modern analytics dashboard that turns business data into clear visual insights.',
    stack: ['JavaScript', 'Data Viz', 'Component Design'],
    image: require('@/assets/images/projects/project-dashboard.png'),
  },
  {
    title: 'E-Commerce Store',
    summary: 'A conversion-focused storefront with product browsing, cart flow, and checkout UX.',
    stack: ['React', 'Frontend', 'Design Systems'],
    image: require('@/assets/images/projects/project-store.png'),
  },
] as const;

// Visual system based on Kumtech brand-like colors for consistency.
const palette = {
  page: '#F1F5F9',
  surface: '#FFFFFF',
  navy: '#0F172A',
  slate: '#334155',
  muted: '#64748B',
  line: '#D9E2EC',
  primary: '#1F3C88',
  cyan: '#00B4D8',
  orange: '#F97316',
  softCyan: '#E0F7FC',
};

// Reusable reveal animation wrapper.
// It staggers sections by index to create a clean entrance sequence.
function Reveal({
  index,
  progress,
  children,
}: {
  index: number;
  progress: Animated.Value;
  children: ReactNode;
}) {
  // Fade in each section.
  const opacity = progress.interpolate({
    inputRange: [index * 0.16, index * 0.16 + 0.36],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  // Lift each section upward during reveal for a softer motion.
  const translateY = progress.interpolate({
    inputRange: [index * 0.16, index * 0.16 + 0.36],
    outputRange: [22, 0],
    extrapolate: 'clamp',
  });

  return <Animated.View style={{ opacity, transform: [{ translateY }] }}>{children}</Animated.View>;
}

export default function AboutScreen() {
  // Master animation value for staggered section reveals.
  const reveal = useRef(new Animated.Value(0)).current;
  // Secondary looped value for subtle floating background motion.
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start staggered reveal when the screen mounts.
    Animated.timing(reveal, {
      toValue: 1.8,
      duration: 1200,
      useNativeDriver: true,
    }).start();

    // Keep decorative orb gently moving to add depth.
    const floatingAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 2400,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 2400,
          useNativeDriver: true,
        }),
      ])
    );

    floatingAnimation.start();

    // Stop loop on unmount to avoid background animation leaks.
    return () => floatingAnimation.stop();
  }, [reveal, float]);

  // Vertical range for floating orb translation.
  const floatingOrbY = float.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -14],
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.bgTopShape} />
      <Animated.View style={[styles.bgOrb, { transform: [{ translateY: floatingOrbY }] }]} />

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Hero: identity, summary, and quick impact metrics */}
        <Reveal index={0} progress={reveal}>
          <View style={styles.heroCard}>
            <View style={styles.heroAccentA} />
            <View style={styles.heroAccentB} />

            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Ionicons name="sparkles" size={14} color={palette.primary} />
                <Text style={styles.badgeText}>KUMTECH GATEWAY</Text>
              </View>
              <View style={styles.liveDotWrap}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>Available for Projects</Text>
              </View>
            </View>

            <View style={styles.profileRow}>
              <Image source={require('@/assets/images/me.jpg')} style={styles.avatar} />
              <View style={styles.profileTextBlock}>
                <Text style={styles.name}>{PROFILE.name}</Text>
                <Text style={styles.title}>{PROFILE.title}</Text>
                <View style={styles.locationRow}>
                  <Ionicons name="location" size={14} color={palette.cyan} />
                  <Text style={styles.location}>{PROFILE.location}</Text>
                </View>
              </View>
            </View>

            <Text style={styles.heroDescription}>{PROFILE.bio}</Text>

            <View style={styles.metricsRow}>
              <View style={styles.metricCard}>
                <Text style={styles.metricValue}>6+</Text>
                <Text style={styles.metricLabel}>Core Skills</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricValue}>1</Text>
                <Text style={styles.metricLabel}>Founder</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricValue}>100%</Text>
                <Text style={styles.metricLabel}>User Focus</Text>
              </View>
            </View>
          </View>
        </Reveal>

        {/* Skills chips: concise view of core technical strengths */}
        <Reveal index={1} progress={reveal}>
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Text style={styles.cardTitle}>Skills Toolkit</Text>
              <View style={styles.sectionLine} />
            </View>
            <View style={styles.skillGrid}>
              {PROFILE.skills.map((skill, i) => (
                <View key={skill} style={[styles.skillChip, i % 2 === 1 && styles.skillChipAlt]}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        </Reveal>

        {/* Hobbies list: adds personality and non-technical context */}
        <Reveal index={2} progress={reveal}>
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Text style={styles.cardTitle}>Hobbies & Energy</Text>
              <View style={styles.sectionLine} />
            </View>
            <View style={styles.hobbyList}>
              {PROFILE.hobbies.map((hobby) => (
                <View key={hobby} style={styles.hobbyItem}>
                  <View style={styles.hobbyIconWrap}>
                    <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                  </View>
                  <Text style={styles.hobbyText}>{hobby}</Text>
                </View>
              ))}
            </View>
          </View>
        </Reveal>

        {/* Project cards: visual portfolio highlights with stack tags */}
        <Reveal index={3} progress={reveal}>
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Text style={styles.cardTitle}>Featured Projects</Text>
              <View style={styles.sectionLine} />
            </View>
            <View style={styles.projectsWrap}>
              {PROJECTS.map((project) => (
                <View key={project.title} style={styles.projectCard}>
                  <Image source={project.image} style={styles.projectImage} resizeMode="cover" />
                  <View style={styles.projectBody}>
                    <Text style={styles.projectTitle}>{project.title}</Text>
                    <Text style={styles.projectSummary}>{project.summary}</Text>
                    <View style={styles.projectTags}>
                      {project.stack.map((item) => (
                        <View key={item} style={styles.projectTag}>
                          <Text style={styles.projectTagText}>{item}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </Reveal>

        {/* Brand statement quote for a memorable personal signature */}
        <Reveal index={4} progress={reveal}>
          <View style={styles.quoteCard}>
            <Text style={styles.quoteMark}>{'\u201C'}</Text>
            <Text style={styles.quoteText}>{PROFILE.quote}</Text>
            <Text style={styles.quoteAuthor}>- {PROFILE.name}</Text>
          </View>
        </Reveal>

        {/* Contact CTA: direct actions for email and phone outreach */}
        <Reveal index={5} progress={reveal}>
          <View style={styles.contactCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.contactTitle}>Let&apos;s Build Something Great</Text>
              <View style={styles.sectionLineLight} />
            </View>
            <Text style={styles.contactInfo}>Email: {PROFILE.email}</Text>
            <Text style={styles.contactInfo}>Phone: {PROFILE.phone}</Text>
            <Text style={styles.contactInfo}>Location: {PROFILE.location}</Text>

            <View style={styles.actionsRow}>
              <Pressable
                style={styles.primaryBtn}
                // Opens default mail app with recipient prefilled.
                onPress={() => Linking.openURL(`mailto:${PROFILE.email}`)}>
                <Ionicons name="mail" size={16} color="#FFFFFF" />
                <Text style={styles.primaryBtnText}>Email Me</Text>
              </Pressable>

              <Pressable
                style={styles.secondaryBtn}
                // Opens phone dialer; whitespace removed for compatibility.
                onPress={() => Linking.openURL(`tel:${PROFILE.phone.replace(/\s+/g, '')}`)}>
                <Ionicons name="call" size={16} color={palette.primary} />
                <Text style={styles.secondaryBtnText}>Call Me</Text>
              </Pressable>
            </View>
          </View>
        </Reveal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.page,
  },
  bgTopShape: {
    position: 'absolute',
    top: -130,
    left: -70,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#DAEEF5',
  },
  bgOrb: {
    position: 'absolute',
    top: 95,
    right: -44,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#DDF4FF',
    opacity: 0.9,
  },
  container: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 28,
    gap: 14,
  },
  heroCard: {
    backgroundColor: palette.surface,
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    borderColor: palette.line,
    overflow: 'hidden',
    shadowColor: '#0B1324',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 4,
  },
  heroAccentA: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -110,
    right: -60,
    backgroundColor: '#E0F7FC',
  },
  heroAccentB: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    bottom: -100,
    left: -40,
    backgroundColor: '#FFEAD8',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EEF3FF',
    borderColor: '#CCD9FF',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  badgeText: {
    fontSize: 11,
    color: palette.primary,
    fontWeight: '700',
    letterSpacing: 0.7,
    fontFamily: 'Courier',
  },
  liveDotWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#14B8A6',
  },
  liveText: {
    fontSize: 11,
    color: palette.muted,
    fontWeight: '600',
  },
  profileRow: {
    marginTop: 18,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 86,
    height: 86,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#BDE4EF',
    backgroundColor: '#E2E8F0',
  },
  profileTextBlock: {
    flex: 1,
  },
  name: {
    fontSize: 30,
    color: palette.navy,
    fontWeight: '800',
    lineHeight: 34,
    fontFamily: 'Georgia',
  },
  title: {
    marginTop: 3,
    fontSize: 14,
    color: palette.slate,
    fontWeight: '700',
    lineHeight: 20,
  },
  locationRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  location: {
    color: palette.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  heroDescription: {
    marginTop: 16,
    fontSize: 15,
    color: palette.slate,
    lineHeight: 24,
  },
  metricsRow: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 8,
  },
  metricCard: {
    flex: 1,
    borderRadius: 14,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 12,
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 20,
    color: palette.orange,
    fontWeight: '800',
    fontFamily: 'Georgia',
  },
  metricLabel: {
    marginTop: 2,
    fontSize: 11,
    color: palette.muted,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  card: {
    backgroundColor: palette.surface,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: palette.line,
    shadowColor: '#0B1324',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: palette.navy,
    fontFamily: 'Georgia',
  },
  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#D5DFEA',
  },
  skillGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: palette.softCyan,
    borderWidth: 1,
    borderColor: '#BEEAF4',
  },
  skillChipAlt: {
    backgroundColor: '#EAF0FF',
    borderColor: '#C9D8FF',
  },
  skillText: {
    color: palette.navy,
    fontWeight: '700',
    fontSize: 13,
  },
  hobbyList: {
    gap: 10,
  },
  hobbyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E1EAF3',
    backgroundColor: '#F8FBFF',
    paddingHorizontal: 11,
    paddingVertical: 10,
  },
  hobbyIconWrap: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hobbyText: {
    flex: 1,
    fontSize: 14,
    color: palette.slate,
    fontWeight: '600',
  },
  projectsWrap: {
    gap: 12,
  },
  projectCard: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#D9E4EF',
    backgroundColor: '#FFFFFF',
  },
  projectImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#E5E7EB',
  },
  projectBody: {
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  projectTitle: {
    fontSize: 17,
    color: palette.navy,
    fontWeight: '800',
    fontFamily: 'Georgia',
  },
  projectSummary: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 19,
    color: palette.slate,
  },
  projectTags: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  projectTag: {
    backgroundColor: '#ECFEFF',
    borderColor: '#A5F3FC',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  projectTagText: {
    fontSize: 11,
    color: '#155E75',
    fontWeight: '700',
  },
  quoteCard: {
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 18,
    backgroundColor: '#1F3C88',
    borderWidth: 1,
    borderColor: '#2D4EA6',
  },
  quoteMark: {
    color: '#8CDDF0',
    fontSize: 36,
    lineHeight: 36,
    marginBottom: 8,
    fontFamily: 'Georgia',
  },
  quoteText: {
    color: '#F8FAFC',
    fontSize: 17,
    lineHeight: 26,
    fontStyle: 'italic',
    fontFamily: 'Georgia',
  },
  quoteAuthor: {
    marginTop: 10,
    color: '#CFE7FF',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  contactCard: {
    borderRadius: 22,
    padding: 16,
    backgroundColor: palette.navy,
    borderWidth: 1,
    borderColor: '#1F2A44',
  },
  contactTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
    fontFamily: 'Georgia',
  },
  sectionLineLight: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  contactInfo: {
    color: '#D5E2F3',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 2,
  },
  actionsRow: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 8,
  },
  primaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: palette.orange,
    borderRadius: 12,
    paddingVertical: 12,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
  },
  secondaryBtnText: {
    color: palette.primary,
    fontWeight: '700',
    fontSize: 14,
  },
});
