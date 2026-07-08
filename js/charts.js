// Chart.js Configuration

document.addEventListener('DOMContentLoaded', () => {
    // Traffic Count Chart (Line)
    const ctxTraffic = document.getElementById('trafficChart').getContext('2d');
    new Chart(ctxTraffic, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Vehicles',
                data: [12000, 15000, 14000, 18000, 22000, 25000, 19000],
                borderColor: '#4CAF50',
                backgroundColor: 'rgba(76, 175, 80, 0.2)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { grid: { color: '#333' } },
                x: { grid: { color: '#333' } }
            }
        }
    });

    // Peak Hours Chart (Bar)
    const ctxPeak = document.getElementById('peakChart').getContext('2d');
    new Chart(ctxPeak, {
        type: 'bar',
        data: {
            labels: ['8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM'],
            datasets: [{
                label: 'Traffic Volume',
                data: [4500, 2100, 3200, 2800, 4800, 5500, 2000],
                backgroundColor: '#2196F3',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { grid: { color: '#333' } },
                x: { grid: { color: '#333' } }
            }
        }
    });
});
