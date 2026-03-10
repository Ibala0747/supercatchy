// Database of Schemes
const schemes = [
    {
        name: "PM-Kisan திட்டம்",
        eligible: "அனைத்து விவசாயிகளும்",
        benefits: "வருடத்திற்கு ₹6,000 நிதியுதவி",
        documents: "ஆதார், வங்கி கணக்கு புத்தகம், நில ஆவணங்கள்",
        howToApply: "இ-சேவை மையம் அல்லது pmkisan.gov.in மூலம்"
    },
    {
        name: "பிரதம மந்திரி பயிர் காப்பீட்டுத் திட்டம் (PMFBY)",
        eligible: "பயிர் சாகுபடி செய்யும் விவசாயிகள்",
        benefits: "இயற்கை சீற்றங்களால் ஏற்படும் பயிர் இழப்பிற்கு காப்பீடு",
        documents: "விதைப்பு சான்றிதழ், கிராம நிர்வாக அலுவலர் சான்றிதழ்",
        howToApply: "கூட்டுறவு வங்கிகள் அல்லது பொது சேவை மையம்"
    },
    {
        name: "நுண்ணீர் பாசன மானியம் (Drip Irrigation)",
        eligible: "சிறு மற்றும் குறு விவசாயிகள் (பெண்களுக்கு முன்னுரிமை)",
        benefits: "100% வரை மானியம்",
        documents: "சிட்டா, அடங்கல், கிணறு/ஆழ்துளை கிணறு ஆவணம்",
        howToApply: "உழவன் செயலி அல்லது தோட்டக்கலை துறை அலுவலகம்"
    },
    {
        name: "AMMA மகளிர் விவசாயிகள் நலத் திட்டம்",
        eligible: "பெண் விவசாயிகள்",
        benefits: "விவசாயக் கருவிகள் வாங்க 50% மானியம்",
        documents: "ஆதார், நில ஆவணங்கள், குடும்ப அட்டை",
        howToApply: "வேளாண் துறை அலுவலகம்"
    }
];

// Database of Loans
const loans = [
    {
        name: "விவசாய நகை கடன் (Agri Jewel Loan)",
        purpose: "விவசாய செலவுகள், உரம் வாங்க",
        eligible: "விவசாய நிலம் உள்ள அனைவரும்",
        interest: "0% முதல் 4% வரை (தக்க நேரத்தில் திருப்பியளித்தால்)",
        documents: "விவசாய சான்றிதழ், ஆதார்",
        howToApply: "அருகிலுள்ள கூட்டுறவு வங்கிகள்"
    },
    {
        name: "மகளிர் சுய உதவிக் குழு கடன் (SHG Loan)",
        purpose: "விவசாய துணை தொழில்கள், கால்நடை வளர்ப்பு",
        eligible: "சுய உதவிக் குழுவில் உள்ள பெண்கள்",
        interest: "குறைந்த வட்டி / வட்டி மானியம் உண்டு",
        documents: "SHG அடையாள அட்டை, தீர்மானம்",
        howToApply: "பஞ்சாயத்து அல்லது வங்கியின் மூலம்"
    },
    {
        name: "முத்ரா கடன் (மகளிர் தொழில் முனைவோர்)",
        purpose: "விவசாய மதிப்பு கூட்டு பொருட்கள் தயாரிக்க",
        eligible: "தொழில் தொடங்க விரும்பும் பெண்கள்",
        interest: "வங்கி விதிமுறைகளின்படி (சலுகை உண்டு)",
        documents: "திட்ட அறிக்கை, ஆதார், பான் கார்டு",
        howToApply: "எந்த அரசு/தனியார் வங்கிகளிலும்"
    }
];

// Render Data on Load
document.addEventListener("DOMContentLoaded", () => {
    renderSchemes();
    renderLoans();
    initSpeechAPI();
});

// View Navigation Logic
function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active-view'));
    document.getElementById(viewId).classList.add('active-view');
    window.scrollTo(0,0);
}

function renderSchemes() {
    const container = document.getElementById('schemes-list');
    container.innerHTML = '';
    schemes.forEach(scheme => {
        container.innerHTML += `
            <div class="scheme-card">
                <div class="card-title">${scheme.name}</div>
                <div class="info-row"><div class="info-label">யார் விண்ணப்பிக்கலாம்:</div><div>${scheme.eligible}</div></div>
                <div class="info-row"><div class="info-label">நன்மைகள்:</div><div>${scheme.benefits}</div></div>
                <div class="info-row"><div class="info-label">ஆவணங்கள்:</div><div>${scheme.documents}</div></div>
                <div class="info-row"><div class="info-label">எப்படி விண்ணப்பிக்க:</div><div>${scheme.howToApply}</div></div>
            </div>
        `;
    });
}

