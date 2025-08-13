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

async function checkGrades() {
  console.log('🔍 Checking Firebase for grades...');
  
  try {
    const gradesRef = ref(database, 'quarterlyGrades');
    const snapshot = await get(gradesRef);
    
    if (snapshot.exists()) {
      const allGrades = snapshot.val();
      console.log('📊 Total grades in database:', Object.keys(allGrades).length);
      
      // Check for current student
      const currentStudentId = 'STU--OXHISEFX8EfKmYwSlog';
      const studentGrades = Object.entries(allGrades)
        .filter(([_, grade]) => grade.studentId === currentStudentId)
        .map(([id, grade]) => ({ id, ...grade }));
      
      console.log(`\n🎓 Grades for student ${currentStudentId}:`);
      console.log('Found:', studentGrades.length, 'grade records');
      
      if (studentGrades.length > 0) {
        studentGrades.forEach((grade, index) => {
          console.log(`\n${index + 1}. ${grade.subjectName} (${grade.subjectCode || 'N/A'})`);
          console.log(`   Q1: ${grade.quarter1 || 'N/A'}% | Q2: ${grade.quarter2 || 'N/A'}% | Q3: ${grade.quarter3 || 'N/A'}% | Q4: ${grade.quarter4 || 'N/A'}%`);
          console.log(`   Teacher: ${grade.teacherName || 'N/A'}`);
          console.log(`   Created: ${grade.createdAt || 'N/A'}`);
        });
      } else {
        console.log('❌ No grades found for this student');
      }
      
      // Check all student IDs in database
      const allStudentIds = [...new Set(Object.values(allGrades).map(grade => grade.studentId))];
      console.log('\n👥 All student IDs in database:');
      allStudentIds.forEach(id => console.log(`   - ${id}`));
      
    } else {
      console.log('❌ No grades collection found in database');
    }
  } catch (error) {
    console.error('❌ Error checking grades:', error.message);
  }
}

checkGrades().then(() => {
  console.log('\n✅ Grade check completed');
  process.exit(0);
}).catch((error) => {
  console.error('❌ Grade check failed:', error);
  process.exit(1);
});