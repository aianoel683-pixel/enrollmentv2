// Test the fixed student authentication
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

// Simulate the firebaseService.studentLogin function
async function testStudentLogin(email, password) {
  try {
    console.log('[AUTH] 🔐 Attempting student login for:', email);
    console.log('[AUTH] 🔐 Password provided:', password ? `${password.substring(0, 3)}***` : 'NO PASSWORD');
    
    // First try Firebase Authentication
    console.log('[AUTH] Attempting Firebase Authentication...');
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    
    console.log('[AUTH] ✅ Firebase Authentication successful:', firebaseUser.uid);
    
    // Now find the user data in Realtime Database using Firebase UID
    const usersRef = ref(database, 'users');
    const snapshot = await get(usersRef);
    
    if (snapshot.exists()) {
      const users = snapshot.val();
      const user = Object.values(users).find((u) => {
        return u.firebaseUid === firebaseUser.uid || u.email === email;
      });
      
      if (user && (user.role === 'student' || user.role === 'parent')) {
        console.log('[AUTH] ✅ User data found in Realtime Database:', user.id);
        
        return {
          success: true,
          isAuthenticated: true,
          user: {
            ...user,
            isAuthenticated: true
          }
        };
      } else {
        console.log('[AUTH] ❌ User not found or not a student/parent');
        return { success: false, error: 'User not found or invalid role' };
      }
    } else {
      console.log('[AUTH] ❌ No users collection found');
      return { success: false, error: 'No users found' };
    }
    
  } catch (error) {
    console.error('[AUTH] ❌ Authentication failed:', error.code, error.message);
    return { success: false, error: error.message };
  }
}

async function runTest() {
  console.log('🧪 Testing Fixed Student Authentication...');
  
  const result = await testStudentLogin('student@school.edu', 'student2024');
  
  if (result.success) {
    console.log('\n🎉 SUCCESS! Student authentication is working!');
    console.log('User details:', {
      id: result.user.id,
      email: result.user.email,
      firstName: result.user.firstName,
      lastName: result.user.lastName,
      role: result.user.role,
      studentPortalId: result.user.studentPortalId
    });
  } else {
    console.log('\n❌ FAILED! Authentication still not working:', result.error);
  }
}

runTest();