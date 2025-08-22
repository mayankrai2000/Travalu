// Home.js
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  Dimensions,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';



const { width } = Dimensions.get('window');

const COLORS = {
  navy: '#05294A',
  cyan: '#E9F8FF',
  coral: '#FF6B61',
  lightGray: '#F3F5F8',
  muted: '#7B8A98',
  white: '#FFFFFF',
  cardShadow: '#E6EEF8',
};

const bookingTabs = [
  { key: 'flight', label: 'Flights', icon: 'airplane-outline' },
  { key: 'hotel', label: 'Hotels', icon: 'bed-outline' },
  { key: 'train', label: 'Trains', icon: 'train-outline' },
  { key: 'bus', label: 'Buses', icon: 'bus-outline' },
];

const aiChips = [
  'Create a new trip',
  'Summer Vacation Ideas',
  'Weekend getaways',
  'Find me flights under $200',
  'Family-friendly hotels',
];

const sampleDeals = new Array(6).fill(0).map((_, i) => ({
  id: i,
  title: `Deal ${i + 1}`,
  subtitle: 'Save upto 35%',
  image: require('../asset/deal.jpg'), 
}));

const destinations = new Array(6).fill(0).map((_, i) => ({
  id: i,
  name: ['Goa', 'Manali', 'Ladakh', 'Rishikesh', 'Kerala', 'Andaman'][i % 6],
  image: require('../asset/torist.jpg'), 
}));

const gigs = new Array(4).fill(0).map((_, i) => ({
  id: i,
  title: `Gig ${i + 1}`,
  price: `$${(i + 1) * 99}`,
   image: require('../asset/gig.jpg'), 
}));

const testimonials = [
  {
    id: 1,
    name: 'Sam Wilson',
    rating: 5,
    text: 'Amazing experience — the trip was smooth and well organized.',
    avatar: '../asset/customerSuccess.jpg', 
  },
  {
    id: 2,
    name: 'Priya Sharma',
    rating: 5,
    text: 'Great deals and super friendly support!',
    avatar: '../asset/customerSuccess.jpg',
  },
];

const blogs = new Array(3).fill(0).map((_, i) => ({
  id: i,
  title: `Blog post title ${i + 1}`,
  excerpt: 'Short excerpt for this blog post that shows what it is about.',
  image: require('../asset/blog.jpeg'), 
}));

