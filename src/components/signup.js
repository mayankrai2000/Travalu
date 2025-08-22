import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar
} from 'react-native';
import { useNavigation } from '@react-navigation/native';


export default function SignUp({ navigation }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <Image source={require('../asset/Logo.png')} style={styles.logo} />

      <Text style={styles.title}>Create your account</Text>
      <Text style={styles.subtitle}>
        Sign up to start planning your next adventure and receive exclusive travel offers.
      </Text>

      <View style={styles.row}>
        <View style={{ flex: 1, marginRight: 5 }}>
          <Text style={styles.label}>First Name</Text>
          <TextInput style={styles.input} placeholder="First name" value={firstName} onChangeText={setFirstName} />
        </View>
        <View style={{ flex: 1, marginLeft: 5 }}>
          <Text style={styles.label}>Last Name</Text>
          <TextInput style={styles.input} placeholder="Last name" value={lastName} onChangeText={setLastName} />
        </View>
      </View>

      <Text style={styles.label}>Email Address</Text>
      <TextInput style={styles.input} placeholder="email@example.com" value={email} onChangeText={setEmail} />

      <Text style={styles.label}>Phone</Text>
      <TextInput style={styles.input} placeholder="9876543212" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />

      <Text style={styles.label}>Password</Text>
      <TextInput style={styles.input} placeholder="Create a strong password" secureTextEntry value={password} onChangeText={setPassword} />

      <Text style={styles.passwordHint}>Password must be at least 8 characters long</Text>

      <TouchableOpacity style={styles.signUpButton}>
        <Text style={styles.signUpText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.bottomText}>
        Already have an account?{' '}
        <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
          Sign In
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  logo: { width: 180, height: 80, resizeMode: 'contain', alignSelf: 'center', marginTop: 40 },
  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  subtitle: { fontSize: 14, color: '#555', textAlign: 'center', marginVertical: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontSize: 14, fontWeight: 'bold', marginTop: 15 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 6, padding: 10, marginTop: 5 },
  passwordHint: { fontSize: 12, color: '#888', marginTop: 5 },
  signUpButton: { backgroundColor: '#FF6B3D', padding: 15, borderRadius: 6, marginTop: 20 },
  signUpText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  bottomText: { textAlign: 'center', marginTop: 20 },
  link: { color: 'red' }
});
