const { initializeApp } = require('firebase/app');
const { getDatabase, ref, get } = require('firebase/database');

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

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

async function checkStudentIds() {
  console.log('🔍 Checking student IDs in enrollments...');
  
  try {
    const enrollmentsRef = ref(database, 'enrollments');
    const snapshot = await get(enrollmentsRef);
    
    if (snapshot.exists()) {
      const data = snapshot.val();
      const enrollments = Object.entries(data).map(([id, enrollment]) => ({ id, ...enrollment }));
      const approvedStudents = enrollments.filter(e => e.status === 'approved' || e.status === 'enrolled');
      
      console.log('📋 Approved students:');
      approvedStudents.forEach(student => {
        const finalStudentId = student.studentPortalId || student.studentId || `STU-${student.id}`;
        console.log(`- Name: ${student.firstName} ${student.lastName}`);
        console.log(`  Enrollment ID: ${student.id}`);
        console.log(`  StudentId field: ${student.studentId || 'undefined'}`);
        console.log(`  StudentPortalId field: ${student.studentPortalId || 'undefined'}`);
        console.log(`  Final Student ID: ${finalStudentId}`);
        console.log(`  Email: ${student.email}`);
        console.log('');
      });
      
      // Check which student ID should be used for grades
      console.log('🎯 Expected student for grades:');
      const targetStudent = approvedStudents.find(s => s.email === 'student@school.edu');
      if (targetStudent) {
        const expectedId = targetStudent.studentId || `STU-${targetStudent.id}`;
        console.log(`Expected ID: ${expectedId}`);
        console.log(`Grades in DB are for: STU--OXHISEFX8EfKmYwSlog`);
        console.log(`Match: ${expectedId === 'STU--OXHISEFX8EfKmYwSlog' ? 'YES' : 'NO'}`);
      }
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

checkStudentIds().then(() => process.exit(0)).catch(console.error);