function renderLoans() {
    const container = document.getElementById('loans-list');
    container.innerHTML = '';
    loans.forEach(loan => {
        container.innerHTML += `
            <div class="loan-card">
                <div class="card-title">${loan.name}</div>
                <div class="info-row"><div class="info-label">நோக்கம்:</div><div>${loan.purpose}</div></div>
                <div class="info-row"><div class="info-label">யார் விண்ணப்பிக்கலாம்:</div><div>${loan.eligible}</div></div>
                <div class="info-row"><div class="info-label">வட்டி விபரம்:</div><div>${loan.interest}</div></div>
                <div class="info-row"><div class="info-label">ஆவணங்கள்:</div><div>${loan.documents}</div></div>
                <div class="info-row"><div class="info-label">எப்படி விண்ணப்பிக்க:</div><div>${loan.howToApply}</div></div>
            </div>
        `;
    });
}

// Application Form Logic
function handleFormSubmit(event) {
    event.preventDefault();
    
    const land = parseFloat(document.getElementById('farmer-land').value);
    const shg = document.getElementById('farmer-shg').value;
    
    let recommended = [];
    
    // Simple Recommendation Engine
    if(land <= 5) {
        recommended.push(schemes[0]); // PM-Kisan
        recommended.push(schemes[2]); // Micro irrigation
    }
    
    recommended.push(schemes[1]); // Crop insurance for all
    recommended.push(loans[0]);   // Agri jewel loan
    
    if(shg === 'yes') {
        recommended.push(loans[1]); // SHG Loan
    }
    
    // Render Results
    const container = document.getElementById('recommended-list');
    container.innerHTML = '';
    recommended.forEach(item => {
        container.innerHTML += `
            <div class="scheme-card" style="padding: 15px; margin-bottom: 10px;">
                <h4 style="color: var(--primary); margin-bottom: 5px;">${item.name}</h4>
                <p style="font-size: 13px;">${item.benefits || item.purpose}</p>
            </div>
        `;
    });
    
    document.getElementById('application-form').style.display = 'none';
    document.getElementById('recommendation-results').style.display = 'block';
}

function showSuccessModal() {
    document.getElementById('success-overlay').classList.add('show');
}

function closeSuccessModal() {
    document.getElementById('success-overlay').classList.remove('show');
    showView('view-home');
    document.getElementById('application-form').reset();
    document.getElementById('application-form').style.display = 'block';
    document.getElementById('recommendation-results').style.display = 'none';
}

// Chat UI Logic
function askDoubt() {
    const inputField = document.getElementById('doubt-input');
    const text = inputField.value.trim();
    if(!text) return;
    
    addChatMessage(text, 'user');
    inputField.value = '';
    
    // Process doubt
    setTimeout(() => {
        const reply = generateAIResponse(text);
        addChatMessage(reply, 'bot');
        speakTamil(reply);
    }, 1000);
}

function addChatMessage(text, sender) {
    const history = document.getElementById('chat-history');
    const icon = sender === 'user' ? '<i class="fa-solid fa-user"></i>' : '<i class="fa-solid fa-robot"></i>';
    
    const msgHTML = `
        <div class="chat-message ${sender}">
            <div class="avatar">${icon}</div>
            <div class="msg-bubble">${text}</div>
        </div>
    `;
    history.innerHTML += msgHTML;
    history.scrollTop = history.scrollHeight;
}

// AI Response Logic
function generateAIResponse(query) {
    const q = query.toLowerCase();
    
    if(q.includes('subsidy') || q.includes('மானியம்')) {
        return 'சிறு மற்றும் குறு விவசாயிகளுக்கு சொட்டு நீர் பாசனத்திற்கு 100% மானியம் கிடைக்கும். வேளாண் கருவிகளுக்கும் 50% மானியம் உள்ளது.';
    } else if(q.includes('insurance') || q.includes('காப்பீடு')) {
        return 'பிரதம மந்திரி பயிர் காப்பீட்டுத் திட்டத்தின் (PMFBY) கீழ், நீங்கள் கூட்டுறவு வங்கி மூலம் காப்பீடு செய்யலாம்.';
    } else if(q.includes('loan') || q.includes('கடன்')) {
        if(q.includes('shg') || q.includes('குழு')) {
            return 'மகளிர் சுய உதவிக் குழுக்களுக்கு வங்கிகள் மூலம் குறைந்த வட்டியில் கடன் வழங்கப்படுகிறது.';
        }
        return 'விவசாய நகை கடன், பயிர் கடன் மற்றும் SHG கடன்கள் பெண்கள் விவசாயிகளுக்கு எளிதாக கிடைக்கும்.';
    } else if(q.includes('திட்டம்') || q.includes('scheme')) {
         return 'பி.எம் கிசான் மூலம் ஆண்டிற்கு ரூ. 6000 நிதியுதவி மற்றும் பல மானிய திட்டங்கள் உள்ளன.';
    } else if(q.includes('வணக்கம்')) {
        return 'வணக்கம்! நான் விவசாயிகளுக்கான AI உதவியாளர். அரசு திட்டங்கள் குறித்து உங்கள் கேள்வியை கேட்கலாம்.';
    } else {
        return 'மன்னிக்கவும், எனக்கு புரியவில்லை. "மானியம்", "கடன்", அல்லது "காப்பீடு" சார்ந்த கேள்விகளைக் கேட்கவும்.';
    }
}

