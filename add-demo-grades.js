// Script to add demo grades to Firebase
// Run with: node add-demo-grades.js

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

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const demoGrades = [
  {
    studentId: "STU-2024001",
    subjectId: "CS101",
    subjectName: "Introduction to Programming",
    subjectCode: "CS 101",
    teacherName: "Dr. Smith",
    academicYear: "2024-2025",
    semester: "1st Semester",
    quarter1: 92,
    quarter2: 89,
    quarter3: 94,
    quarter4: 91,
    averageGrade: 91.5,
    finalGrade: 92,
    satisfactoryStatus: "satisfactory",
    remarks: "Excellent performance in programming assignments"
  },
  {
    studentId: "STU-2024001", 
    subjectId: "MATH201",
    subjectName: "Calculus II",
    subjectCode: "MATH 201",
    teacherName: "Prof. Davis",
    academicYear: "2024-2025",
    semester: "1st Semester",
    quarter1: 88,
    quarter2: 85,
    quarter3: 90,
    quarter4: 87,
    averageGrade: 87.5,
    finalGrade: 88,
    satisfactoryStatus: "satisfactory",
    remarks: "Good understanding of calculus concepts"
  },
  {
    studentId: "STU-2024001",
    subjectId: "ENG102",
    subjectName: "Technical Writing",
    subjectCode: "ENG 102",
    teacherName: "Ms. Wilson",
    academicYear: "2024-2025",
    semester: "1st Semester",
    quarter1: 95,
    quarter2: 93,
    quarter3: 96,
    quarter4: 94,
    averageGrade: 94.5,
    finalGrade: 95,
    satisfactoryStatus: "satisfactory",
    remarks: "Outstanding writing skills and creativity"
  },
  {
    studentId: "STU-2024001",
    subjectId: "PHYS201",
    subjectName: "Physics for Engineers",
    subjectCode: "PHYS 201",
    teacherName: "Dr. Brown",
    academicYear: "2024-2025",
    semester: "1st Semester",
    quarter1: 82,
    quarter2: 84,
    quarter3: 86,
    quarter4: 85,
    averageGrade: 84.25,
    finalGrade: 84,
    satisfactoryStatus: "satisfactory",
    remarks: "Steady improvement in physics concepts"
  }
];

async function createQuarterlyGrade(gradeData) {
  const gradesRef = ref(database, 'quarterlyGrades');
  const newGradeRef = push(gradesRef);
  
  const gradeWithId = {
    ...gradeData,
    id: newGradeRef.key,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  await set(newGradeRef, gradeWithId);
  return gradeWithId;
}

async function addDemoGrades() {
  console.log("🚀 Adding demo grades to Firebase...\n");
  
  try {
    console.log("📊 Creating sample grades...");
    for (const grade of demoGrades) {
      await createQuarterlyGrade(grade);
      console.log(`✓ Grade created: ${grade.subjectName} - Q1: ${grade.quarter1}%`);
    }

    console.log("\n🎉 Demo grades added successfully!\n");
    console.log("📋 GRADES ADDED FOR STUDENT: STU-2024001");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    
    demoGrades.forEach((grade) => {
      console.log(`\n${grade.subjectName} (${grade.subjectCode}):`);
      console.log(`   Q1: ${grade.quarter1}% | Q2: ${grade.quarter2}% | Q3: ${grade.quarter3}% | Q4: ${grade.quarter4}%`);
      console.log(`   Average: ${grade.averageGrade}% | Final: ${grade.finalGrade}%`);
      console.log(`   Teacher: ${grade.teacherName}`);
      console.log(`   Status: ${grade.satisfactoryStatus}`);
    });
    
    console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("\n🌐 Login as student@school.edu to view the grades!");

  } catch (error) {
    console.error("\n❌ Error adding demo grades:", error.message);
    process.exit(1);
  }
}

// Run the script
addDemoGrades().then(() => {
  console.log("\n✅ Demo grades setup completed successfully!");
  process.exit(0);
}).catch((error) => {
  console.error("\n❌ Demo grades setup failed:", error);
  process.exit(1);
});