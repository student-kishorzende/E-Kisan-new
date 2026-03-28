// ===== E-Kisan CHATBOT =====
var chatbotLang = 'en';

var R = {
  en: {
    greeting: "Namaste! 🙏 I'm Kisan AI on E-Kisan. Ask me anything — crops, weather, prices, how to buy/sell, or anything about this platform!",
    ekisan: "🌿 E-Kisan is India's smart AgriTech platform that directly connects farmers with customers — no middlemen, fair prices, instant payments. Farmers list products, customers order fresh produce directly from the farm!",
    features: "✨ E-Kisan features: Direct Marketplace, AI Assistant, Analytics Dashboard, Secure Razorpay Payments, Weather Intelligence, Verified Quality products, and 24/7 support!",
    register: "📝 Register: Click 'Get Started' → Choose role (Farmer/Customer/Admin) → Fill details → Done! Or use Demo Login on the auth page to try instantly.",
    login: "🔐 Login at auth.html with your email & password. Use Demo buttons for instant access: Farmer Demo, Customer Demo, or Admin Demo.",
    buy: "🛒 Browse Marketplace → Filter by category/price → Add to Cart → Checkout with UPI, Card, or Net Banking. FREE delivery on all orders!",
    sell: "🌾 Sell on E-Kisan: Register as Farmer → Farmer Dashboard → Add Product → Fill details & price → Publish! Customers find and order directly.",
    payment: "💳 We support UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, Digital Wallets — all via Razorpay with 256-bit SSL. Instant settlement for farmers!",
    delivery: "🚚 FREE delivery on all orders! 1-2 days local, 2-4 days other states. Track live from Customer Dashboard.",
    price: "📊 Live prices: Milk ₹55-65/L ↑, Ghee ₹560-600/kg ↑, Wheat ₹42-48/kg →, Tomatoes ₹25-35/kg ↓, Honey ₹350-450/500g ↑. Updated daily!",
    market: "📈 Market trends: Diary ↑ (high demand), Organic vegetables ↑ (premium), Honey ↑ (health trend), Spices → (stable). Best sellers: Ghee, A2 Milk, Forest Honey!",
    crop: "🌾 Season recommendations: Wheat & Mustard (Rabi), Paddy & Maize (Kharif). High-demand veggies: Tomato, Onion, Broccoli, Capsicum. Rotate crops for soil health!",
    weather: "⛅ Check Weather section in Farmer Dashboard for 7-day hyperlocal forecasts. Current: Good irrigation conditions in North India. Rain expected in Maharashtra in 3-4 days.",
    pest: "🐛 Pest control: Aphids → neem oil (5ml/L) every 7 days. Fungal disease → copper-based fungicide. Stem borer → pheromone traps. Use bio-pesticides for organic certification!",
    organic: "🌿 Organic tips: Use vermicompost + neem cake, bio-pesticides, crop rotation. Organic products on E-Kisan sell 25-30% higher! Get certified for premium pricing.",
    diary: "🥛 Diary tips: Feed balanced diet (green + dry fodder + concentrate). Maintain hygiene during milking. A2 Cow Milk and Desi Ghee are top sellers with premium pricing!",
    farmer: "👨‍🌾 Farmer benefits: Zero commission first 3 months, instant payment, AI crop advice, weather alerts, analytics dashboard, direct customer access — no middlemen!",
    customer: "🛍️ Customer benefits: Fresh farm produce, 30% cheaper than supermarkets, verified quality, free delivery, easy returns, and direct farmer connect!",
    contact: "📞 Contact E-Kisan: Email support@ekisan.com | WhatsApp: +91 98765 00000 | Available 24/7. Or use this AI chat for instant help!",
    fallback: "🤔 I can help with: crops, weather, market prices, buying/selling, payments, delivery, organic farming, diary tips, or anything about E-Kisan. What would you like to know?"
  },
  hi: {
    greeting: "नमस्ते! 🙏 मैं किसान AI हूँ, E-Kisan पर। फसल, मौसम, कीमतें, खरीदना/बेचना — कुछ भी पूछें!",
    ekisan: "🌿 E-Kisan भारत का स्मार्ट कृषि-तकनीक मंच है जो किसानों को सीधे ग्राहकों से जोड़ता है — कोई बिचौलिया नहीं, उचित मूल्य, तत्काल भुगतान। किसान उत्पाद सूचीबद्ध करते हैं, ग्राहक सीधे खेत से ताजा उपज ऑर्डर करते हैं!",
    features: "✨ E-Kisan की विशेषताएं: सीधा बाज़ार, AI सहायक, Analytics Dashboard, सुरक्षित Razorpay भुगतान, मौसम बुद्धिमत्ता, सत्यापित गुणवत्ता उत्पाद, और 24/7 सहायता!",
    register: "📝 पंजीकरण: 'Get Started' क्लिक करें → भूमिका चुनें (किसान/ग्राहक/एडमिन) → विवरण भरें → हो गया! या auth पेज पर Demo Login से तुरंत आज़माएं।",
    login: "🔐 auth.html पर ईमेल और पासवर्ड से लॉगिन करें। तुरंत एक्सेस के लिए Demo बटन: Farmer Demo, Customer Demo, या Admin Demo।",
    buy: "🛒 Marketplace ब्राउज़ करें → श्रेणी/मूल्य से फ़िल्टर करें → कार्ट में जोड़ें → UPI, कार्ड या नेट बैंकिंग से चेकआउट। सभी ऑर्डर पर मुफ्त डिलीवरी!",
    sell: "🌾 E-Kisan पर बेचें: किसान के रूप में पंजीकरण → Farmer Dashboard → Add Product → विवरण और मूल्य भरें → प्रकाशित करें!",
    payment: "💳 हम समर्थन करते हैं: UPI (GPay, PhonePe, Paytm), क्रेडिट/डेबिट कार्ड, नेट बैंकिंग, डिजिटल वॉलेट — Razorpay द्वारा 256-bit SSL के साथ। किसानों के लिए तत्काल भुगतान!",
    delivery: "🚚 सभी ऑर्डर पर मुफ्त डिलीवरी! स्थानीय 1-2 दिन, अन्य राज्य 2-4 दिन। Customer Dashboard से लाइव ट्रैक करें।",
    price: "📊 लाइव कीमतें: दूध ₹55-65/L ↑, घी ₹560-600/kg ↑, गेहूं ₹42-48/kg →, टमाटर ₹25-35/kg ↓, शहद ₹350-450/500g ↑। रोज अपडेट!",
    market: "📈 बाजार रुझान: डेयरी ↑ (उच्च मांग), जैविक सब्जियां ↑ (प्रीमियम), शहद ↑ (स्वास्थ्य ट्रेंड), मसाले → (स्थिर)। सबसे ज्यादा बिकने वाले: घी, A2 दूध, जंगली शहद!",
    crop: "🌾 सीजन सिफारिशें: गेहूं और सरसों (रबी), धान और मक्का (खरीफ)। उच्च मांग वाली सब्जियां: टमाटर, प्याज, ब्रोकली, शिमला मिर्च। मिट्टी की सेहत के लिए फसल चक्र अपनाएं!",
    weather: "⛅ 7-दिन के हाइपरलोकल पूर्वानुमान के लिए Farmer Dashboard में Weather सेक्शन देखें। वर्तमान: उत्तर भारत में सिंचाई के लिए अच्छी स्थिति। महाराष्ट्र में 3-4 दिनों में बारिश।",
    pest: "🐛 कीट नियंत्रण: एफिड्स → हर 7 दिन नीम तेल (5ml/L)। फंगल रोग → तांबे आधारित फफूंदनाशक। तना छेदक → फेरोमोन ट्रैप। जैविक प्रमाणन के लिए जैव-कीटनाशक!",
    organic: "🌿 जैविक टिप्स: वर्मीकम्पोस्ट + नीम केक, जैव-कीटनाशक, फसल चक्र। E-Kisan पर जैविक उत्पाद 25-30% अधिक बिकते हैं! प्रीमियम मूल्य के लिए प्रमाणित हों।",
    diary: "🥛 डेयरी टिप्स: संतुलित आहार दें (हरा + सूखा चारा + सांद्र)। दूध दुहते समय स्वच्छता। A2 गाय का दूध और देसी घी E-Kisan पर प्रीमियम मूल्य के साथ शीर्ष विक्रेता!",
    farmer: "👨‍🌾 किसान लाभ: पहले 3 महीने शून्य कमीशन, तत्काल भुगतान, AI फसल सलाह, मौसम अलर्ट, Analytics Dashboard, सीधे ग्राहक एक्सेस — कोई बिचौलिया नहीं!",
    customer: "🛍️ ग्राहक लाभ: ताजा खेत उपज, सुपरमार्केट से 30% सस्ता, सत्यापित गुणवत्ता, मुफ्त डिलीवरी, आसान रिटर्न, और सीधे किसान से जुड़ाव!",
    contact: "📞 संपर्क: Email support@ekisan.com | WhatsApp: +91 98765 00000 | 24/7 उपलब्ध।",
    fallback: "🤔 मैं मदद कर सकता हूँ: फसल, मौसम, बाजार कीमतें, खरीदना/बेचना, भुगतान, डिलीवरी, जैविक खेती, डेयरी टिप्स। क्या जानना चाहते हैं?"
  },
  mr: {
    greeting: "नमस्कार! 🙏 मी किसान AI आहे, E-Kisan वर. पीक, हवामान, किंमती, खरेदी/विक्री — काहीही विचारा!",
    ekisan: "🌿 E-Kisan हे भारताचे स्मार्ट कृषी-तंत्रज्ञान व्यासपीठ आहे जे शेतकऱ्यांना थेट ग्राहकांशी जोडते — दलाल नाही, योग्य किंमती, त्वरित पेमेंट. शेतकरी उत्पादने सूचीबद्ध करतात, ग्राहक थेट शेतातून ताजी उत्पादने ऑर्डर करतात!",
    features: "✨ E-Kisan वैशिष्ट्ये: थेट बाजारपेठ, AI सहाय्यक, Analytics Dashboard, सुरक्षित Razorpay पेमेंट, हवामान बुद्धिमत्ता, सत्यापित दर्जाची उत्पादने, आणि 24/7 सहाय्य!",
    register: "📝 नोंदणी: 'Get Started' क्लिक करा → भूमिका निवडा (शेतकरी/ग्राहक/प्रशासक) → तपशील भरा → झाले! किंवा auth पेजवर Demo Login वापरा.",
    login: "🔐 auth.html वर ईमेल आणि पासवर्डने लॉगिन करा. त्वरित प्रवेशासाठी Demo बटणे: Farmer Demo, Customer Demo, किंवा Admin Demo.",
    buy: "🛒 Marketplace ब्राउझ करा → श्रेणी/किंमतीनुसार फिल्टर करा → कार्टमध्ये जोडा → UPI, कार्ड किंवा नेट बँकिंगद्वारे चेकआउट. सर्व ऑर्डरवर मोफत डिलिव्हरी!",
    sell: "🌾 E-Kisan वर विका: शेतकरी म्हणून नोंदणी → Farmer Dashboard → Add Product → तपशील आणि किंमत भरा → प्रकाशित करा!",
    payment: "💳 आम्ही समर्थन करतो: UPI (GPay, PhonePe, Paytm), क्रेडिट/डेबिट कार्ड, नेट बँकिंग, डिजिटल वॉलेट — Razorpay द्वारे 256-bit SSL सह. शेतकऱ्यांसाठी त्वरित पेमेंट!",
    delivery: "🚚 सर्व ऑर्डरवर मोफत डिलिव्हरी! स्थानिक 1-2 दिवस, इतर राज्ये 2-4 दिवस. Customer Dashboard वरून लाइव्ह ट्रॅक करा.",
    price: "📊 लाइव्ह किंमती: दूध ₹55-65/L ↑, तूप ₹560-600/kg ↑, गहू ₹42-48/kg →, टोमॅटो ₹25-35/kg ↓, मध ₹350-450/500g ↑. दररोज अपडेट!",
    market: "📈 बाजार ट्रेंड: डेअरी ↑ (जास्त मागणी), सेंद्रिय भाज्या ↑ (प्रीमियम), मध ↑ (आरोग्य ट्रेंड), मसाले → (स्थिर). सर्वाधिक विकले: तूप, A2 दूध, जंगली मध!",
    crop: "🌾 हंगाम शिफारसी: गहू आणि मोहरी (रब्बी), भात आणि मका (खरीप). जास्त मागणी असलेल्या भाज्या: टोमॅटो, कांदा, ब्रोकोली, ढोबळी मिरची. मातीच्या आरोग्यासाठी पीक फेरपालट!",
    weather: "⛅ 7-दिवसांच्या हायपरलोकल अंदाजासाठी Farmer Dashboard मधील Weather विभाग पहा. सध्या: उत्तर भारतात सिंचनासाठी चांगली परिस्थिती. महाराष्ट्रात 3-4 दिवसांत पाऊस.",
    pest: "🐛 कीड नियंत्रण: मावा → दर 7 दिवसांनी कडुनिंब तेल (5ml/L). बुरशीजन्य रोग → तांबे-आधारित बुरशीनाशक. खोड किडा → फेरोमोन सापळे. सेंद्रिय प्रमाणनासाठी जैव-कीटकनाशके!",
    organic: "🌿 सेंद्रिय टिप्स: गांडूळ खत + कडुनिंब केक, जैव-कीटकनाशके, पीक फेरपालट. E-Kisan वर सेंद्रिय उत्पादने 25-30% जास्त विकतात! प्रीमियम किंमतीसाठी प्रमाणित व्हा.",
    diary: "🥛 डेअरी टिप्स: संतुलित आहार द्या (हिरवा + सुका चारा + केंद्रित). दूध काढताना स्वच्छता. A2 गाईचे दूध आणि देशी तूप E-Kisan वर प्रीमियम किंमतीसह शीर्ष विक्रेते!",
    farmer: "👨‍🌾 शेतकरी फायदे: पहिले 3 महिने शून्य कमिशन, त्वरित पेमेंट, AI पीक सल्ला, हवामान अलर्ट, Analytics Dashboard, थेट ग्राहक प्रवेश — दलाल नाही!",
    customer: "🛍️ ग्राहक फायदे: ताजी शेती उत्पादने, सुपरमार्केटपेक्षा 30% स्वस्त, सत्यापित दर्जा, मोफत डिलिव्हरी, सहज परतावा, आणि थेट शेतकरी संपर्क!",
    contact: "📞 संपर्क: Email support@ekisan.com | WhatsApp: +91 98765 00000 | 24/7 उपलब्ध.",
    fallback: "🤔 मी मदत करू शकतो: पीक, हवामान, बाजार किंमती, खरेदी/विक्री, पेमेंट, डिलिव्हरी, सेंद्रिय शेती, डेअरी टिप्स. तुम्हाला काय जाणून घ्यायचे आहे?"
  }
};

