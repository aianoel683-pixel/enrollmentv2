// Script to fix the student portal password for student@school.edu
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, get, update } from 'firebase/database';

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
const database = getDatabase(app);

async function fixStudentPassword() {
  try {
    console.log('🔧 Fixing student portal password...');
    
    // Find the student user in the users collection
    const usersRef = ref(database, 'users');
    const usersSnapshot = await get(usersRef);
    
    if (usersSnapshot.exists()) {
      const users = usersSnapshot.val();
      
      // Find the student user
      let studentUserId = null;
      for (const [userId, user] of Object.entries(users)) {
        if (user.email === 'student@school.edu') {
          studentUserId = userId;
          break;
        }
      }
      
      if (studentUserId) {
        console.log('✅ Found student user with ID:', studentUserId);
        
        // Update the user record to include studentPortalPassword
        const userRef = ref(database, `users/${studentUserId}`);
        await update(userRef, {
          studentPortalPassword: 'student2024',
          studentPortalId: 'student001', // Add a student portal ID if missing
          updatedAt: new Date().toISOString()
        });
        
        console.log('✅ Updated student portal password successfully!');
        
        // Verify the update
        const updatedSnapshot = await get(userRef);
        if (updatedSnapshot.exists()) {
          const updatedUser = updatedSnapshot.val();
          console.log('✅ Verification - Updated user data:');
          console.log('Email:', updatedUser.email);
          console.log('Password:', updatedUser.password);
          console.log('Student Portal Password:', updatedUser.studentPortalPassword);
          console.log('Student Portal ID:', updatedUser.studentPortalId);
        }
      } else {
        console.log('❌ Student user not found!');
      }
    } else {
      console.log('❌ No users collection found!');
    }
    
  } catch (error) {
    console.error('💥 Error fixing password:', error);
  }
}

fixStudentPassword();