// AI Simulation Logic

const roads = [
    { name: 'North', id: 'north', vehicles: 80, timeAllocated: 60 },
    { name: 'East', id: 'east', vehicles: 50, timeAllocated: 40 },
    { name: 'South', id: 'south', vehicles: 20, timeAllocated: 20 },
    { name: 'West', id: 'west', vehicles: 15, timeAllocated: 15 }
];

let currentIndex = 0;
let timeRemaining = roads[currentIndex].timeAllocated;
let isEmergency = false;
let timerInterval;

const signals = {
    north: document.getElementById('sig-north'),
    east: document.getElementById('sig-east'),
    south: document.getElementById('sig-south'),
    west: document.getElementById('sig-west')
};

const currentGreenText = document.getElementById('current-green');
const timeRemainingText = document.getElementById('time-remaining');
const aiLog = document.getElementById('ai-log');

function speak(text) {
    const voiceEnabled = localStorage.getItem('voiceAlerts') !== 'false';
    if (!voiceEnabled || !window.speechSynthesis) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
}

function logMessage(msg, type="info", shouldSpeak = false) {
    const p = document.createElement('p');
    p.innerHTML = `<span style="color: ${type === 'alert' ? '#f44336' : '#4CAF50'}">[${new Date().toLocaleTimeString()}]</span> ${msg}`;
    aiLog.prepend(p);
    
    if (shouldSpeak) {
        speak(msg.replace('🚨', '').trim());
    }
}

function updateSignals() {
    // Set all to red
    Object.values(signals).forEach(sig => {
        sig.classList.remove('green', 'yellow');
        sig.classList.add('red');
    });

    if (isEmergency) {
        // Emergency mode: force all red except the one with emergency (assume North for demo)
        signals['north'].classList.remove('red');
        signals['north'].classList.add('green');
        currentGreenText.innerText = 'North (EMERGENCY OVERRIDE)';
        currentGreenText.style.color = '#f44336';
        timeRemainingText.innerText = 'OVERRIDE';
        return;
    }

    // Set current to green
    const currentRoad = roads[currentIndex];
    signals[currentRoad.id].classList.remove('red');
    signals[currentRoad.id].classList.add('green');
    
    currentGreenText.innerText = currentRoad.name;
    currentGreenText.style.color = '#4CAF50';
    timeRemainingText.innerText = timeRemaining;
}

function randomizeTraffic() {
    roads.forEach(road => {
        road.vehicles = Math.floor(Math.random() * 100);
        // Basic AI simulation: more vehicles = more time
        if (road.vehicles > 70) road.timeAllocated = 60;
        else if (road.vehicles > 40) road.timeAllocated = 40;
        else if (road.vehicles > 20) road.timeAllocated = 20;
        else road.timeAllocated = 15;

        // Update UI
        let density = 'Low';
        if (road.vehicles > 70) density = 'High';
        else if (road.vehicles > 40) density = 'Medium';
        
        document.getElementById(`veh-${road.id}`).innerText = `${road.vehicles} vehicles (${density})`;
    });

    // Sort roads by vehicle count descending to prioritize heavy traffic
    roads.sort((a, b) => b.vehicles - a.vehicles);
}

function cycleSignal() {
    if (isEmergency) return;

    timeRemaining--;
    if (timeRemaining <= 0) {
        currentIndex = (currentIndex + 1) % roads.length;
        
        if (currentIndex === 0) {
            randomizeTraffic();
            logMessage(`AI Decision: ${roads[0].name} Road receives green signal first because it has the highest traffic density (${roads[0].vehicles} vehicles).`, "info", true);
        } else {
            logMessage(`Switching green signal to ${roads[currentIndex].name} Road (${roads[currentIndex].vehicles} vehicles).`, "info", false);
        }
        
        timeRemaining = roads[currentIndex].timeAllocated;
    }
    updateSignals();
}

// Initial setup
randomizeTraffic();
logMessage(`AI System initialized. Prioritizing ${roads[0].name} Road due to highest density.`);
updateSignals();
timerInterval = setInterval(cycleSignal, 1000); // Speed up for presentation (1 sec tick)

// Emergency Button Logic
document.getElementById('emergency-btn').addEventListener('click', () => {
    isEmergency = !isEmergency;
    if (isEmergency) {
        document.getElementById('emergency-btn').innerText = 'Deactivate Emergency Priority';
        document.getElementById('emergency-btn').classList.remove('btn-danger');
        document.getElementById('emergency-btn').style.backgroundColor = '#ff9800'; // Warning color
        logMessage('🚨 EMERGENCY PRIORITY ACTIVATED: All signals forced red except North.', 'alert', true);
        updateSignals();
    } else {
        document.getElementById('emergency-btn').innerText = '🚑 Emergency Vehicle Detected';
        document.getElementById('emergency-btn').classList.add('btn-danger');
        document.getElementById('emergency-btn').style.backgroundColor = '';
        logMessage('Emergency resolved. Resuming normal AI operation.', 'info', true);
        // Reset state
        randomizeTraffic();
        currentIndex = 0;
        timeRemaining = roads[currentIndex].timeAllocated;
        updateSignals();
    }
});
