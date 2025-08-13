// Test script to verify student authentication
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { getDatabase, ref, get } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCWFtvikI8929cMH-FVMH4Oabwzfn-bmP8",
  authDomain: "agcararao.firebaseapp.com",
  databaseURL: "https://agcararao-default-rtdb.firebaseio.com",
  projectId: "agcararao",
  storageBucket: "agcararao.firebasestorage.app",
  messagingSenderId: "961152948054",
  appId: "1:961152948054:web:6004307aa27e028ba0e8f7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

async function testStudentAuth() {
  try {
    console.log('🔍 Testing Firebase Authentication...');
    
    // Test credentials
    const testCredentials = [
      { email: 'student@test.com', password: 'password123' },
      { email: 'student@school.edu', password: 'student2024' },
      { email: 'sarah.johnson@school.edu', password: 'sarah2024' }
    ];
    
    for (const cred of testCredentials) {
      console.log(`\n📧 Testing: ${cred.email}`);
      
      try {
        // Try Firebase Authentication
        const userCredential = await signInWithEmailAndPassword(auth, cred.email, cred.password);
        console.log('✅ Firebase Auth Success:', userCredential.user.uid);
        
        // Check if user exists in Realtime Database
        const usersRef = ref(database, 'users');
        const snapshot = await get(usersRef);
        
        if (snapshot.exists()) {
          const users = snapshot.val();
          const user = Object.values(users).find(u => 
            u.firebaseUid === userCredential.user.uid || u.email === cred.email
          );
          
          if (user) {
            console.log('✅ User found in database:', {
              id: user.id,
              email: user.email,
              role: user.role,
              firstName: user.firstName,
              lastName: user.lastName
            });
          } else {
            console.log('⚠️ User authenticated but not found in database');
          }
        } else {
          console.log('⚠️ No users collection found in database');
        }
        
      } catch (error) {
        console.log('❌ Authentication failed:', error.code, error.message);
      }
    }
    
    // Check what users exist in the database
    console.log('\n📊 Checking all users in database...');
    const usersRef = ref(database, 'users');
    const snapshot = await get(usersRef);
    
    if (snapshot.exists()) {
      const users = snapshot.val();
      console.log('👥 Found users:');
      Object.entries(users).forEach(([id, user]) => {
        console.log(`  - ${user.email} (${user.role}) - Firebase UID: ${user.firebaseUid || 'None'}`);
      });
    } else {
      console.log('❌ No users found in database');
    }
    
  } catch (error) {
    console.error('💥 Test failed:', error);
  }
}

testStudentAuth();