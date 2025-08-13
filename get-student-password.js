// Script to get the actual password for student@school.edu
import { initializeApp } from 'firebase/app';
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
const database = getDatabase(app);

async function getStudentPassword() {
  try {
    console.log('🔍 Looking for student@school.edu password...');
    
    // Check users collection
    const usersRef = ref(database, 'users');
    const usersSnapshot = await get(usersRef);
    
    if (usersSnapshot.exists()) {
      const users = usersSnapshot.val();
      const studentUser = Object.values(users).find(u => u.email === 'student@school.edu');
      
      if (studentUser) {
        console.log('✅ Found student in users collection:');
        console.log('Email:', studentUser.email);
        console.log('Password:', studentUser.password || 'NOT SET');
        console.log('Student Portal Password:', studentUser.studentPortalPassword || 'NOT SET');
        console.log('Firebase UID:', studentUser.firebaseUid || 'NOT SET');
        console.log('Role:', studentUser.role);
        console.log('Active:', studentUser.isActive);
      }
    }
    
    // Check enrollments collection
    const enrollmentsRef = ref(database, 'enrollments');
    const enrollmentsSnapshot = await get(enrollmentsRef);
    
    if (enrollmentsSnapshot.exists()) {
      const enrollments = enrollmentsSnapshot.val();
      const studentEnrollment = Object.values(enrollments).find(e => e.email === 'student@school.edu');
      
      if (studentEnrollment) {
        console.log('\n✅ Found student in enrollments collection:');
        console.log('Email:', studentEnrollment.email);
        console.log('Student Portal Password:', studentEnrollment.studentPortalPassword || 'NOT SET');
        console.log('Student Portal ID:', studentEnrollment.studentPortalId || 'NOT SET');
        console.log('Status:', studentEnrollment.status);
      }
    }
    
  } catch (error) {
    console.error('💥 Error:', error);
  }
}

getStudentPassword();