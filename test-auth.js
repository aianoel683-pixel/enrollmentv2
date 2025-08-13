// Test Firebase Authentication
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
  appId: "1:961152948054:web:6004307aa27e028ba0e8f7",
  measurementId: "G-19PZ97LJY4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

async function testStudentLogin() {
  try {
    console.log('Testing student login...');
    
    // Test with demo student credentials
    const email = 'student@school.edu';
    const password = 'student2024';
    
    console.log(`Attempting to sign in with: ${email}`);
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    console.log('✅ Authentication successful!');
    console.log('User UID:', user.uid);
    console.log('User Email:', user.email);
    
    // Try to get user data from database
    console.log('\nFetching user data from database...');
    const userRef = ref(database, `users/${user.uid}`);
    const snapshot = await get(userRef);
    
    if (snapshot.exists()) {
      console.log('✅ User data found in database:');
      console.log(JSON.stringify(snapshot.val(), null, 2));
    } else {
      console.log('❌ No user data found in database for UID:', user.uid);
      
      // Check if there are any users in the database
      const allUsersRef = ref(database, 'users');
      const allUsersSnapshot = await get(allUsersRef);
      
      if (allUsersSnapshot.exists()) {
        console.log('\nAll users in database:');
        const users = allUsersSnapshot.val();
        Object.keys(users).forEach(uid => {
          console.log(`- UID: ${uid}, Email: ${users[uid].email || 'N/A'}`);
        });
      } else {
        console.log('❌ No users found in database at all!');
      }
    }
    
  } catch (error) {
    console.error('❌ Authentication failed:');
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
  }
}

testStudentLogin().then(() => {
  console.log('\nTest completed.');
  process.exit(0);
}).catch((error) => {
  console.error('Test failed:', error);
  process.exit(1);
});