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


export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <Image source={require('../asset/Logo.png')} style={styles.logo} />

      <Text style={styles.title}>Sign in to your account</Text>
      <Text style={styles.subtitle}>
        Sign In to start planning your next adventure and receive exclusive travel offers.
      </Text>

      <Text style={styles.label}>Email Address</Text>
      <TextInput
        style={styles.input}
        placeholder="email@example.com"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.signInButton}>
        <Text style={styles.signInText}>Sign in</Text>
      </TouchableOpacity>

      <Text style={styles.bottomText}>
        Don't have an account?{' '}
        <Text style={styles.link} onPress={() => navigation.navigate('SignUp')}>
          Sign Up
        </Text>
      </Text>

      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Text>Continue With Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Text>Continue With Facebook</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  logo: { width: 180, height: 80, resizeMode: 'contain', alignSelf: 'center', marginTop: 40 },
  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  subtitle: { fontSize: 14, color: '#555', textAlign: 'center', marginVertical: 10 },
  label: { fontSize: 14, fontWeight: 'bold', marginTop: 15 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 6, padding: 10, marginTop: 5 },
  signInButton: { backgroundColor: '#FF6B3D', padding: 15, borderRadius: 6, marginTop: 20 },
  signInText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  bottomText: { textAlign: 'center', marginTop: 20 },
  link: { color: 'red' },
  socialContainer: { marginTop: 20 },
  socialButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 6,
    marginTop: 10,
    alignItems: 'center'
  }
});
