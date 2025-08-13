const { initializeApp } = require('firebase/app');
const { getDatabase, ref, get, push, set } = require('firebase/database');

const firebaseConfig = {
  apiKey: "AIzaSyCWFtvikI8929cMH-FVMH4Oabwzfn-bmP8",
  authDomain: "agcararao.firebaseapp.com",
  databaseURL: "https://agcararao-default-rtdb.firebaseio.com",
  projectId: "agcararao",
  storageBucket: "agcararao.firebasestorage.app",
  messagingSenderId: "961152948054",
  appId: "1:961152948054:web:6004307aa27e028ba0e8f7"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

async function checkEnrollments() {
  try {
    const snapshot = await get(ref(db, 'enrollments'));
    
    if (snapshot.exists()) {
      const data = snapshot.val();
      console.log('\n=== ENROLLMENT DATA ===');
      console.log(`Total enrollments: ${Object.keys(data).length}`);
      
      Object.keys(data).forEach(key => {
        const enrollment = data[key];
        console.log(`\nID: ${key}`);
        console.log(`Name: ${enrollment.firstName} ${enrollment.lastName}`);
        console.log(`Status: ${enrollment.status || 'undefined'}`);
        console.log(`Department Status: ${enrollment.departmentStatus || 'undefined'}`);
        console.log(`Registrar Status: ${enrollment.registrarStatus || 'undefined'}`);
        console.log(`Accounting Status: ${enrollment.accountingStatus || 'undefined'}`);
        console.log(`Created: ${enrollment.createdAt || 'undefined'}`);
      });
      
      // Check for approved students
      const approvedStudents = Object.values(data).filter(enrollment => {
        const status = enrollment.status?.toLowerCase() || '';
        return status.includes('approved') && 
               (status === 'approved' || 
                status === 'department_approved' || 
                status === 'registrar_approved' ||
                status.includes('approved'));
      });
      
      console.log(`\n=== APPROVED STUDENTS FOR ACCOUNTING ===`);
      console.log(`Count: ${approvedStudents.length}`);
      
      approvedStudents.forEach(student => {
        console.log(`- ${student.firstName} ${student.lastName} (Status: ${student.status})`);
      });
      
      // Check student fees data
      console.log(`\n=== CHECKING STUDENT FEES ===`);
      const feesSnapshot = await get(ref(db, 'studentFees'));
      
      if (feesSnapshot.exists()) {
        const feesData = feesSnapshot.val();
        console.log(`Student fees found for ${Object.keys(feesData).length} students`);
        
        Object.keys(feesData).forEach(studentId => {
          const studentFees = feesData[studentId];
          const feeCount = Object.keys(studentFees).length;
          console.log(`Student ID ${studentId}: ${feeCount} fees`);
          
          Object.values(studentFees).forEach(fee => {
            console.log(`  - ${fee.feeType}: $${fee.amount} (${fee.status})`);
          });
        });
      } else {
        console.log('No student fees data found in database');
        
        // Let's create some sample fees for the approved students
        console.log('\n=== CREATING SAMPLE FEES ===');
        for (const student of approvedStudents) {
          const feeData = {
            studentId: student.id,
            studentName: `${student.firstName} ${student.lastName}`,
            feeType: 'Tuition',
            amount: 5000,
            dueDate: new Date().toISOString().split('T')[0],
            status: 'pending',
            description: 'Semester tuition fee',
            id: `fee_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          
          const studentFeesRef = ref(db, `studentFees/${student.id}`);
          const newFeeRef = push(studentFeesRef);
          await set(newFeeRef, {
            ...feeData,
            id: newFeeRef.key
          });
          
          console.log(`Created tuition fee for ${student.firstName} ${student.lastName}`);
        }
      }
      
    } else {
      console.log('No enrollment data found');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

checkEnrollments();