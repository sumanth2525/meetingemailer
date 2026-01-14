document.getElementById('meeting-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const date = document.getElementById('date').value;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const meeting = document.getElementById('meeting').value;

    const meetingData = {
        date: date,
        name: name,
        email: email,
        meeting: meeting
    };

    fetch('https://sheetdb.io/api/v1/YOUR_SHEETDB_API_KEY', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(meetingData)
    })
    .then(response => response.json())
    .then(data => {
        alert('Meeting scheduled successfully!');
        document.getElementById('meeting-form').reset();
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to schedule meeting. Please try again.');
    });
});
