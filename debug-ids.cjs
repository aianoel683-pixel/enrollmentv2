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

async function debugStudentIds() {
  try {
    console.log('=== DEBUGGING STUDENT IDS AND ACCOUNTING DISPLAY ===\n');
    
    // Get enrollments
    const enrollmentsRef = ref(database, 'enrollments');
    const enrollmentsSnapshot = await get(enrollmentsRef);
    const enrollments = enrollmentsSnapshot.val() || {};
    
    console.log(`Total enrollments found: ${Object.keys(enrollments).length}`);
    
    // Check each enrollment's status and details
    const approvedStudents = [];
    const allStudents = [];
    
    for (const [enrollmentId, enrollment] of Object.entries(enrollments)) {
      const status = enrollment.status?.toLowerCase() || '';
      const studentInfo = {
        id: enrollmentId,
        name: `${enrollment.firstName || ''} ${enrollment.lastName || ''}`.trim(),
        status: enrollment.status,
        accountingStatus: enrollment.accountingStatus,
        hasStudentFees: false
      };
      
      allStudents.push(studentInfo);
      
      // Check if this matches the accounting dashboard filter
      const isApproved = status.includes('approved') && 
                        (status === 'approved' || 
                         status === 'department_approved' || 
                         status === 'registrar_approved' ||
                         status.includes('approved'));
      
      if (isApproved) {
        approvedStudents.push(studentInfo);
      }
    }
    
    console.log(`\nStudents that should appear in accounting dashboard: ${approvedStudents.length}`);
    
    if (approvedStudents.length > 0) {
      console.log('\n=== APPROVED STUDENTS FOR ACCOUNTING ===');
      approvedStudents.forEach((student, index) => {
        console.log(`${index + 1}. ${student.name} (ID: ${student.id})`);
        console.log(`   Status: ${student.status}`);
        console.log(`   Accounting Status: ${student.accountingStatus || 'Not set'}`);
      });
    }
    
    // Check student fees for approved students
    console.log('\n=== CHECKING STUDENT FEES ===');
    for (const student of approvedStudents) {
      const feesRef = ref(database, `studentFees/${student.id}`);
      const feesSnapshot = await get(feesRef);
      const fees = feesSnapshot.val();
      
      if (fees) {
        student.hasStudentFees = true;
        console.log(`✓ Student ${student.name} has fees:`, Object.keys(fees).length, 'fee(s)');
        Object.entries(fees).forEach(([feeId, fee]) => {
          console.log(`  - ${fee.description || 'Unknown'}: ₱${fee.amount || 0} (${fee.status || 'unknown'})`);
        });
      } else {
        console.log(`✗ Student ${student.name} has NO fees`);
      }
    }
    
    // Summary
    console.log('\n=== SUMMARY ===');
    console.log(`Total enrollments: ${allStudents.length}`);
    console.log(`Approved for accounting: ${approvedStudents.length}`);
    console.log(`With student fees: ${approvedStudents.filter(s => s.hasStudentFees).length}`);
    console.log(`Without student fees: ${approvedStudents.filter(s => !s.hasStudentFees).length}`);
    
    if (approvedStudents.length === 0) {
      console.log('\n❌ ISSUE FOUND: No students match the accounting dashboard filter!');
      console.log('\nAll student statuses:');
      allStudents.forEach(student => {
        console.log(`- ${student.name}: "${student.status}"`);
      });
    } else if (approvedStudents.filter(s => !s.hasStudentFees).length > 0) {
      console.log('\n⚠️  POTENTIAL ISSUE: Some approved students have no fees!');
    } else {
      console.log('\n✅ All approved students have fees. Check frontend filtering logic.');
    }
    
  } catch (error) {
    console.error('Error:', error);
  }
}

debugStudentIds();