function detectLang(msg) {
  // Marathi unicode range
  if (/[\u0900-\u097F]/.test(msg)) {
    var marathiWords = ['आहे','आहेत','करा','करतो','आणि','मला','तुम्ही','काय','कसे','कुठे','नाही','होय','शेती','शेतकरी','किंमत','मोफत'];
    var hindiWords = ['है','हैं','करें','करता','और','मुझे','आप','क्या','कैसे','कहाँ','नहीं','हाँ','खेती','किसान','कीमत','मुफ्त'];
    var mrCount = marathiWords.filter(function(w){ return msg.includes(w); }).length;
    var hiCount = hindiWords.filter(function(w){ return msg.includes(w); }).length;
    return mrCount >= hiCount ? 'mr' : 'hi';
  }
  return 'en';
}

function getReply(msg) {
  var lang = chatbotLang !== 'auto' ? chatbotLang : detectLang(msg);
  if (chatbotLang === 'auto') lang = detectLang(msg);
  var L = R[lang] || R.en;
  var m = msg.toLowerCase();

  if (m.match(/hello|hi|namaste|नमस्ते|नमस्कार|hey/)) return L.greeting;
  if (m.match(/what is ekisan|ekisan kya|ekisan che|about ekisan|e-kisan|ekisan platform|platform kya|platform che/)) return L.ekisan;
  if (m.match(/feature|suvidha|visheshta|वैशिष्ट्य|विशेषता/)) return L.features;
  if (m.match(/register|signup|sign up|join|नोंदणी|पंजीकरण/)) return L.register;
  if (m.match(/login|sign in|लॉगिन|साइन इन/)) return L.login;
  if (m.match(/buy|purchase|order|kharedi|खरेदी|खरीद/)) return L.buy;
  if (m.match(/sell|vikri|विक्री|बेचना|list product/)) return L.sell;
  if (m.match(/payment|pay|upi|card|razorpay|पेमेंट|भुगतान/)) return L.payment;
  if (m.match(/deliver|shipping|डिलिव्हरी|डिलीवरी/)) return L.delivery;
  if (m.match(/price|rate|किंमत|कीमत|bhav|भाव/)) return L.price;
  if (m.match(/market|trend|बाजार|मार्केट/)) return L.market;
  if (m.match(/crop|pik|फसल|पीक|grow|sow|plant/)) return L.crop;
  if (m.match(/weather|rain|hawa|हवामान|मौसम|forecast/)) return L.weather;
  if (m.match(/pest|disease|kida|कीड|कीट|insect|fungal/)) return L.pest;
  if (m.match(/organic|sendra|सेंद्रिय|जैविक|natural/)) return L.organic;
  if (m.match(/diary|milk|ghee|doodh|दूध|तूप|घी|cow|गाय/)) return L.diary;
  if (m.match(/farmer|shetkari|शेतकरी|किसान|benefit|faida/)) return L.farmer;
  if (m.match(/customer|buyer|grahak|ग्राहक|shop/)) return L.customer;
  if (m.match(/contact|support|help|मदत|मदद|phone|email/)) return L.contact;
  return L.fallback;
}

