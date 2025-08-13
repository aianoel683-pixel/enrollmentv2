const { initializeApp } = require('firebase/app');
const { getDatabase, ref, get } = require('firebase/database');

const firebaseConfig = {
  apiKey: "AIzaSyBdCqKJYKKJYKKJYKKJYKKJYKKJYKKJYKKJ",
  authDomain: "enrollmaster-1.firebaseapp.com",
  databaseURL: "https://agcararao-default-rtdb.firebaseio.com",
  projectId: "enrollmaster-1",
  storageBucket: "enrollmaster-1.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefghijklmnop"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

async function checkSarahGrades() {
  try {
    const gradesRef = ref(database, 'grades');
    const snapshot = await get(gradesRef);
    const data = snapshot.val();
    
    if (data) {
      const allGrades = Object.entries(data).map(([id, grade]) => ({ id, ...grade }));
      
      console.log('=== CHECKING GRADES FOR STU-2024001 ===');
      const sarahGrades = allGrades.filter(grade => grade.studentId === 'STU-2024001');
      console.log(`Found ${sarahGrades.length} grades for STU-2024001:`);
      
      sarahGrades.forEach(grade => {
        console.log(`- Subject: ${grade.subjectName}, Quarter: ${grade.quarter}, Score: ${grade.score}`);
      });
      
      if (sarahGrades.length === 0) {
        console.log('\nNo grades found for STU-2024001. Checking all student IDs in grades:');
        const uniqueStudentIds = [...new Set(allGrades.map(g => g.studentId))];
        console.log('Student IDs with grades:', uniqueStudentIds);
      }
    } else {
      console.log('No grades data found in database');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

checkSarahGrades();