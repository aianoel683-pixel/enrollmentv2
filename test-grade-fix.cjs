const { initializeApp } = require('firebase/app');
const { getDatabase, ref, set, push, get } = require('firebase/database');

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDiPAJvStHYOSQbmgOqCUgptJWA0THsOUQ",
  authDomain: "enrollmaster-v6.firebaseapp.com",
  databaseURL: "https://enrollmaster-v6-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "enrollmaster-v6",
  storageBucket: "enrollmaster-v6.appspot.com",
  messagingSenderId: "1051390481065",
  appId: "1:1051390481065:web:9e6f5f9c8f8c4d5a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

async function addTestGrade() {
  try {
    console.log('🔍 Adding test grade to verify fix...');
    
    // Get the student ID from the student portal screenshot
    const studentId = 'aarg9482';
    
    // Create a test grade
    const gradeData = {
      studentId: studentId,
      sectionId: 'SECTION A',
      sectionName: 'Mathematics',
      subjectName: 'Mathematics',
      teacherId: 'teacher123',
      teacherName: 'Ms. Johnson',
      gradeLevel: 'Grade 1',
      quarter1: 95,
      quarter2: 88,
      quarter3: 92,
      quarter4: 90,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      dateRecorded: new Date().toISOString(),
    };
    
    // Save to quarterlyGrades
    const quarterlyGradesRef = ref(database, 'quarterlyGrades');
    const newGradeRef = push(quarterlyGradesRef);
    const gradeWithId = {
      ...gradeData,
      id: newGradeRef.key
    };
    
    await set(newGradeRef, gradeWithId);
    console.log(`✅ Grade added to quarterlyGrades with ID: ${newGradeRef.key}`);
    
    // Also save to grades/{studentId}
    const studentGradeRef = ref(database, `grades/${studentId}`);
    await set(studentGradeRef, gradeWithId);
    console.log(`✅ Grade also saved to grades/${studentId}`);
    
    console.log('✅ Test grade added successfully');
    console.log('📊 Grade details:');
    console.log(JSON.stringify(gradeWithId, null, 2));
    
    // Now verify the grade can be retrieved
    console.log('🔍 Verifying grade can be retrieved...');
    const gradesRef = ref(database, 'quarterlyGrades');
    const snapshot = await get(gradesRef);
    
    if (snapshot.exists()) {
      const allGrades = snapshot.val();
      const studentGrades = Object.entries(allGrades)
        .filter(([_, gradeData]) => gradeData.studentId === studentId)
        .map(([id, gradeData]) => ({
          id,
          ...gradeData
        }));
      
      console.log(`✅ Found ${studentGrades.length} grades for student ${studentId}:`);
      console.log(JSON.stringify(studentGrades, null, 2));
    } else {
      console.log('❌ No grades found in database');
    }
    
  } catch (error) {
    console.error('❌ Error adding test grade:', error);
  }
}

addTestGrade();