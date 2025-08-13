// Standalone script to create demo accounts
// Run with: node create-demo-accounts.js

import { initializeApp } from 'firebase/app';
import { getDatabase, ref, push, set, get } from 'firebase/database';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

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
const auth = getAuth(app);
const database = getDatabase(app);

const demoAccounts = {
  principal: {
    email: "principal@school.edu",
    password: "principal2024",
    firstName: "Maria",
    lastName: "Rodriguez",
    fullName: "Maria Rodriguez",
    role: "principal",
    department: "Administration",
    phone: "+1-555-0101",
    address: "123 School Admin Blvd, Education City, EC 12345",
    employeeId: "PRIN-001",
    isActive: true,
    hireDate: "2020-01-15",
    qualifications: ["PhD in Educational Leadership", "Masters in School Administration"],
    bio: "Experienced educational leader with over 15 years in school administration and curriculum development."
  },
  
  accounting: {
    email: "accounting@school.edu", 
    password: "accounting2024",
    firstName: "Robert",
    lastName: "Chen",
    fullName: "Robert Chen",
    role: "accounting",
    department: "Finance",
    phone: "+1-555-0102",
    address: "456 Finance Street, Money District, MD 67890",
    employeeId: "ACC-001",
    isActive: true,
    hireDate: "2021-03-10",
    qualifications: ["CPA Certified", "Masters in Accounting", "QuickBooks Expert"],
    bio: "Certified Public Accountant specializing in educational institution financial management."
  },
  
  student: {
    email: "student@school.edu",
    password: "student2024",
    firstName: "Sarah",
    lastName: "Johnson",
    fullName: "Sarah Johnson",
    role: "student",
    studentId: "STU-2024001",
    program: "Bachelor of Science in Computer Science",
    yearLevel: "2nd Year",
    semester: "1st Semester",
    academicYear: "2024-2025",
    phone: "+1-555-0103",
    address: "789 Student Lane, Campus Town, CT 13579",
    birthDate: "2004-05-15",
    parentName: "Michael Johnson",
    parentEmail: "michael.johnson@email.com",
    parentPhone: "+1-555-0104",
    emergencyContact: "Michael Johnson",
    emergencyPhone: "+1-555-0104",
    isActive: true,
    enrollmentDate: "2023-08-15",
    departmentStatus: "approved",
    registrarStatus: "approved", 
    accountingStatus: "pending",
    tuitionFee: 45000,
    paymentMode: "Installment",
    gpa: 3.85,
    units: 21
  },
  
  registrar: {
    email: "registrar@school.edu",
    password: "registrar2024", 
    firstName: "Linda",
    lastName: "Martinez",
    fullName: "Linda Martinez",
    role: "registrar",
    department: "Academic Records",
    phone: "+1-555-0105",
    address: "321 Records Avenue, Archive City, AC 24680",
    employeeId: "REG-001",
    isActive: true,
    hireDate: "2019-07-20",
    qualifications: ["Masters in Educational Administration", "Records Management Certification"],
    bio: "Academic records specialist with expertise in student information systems and transcript management."
  }
};

const demoData = {
  subjects: [
    {
      id: "CS101",
      name: "Introduction to Programming",
      code: "CS 101",
      units: 3,
      instructor: "Dr. Smith",
      schedule: "MWF 9:00-10:00 AM",
      room: "CS Lab 1",
      description: "Fundamentals of programming using Python"
    },
    {
      id: "MATH201", 
      name: "Calculus II",
      code: "MATH 201",
      units: 4,
      instructor: "Prof. Davis",
      schedule: "TTh 10:30-12:00 PM",
      room: "Math Building 205",
      description: "Advanced calculus concepts and applications"
    },
    {
      id: "ENG102",
      name: "Technical Writing",
      code: "ENG 102", 
      units: 3,
      instructor: "Ms. Wilson",
      schedule: "MWF 2:00-3:00 PM",
      room: "Liberal Arts 301",
      description: "Professional and technical communication skills"
    },
    {
      id: "PHYS201",
      name: "Physics for Engineers",
      code: "PHYS 201",
      units: 4,
      instructor: "Dr. Brown",
      schedule: "TTh 8:00-9:30 AM",
      room: "Physics Lab 2",
      description: "Mechanics, thermodynamics, and electromagnetism"
    }
  ],

  studentFees: [
    {
      id: "fee-tuition-2024",
      studentId: "STU-2024001",
      feeType: "Tuition Fee",
      amount: 45000,
      dueDate: "2024-08-30",
      status: "pending",
      semester: "1st Semester",
      academicYear: "2024-2025"
    },
    {
      id: "fee-lab-2024",
      studentId: "STU-2024001", 
      feeType: "Laboratory Fee",
      amount: 5000,
      dueDate: "2024-08-30",
      status: "paid",
      semester: "1st Semester",
      academicYear: "2024-2025",
      paidDate: "2024-08-10"
    }
  ],

  announcements: [
    {
      title: "Welcome to Academic Year 2024-2025",
      content: "We welcome all students to the new academic year. Please check your enrollment status and complete any pending requirements.",
      targetAudience: "students",
      priority: "high",
      authorRole: "principal",
      authorName: "Maria Rodriguez",
      createdAt: new Date().toISOString(),
      isActive: true
    },
    {
      title: "Tuition Fee Payment Reminder",
      content: "Reminder: Tuition fees for the 1st semester are due on August 30, 2024. Please settle your accounts to avoid late fees.",
      targetAudience: "students", 
      priority: "medium",
      authorRole: "accounting",
      authorName: "Robert Chen",
      createdAt: new Date().toISOString(),
      isActive: true
    }
  ],

  grades: [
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
  ]
};