export default function Home() {
  // Booking state
  const [selectedTab, setSelectedTab] = useState('flight');
  const [tripType, setTripType] = useState('round');
  const [from, setFrom] = useState('New Delhi');
  const [to, setTo] = useState('Mumbai');
  const [departDate, setDepartDate] = useState('2025-08-01');
  const [returnDate, setReturnDate] = useState('2025-08-08');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [travelClass, setTravelClass] = useState('Economy');

  // UI helpers
  const inc = (setter, val) => setter((v) => Math.min(9, v + val));
  const dec = (setter, val) => setter((v) => Math.max(0, v - val));

const renderDeal = ({ item }) => (
  <View style={styles.dealCard}>
    <Image source={item.image} style={styles.dealImage} /> 
    <View style={{ padding: 10 }}>
      <Text style={styles.dealTitle}>{item.title}</Text>
      <Text style={styles.dealSubtitle}>{item.subtitle}</Text>
      <TouchableOpacity style={styles.smallBtn}>
        <Text style={styles.smallBtnText}>Book</Text>
      </TouchableOpacity>
    </View>
  </View>
);

  const renderDestination = ({ item }) => (
    <View style={styles.destCard}>
      <Image source={item.image} style={styles.destImage} /> 
      <Text style={styles.destName}>{item.name}</Text>
    </View>
  );

  const renderGig = ({ item }) => (
    <View style={styles.gigCard}>
      <Image source={item.image} style={styles.gigImage} />
      <View style={{ padding: 8 }}>
        <Text style={styles.gigTitle}>{item.title}</Text>
        <Text style={styles.gigPrice}>{item.price}</Text>
        <TouchableOpacity style={styles.smallBtn}>
          <Text style={styles.smallBtnText}>View</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container}>
        {/* NAVBAR */}
        <View style={styles.navbar}>
          <TouchableOpacity style={styles.iconBtn}>
            <Icon name="menu" size={22} color={COLORS.navy} />
          </TouchableOpacity>

          <Text style={styles.brand}>
            <Text style={{ color: COLORS.coral }}>Trav</Text>
            <Text style={{ color: COLORS.navy }}>ulu</Text>
          </Text>
          
          <TouchableOpacity
            style={styles.profileCircle}
            onPress={() => navigation.navigate('Login')} 
          >
            <Image
              source={require('../asset/profile.png')}
              style={styles.profileImage}
            />
          </TouchableOpacity>


        </View>

        {/* HERO */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Book Your Next Escapes In Minutes</Text>

          {/* Booking Card (floating) */}
          <View style={styles.bookingCard}>
            {/* Booking tabs */}
            <View style={styles.bookingTabsRow}>
              {bookingTabs.map((t) => {
                const active = selectedTab === t.key;
                return (
                  <TouchableOpacity
                    key={t.key}
                    style={[styles.bookingTab, active && styles.bookingTabActive]}
                    onPress={() => setSelectedTab(t.key)}
                  >
                    <Icon
                      name={t.icon}
                      size={18}
                      color={active ? COLORS.coral : COLORS.muted}
                    />
                    <Text style={[styles.bookingTabText, active && { color: COLORS.coral }]}>
                      {t.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Trip type */}
            <View style={styles.tripTypeRow}>
              <TouchableOpacity
                style={[styles.radio, tripType === 'round' && styles.radioActive]}
                onPress={() => setTripType('round')}
              >
                <Text style={tripType === 'round' ? styles.radioTextActive : styles.radioText}>
                  Round Trip
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.radio, tripType === 'one' && styles.radioActive]}
                onPress={() => setTripType('one')}
              >
                <Text style={tripType === 'one' ? styles.radioTextActive : styles.radioText}>
                  One Way
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.radio, tripType === 'multi' && styles.radioActive]}
                onPress={() => setTripType('multi')}
              >
                <Text style={tripType === 'multi' ? styles.radioTextActive : styles.radioText}>
                  Multi City
                </Text>
              </TouchableOpacity>
            </View>

            {/* Inputs: From / To */}
            <View style={styles.row}>
              <View style={styles.inputWrap}>
                <Text style={styles.inputLabel}>Depart From</Text>
                <View style={styles.inputRow}>
                  <Icon name="location-outline" size={18} color={COLORS.muted} />
                  <TextInput
                    value={from}
                    onChangeText={setFrom}
                    style={styles.input}
                  />
                </View>
              </View>

              <View style={styles.inputWrap}>
                <Text style={styles.inputLabel}>Going To</Text>
                <View style={styles.inputRow}>
                  <Icon name="location-outline" size={18} color={COLORS.muted} />
                  <TextInput
                    value={to}
                    onChangeText={setTo}
                    style={styles.input}
                  />
                </View>
              </View>
            </View>

            {/* Dates & travellers */}
            <View style={styles.row}>
              <View style={[styles.inputWrap, { flex: 1.1 }]}>
                <Text style={styles.inputLabel}>Depart</Text>
                <TouchableOpacity style={styles.selectBox}>
                  <Icon name="calendar-outline" size={18} color={COLORS.muted} />
                  <Text style={styles.selectText}>{departDate}</Text>
                </TouchableOpacity>
              </View>

              {tripType !== 'one' && (
                <View style={[styles.inputWrap, { flex: 1.1 }]}>
                  <Text style={styles.inputLabel}>Return</Text>
                  <TouchableOpacity style={styles.selectBox}>
                    <Icon name="calendar-outline" size={18} color={COLORS.muted} />
                    <Text style={styles.selectText}>{returnDate}</Text>
                  </TouchableOpacity>
                </View>
              )}

              <View style={[styles.inputWrap, { flex: 0.9 }]}>
                <Text style={styles.inputLabel}>Traveller</Text>
                <View style={styles.travellerRow}>
                  <View style={styles.travellerCount}>
                    <Text style={styles.countLabel}>Adults</Text>
                    <View style={styles.countControls}>
                      <TouchableOpacity onPress={() => dec(setAdults, 1)} style={styles.countBtn}>
                        <Icon name="remove" size={14} color={COLORS.muted} />
                      </TouchableOpacity>
                      <Text style={styles.countValue}>{adults}</Text>
                      <TouchableOpacity onPress={() => inc(setAdults, 1)} style={styles.countBtn}>
                        <Icon name="add" size={14} color={COLORS.muted} />
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View style={styles.travellerCount}>
                    <Text style={styles.countLabel}>Child</Text>
                    <View style={styles.countControls}>
                      <TouchableOpacity onPress={() => dec(setChildren, 1)} style={styles.countBtn}>
                        <Icon name="remove" size={14} color={COLORS.muted} />
                      </TouchableOpacity>
                      <Text style={styles.countValue}>{children}</Text>
                      <TouchableOpacity onPress={() => inc(setChildren, 1)} style={styles.countBtn}>
                        <Icon name="add" size={14} color={COLORS.muted} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            {/* Class & Search */}
            <View style={styles.row}>
              <View style={[styles.inputWrap, { flex: 1 }]}>
                <Text style={styles.inputLabel}>Class</Text>
                <TouchableOpacity style={styles.selectBox}>
                  <Icon name="options-outline" size={18} color={COLORS.muted} />
                  <Text style={styles.selectText}>{travelClass}</Text>
                </TouchableOpacity>
              </View>

              <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                <TouchableOpacity style={styles.searchBtn}>
                  <Icon name="search" size={18} color="#fff" />
                  <Text style={styles.searchBtnText}>Search</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Ask AI section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ask AI Launcherr.</Text>
          <View style={styles.aiCard}>
            <View style={styles.aiInputRow}>
              <Icon name="sparkles-outline" size={18} color={COLORS.muted} />
              <TextInput placeholder="Ask AI anything..." style={styles.aiInput} />
              <TouchableOpacity style={styles.microBtn}>
                <Icon name="mic-outline" size={18} color={COLORS.navy} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={aiChips}
              horizontal
              keyExtractor={(item) => item}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.chip}>
                  <Text style={styles.chipText}>{item}</Text>
                </TouchableOpacity>
              )}
              style={{ marginTop: 10 }}
            />
          </View>
        </View>

        {/* Offers / Deals */}
        <View style={styles.section}>
          <SectionHeader title="Our Exclusive Offers & Deals" />
          <FlatList
            data={sampleDeals}
            keyExtractor={(i) => i.id.toString()}
            renderItem={renderDeal}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 6 }}
          />
        </View>

        {/* Top Destinations */}
        <View style={styles.section}>
          <SectionHeader title="Discover Top Travel Destinations" />
          <FlatList
            data={destinations}
            keyExtractor={(i) => i.id.toString()}
            renderItem={renderDestination}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 6 }}
          />
        </View>

        {/* Featured Travel Gigs */}
        <View style={styles.section}>
          <SectionHeader title="Featured Travel Gigs" />
          <FlatList
            data={gigs}
            keyExtractor={(i) => i.id.toString()}
            renderItem={renderGig}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 6 }}
          />
        </View>

        {/* Testimonials */}
        <View style={[styles.section, { paddingBottom: 20 }]}>
          <SectionHeader title="Customer Success Stories" />
          <FlatList
            data={testimonials}
            horizontal
            keyExtractor={(t) => t.id.toString()}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.testimonialCard}>
                <Image source={{ uri: item.avatar }} style={styles.testAvatar} />
                <Text style={styles.testText}>"{item.text}"</Text>
                <Text style={styles.testAuthor}>{item.name}</Text>
              </View>
            )}
            contentContainerStyle={{ paddingHorizontal: 6 }}
          />
        </View>

        {/* Blog posts */}
        <View style={styles.section}>
          <SectionHeader title="Latest Blog Posts" />
          {blogs.map((b) => (
            <View key={b.id} style={styles.blogCard}>
              <Image source={b.image} style={styles.blogImage} />
              <View style={{ padding: 10 }}>
                <Text style={styles.blogTitle}>{b.title}</Text>
                <Text style={styles.blogExcerpt}>{b.excerpt}</Text>
                <TouchableOpacity>
                  <Text style={{ color: COLORS.coral, marginTop: 8 }}>Read more</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Why Launcher */}
        <View style={[styles.section, { alignItems: 'center' }]}>
          <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Why Launcherr?</Text>
          <View style={styles.whyCard}>
            <Image
              source={require('../asset/yullakanda.jpg')}
              style={styles.whyImage}
            />
            <Text style={styles.whyText}>
              Smart search, curated deals and simple booking flow built for modern travellers.
            </Text>
            <View style={styles.statsRow}>
              <Stat label="1000+" desc="Happy Customers" />
              <Stat label="300+" desc="Destinations" />
              <Stat label="20+" desc="Years of Experience" />
            </View>
            <TouchableOpacity style={[styles.smallBtn, { marginTop: 12 }]}>
              <Text style={styles.smallBtnText}>Learn More</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>launcherr</Text>
          <Text style={{ color: COLORS.white, marginTop: 12, marginBottom: 6 }}>
            Subscribe to stay up to date on features and offers
          </Text>
          <View style={styles.footerSubscribeRow}>
            <TextInput placeholder="Enter your email" placeholderTextColor="#888" style={styles.footerInput} />
            <TouchableOpacity style={styles.footerSubscribeBtn}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>Subscribe</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.footerLinksRow}>
            <View style={styles.footerCol}>
              <Text style={styles.footerLink}>About</Text>
              <Text style={styles.footerLink}>Careers</Text>
              <Text style={styles.footerLink}>Blog</Text>
            </View>
            <View style={styles.footerCol}>
              <Text style={styles.footerLink}>Contact</Text>
              <Text style={styles.footerLink}>Support</Text>
              <Text style={styles.footerLink}>Privacy</Text>
            </View>
          </View>
          <Text style={{ color: '#c1d6f0', marginTop: 12 }}>© 2025 Launcherr. All rights reserved.</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- Small helpers ---------- */

function SectionHeader({ title }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <TouchableOpacity>
        <Text style={{ color: COLORS.coral }}>View All</Text>
      </TouchableOpacity>
    </View>
  );
}

