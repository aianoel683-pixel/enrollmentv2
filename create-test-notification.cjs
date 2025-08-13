// Simple test to create a notification directly in Firebase Realtime Database
const https = require('https');
const querystring = require('querystring');

// Firebase REST API configuration
const FIREBASE_DATABASE_URL = 'https://agcararao-default-rtdb.firebaseio.com';

// Create a test meeting notification
async function createTestNotification() {
  try {
    const notificationData = {
      title: "Virtual Meeting Invitation",
      message: "You have been invited to join a virtual meeting. Click the join button to access the meeting room.",
      type: "meeting",
      userId: "gDYH9H26wLhF9tf14ypzNZ2wmec2", // Using demo student Firebase UID
      createdAt: new Date().toISOString(),
      read: false,
      metadata: {
        meetingId: "meeting-" + Date.now(),
        section: "Grade 10-A",
        meetingLink: "https://meet.google.com/abc-defg-hij",
        meetingDate: "2025-01-13",
        meetingTime: "14:30",
        teacherName: "Ms. Rodriguez"
      }
    };
    
    // Create notification using Firebase REST API
    const postData = JSON.stringify(notificationData);
    
    const options = {
      hostname: 'agcararao-default-rtdb.firebaseio.com',
      path: '/notifications.json',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };
    
    const req = https.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode === 200) {
          const result = JSON.parse(data);
          console.log('✅ Test notification created successfully!');
          console.log('📧 Notification ID:', result.name);
          console.log('👤 Student Firebase UID:', notificationData.userId);
          console.log('📧 Demo Student Email: student@school.edu');
          console.log('🔑 Demo Student Password: student2024');
          console.log('📅 Meeting Date:', notificationData.metadata.meetingDate);
          console.log('⏰ Meeting Time:', notificationData.metadata.meetingTime);
          console.log('👩‍🏫 Teacher:', notificationData.metadata.teacherName);
          console.log('🔗 Meeting Link:', notificationData.metadata.meetingLink);
          console.log('');
          console.log('🎯 To test: Login with student@school.edu / student2024 and check notifications!');
        } else {
          console.error('❌ Error creating notification:', res.statusCode, data);
        }
      });
    });
    
    req.on('error', (error) => {
      console.error('❌ Request error:', error);
    });
    
    req.write(postData);
    req.end();
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

// Run the test
createTestNotification();