async function createUserAdmin(userData) {
  try {
    console.log(`Creating ${userData.role} account: ${userData.email}`);
    
    // Create Firebase Authentication account
    const userCredential = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
    const firebaseUser = userCredential.user;
    
    // Add Firebase UID to user data
    userData.id = firebaseUser.uid;
    userData.createdAt = new Date().toISOString();
    userData.updatedAt = new Date().toISOString();
    
    // Save user data to database
    const userRef = ref(database, `users/${firebaseUser.uid}`);
    await set(userRef, userData);
    
    console.log(`✓ ${userData.role} account created successfully`);
    return userData;
  } catch (error) {
    console.error(`Error creating ${userData.role} account:`, error.message);
    throw error;
  }
}

async function submitEnrollment(studentData) {
  try {
    console.log(`Creating student enrollment: ${studentData.email}`);
    
    // Create Firebase Authentication account for student
    const userCredential = await createUserWithEmailAndPassword(auth, studentData.email, studentData.password);
    const firebaseUser = userCredential.user;
    
    // Add Firebase UID to student data
    studentData.id = firebaseUser.uid;
    studentData.createdAt = new Date().toISOString();
    studentData.updatedAt = new Date().toISOString();
    
    // Save to enrollments
    const enrollmentsRef = ref(database, 'enrollments');
    const newEnrollmentRef = push(enrollmentsRef);
    await set(newEnrollmentRef, {
      ...studentData,
      enrollmentId: newEnrollmentRef.key
    });
    
    // Save to users
    const userRef = ref(database, `users/${firebaseUser.uid}`);
    await set(userRef, studentData);
    
    console.log(`✓ Student enrollment created successfully`);
    return studentData;
  } catch (error) {
    console.error(`Error creating student enrollment:`, error.message);
    throw error;
  }
}

async function createSubject(subjectData) {
  const subjectsRef = ref(database, 'subjects');
  const newSubjectRef = push(subjectsRef);
  const subjectWithId = {
    ...subjectData,
    id: newSubjectRef.key,
    createdAt: new Date().toISOString()
  };
  await set(newSubjectRef, subjectWithId);
  return subjectWithId;
}

async function createStudentFee(feeData) {
  const feesRef = ref(database, `studentFees/${feeData.studentId}`);
  const newFeeRef = push(feesRef);
  const feeWithId = {
    ...feeData,
    id: newFeeRef.key,
    createdAt: new Date().toISOString()
  };
  await set(newFeeRef, feeWithId);
  return feeWithId;
}

async function createAnnouncement(announcementData) {
  const announcementsRef = ref(database, 'announcements');
  const newAnnouncementRef = push(announcementsRef);
  
  const announcementWithId = {
    ...announcementData,
    id: newAnnouncementRef.key,
    readBy: []
  };
  
  await set(newAnnouncementRef, announcementWithId);
  return announcementWithId;
}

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

async function createDemoAccounts() {
  console.log("🚀 Creating demo accounts and sample data...\n");
  
  try {
    // Create user accounts
    for (const [role, userData] of Object.entries(demoAccounts)) {
      if (role === 'student') {
        await submitEnrollment(userData);
      } else {
        await createUserAdmin(userData);
      }
    }

    console.log("\n📚 Creating sample subjects...");
    for (const subject of demoData.subjects) {
      await createSubject(subject);
      console.log(`✓ Subject created: ${subject.name}`);
    }

    console.log("\n💰 Creating sample student fees...");
    for (const fee of demoData.studentFees) {
      await createStudentFee(fee);
      console.log(`✓ Fee created: ${fee.feeType} - ₱${fee.amount}`);
    }

    console.log("\n📢 Creating sample announcements...");
    for (const announcement of demoData.announcements) {
      await createAnnouncement(announcement);
      console.log(`✓ Announcement created: ${announcement.title}`);
    }

    console.log("\n📊 Creating sample grades...");
    for (const grade of demoData.grades) {
      await createQuarterlyGrade(grade);
      console.log(`✓ Grade created: ${grade.subjectName} - ${grade.grade}%`);
    }

    console.log("\n🎉 Demo accounts and data created successfully!\n");
    console.log("📋 DEMO ACCOUNT CREDENTIALS:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    
    Object.entries(demoAccounts).forEach(([role, account]) => {
      console.log(`\n${role.toUpperCase()}:`);
      console.log(`   Email: ${account.email}`);
      console.log(`   Password: ${account.password}`);
      console.log(`   Name: ${account.fullName}`);
      if (account.studentId) {
        console.log(`   Student ID: ${account.studentId}`);
      }
      if (account.employeeId) {
        console.log(`   Employee ID: ${account.employeeId}`);
      }
    });
    
    console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("\n🌐 Access the system at: http://localhost:5173/login");
    console.log("📱 Use any of the above credentials to log in and explore!");

  } catch (error) {
    console.error("\n❌ Error creating demo accounts:", error.message);
    process.exit(1);
  }
}

// Run the script
createDemoAccounts().then(() => {
  console.log("\n✅ Demo setup completed successfully!");
  process.exit(0);
}).catch((error) => {
  console.error("\n❌ Demo setup failed:", error);
  process.exit(1);
});