function Stat({ label, desc }) {
  return (
    <View style={{ alignItems: 'center', flex: 1 }}>
      <Text style={{ fontSize: 20, fontWeight: '700', color: COLORS.coral }}>{label}</Text>
      <Text style={{ color: COLORS.muted, textAlign: 'center' }}>{desc}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: COLORS.lightGray },

  navbar: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
  },
  iconBtn: { padding: 6 },
  brand: { fontSize: 20, fontWeight: '800' },
  profileCircle: {
    backgroundColor: COLORS.navy,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  hero: {
    backgroundColor: COLORS.navy,
    paddingTop: 30,
    paddingBottom: 40,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },

      profileCircle: {
      width: 40,
      height: 40,
      borderRadius: 10,
      overflow: 'hidden', 
      backgroundColor: '#ffffff', 
      justifyContent: 'center',
      alignItems: 'center',
    },
    profileImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },


  bookingCard: {
    width: width - 32,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    marginTop: 8,
  },
  bookingTabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  bookingTab: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 6,
    flex: 1,
    borderRadius: 8,
  },
  bookingTabActive: {
    backgroundColor: COLORS.cyan,
  },
  bookingTabText: { fontSize: 12, marginTop: 4, color: COLORS.muted },

  tripTypeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  radio: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F0F3F6',
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  radioActive: {
    backgroundColor: '#fff3f1',
    borderColor: COLORS.coral,
  },
  radioText: { fontSize: 13, color: COLORS.muted },
  radioTextActive: { fontSize: 13, color: COLORS.coral, fontWeight: '700' },

  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  inputWrap: { flex: 1, paddingHorizontal: 4 },
  inputLabel: { fontSize: 11, color: COLORS.muted, marginBottom: 6 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },

  selectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 8,
  },
  selectText: { marginLeft: 8, color: COLORS.muted },

  travellerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',flexWrap: 'wrap' },
  travellerCount: { alignItems: 'center', marginHorizontal: 4 ,flexShrink: 1},
  countLabel: { fontSize: 11, color: COLORS.muted },
  countControls: { flexDirection: 'row', alignItems: 'center', marginTop: 6, backgroundColor: '#fff', padding: 6, borderRadius: 22 },
  countBtn: { paddingHorizontal: 8 },
  countValue: { minWidth: 16, textAlign: 'center', fontWeight: '700' },

  searchBtn: {
    backgroundColor: COLORS.coral,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchBtnText: { color: '#fff', marginLeft: 8, fontWeight: '700' },

  section: { padding: 16, paddingTop: 18, backgroundColor: COLORS.lightGray },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.navy },

  aiCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  aiInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    padding: 10,
    borderRadius: 8,
  },
  aiInput: { flex: 1, paddingLeft: 8 },
  microBtn: {
    backgroundColor: COLORS.cyan,
    padding: 8,
    borderRadius: 20,
    marginLeft: 8,
  },
  chip: {
    backgroundColor: '#F5F9FB',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#eef6ff',
  },
  chipText: { color: COLORS.navy },

  dealCard: {
    width: width * 0.7,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginRight: 12,
    overflow: 'hidden',
    elevation: 2,
  },
  dealImage: { width: '100%', height: 120 },
  dealTitle: { fontWeight: '700', marginBottom: 4 },
  dealSubtitle: { color: COLORS.muted, marginBottom: 8 },
  smallBtn: {
    backgroundColor: COLORS.navy,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  smallBtnText: { color: '#fff', fontWeight: '700' },

  destCard: {
    width: 180,
    marginRight: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  destImage: { width: '100%', height: 110 },
  destName: { padding: 8, fontWeight: '700', color: COLORS.navy },

  gigCard: {
    width: 200,
    marginRight: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  gigImage: { width: '100%', height: 110 },
  gigTitle: { fontWeight: '700' },
  gigPrice: { color: COLORS.coral, marginVertical: 6 },

  testimonialCard: {
    width: 280,
    padding: 16,
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  testAvatar: { width: 48, height: 48, borderRadius: 24, marginBottom: 8 },
  testText: { color: COLORS.muted, fontStyle: 'italic' },
  testAuthor: { fontWeight: '700', marginTop: 8 },

  blogCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  blogImage: { width: '100%', height: 160 },
  blogTitle: { fontWeight: '700', marginTop: 6 },
  blogExcerpt: { color: COLORS.muted, marginTop: 4 },

  whyCard: {
    width: width - 48,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
  },
  whyImage: { width: '100%', height: 160, borderRadius: 8 },
  whyText: { marginTop: 10, color: COLORS.muted },
  statsRow: { flexDirection: 'row', marginTop: 12 },

  footer: {
    backgroundColor: COLORS.navy,
    padding: 20,
    marginTop: 10,
  },
  footerBrand: { color: '#fff', fontSize: 20, fontWeight: '800' },
  footerSubscribeRow: { flexDirection: 'row', marginTop: 10, alignItems: 'center' },
  footerInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  footerSubscribeBtn: { backgroundColor: COLORS.coral, padding: 12, borderRadius: 8 },

  footerLinksRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  footerCol: {},
  footerLink: { color: '#cfe6ff', marginBottom: 6 },
});
