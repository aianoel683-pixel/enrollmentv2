const { initializeApp } = require('firebase/app');
const { getDatabase, ref, get } = require('firebase/database');
const { getAuth, signInWithEmailAndPassword } = require('firebase/auth');

const firebaseConfig = {
  apiKey: "AIzaSyCWFtvikI8929cMH-FVMH4Oabwzfn-bmP8",
  authDomain: "agcararao.firebaseapp.com",
  databaseURL: "https://agcararao-default-rtdb.firebaseio.com",
  projectId: "agcararao",
  storageBucket: "agcararao.firebasestorage.app",
  messagingSenderId: "961152948054",
  appId: "1:961152948054:web:6004307aa27e028ba0e8f7"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

async function debugStudentLogin() {
  try {
    console.log('=== DEBUGGING SARAH JOHNSON LOGIN ===');
    
    // Check what's in the users collection
    console.log('\n1. Checking users collection...');
    const usersRef = ref(database, 'users');
    const usersSnapshot = await get(usersRef);
    
    if (usersSnapshot.exists()) {
      const users = usersSnapshot.val();
      console.log(`Found ${Object.keys(users).length} users`);
      
      const sarahUser = Object.values(users).find(u => u.email === 'student@school.edu');
      if (sarahUser) {
        console.log('Sarah Johnson in users collection:', {
          id: sarahUser.id,
          email: sarahUser.email,
          firstName: sarahUser.firstName,
          lastName: sarahUser.lastName,
          studentId: sarahUser.studentId,
          studentPortalId: sarahUser.studentPortalId,
          role: sarahUser.role,
          hasPassword: !!sarahUser.password,
          hasStudentPortalPassword: !!sarahUser.studentPortalPassword
        });
      } else {
        console.log('Sarah Johnson NOT found in users collection');
      }
    } else {
      console.log('No users collection found');
    }
    
    // Check what's in the enrollments collection
    console.log('\n2. Checking enrollments collection...');
    const enrollmentsRef = ref(database, 'enrollments');
    const enrollmentsSnapshot = await get(enrollmentsRef);
    
    if (enrollmentsSnapshot.exists()) {
      const enrollments = enrollmentsSnapshot.val();
      console.log(`Found ${Object.keys(enrollments).length} enrollments`);
      
      const sarahEnrollment = Object.values(enrollments).find(e => e.email === 'student@school.edu');
      if (sarahEnrollment) {
        console.log('Sarah Johnson in enrollments collection:', {
          id: sarahEnrollment.id,
          email: sarahEnrollment.email,
          firstName: sarahEnrollment.firstName,
          lastName: sarahEnrollment.lastName,
          studentId: sarahEnrollment.studentId,
          studentPortalId: sarahEnrollment.studentPortalId,
          hasStudentPortalPassword: !!sarahEnrollment.studentPortalPassword,
          status: sarahEnrollment.status
        });
      } else {
        console.log('Sarah Johnson NOT found in enrollments collection');
      }
    } else {
      console.log('No enrollments collection found');
    }
    
    console.log('\n=== DEBUG COMPLETE ===');
    
  } catch (error) {
    console.error('Debug error:', error);
  }
}

debugStudentLogin();