// Test script to check if notifications are being displayed correctly
const https = require('https');

// Firebase REST API configuration
const FIREBASE_DATABASE_URL = 'https://agcararao-default-rtdb.firebaseio.com';

// Function to get notifications for a specific user
async function getNotificationsForUser(userId) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'agcararao-default-rtdb.firebaseio.com',
      path: '/notifications.json',
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    const req = https.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode === 200) {
          const notifications = JSON.parse(data);
          if (notifications) {
            // Filter notifications for the specific user
            const userNotifications = Object.entries(notifications)
              .filter(([key, notification]) => 
                notification.userId === userId || notification.userId === 'all'
              )
              .map(([key, notification]) => ({ id: key, ...notification }));
            
            resolve(userNotifications);
          } else {
            resolve([]);
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${data}`));
        }
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    req.end();
  });
}

// Test function
async function testNotificationDisplay() {
  try {
    console.log('🔍 Testing notification display for student: jtam5182');
    console.log('=' .repeat(60));
    
    const notifications = await getNotificationsForUser('jtam5182');
    
    console.log(`📊 Found ${notifications.length} notifications for student jtam5182:`);
    console.log('');
    
    notifications.forEach((notification, index) => {
      console.log(`📧 Notification ${index + 1}:`);
      console.log(`   ID: ${notification.id}`);
      console.log(`   Title: ${notification.title}`);
      console.log(`   Message: ${notification.message}`);
      console.log(`   Type: ${notification.type || 'info'}`);
      console.log(`   Read: ${notification.read ? '✅ Yes' : '❌ No'}`);
      console.log(`   Created: ${notification.createdAt}`);
      
      if (notification.type === 'meeting' && notification.metadata) {
        console.log(`   📅 Meeting Date: ${notification.metadata.meetingDate || 'N/A'}`);
        console.log(`   ⏰ Meeting Time: ${notification.metadata.meetingTime || 'N/A'}`);
        console.log(`   👩‍🏫 Teacher: ${notification.metadata.teacherName || 'N/A'}`);
        console.log(`   🔗 Meeting Link: ${notification.metadata.meetingLink || 'N/A'}`);
      }
      
      console.log('');
    });
    
    // Check for meeting notifications specifically
    const meetingNotifications = notifications.filter(n => n.type === 'meeting');
    console.log(`🎥 Meeting notifications: ${meetingNotifications.length}`);
    
    if (meetingNotifications.length > 0) {
      console.log('✅ Meeting notifications found! The notification system should display Join Meeting buttons.');
    } else {
      console.log('❌ No meeting notifications found. This might be why Join Meeting buttons are not showing.');
    }
    
  } catch (error) {
    console.error('❌ Error testing notifications:', error.message);
  }
}

// Run the test
testNotificationDisplay();