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

async function checkAllGradesDetailed() {
  console.log('🔍 Checking all grades in Firebase Realtime Database...');
  
  try {
    const gradesRef = ref(database, 'quarterlyGrades');
    const snapshot = await get(gradesRef);
    
    if (snapshot.exists()) {
      const allGrades = snapshot.val();
      console.log('📊 Total grades in database:', Object.keys(allGrades).length);
      console.log('\n📋 Detailed Grade Records:');
      console.log('=' .repeat(80));
      
      Object.entries(allGrades).forEach(([gradeId, grade], index) => {
        console.log(`\n${index + 1}. Grade ID: ${gradeId}`);
        console.log(`   Student ID: ${grade.studentId}`);
        console.log(`   Subject: ${grade.subjectName} (${grade.subjectCode || 'N/A'})`);
        console.log(`   Teacher: ${grade.teacherName}`);
        console.log(`   Quarters: Q1:${grade.quarter1}% | Q2:${grade.quarter2}% | Q3:${grade.quarter3}% | Q4:${grade.quarter4}%`);
        console.log(`   Academic Year: ${grade.academicYear}`);
        console.log(`   Semester: ${grade.semester || 'N/A'}`);
        console.log(`   Grade Type: ${grade.gradeType || 'N/A'}`);
        console.log(`   Status: ${grade.status || 'N/A'}`);
        console.log(`   Created: ${grade.createdAt}`);
        console.log(`   Updated: ${grade.updatedAt || 'N/A'}`);
        console.log('   ' + '-'.repeat(60));
      });
      
      // Group by student ID
      const studentGroups = {};
      Object.values(allGrades).forEach(grade => {
        if (!studentGroups[grade.studentId]) {
          studentGroups[grade.studentId] = [];
        }
        studentGroups[grade.studentId].push(grade);
      });
      
      console.log('\n👥 Grades by Student:');
      console.log('=' .repeat(50));
      Object.entries(studentGroups).forEach(([studentId, grades]) => {
        console.log(`\n🎓 Student: ${studentId}`);
        console.log(`   Total Subjects: ${grades.length}`);
        grades.forEach(grade => {
          console.log(`   - ${grade.subjectName}: Q1:${grade.quarter1}% Q2:${grade.quarter2}% Q3:${grade.quarter3}% Q4:${grade.quarter4}%`);
        });
      });
      
      // Check for teacher-assigned grades
      const teacherGrades = Object.values(allGrades).filter(grade => 
        grade.gradeType === 'teacher_assigned' || grade.status === 'final'
      );
      
      console.log('\n👨‍🏫 Teacher-Assigned Grades:');
      console.log('=' .repeat(40));
      if (teacherGrades.length > 0) {
        console.log(`Found ${teacherGrades.length} teacher-assigned grades:`);
        teacherGrades.forEach(grade => {
          console.log(`   ✅ ${grade.subjectName} (${grade.teacherName}) - Student: ${grade.studentId}`);
        });
      } else {
        console.log('❌ No teacher-assigned grades found');
      }
      
    } else {
      console.log('❌ No grades collection found in database');
    }
  } catch (error) {
    console.error('❌ Error checking grades:', error.message);
  }
}

checkAllGradesDetailed().then(() => {
  console.log('\n✅ Detailed grade check completed');
  process.exit(0);
}).catch((error) => {
  console.error('❌ Grade check failed:', error);
  process.exit(1);
});