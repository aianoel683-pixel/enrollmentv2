import { initializeApp } from 'firebase/app';
import { getDatabase, ref, push, set } from 'firebase/database';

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

async function addGradesForCurrentStudent() {
  const studentId = 'aarg9482'; // Student ID from the screenshot
  
  const subjects = [
    {
      sectionId: 'MATH-101',
      sectionName: 'Mathematics',
      subjectName: 'Mathematics',
      teacherId: 'TCH-001',
      teacherName: 'Ms. Rodriguez',
      gradeLevel: 'Grade 1',
      quarter1: 85,
      quarter2: 88,
      quarter3: 92,
      quarter4: 90
    },
    {
      sectionId: 'ENG-101',
      sectionName: 'English',
      subjectName: 'English',
      teacherId: 'TCH-002',
      teacherName: 'Mr. Thompson',
      gradeLevel: 'Grade 1',
      quarter1: 90,
      quarter2: 87,
      quarter3: 89,
      quarter4: 91
    },
    {
      sectionId: 'SCI-101',
      sectionName: 'Science',
      subjectName: 'Science',
      teacherId: 'TCH-003',
      teacherName: 'Dr. Chen',
      gradeLevel: 'Grade 1',
      quarter1: 88,
      quarter2: 91,
      quarter3: 87,
      quarter4: 89
    },
    {
      sectionId: 'FIL-101',
      sectionName: 'Filipino',
      subjectName: 'Filipino',
      teacherId: 'TCH-004',
      teacherName: 'Gng. Santos',
      gradeLevel: 'Grade 1',
      quarter1: 92,
      quarter2: 89,
      quarter3: 91,
      quarter4: 93
    },
    {
      sectionId: 'AP-101',
      sectionName: 'Araling Panlipunan',
      subjectName: 'Araling Panlipunan',
      teacherId: 'TCH-005',
      teacherName: 'Mr. Garcia',
      gradeLevel: 'Grade 1',
      quarter1: 86,
      quarter2: 88,
      quarter3: 90,
      quarter4: 87
    }
  ];

  try {
    console.log(`Adding grades for student: ${studentId}`);
    
    for (const subject of subjects) {
      const gradeData = {
        studentId: studentId,
        sectionId: subject.sectionId,
        sectionName: subject.sectionName,
        subjectName: subject.subjectName,
        teacherId: subject.teacherId,
        teacherName: subject.teacherName,
        gradeLevel: subject.gradeLevel,
        quarter1: subject.quarter1,
        quarter2: subject.quarter2,
        quarter3: subject.quarter3,
        quarter4: subject.quarter4,
        dateRecorded: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        academicYear: '2024-2025',
        semester: '1st Semester'
      };

      const gradesRef = ref(database, 'quarterlyGrades');
      await push(gradesRef, gradeData);
      
      console.log(`✓ Added ${subject.subjectName} grades:`, {
        Q1: subject.quarter1,
        Q2: subject.quarter2,
        Q3: subject.quarter3,
        Q4: subject.quarter4,
        Teacher: subject.teacherName
      });
    }

    console.log('\n🎉 Successfully added all grades!');
    console.log(`📚 Total subjects: ${subjects.length}`);
    console.log(`👨‍🎓 Student ID: ${studentId}`);
    console.log('\n📋 To view grades:');
    console.log('1. Go to http://localhost:5003');
    console.log('2. Log in as student@school.edu');
    console.log('3. Navigate to "Grades & Progress"');
    console.log('\n✨ Grades should now display correctly!');
    
  } catch (error) {
    console.error('Error adding grades:', error);
  }

  process.exit(0);
}

addGradesForCurrentStudent();