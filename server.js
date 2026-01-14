const express = require('express');
const cron = require('node-cron');
const nodemailer = require('nodemailer');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

const SHEETDB_API_KEY = 'YOUR_SHEETDB_API_KEY';
const EMAIL = 'your-email@gmail.com';
const PASSWORD = 'your-email-password';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: EMAIL,
        pass: PASSWORD
    }
});

const sendEmailReminder = (meeting) => {
    const mailOptions = {
        from: EMAIL,
        to: EMAIL,
        subject: 'Meeting Reminder',
        text: `Reminder: You have a meeting named "${meeting.meeting}" with ${meeting.name} on ${meeting.date}.`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log('Error sending email:', error);
        } else {
            console.log('Email sent:', info.response);
        }
    });
};

const checkMeetings = () => {
    axios.get(`https://sheetdb.io/api/v1/${SHEETDB_API_KEY}`)
        .then(response => {
            const meetings = response.data;
            const now = new Date();
            meetings.forEach(meeting => {
                const meetingDate = new Date(meeting.date);
                const timeDifference = meetingDate - now;
                if (timeDifference > 0 && timeDifference <= 1800000) { // 30 minutes in milliseconds
                    sendEmailReminder(meeting);
                }
            });
        })
        .catch(error => {
            console.error('Error fetching data from SheetDB:', error);
        });
};

cron.schedule('*/5 * * * *', () => {
    console.log('Checking for meetings...');
    checkMeetings();
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
