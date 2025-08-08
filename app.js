// Inzira SMART Navigation App - Core Functionality
class InziraSmartApp {
    constructor() {
        this.speechSynthesis = window.speechSynthesis;
        this.recognition = null;
        this.isListening = false;
        this.isNavigating = false;
        this.speechRate = 1.0;
        this.vibrationEnabled = true;
        this.navigationInterval = null;
        
        this.initializeApp();
    }

    initializeApp() {
        this.setupEventListeners();
        this.setupSpeechRecognition();
        this.updateStatus('Inzira SMART Navigation is ready to assist you');
        this.speak('Welcome to Inzira SMART Navigation. I am here to help you navigate safely.');
    }

    setupEventListeners() {
        // Voice Commands
        document.getElementById('startVoice').addEventListener('click', () => this.startVoiceRecognition());
        document.getElementById('stopVoice').addEventListener('click', () => this.stopVoiceRecognition());

        // Navigation
        document.getElementById('startNavigation').addEventListener('click', () => this.startNavigation());
        document.getElementById('stopNavigation').addEventListener('click', () => this.stopNavigation());

        // Bus Information
        document.getElementById('getBusInfo').addEventListener('click', () => this.getBusInformation());

        // SOS Emergency
        document.getElementById('sosButton').addEventListener('click', () => this.triggerSOS());

        // Settings
        document.getElementById('speechRate').addEventListener('input', (e) => {
            this.speechRate = parseFloat(e.target.value);
            document.getElementById('speechRateValue').textContent = e.target.value;
        });

        document.getElementById('vibrationToggle').addEventListener('change', (e) => {
            this.vibrationEnabled = e.target.checked;
        });

        // Keyboard shortcuts for accessibility
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.stopVoiceRecognition();
                this.stopNavigation();
            }
            if (e.key === 's' && e.ctrlKey) {
                e.preventDefault();
                this.triggerSOS();
            }
        });
    }

    setupSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = true;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';

            this.recognition.onstart = () => {
                this.isListening = true;
                this.updateVoiceStatus('Listening for voice commands...');
                this.speak('Voice recognition activated. I am listening for your commands.');
                this.vibrate([100, 50, 100]);
            };

            this.recognition.onresult = (event) => {
                const command = event.results[event.results.length - 1][0].transcript.toLowerCase();
                this.processVoiceCommand(command);
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.updateVoiceStatus(`Error: ${event.error}`);
                this.speak('Sorry, I encountered an error with voice recognition.');
            };

            this.recognition.onend = () => {
                this.isListening = false;
                this.updateVoiceStatus('Voice recognition stopped');
            };
        } else {
            this.updateVoiceStatus('Voice recognition not supported in this browser');
        }
    }

    processVoiceCommand(command) {
        console.log('Voice command received:', command);
        
        if (command.includes('start navigation') || command.includes('begin navigation')) {
            this.startNavigation();
        } else if (command.includes('stop navigation') || command.includes('end navigation')) {
            this.stopNavigation();
        } else if (command.includes('bus') || command.includes('transport')) {
            this.getBusInformation();
        } else if (command.includes('sos') || command.includes('emergency') || command.includes('help')) {
            this.triggerSOS();
        } else if (command.includes('stop listening') || command.includes('stop voice')) {
            this.stopVoiceRecognition();
        } else {
            this.speak(`I heard: ${command}. Please try saying 'start navigation', 'bus information', or 'SOS emergency'.`);
        }
    }

    startVoiceRecognition() {
        if (this.recognition && !this.isListening) {
            this.recognition.start();
            document.getElementById('startVoice').disabled = true;
            document.getElementById('stopVoice').disabled = false;
        }
    }

    stopVoiceRecognition() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
            document.getElementById('startVoice').disabled = false;
            document.getElementById('stopVoice').disabled = true;
        }
    }

    startNavigation() {
        if (this.isNavigating) return;
        
        this.isNavigating = true;
        document.getElementById('startNavigation').disabled = true;
        document.getElementById('stopNavigation').disabled = false;
        
        this.updateNavigationStatus('Navigation started - providing voice guidance');
        this.speak('Navigation started. I will guide you with voice instructions.');
        this.vibrate([200, 100, 200]);

        // Simulate navigation guidance
        this.navigationInterval = setInterval(() => {
            const directions = [
                'Continue straight ahead',
                'Turn right in 50 meters',
                'Turn left in 30 meters',
                'You are approaching a crosswalk',
                'There is a bus stop ahead',
                'Watch for obstacles on your path'
            ];
            
            const randomDirection = directions[Math.floor(Math.random() * directions.length)];
            this.speak(randomDirection);
            this.updateNavigationStatus(`Guidance: ${randomDirection}`);
        }, 15000); // Every 15 seconds
    }

    stopNavigation() {
        if (!this.isNavigating) return;
        
        this.isNavigating = false;
        document.getElementById('startNavigation').disabled = false;
        document.getElementById('stopNavigation').disabled = true;
        
        if (this.navigationInterval) {
            clearInterval(this.navigationInterval);
            this.navigationInterval = null;
        }
        
        this.updateNavigationStatus('Navigation stopped');
        this.speak('Navigation stopped. You are now on your own.');
        this.vibrate([100, 50, 100, 50, 100]);
    }

    getBusInformation() {
        this.updateBusStatus('Fetching bus information...');
        this.speak('Getting bus information for you.');
        this.vibrate([100, 50, 100]);

        // Simulate bus data
        setTimeout(() => {
            const busInfo = {
                route: 'Route 15',
                destination: 'Downtown',
                nextBus: '5 minutes',
                frequency: 'Every 10 minutes'
            };
            
            const message = `Bus ${busInfo.route} to ${busInfo.destination} arrives in ${busInfo.nextBus}. Buses run every ${busInfo.frequency}.`;
            
            this.updateBusStatus(message);
            this.speak(message);
        }, 2000);
    }

    triggerSOS() {
        this.updateEmergencyStatus('SOS ACTIVATED - Emergency contacts notified');
        this.speak('SOS emergency activated. Emergency contacts have been notified. Help is on the way.');
        this.vibrate([500, 200, 500, 200, 500, 200, 500]); // Long vibration pattern
        
        // Simulate emergency response
        setTimeout(() => {
            this.speak('Emergency services have been contacted. Stay calm and stay where you are.');
            this.updateEmergencyStatus('Emergency services contacted - Stay calm and wait for help');
        }, 3000);
    }

    speak(text) {
        if (this.speechSynthesis) {
            // Cancel any ongoing speech
            this.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = this.speechRate;
            utterance.pitch = 1.0;
            utterance.volume = 1.0;
            
            // Try to use a clear voice
            const voices = this.speechSynthesis.getVoices();
            const preferredVoice = voices.find(voice => 
                voice.name.includes('Google') || 
                voice.name.includes('Samantha') || 
                voice.name.includes('Alex')
            );
            if (preferredVoice) {
                utterance.voice = preferredVoice;
            }
            
            this.speechSynthesis.speak(utterance);
        }
    }

    vibrate(pattern) {
        if (this.vibrationEnabled && 'vibrate' in navigator) {
            try {
                navigator.vibrate(pattern);
            } catch (error) {
                console.log('Vibration not supported or blocked');
            }
        }
    }

    updateStatus(message) {
        const statusElement = document.getElementById('status');
        if (statusElement) {
            statusElement.textContent = message;
        }
    }

    updateVoiceStatus(message) {
        const statusElement = document.getElementById('voiceStatus');
        if (statusElement) {
            statusElement.textContent = message;
        }
    }

    updateNavigationStatus(message) {
        const statusElement = document.getElementById('navigationStatus');
        if (statusElement) {
            statusElement.textContent = message;
        }
    }

    updateBusStatus(message) {
        const statusElement = document.getElementById('busStatus');
        if (statusElement) {
            statusElement.textContent = message;
        }
    }

    updateEmergencyStatus(message) {
        const statusElement = document.getElementById('emergencyStatus');
        if (statusElement) {
            statusElement.textContent = message;
        }
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new InziraSmartApp();
});

// Handle page visibility changes for better user experience
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, could pause some features
        console.log('Page hidden - some features may be paused');
    } else {
        // Page is visible again
        console.log('Page visible - resuming normal operation');
    }
});

// Service Worker registration for offline capabilities (future enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