// ===== UI FUNCTIONS =====
function toggleChatbot() {
  var win = document.getElementById('chatbotWindow');
  if (win) win.classList.toggle('open');
}

function setLang(lang) {
  chatbotLang = lang;
  document.querySelectorAll('.lang-btn').forEach(function(b){ b.classList.remove('active'); });
  var btn = document.getElementById('langBtn_' + lang);
  if (btn) btn.classList.add('active');
  var labels = {en:'English', hi:'हिंदी', mr:'मराठी', auto:'Auto'};
  appendMsg('Language set to ' + (labels[lang] || lang) + ' 🌐', 'bot');
}

function quickReply(msg) {
  var input = document.getElementById('chatInput');
  if (input) { input.value = msg; sendChat(); }
}

function handleChatKey(e) { if (e.key === 'Enter') sendChat(); }

function sendChat() {
  var input = document.getElementById('chatInput');
  if (!input) return;
  var msg = input.value.trim();
  if (!msg) return;
  appendMsg(msg, 'user');
  input.value = '';
  var reply = getReply(msg);
  setTimeout(function(){ appendMsg(reply, 'bot'); }, 500);
}

function appendMsg(text, type) {
  var container = document.getElementById('chatMessages');
  if (!container) return;
  var div = document.createElement('div');
  div.className = 'chat-msg ' + type;
  div.innerHTML = '<div class="msg-bubble">' + text + '</div>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}