// Voice Assistant Logic (Web Speech API)
let recognition;
let isListening = false;
let synthesis = window.speechSynthesis;

function initSpeechAPI() {
    window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (window.SpeechRecognition) {
        recognition = new window.SpeechRecognition();
        recognition.lang = 'ta-IN';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = function() {
            isListening = true;
            document.getElementById('voice-status').innerText = 'நான் கேட்கிறேன்... கூறுங்கள்';
            document.getElementById('listening-indicator').style.display = 'flex';
        };

        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            document.getElementById('voice-transcript').innerText = `நீங்கள்: "${transcript}"`;
            document.getElementById('voice-status').innerText = 'பரிசீலிக்கப்படுகிறது...';
            document.getElementById('listening-indicator').style.display = 'none';
            
            // Process Command
            handleVoiceCommand(transcript);
        };

        recognition.onerror = function(event) {
            document.getElementById('voice-status').innerText = 'பிழை: ' + event.error;
            document.getElementById('listening-indicator').style.display = 'none';
            isListening = false;
        };

        recognition.onend = function() {
            isListening = false;
            document.getElementById('listening-indicator').style.display = 'none';
        };
    } else {
        console.warn("Speech Recognition API உங்களது உலாவியில் வேலை செய்யவில்லை.");
    }
}

function toggleVoiceAssistant() {
    const overlay = document.getElementById('voice-overlay');
    if (overlay.classList.contains('show')) {
        closeVoiceAssistant();
    } else {
        overlay.classList.add('show');
        startListening();
    }
}

function closeVoiceAssistant() {
    document.getElementById('voice-overlay').classList.remove('show');
    if(recognition && isListening) {
        recognition.stop();
    }
    synthesis.cancel(); // Stop talking
}

function startListening() {
    if(!recognition) {
        document.getElementById('voice-status').innerText = 'உங்கள் உலாவியில் குரல் தேடல் செயல்படவில்லை.';
        return;
    }
    
    document.getElementById('voice-transcript').innerText = '';
    document.getElementById('voice-response').innerText = '';
    synthesis.cancel();
    recognition.start();
}

function handleVoiceCommand(transcript) {
    const txt = transcript.toLowerCase();
    let replyText = "";
    
    // Navigation Commands
    if(txt.includes('திட்டங்கள்') || txt.includes('scheme') || txt.includes('அரசு')) {
        replyText = "அரசு திட்டங்கள் பக்கத்திற்குச் செல்கிறேன்.";
        showView('view-schemes');
    } 
    else if(txt.includes('கடன்') || txt.includes('loan')) {
        replyText = "கடன் திட்டங்கள் பக்கத்திற்குச் செல்கிறேன்.";
        showView('view-loans');
    }
    else if(txt.includes('விண்ணப்பம்') || txt.includes('விண்ணப்பிக்க') || txt.includes('apply')) {
        replyText = "விண்ணப்ப படிவ பக்கத்திற்குச் செல்கிறேன்.";
        showView('view-apply');
    }
    else {
        // Treat as a doubt query
        replyText = generateAIResponse(txt);
        // Also add to chat if doubt view is open
        if(document.getElementById('view-doubts').classList.contains('active-view')) {
            addChatMessage(transcript, 'user');
            setTimeout(() => addChatMessage(replyText, 'bot'), 500);
        }
    }
    
    document.getElementById('voice-response').innerText = replyText;
    document.getElementById('voice-status').innerText = 'பதில்:';
    speakTamil(replyText);
    
    // Auto close overlay after few seconds if it navigated
    if(replyText.includes("செல்கிறேன்")){
        setTimeout(() => {
            closeVoiceAssistant();
        }, 3000);
    }
}

function speakTamil(text) {
    if(!synthesis) return;
    
    synthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ta-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    
    synthesis.speak(utterance);
}
