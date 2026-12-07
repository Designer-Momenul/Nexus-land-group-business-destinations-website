//====================  Navbar Responsive JS===============

// ১. মোবাইল হ্যামবার্গার মেনু টগল (Open / Close)
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const hamburgerIcon = hamburger.querySelector('i');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // আইকন পরিবর্তন (Bars থেকে Cross চিহ্ন)
    if (navMenu.classList.contains('active')) {
        hamburgerIcon.classList.remove('fa-bars');
        hamburgerIcon.classList.add('fa-times');
    } else {
        hamburgerIcon.classList.remove('fa-times');
        hamburgerIcon.classList.add('fa-bars');
    }
});

// ২. মাল্টি-পেজ অ্যাক্টিভ লিংক হাইলাইট (Automatic Active Page Detection)
const currentPage = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    
    // যদি বর্তমান পেজের নাম ও লিংকের নাম মিলে যায় (অথবা হোম পেজ হয়)
    if (linkPage === currentPage || (currentPage === "" && linkPage === "index.html")) {
        link.classList.add('active');
    }
});



//====================  Navbar Responsive JS===============
const chatbotWrapper = document.querySelector('.nexus-chatbot-wrapper');
const chatToggler = document.getElementById('chat-toggler');
const closeChatBtn = document.getElementById('close-chat');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatBody = document.getElementById('chat-body');

// ১. চ্যাট উইন্ডো ওপেন ও ক্লোজ করা
chatToggler.addEventListener('click', () => {
    chatbotWrapper.classList.toggle('active');
});

closeChatBtn.addEventListener('click', () => {
    chatbotWrapper.classList.remove('active');
});

// ২. মেসেজ স্ক্রিনে যোগ করার ফাংশন
function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender === 'user' ? 'user-msg' : 'bot-msg');
    msgDiv.innerHTML = `<p>${text}</p>`;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight; // অটো নিচে স্ক্রল হবে
}

// ৩. কীওয়ার্ড অনুযায়ী স্মার্ট রিপ্লাই জেনারেট করা
function getBotResponse(userText) {
    const msg = userText.toLowerCase();

    if (msg.includes('residential') || msg.includes('plot') || msg.includes('katha') || msg.includes('প্লট')) {
        return "আমাদের পূর্বাচল, মাওয়া রোড ও গাজীপুরে ৩, ৫ ও ১০ কাঠার ১০০% নিষ্কণ্টক আবাসিক প্লট রয়েছে (শুরু ৳ ১০ লাখ/কাঠা)। বিস্তারিত দেখুন: <a href='residential-plots.html'>Residential Plots</a>";
    } 
    else if (msg.includes('commercial') || msg.includes('office') || msg.includes('space') || msg.includes('অফিস')) {
        return "গুলশান, মতিঝিল ও উত্তরায় আধুনিক কর্পোরেট অফিস ও শোরুম স্পেস রয়েছে। বিস্তারিত দেখুন: <a href='commercial-spaces.html'>Commercial Spaces</a>";
    } 
    else if (msg.includes('ongoing') || msg.includes('project') || msg.includes('প্রজেক্ট')) {
        return "বসুন্ধরা, পূর্বাচল ও তেজগাঁওয়ে আমাদের চলমান প্রজেক্টগুলোতে কিস্তিতে বুকিং চলছে। দেখুন: <a href='ongoing.html'>Ongoing Projects</a>";
    } 
    else if (msg.includes('visit') || msg.includes('book') || msg.includes('ভিজিট')) {
        return "ফ্রি সাইট ভিজিট বুক করতে আমাদের <a href='contact.html'>Contact Us</a> পেজে ফর্ম পূরণ করুন অথবা কল করুন: <strong>+880 1700-000000</strong>";
    } 
    else if (msg.includes('address') || msg.includes('office') || msg.includes('hotline') || msg.includes('phone') || msg.includes('ঠিকানা')) {
        return "📍 <strong>হেড অফিস:</strong> Nexus Tower (Level 8), Gulshan Avenue, Dhaka.<br>📞 <strong>হটলাইন:</strong> +880 1700-000000";
    } 
    else if (msg.includes('jv') || msg.includes('joint') || msg.includes('landowner') || msg.includes('জমি')) {
        return "ঢাকায় আপনার জমি থাকলে আমাদের সাথে জয়েন্ট ভেঞ্চারে (JV) ডেভেলপ করতে পারেন। বিস্তারিত দেখুন: <a href='services.html'>Our Services</a>";
    } 
    else if (msg.includes('hi') || msg.includes('hello') || msg.includes('salam') || msg.includes('সালাম')) {
        return "আসসালামু আলাইকুম! আমি Nexus Land Group-এর ভার্চুয়াল অ্যাসিস্ট্যান্ট। প্লট, ফ্ল্যাট বা অফিস স্পেস সম্পর্কে কী জানতে চান?";
    } 
    else {
        return "ধন্যবাদ আপনার প্রশ্নের জন্য! আমাদের প্রপার্টি কনসালটেন্টের সাথে সরাসরি কথা বলতে কল করুন <strong>+880 1700-000000</strong> অথবা <a href='contact.html'>Contact Page</a>-এ মেসেজ দিন।";
    }
}

// ৪. ফর্ম সাবমিট হ্যান্ডেল করা
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userText = chatInput.value.trim();
    if (!userText) return;

    appendMessage(userText, 'user');
    chatInput.value = '';

    // বট টাইপ করছে এমন ফিল দিতে ৫০০ মিলিসেকেন্ড পর উত্তর দেখাবে
    setTimeout(() => {
        const reply = getBotResponse(userText);
        appendMessage(reply, 'bot');
    }, 500);
});

// ৫. কুইক রিপ্লাই বাটনে ক্লিক করলে কাজ করবে
function sendQuickReply(topic) {
    appendMessage(topic, 'user');
    setTimeout(() => {
        const reply = getBotResponse(topic);
        appendMessage(reply, 'bot');
    }, 450);
}



//====================  Navbar Responsive JS===============

//====================  Navbar Responsive JS===============

//====================  Navbar Responsive JS===============

//====================  Navbar Responsive JS===============
