// Script to remove demo grades from Firebase
// Run with: node remove-demo-grades.js

import { initializeApp } from 'firebase/app';
import { getDatabase, ref, remove, get, child } from 'firebase/database';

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
const database = getDatabase(app);

async function removeDemoGrades() {
  try {
    console.log('Starting demo grades removal...');
    
    // Get all grades for the demo student
    const gradesRef = ref(database, 'grades');
    const snapshot = await get(gradesRef);
    
    if (snapshot.exists()) {
      const allGrades = snapshot.val();
      let removedCount = 0;
      
      // Find and remove grades for demo student STU-2024001
      for (const gradeId in allGrades) {
        const grade = allGrades[gradeId];
        if (grade.studentId === 'STU-2024001') {
          await remove(ref(database, `grades/${gradeId}`));
          console.log(`Removed grade: ${grade.subjectName} for ${grade.studentId}`);
          removedCount++;
        }
      }
      
      console.log(`\nDemo grades removal completed!`);
      console.log(`Total grades removed: ${removedCount}`);
      
      if (removedCount === 0) {
        console.log('No demo grades found to remove.');
      }
    } else {
      console.log('No grades found in database.');
    }
    
    // Also remove any demo student data if it exists
    const studentsRef = ref(database, 'students/STU-2024001');
    const studentSnapshot = await get(studentsRef);
    
    if (studentSnapshot.exists()) {
      await remove(studentsRef);
      console.log('Removed demo student data: STU-2024001');
    }
    
    console.log('\nDemo data cleanup completed successfully!');
    console.log('The system is now ready for real-time grade display from teachers.');
    
  } catch (error) {
    console.error('Error removing demo grades:', error);
  }
}

removeDemoGrades();