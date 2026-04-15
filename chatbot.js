// ===== E-Kisan CHATBOT =====
var chatbotLang = 'en';

var R = {
  en: {
    greeting: "Namaste! 🙏 I'm Kisan AI. Ask me anything about E-Kisan — register, login, buy, sell, payments, delivery, crops, weather, or any feature!",
    ekisan: "🌿 E-Kisan is India's smart AgriTech platform connecting farmers directly with customers — no middlemen, fair prices, instant payments. Farmers list products, customers order fresh produce directly from the farm!",
    features: "✨ E-Kisan features:\n• Direct Farm-to-Customer Marketplace\n• AI Chatbot Assistant\n• Crop Disease Detection\n• Weather Intelligence\n• Analytics Dashboard\n• Secure Razorpay Payments\n• UPI / Card / Net Banking\n• Farmer & Customer Dashboards\n• Admin Panel\n• Order Tracking\n• Wishlist & Cart\n• PDF Reports",
    register: "📝 How to Register:\n1. Go to auth.html or click 'Get Started'\n2. Click 'Register' tab\n3. Enter Name, Email, Password\n4. Choose role: Farmer / Customer\n5. Click Register — done!\n\nOr use Demo Login buttons for instant access without registering.",
    login: "🔐 How to Login:\n1. Go to auth.html\n2. Enter your Email & Password\n3. Click Login\n\nDemo accounts available:\n• Farmer Demo — instant farmer access\n• Customer Demo — instant customer access\n• Admin Demo — instant admin access\n\nForgot password? Click 'Forgot Password' on the login page.",
    forgotpassword: "🔑 Forgot Password:\n1. Go to auth.html (login page)\n2. Click 'Forgot Password?' link\n3. Enter your registered email\n4. Set a new password\n5. Success message shown → auto-redirected to login\n\nNote: Works for locally registered accounts.",
    demoaccounts: "🎭 Demo Accounts available on login page:\n• Farmer Demo: farmer@ekisan.com\n• Customer Demo: customer@ekisan.com\n• Admin Demo: admin@ekisan.com\n\nClick the demo buttons on auth.html for instant access!",
    buy: "🛒 How to Buy on E-Kisan:\n1. Go to Marketplace\n2. Browse or search products\n3. Filter by category, price, rating\n4. Click 'Add to Cart' or 'Buy Now'\n5. Enter delivery address\n6. Choose payment: UPI / Card / Net Banking\n7. Confirm order — done!\n\nFREE delivery on all orders!",
    sell: "🌾 How to Sell on E-Kisan:\n1. Register as Farmer\n2. Login → Farmer Dashboard\n3. Click 'Add Product'\n4. Fill: Name, Category, Price, Description\n5. Click Publish\n6. Product goes live on Marketplace!\n\nCustomers can find and order directly from you.",
    cart: "🛒 Cart Features:\n• Add multiple products to cart\n• Change quantity with +/- buttons\n• Remove items anytime\n• See subtotal & total\n• FREE delivery on all orders\n• Checkout with UPI, Card, or Net Banking\n\nAccess cart from the top navbar or floating cart button.",
    payment: "💳 Payment Methods on E-Kisan:\n• UPI (GPay, PhonePe, Paytm, BHIM)\n• Credit / Debit Card\n• Net Banking\n• Digital Wallets\n\nAll payments via Razorpay with 256-bit SSL encryption. Instant settlement for farmers after order delivery!",
    upi: "📱 UPI Payment:\n1. Select UPI at checkout\n2. A UPI payment page opens\n3. Enter your UPI ID or scan QR\n4. Confirm payment\n5. Order placed automatically!\n\nSupported: GPay, PhonePe, Paytm, BHIM, any UPI app.",
    delivery: "🚚 Delivery Info:\n• FREE delivery on ALL orders\n• Local (same state): 1-2 business days\n• Other states: 2-4 business days\n• Live tracking from Customer Dashboard → Track Order\n• Delivery confirmation via notification",
    track: "📦 Track Your Order:\n1. Login as Customer\n2. Go to Customer Dashboard\n3. Click 'Track Order' in sidebar\n4. Enter your Order ID\n5. See real-time status!\n\nOr check 'My Orders' for all order history.",
    orders: "📋 My Orders:\n• View all past and current orders\n• See order ID, product, amount, status, date\n• Track delivery status\n• Access from Customer Dashboard → My Orders",
    wishlist: "❤️ Wishlist:\n• Click the heart icon on any product card\n• Products saved to your wishlist\n• Access from Customer Dashboard → Wishlist\n• Move items to cart anytime",
    price: "📊 Current Market Prices:\n• Fresh A2 Cow Milk: ₹60/L\n• Pure Desi Ghee: ₹580/kg\n• Kashmiri Apples: ₹120/kg\n• Alphonso Mangoes: ₹350/dozen\n• Organic Wheat: ₹45/kg\n• Basmati Rice: ₹85/kg\n• Wild Forest Honey: ₹450/500g\n• Kashmiri Red Chilli: ₹280/kg\n• Organic Turmeric: ₹180/kg\n\nPrices updated daily on Marketplace!",
    market: "📈 Marketplace Info:\n• 60+ products across 11 categories\n• Categories: Dairy, Vegetables, Fruits, Grains, Spices, Organic, Honey, Seeds, Fertilizers, Pesticides, Equipment\n• Filter by category, price range, rating\n• Sort by price, rating, name\n• Search any product or farmer name\n• Check delivery by pincode",
    categories: "🗂️ Product Categories on Marketplace:\n1. 🥛 Dairy — Milk, Ghee, Paneer, Butter\n2. 🥦 Vegetables — Broccoli, Tomato, Onion, Carrot\n3. 🍎 Fruits — Apples, Mangoes, Bananas, Grapes\n4. 🌾 Grains — Wheat, Rice, Maize, Dal\n5. 🌶️ Spices — Chilli, Turmeric, Cumin, Cardamom\n6. 🌿 Organic — Moringa, Mustard Oil, Sunflower Oil\n7. 🍯 Honey — Forest, Litchi, Ajwain, Multiflora\n8. 🌱 Seeds — Tomato, Rice, Brinjal, Wheat, Onion\n9. 📦 Fertilizers — DAP, Urea, NPK, Vermicompost\n10. 💚 Pesticides — Neem Oil, Fungicide, Bio Pesticide\n11. 🔧 Equipment — Sprayer, Drip Kit, Soil Tester",
    crop: "🌾 Crop Recommendations:\n• Rabi Season: Wheat, Mustard, Gram, Peas\n• Kharif Season: Paddy, Maize, Soybean, Cotton\n• High demand: Tomato, Onion, Broccoli, Capsicum\n• Premium crops: Organic Turmeric, Cardamom, Saffron\n\nUse Crop Disease Detection on home page to identify diseases from photos!",
    cropdetection: "🔬 Crop Disease Detection:\n1. Go to Home page (index.html)\n2. Scroll to 'Crop Disease Detection' section\n3. Upload a photo of your crop leaf\n4. AI analyzes and identifies the disease\n5. Get treatment & prevention tips instantly!\n\nSupports: Tomato, Wheat, Rice, Corn, Potato, and more.",
    weather: "⛅ Weather Features:\n• 7-day hyperlocal weather forecast\n• Available in Farmer Dashboard → Weather\n• Temperature, humidity, rainfall predictions\n• Irrigation recommendations based on weather\n• Frost & storm alerts\n\nCurrent: Good conditions in North India. Rain expected in Maharashtra in 3-4 days.",
    pest: "🐛 Pest & Disease Control:\n• Aphids → Neem oil spray (5ml/L) every 7 days\n• Fungal disease → Copper-based fungicide\n• Stem borer → Pheromone traps\n• Whitefly → Yellow sticky traps\n• Root rot → Improve drainage + Trichoderma\n\nUse bio-pesticides for organic certification. Available on Marketplace!",
    organic: "🌿 Organic Farming Tips:\n• Use Vermicompost + Neem Cake as fertilizer\n• Bio-pesticides instead of chemicals\n• Crop rotation every season\n• Organic products sell 25-30% higher on E-Kisan!\n• Get certified for premium pricing\n\nOrganic products available: Moringa Powder, Mustard Oil, Neem Oil Pesticide, Vermicompost.",
    dairy: "🥛 Dairy Tips:\n• Feed balanced diet: green fodder + dry fodder + concentrate\n• Maintain hygiene during milking\n• A2 Cow Milk: ₹60/L — top seller!\n• Pure Desi Ghee: ₹580/kg — premium product\n• Fresh Paneer: ₹180/kg\n• Organic Buttermilk: ₹20/L\n\nList your dairy products on E-Kisan for direct customer access!",
    farmer: "👨‍🌾 Farmer Benefits on E-Kisan:\n• Zero commission for first 3 months\n• Instant payment after order\n• AI crop advice & weather alerts\n• Analytics dashboard with sales charts\n• Direct customer access — no middlemen\n• Add unlimited products\n• Crop diary to track farming activities\n• PDF sales reports",
    farmerdashboard: "🌾 Farmer Dashboard Features:\n• Overview: Earnings, Orders, Products, Rating\n• My Products: View/manage listed products\n• Add Product: List new products for sale\n• Orders: View all incoming orders\n• Analytics: Sales charts (Week/Month/Year)\n• Crop Diary: Track farming activities\n• Weather: 7-day forecast\n• Notifications: Order & platform alerts\n• Profile: Edit your farmer profile",
    customer: "🛍️ Customer Benefits on E-Kisan:\n• Fresh farm produce directly from farmers\n• 30% cheaper than supermarkets\n• Verified quality products\n• FREE delivery on all orders\n• Easy returns & refunds\n• Wishlist to save favorites\n• Order tracking\n• Multiple payment options",
    customerdashboard: "🛍️ Customer Dashboard Features:\n• Overview: Total Orders, Amount Spent, Wishlist\n• Browse Products: Go to Marketplace\n• My Cart: View cart items\n• My Orders: All order history\n• Track Order: Live order tracking\n• Wishlist: Saved favorite products\n• Notifications: Order updates\n• Profile: Edit your profile",
    admin: "⚙️ Admin Dashboard Features:\n• Overview: Total farmers, customers, orders, revenue\n• Farmers: View, verify, or reject farmer accounts\n• Customers: View all registered customers\n• Products: Approve or reject product listings\n• Orders: View all platform orders\n• Analytics: Revenue & growth charts\n• Reports: Download PDF reports\n• Settings: Platform configuration",
    reports: "📊 Reports & Exports (Admin):\n• Revenue Report: All orders with amounts\n• Farmer Report: All farmers with products & revenue\n• Order Report: Complete order history\n\nAll reports downloadable as PDF. Access from Admin Dashboard → Reports.",
    verify: "✅ Farmer Verification:\n• New farmers start with 'Pending' status\n• Admin reviews and verifies farmers\n• Verified farmers can list products\n• Admin Dashboard → Farmers → Verify/Reject\n• Verified badge shown on farmer profile",
    notification: "🔔 Notifications:\n• Order placed / confirmed alerts\n• Delivery status updates\n• New product approvals (farmers)\n• Platform announcements\n• Access from Dashboard → Notifications (bell icon)",
    profile: "👤 Profile Settings:\n• Edit name, email, phone, location\n• Upload profile photo\n• Change password\n• View account type (Farmer/Customer/Admin)\n• Access from Dashboard → Profile",
    search: "🔍 Search on Marketplace:\n• Use the search bar at top of Marketplace\n• Search by product name, farmer name, or category\n• Results update instantly as you type\n• Combine with filters for best results",
    filter: "🔧 Marketplace Filters:\n• Category filter (sidebar checkboxes)\n• Price range (min/max input)\n• Rating filter (4+, 4.5+ stars)\n• Category tabs at top (All, Dairy, Vegetables...)\n• Sort by: Relevance, Price Low-High, Price High-Low, Top Rated, Name A-Z",
    pincode: "📍 Delivery Pincode Check:\n• On Marketplace sidebar, find 'Check Delivery'\n• Enter your 6-digit pincode\n• See if delivery is available in your area\n• Shows estimated delivery time",
    contact: "📞 Contact E-Kisan:\n• Email: support@ekisan.com\n• WhatsApp: +91 98765 00000\n• Available 24/7\n• Or use this AI chat for instant help!\n• Admin can be reached via Admin Dashboard",
    security: "🔒 Security on E-Kisan:\n• 256-bit SSL encryption on all payments\n• Razorpay PCI-DSS compliant payment gateway\n• Passwords stored securely\n• JWT token authentication\n• No card details stored on our servers",
    refund: "↩️ Returns & Refunds:\n• Contact support within 24 hours of delivery\n• Email: support@ekisan.com\n• Refund processed within 3-5 business days\n• For damaged/wrong products — full refund\n• WhatsApp: +91 98765 00000",
    bulk: "📦 Bulk Orders:\n• Order 50kg+ for special wholesale pricing\n• Contact via Marketplace → Bulk Orders section\n• Call: +91 98765 00000\n• Email: support@ekisan.com\n• Special rates for restaurants, retailers, NGOs",
    seeds: "🌱 Seeds Available on E-Kisan:\n• Hybrid Tomato Seeds (Arka Rakshak) — ₹180/10g\n• Basmati Rice Seeds (Pusa 1121) — ₹95/kg\n• Hybrid Brinjal Seeds — ₹120/5g\n• Wheat Seeds HD-2967 — ₹55/kg\n• Onion Seeds (Nasik Red) — ₹280/100g\n\nAll certified quality seeds from trusted suppliers!",
    fertilizer: "🌱 Fertilizers on E-Kisan:\n• DAP Fertilizer 50kg — ₹1350/bag\n• Urea 45kg — ₹266/bag\n• NPK 19-19-19 Water Soluble — ₹480/kg\n• Vermicompost Organic — ₹180/5kg\n• Potassium Humate — ₹320/kg\n\nOrganic options available for certified farming!",
    equipment: "🔧 Farm Equipment on E-Kisan:\n• Knapsack Sprayer 16L — ₹850\n• Drip Irrigation Kit (1 Acre) — ₹4500\n• Soil Testing Kit — ₹650\n• Hand Weeder Tool Set — ₹320\n• Battery Operated Sprayer 12L — ₹2200\n\nAll from trusted brands like Neptune, Jain Irrigation!",
    honey: "🍯 Honey Products on E-Kisan:\n• Wild Forest Honey — ₹450/500g ⭐ Hot\n• Litchi Honey — ₹380/500g 🌿 Organic\n• Ajwain Honey — ₹420/500g\n• Multiflora Honey — ₹350/500g ✨ New\n\nAll 100% pure, no additives. Direct from beekeepers!",
    spices: "🌶️ Spices on E-Kisan:\n• Kashmiri Red Chilli — ₹280/kg ⭐ Hot\n• Organic Turmeric — ₹180/kg 🌿 Organic\n• Coriander Seeds — ₹120/kg\n• Cumin Jeera — ₹320/kg\n• Cardamom Elaichi — ₹1800/kg ⭐ Hot\n\nAll farm-fresh, directly sourced!",
    cropdiary: "📔 Crop Diary (Farmer Feature):\n• Record daily farming activities\n• Track sowing, irrigation, fertilizer, harvest dates\n• Add notes for each crop\n• Access from Farmer Dashboard → Crop Diary\n• Helps plan next season better",
    analytics: "📊 Analytics Dashboard:\n• Farmers: Sales charts (Week/Month/Year), top products, revenue trends\n• Admin: Platform revenue, user growth, category performance\n• Visual charts powered by Chart.js\n• Export data as PDF reports",
    fallback: "🤔 I can help with anything about E-Kisan! Try asking:\n• 'How to register?' or 'How to login?'\n• 'How to buy a product?'\n• 'How to sell on E-Kisan?'\n• 'What payment methods are available?'\n• 'How to track my order?'\n• 'What products are available?'\n• 'How to use crop disease detection?'\n• 'Farmer dashboard features'\n• 'Customer dashboard features'\n• 'Admin features'\n• 'Contact support'"
  },
  hi: {
    greeting: "नमस्ते! 🙏 मैं किसान AI हूँ। E-Kisan के बारे में कुछ भी पूछें — रजिस्टर, लॉगिन, खरीदना, बेचना, पेमेंट, डिलीवरी, फसल, मौसम!",
    ekisan: "🌿 E-Kisan भारत का स्मार्ट कृषि-तकनीक मंच है जो किसानों को सीधे ग्राहकों से जोड़ता है — कोई बिचौलिया नहीं, उचित मूल्य, तत्काल भुगतान!",
    features: "✨ E-Kisan की विशेषताएं:\n• सीधा बाज़ार (Marketplace)\n• AI चैटबॉट\n• फसल रोग पहचान\n• मौसम पूर्वानुमान\n• Analytics Dashboard\n• Razorpay सुरक्षित भुगतान\n• किसान और ग्राहक डैशबोर्ड\n• Admin Panel\n• ऑर्डर ट्रैकिंग\n• PDF रिपोर्ट",
    register: "📝 रजिस्टर कैसे करें:\n1. auth.html पर जाएं या 'Get Started' क्लिक करें\n2. 'Register' टैब क्लिक करें\n3. नाम, ईमेल, पासवर्ड भरें\n4. भूमिका चुनें: किसान / ग्राहक\n5. Register क्लिक करें — हो गया!\n\nया Demo Login बटन से तुरंत एक्सेस करें।",
    login: "🔐 लॉगिन कैसे करें:\n1. auth.html पर जाएं\n2. ईमेल और पासवर्ड डालें\n3. Login क्लिक करें\n\nDemo अकाउंट:\n• Farmer Demo — किसान एक्सेस\n• Customer Demo — ग्राहक एक्सेस\n• Admin Demo — एडमिन एक्सेस\n\nपासवर्ड भूल गए? 'Forgot Password' क्लिक करें।",
    forgotpassword: "🔑 पासवर्ड भूल गए:\n1. auth.html (लॉगिन पेज) पर जाएं\n2. 'Forgot Password?' लिंक क्लिक करें\n3. अपना रजिस्टर्ड ईमेल डालें\n4. नया पासवर्ड सेट करें\n5. सफलता संदेश → लॉगिन पेज पर redirect",
    demoaccounts: "🎭 Demo अकाउंट:\n• Farmer Demo: farmer@ekisan.com\n• Customer Demo: customer@ekisan.com\n• Admin Demo: admin@ekisan.com\n\nauth.html पर Demo बटन क्लिक करें!",
    buy: "🛒 E-Kisan पर खरीदारी:\n1. Marketplace पर जाएं\n2. उत्पाद खोजें या ब्राउज़ करें\n3. श्रेणी, मूल्य, रेटिंग से फ़िल्टर करें\n4. 'Add to Cart' या 'Buy Now' क्लिक करें\n5. डिलीवरी पता डालें\n6. UPI / Card / Net Banking से भुगतान करें\n7. ऑर्डर कन्फर्म — हो गया!\n\nसभी ऑर्डर पर मुफ्त डिलीवरी!",
    sell: "🌾 E-Kisan पर बेचें:\n1. किसान के रूप में रजिस्टर करें\n2. Farmer Dashboard में जाएं\n3. 'Add Product' क्लिक करें\n4. नाम, श्रेणी, मूल्य, विवरण भरें\n5. Publish करें\n6. उत्पाद Marketplace पर लाइव!",
    cart: "🛒 कार्ट:\n• कई उत्पाद जोड़ें\n• +/- से मात्रा बदलें\n• कभी भी हटाएं\n• सभी ऑर्डर पर मुफ्त डिलीवरी\n• UPI, Card, Net Banking से checkout",
    payment: "💳 भुगतान विकल्प:\n• UPI (GPay, PhonePe, Paytm, BHIM)\n• Credit / Debit Card\n• Net Banking\n• Digital Wallets\n\nRazorpay द्वारा 256-bit SSL सुरक्षा। किसानों को तत्काल भुगतान!",
    upi: "📱 UPI भुगतान:\n1. Checkout पर UPI चुनें\n2. UPI पेमेंट पेज खुलेगा\n3. UPI ID डालें या QR स्कैन करें\n4. भुगतान कन्फर्म करें\n5. ऑर्डर स्वचालित रूप से placed!\n\nGPay, PhonePe, Paytm, BHIM सभी supported।",
    delivery: "🚚 डिलीवरी:\n• सभी ऑर्डर पर मुफ्त डिलीवरी\n• स्थानीय: 1-2 दिन\n• अन्य राज्य: 2-4 दिन\n• Customer Dashboard से लाइव ट्रैक करें",
    track: "📦 ऑर्डर ट्रैक करें:\n1. Customer Dashboard में जाएं\n2. 'Track Order' क्लिक करें\n3. Order ID डालें\n4. रियल-टाइम स्टेटस देखें!",
    orders: "📋 मेरे ऑर्डर:\n• सभी पुराने और वर्तमान ऑर्डर देखें\n• Order ID, उत्पाद, राशि, स्टेटस, तारीख\n• Customer Dashboard → My Orders",
    wishlist: "❤️ Wishlist:\n• किसी भी उत्पाद पर दिल आइकन क्लिक करें\n• Customer Dashboard → Wishlist में देखें\n• कभी भी कार्ट में जोड़ें",
    price: "📊 वर्तमान कीमतें:\n• A2 गाय का दूध: ₹60/L\n• देसी घी: ₹580/kg\n• कश्मीरी सेब: ₹120/kg\n• अल्फांसो आम: ₹350/दर्जन\n• जैविक गेहूं: ₹45/kg\n• बासमती चावल: ₹85/kg\n• जंगली शहद: ₹450/500g",
    market: "📈 Marketplace:\n• 60+ उत्पाद, 11 श्रेणियां\n• श्रेणी, मूल्य, रेटिंग से फ़िल्टर\n• किसी भी उत्पाद या किसान को खोजें\n• Pincode से डिलीवरी जांचें",
    categories: "🗂️ उत्पाद श्रेणियां:\n1. 🥛 डेयरी\n2. 🥦 सब्जियां\n3. 🍎 फल\n4. 🌾 अनाज\n5. 🌶️ मसाले\n6. 🌿 जैविक\n7. 🍯 शहद\n8. 🌱 बीज\n9. 📦 उर्वरक\n10. 💚 कीटनाशक\n11. 🔧 उपकरण",
    crop: "🌾 फसल सिफारिशें:\n• रबी: गेहूं, सरसों, चना, मटर\n• खरीफ: धान, मक्का, सोयाबीन, कपास\n• उच्च मांग: टमाटर, प्याज, ब्रोकली\n\nHome page पर Crop Disease Detection से फसल रोग पहचानें!",
    cropdetection: "🔬 फसल रोग पहचान:\n1. Home page (index.html) पर जाएं\n2. 'Crop Disease Detection' सेक्शन खोजें\n3. फसल की पत्ती की फोटो अपलोड करें\n4. AI रोग पहचानेगा\n5. उपचार और रोकथाम के सुझाव पाएं!",
    weather: "⛅ मौसम:\n• Farmer Dashboard → Weather में 7-दिन का पूर्वानुमान\n• तापमान, नमी, वर्षा की भविष्यवाणी\n• सिंचाई सिफारिशें\n• ठंढ और तूफान अलर्ट",
    pest: "🐛 कीट नियंत्रण:\n• एफिड्स → नीम तेल (5ml/L) हर 7 दिन\n• फंगल रोग → तांबे का फफूंदनाशक\n• तना छेदक → फेरोमोन ट्रैप\n• जड़ सड़न → Trichoderma\n\nMarketplace पर जैव-कीटनाशक उपलब्ध!",
    organic: "🌿 जैविक खेती:\n• वर्मीकम्पोस्ट + नीम केक उर्वरक\n• जैव-कीटनाशक\n• फसल चक्र\n• E-Kisan पर जैविक उत्पाद 25-30% अधिक बिकते हैं!",
    dairy: "🥛 डेयरी:\n• A2 गाय का दूध: ₹60/L\n• देसी घी: ₹580/kg\n• ताजा पनीर: ₹180/kg\n• जैविक छाछ: ₹20/L\n\nE-Kisan पर अपने डेयरी उत्पाद सूचीबद्ध करें!",
    farmer: "👨‍🌾 किसान लाभ:\n• पहले 3 महीने शून्य कमीशन\n• तत्काल भुगतान\n• AI फसल सलाह\n• मौसम अलर्ट\n• Analytics Dashboard\n• सीधे ग्राहक एक्सेस",
    farmerdashboard: "🌾 Farmer Dashboard:\n• Overview: कमाई, ऑर्डर, उत्पाद, रेटिंग\n• My Products: उत्पाद प्रबंधन\n• Add Product: नया उत्पाद जोड़ें\n• Orders: आने वाले ऑर्डर\n• Analytics: बिक्री चार्ट\n• Crop Diary: खेती गतिविधियां\n• Weather: 7-दिन पूर्वानुमान",
    customer: "🛍️ ग्राहक लाभ:\n• ताजा खेत उपज\n• सुपरमार्केट से 30% सस्ता\n• सत्यापित गुणवत्ता\n• मुफ्त डिलीवरी\n• आसान रिटर्न",
    customerdashboard: "🛍️ Customer Dashboard:\n• Overview: ऑर्डर, खर्च, Wishlist\n• Browse Products: Marketplace\n• My Cart: कार्ट आइटम\n• My Orders: ऑर्डर इतिहास\n• Track Order: लाइव ट्रैकिंग\n• Wishlist: पसंदीदा उत्पाद",
    admin: "⚙️ Admin Dashboard:\n• Overview: किसान, ग्राहक, ऑर्डर, राजस्व\n• Farmers: सत्यापन/अस्वीकृति\n• Products: अनुमोदन/अस्वीकृति\n• Orders: सभी ऑर्डर\n• Analytics: राजस्व चार्ट\n• Reports: PDF रिपोर्ट",
    reports: "📊 रिपोर्ट (Admin):\n• Revenue Report: सभी ऑर्डर\n• Farmer Report: किसान डेटा\n• Order Report: ऑर्डर इतिहास\n\nAdmin Dashboard → Reports से PDF डाउनलोड करें।",
    contact: "📞 संपर्क:\n• Email: support@ekisan.com\n• WhatsApp: +91 98765 00000\n• 24/7 उपलब्ध",
    security: "🔒 सुरक्षा:\n• 256-bit SSL एन्क्रिप्शन\n• Razorpay PCI-DSS compliant\n• JWT token authentication",
    refund: "↩️ रिटर्न और रिफंड:\n• डिलीवरी के 24 घंटे के भीतर संपर्क करें\n• Email: support@ekisan.com\n• 3-5 दिन में रिफंड\n• क्षतिग्रस्त/गलत उत्पाद — पूर्ण रिफंड",
    bulk: "📦 बल्क ऑर्डर:\n• 50kg+ के लिए विशेष थोक मूल्य\n• Marketplace → Bulk Orders\n• Call: +91 98765 00000",
    seeds: "🌱 बीज:\n• हाइब्रिड टमाटर बीज — ₹180/10g\n• बासमती चावल बीज — ₹95/kg\n• गेहूं बीज HD-2967 — ₹55/kg\n• प्याज बीज — ₹280/100g",
    fertilizer: "🌱 उर्वरक:\n• DAP 50kg — ₹1350/bag\n• यूरिया 45kg — ₹266/bag\n• NPK 19-19-19 — ₹480/kg\n• वर्मीकम्पोस्ट — ₹180/5kg",
    equipment: "🔧 उपकरण:\n• Knapsack Sprayer 16L — ₹850\n• Drip Irrigation Kit — ₹4500\n• Soil Testing Kit — ₹650\n• Battery Sprayer 12L — ₹2200",
    honey: "🍯 शहद:\n• जंगली शहद — ₹450/500g\n• लीची शहद — ₹380/500g\n• अजवाइन शहद — ₹420/500g\n• Multiflora शहद — ₹350/500g",
    spices: "🌶️ मसाले:\n• कश्मीरी लाल मिर्च — ₹280/kg\n• जैविक हल्दी — ₹180/kg\n• धनिया बीज — ₹120/kg\n• जीरा — ₹320/kg\n• इलायची — ₹1800/kg",
    cropdiary: "📔 Crop Diary:\n• दैनिक खेती गतिविधियां रिकॉर्ड करें\n• बुवाई, सिंचाई, उर्वरक, कटाई तारीखें\n• Farmer Dashboard → Crop Diary",
    analytics: "📊 Analytics:\n• किसान: बिक्री चार्ट, शीर्ष उत्पाद\n• Admin: प्लेटफॉर्म राजस्व, उपयोगकर्ता वृद्धि\n• PDF रिपोर्ट निर्यात करें",
    notification: "🔔 सूचनाएं:\n• ऑर्डर placed/confirmed अलर्ट\n• डिलीवरी स्टेटस अपडेट\n• नए उत्पाद अनुमोदन\n• Dashboard → Notifications (bell icon)",
    profile: "👤 प्रोफाइल:\n• नाम, ईमेल, फोन, स्थान संपादित करें\n• प्रोफाइल फोटो अपलोड करें\n• पासवर्ड बदलें\n• Dashboard → Profile",
    search: "🔍 खोज:\n• Marketplace के शीर्ष पर search bar\n• उत्पाद नाम, किसान नाम, श्रेणी से खोजें",
    filter: "🔧 फ़िल्टर:\n• श्रेणी फ़िल्टर (sidebar)\n• मूल्य सीमा\n• रेटिंग फ़िल्टर\n• Sort: मूल्य, रेटिंग, नाम",
    pincode: "📍 Pincode जांच:\n• Marketplace sidebar → 'Check Delivery'\n• 6-अंकीय pincode डालें\n• डिलीवरी उपलब्धता देखें",
    verify: "✅ किसान सत्यापन:\n• नए किसान 'Pending' स्टेटस से शुरू\n• Admin समीक्षा और सत्यापन करता है\n• Admin Dashboard → Farmers → Verify",
    fallback: "🤔 मैं E-Kisan के बारे में कुछ भी बता सकता हूँ! पूछें:\n• 'रजिस्टर कैसे करें?'\n• 'खरीदारी कैसे करें?'\n• 'बेचना कैसे है?'\n• 'पेमेंट कैसे करें?'\n• 'ऑर्डर ट्रैक करें'\n• 'किसान डैशबोर्ड'\n• 'ग्राहक डैशबोर्ड'"
  },
  mr: {
    greeting: "नमस्कार! 🙏 मी किसान AI आहे. E-Kisan बद्दल काहीही विचारा — नोंदणी, लॉगिन, खरेदी, विक्री, पेमेंट, डिलिव्हरी, पीक, हवामान!",
    ekisan: "🌿 E-Kisan हे भारताचे स्मार्ट कृषी-तंत्रज्ञान व्यासपीठ आहे जे शेतकऱ्यांना थेट ग्राहकांशी जोडते — दलाल नाही, योग्य किंमती, त्वरित पेमेंट!",
    features: "✨ E-Kisan वैशिष्ट्ये:\n• थेट बाजारपेठ\n• AI चॅटबॉट\n• पीक रोग ओळख\n• हवामान अंदाज\n• Analytics Dashboard\n• Razorpay सुरक्षित पेमेंट\n• शेतकरी आणि ग्राहक डॅशबोर्ड\n• Admin Panel\n• ऑर्डर ट्रॅकिंग",
    register: "📝 नोंदणी कशी करावी:\n1. auth.html वर जा किंवा 'Get Started' क्लिक करा\n2. 'Register' टॅब क्लिक करा\n3. नाव, ईमेल, पासवर्ड भरा\n4. भूमिका निवडा: शेतकरी / ग्राहक\n5. Register क्लिक करा — झाले!\n\nकिंवा Demo Login बटणाने त्वरित प्रवेश करा.",
    login: "🔐 लॉगिन कसे करावे:\n1. auth.html वर जा\n2. ईमेल आणि पासवर्ड टाका\n3. Login क्लिक करा\n\nDemo अकाउंट:\n• Farmer Demo\n• Customer Demo\n• Admin Demo\n\nपासवर्ड विसरलात? 'Forgot Password' क्लिक करा.",
    forgotpassword: "🔑 पासवर्ड विसरलात:\n1. auth.html वर जा\n2. 'Forgot Password?' लिंक क्लिक करा\n3. नोंदणीकृत ईमेल टाका\n4. नवीन पासवर्ड सेट करा\n5. यश संदेश → लॉगिन पेजवर redirect",
    demoaccounts: "🎭 Demo अकाउंट:\n• Farmer Demo: farmer@ekisan.com\n• Customer Demo: customer@ekisan.com\n• Admin Demo: admin@ekisan.com",
    buy: "🛒 E-Kisan वर खरेदी:\n1. Marketplace वर जा\n2. उत्पादने शोधा किंवा ब्राउझ करा\n3. श्रेणी, किंमत, रेटिंगनुसार फिल्टर करा\n4. 'Add to Cart' किंवा 'Buy Now' क्लिक करा\n5. डिलिव्हरी पत्ता टाका\n6. UPI / Card / Net Banking ने पेमेंट करा\n7. ऑर्डर confirm — झाले!\n\nसर्व ऑर्डरवर मोफत डिलिव्हरी!",
    sell: "🌾 E-Kisan वर विका:\n1. शेतकरी म्हणून नोंदणी करा\n2. Farmer Dashboard मध्ये जा\n3. 'Add Product' क्लिक करा\n4. नाव, श्रेणी, किंमत, वर्णन भरा\n5. Publish करा\n6. उत्पादन Marketplace वर live!",
    cart: "🛒 कार्ट:\n• अनेक उत्पादने जोडा\n• +/- ने प्रमाण बदला\n• कधीही काढा\n• सर्व ऑर्डरवर मोफत डिलिव्हरी",
    payment: "💳 पेमेंट पर्याय:\n• UPI (GPay, PhonePe, Paytm)\n• Credit / Debit Card\n• Net Banking\n• Digital Wallets\n\nRazorpay द्वारे 256-bit SSL सुरक्षा!",
    upi: "📱 UPI पेमेंट:\n1. Checkout वर UPI निवडा\n2. UPI पेमेंट पेज उघडेल\n3. UPI ID टाका किंवा QR स्कॅन करा\n4. पेमेंट confirm करा\n5. ऑर्डर आपोआप placed!",
    delivery: "🚚 डिलिव्हरी:\n• सर्व ऑर्डरवर मोफत डिलिव्हरी\n• स्थानिक: 1-2 दिवस\n• इतर राज्ये: 2-4 दिवस\n• Customer Dashboard वरून live track करा",
    track: "📦 ऑर्डर ट्रॅक करा:\n1. Customer Dashboard मध्ये जा\n2. 'Track Order' क्लिक करा\n3. Order ID टाका\n4. Real-time status पहा!",
    orders: "📋 माझे ऑर्डर:\n• सर्व जुने आणि सध्याचे ऑर्डर पहा\n• Customer Dashboard → My Orders",
    wishlist: "❤️ Wishlist:\n• कोणत्याही उत्पादनावर हृदय आयकॉन क्लिक करा\n• Customer Dashboard → Wishlist मध्ये पहा",
    price: "📊 सध्याच्या किंमती:\n• A2 गाईचे दूध: ₹60/L\n• देशी तूप: ₹580/kg\n• काश्मीरी सफरचंद: ₹120/kg\n• अल्फांसो आंबा: ₹350/डझन\n• जैविक गहू: ₹45/kg\n• बासमती तांदूळ: ₹85/kg\n• जंगली मध: ₹450/500g",
    market: "📈 Marketplace:\n• 60+ उत्पादने, 11 श्रेणी\n• श्रेणी, किंमत, रेटिंगनुसार फिल्टर\n• कोणतेही उत्पादन किंवा शेतकरी शोधा\n• Pincode ने डिलिव्हरी तपासा",
    categories: "🗂️ उत्पादन श्रेणी:\n1. 🥛 दुग्धजन्य\n2. 🥦 भाज्या\n3. 🍎 फळे\n4. 🌾 धान्य\n5. 🌶️ मसाले\n6. 🌿 सेंद्रिय\n7. 🍯 मध\n8. 🌱 बियाणे\n9. 📦 खते\n10. 💚 कीटकनाशके\n11. 🔧 उपकरणे",
    crop: "🌾 पीक शिफारसी:\n• रब्बी: गहू, मोहरी, हरभरा\n• खरीप: भात, मका, सोयाबीन\n• जास्त मागणी: टोमॅटो, कांदा, ब्रोकोली\n\nHome page वर Crop Disease Detection वापरा!",
    cropdetection: "🔬 पीक रोग ओळख:\n1. Home page (index.html) वर जा\n2. 'Crop Disease Detection' विभाग शोधा\n3. पिकाच्या पानाचा फोटो अपलोड करा\n4. AI रोग ओळखेल\n5. उपचार आणि प्रतिबंध सुचवेल!",
    weather: "⛅ हवामान:\n• Farmer Dashboard → Weather मध्ये 7-दिवसांचा अंदाज\n• तापमान, आर्द्रता, पाऊस अंदाज\n• सिंचन शिफारसी",
    pest: "🐛 कीड नियंत्रण:\n• मावा → कडुनिंब तेल (5ml/L) दर 7 दिवस\n• बुरशीजन्य रोग → तांबे-आधारित बुरशीनाशक\n• खोड किडा → फेरोमोन सापळे\n\nMarketplace वर जैव-कीटकनाशके उपलब्ध!",
    organic: "🌿 सेंद्रिय शेती:\n• गांडूळ खत + कडुनिंब केक\n• जैव-कीटकनाशके\n• पीक फेरपालट\n• E-Kisan वर सेंद्रिय उत्पादने 25-30% जास्त विकतात!",
    dairy: "🥛 दुग्धजन्य:\n• A2 गाईचे दूध: ₹60/L\n• देशी तूप: ₹580/kg\n• ताजे पनीर: ₹180/kg\n• सेंद्रिय ताक: ₹20/L",
    farmer: "👨‍🌾 शेतकरी फायदे:\n• पहिले 3 महिने शून्य कमिशन\n• त्वरित पेमेंट\n• AI पीक सल्ला\n• हवामान अलर्ट\n• Analytics Dashboard\n• थेट ग्राहक प्रवेश",
    farmerdashboard: "🌾 Farmer Dashboard:\n• Overview: कमाई, ऑर्डर, उत्पादने, रेटिंग\n• My Products: उत्पादन व्यवस्थापन\n• Add Product: नवीन उत्पादन जोडा\n• Orders: येणारे ऑर्डर\n• Analytics: विक्री चार्ट\n• Crop Diary: शेती क्रियाकलाप\n• Weather: 7-दिवस अंदाज",
    customer: "🛍️ ग्राहक फायदे:\n• ताजी शेती उत्पादने\n• सुपरमार्केटपेक्षा 30% स्वस्त\n• सत्यापित दर्जा\n• मोफत डिलिव्हरी\n• सहज परतावा",
    customerdashboard: "🛍️ Customer Dashboard:\n• Overview: ऑर्डर, खर्च, Wishlist\n• Browse Products: Marketplace\n• My Cart: कार्ट आयटम\n• My Orders: ऑर्डर इतिहास\n• Track Order: Live tracking\n• Wishlist: आवडती उत्पादने",
    admin: "⚙️ Admin Dashboard:\n• Overview: शेतकरी, ग्राहक, ऑर्डर, महसूल\n• Farmers: सत्यापन/नकार\n• Products: मंजुरी/नकार\n• Orders: सर्व ऑर्डर\n• Analytics: महसूल चार्ट\n• Reports: PDF अहवाल",
    reports: "📊 अहवाल (Admin):\n• Revenue Report\n• Farmer Report\n• Order Report\n\nAdmin Dashboard → Reports मधून PDF डाउनलोड करा.",
    contact: "📞 संपर्क:\n• Email: support@ekisan.com\n• WhatsApp: +91 98765 00000\n• 24/7 उपलब्ध",
    security: "🔒 सुरक्षा:\n• 256-bit SSL एन्क्रिप्शन\n• Razorpay PCI-DSS compliant\n• JWT token authentication",
    refund: "↩️ परतावा:\n• डिलिव्हरीच्या 24 तासांत संपर्क करा\n• Email: support@ekisan.com\n• 3-5 दिवसांत परतावा",
    bulk: "📦 बल्क ऑर्डर:\n• 50kg+ साठी विशेष घाऊक किंमत\n• Marketplace → Bulk Orders\n• Call: +91 98765 00000",
    seeds: "🌱 बियाणे:\n• हायब्रिड टोमॅटो बियाणे — ₹180/10g\n• बासमती तांदूळ बियाणे — ₹95/kg\n• गहू बियाणे HD-2967 — ₹55/kg\n• कांदा बियाणे — ₹280/100g",
    fertilizer: "🌱 खते:\n• DAP 50kg — ₹1350/bag\n• युरिया 45kg — ₹266/bag\n• NPK 19-19-19 — ₹480/kg\n• गांडूळ खत — ₹180/5kg",
    equipment: "🔧 उपकरणे:\n• Knapsack Sprayer 16L — ₹850\n• Drip Irrigation Kit — ₹4500\n• Soil Testing Kit — ₹650\n• Battery Sprayer 12L — ₹2200",
    honey: "🍯 मध:\n• जंगली मध — ₹450/500g\n• लीची मध — ₹380/500g\n• अजवाइन मध — ₹420/500g\n• Multiflora मध — ₹350/500g",
    spices: "🌶️ मसाले:\n• काश्मीरी लाल मिरची — ₹280/kg\n• सेंद्रिय हळद — ₹180/kg\n• धणे — ₹120/kg\n• जिरे — ₹320/kg\n• वेलची — ₹1800/kg",
    cropdiary: "📔 Crop Diary:\n• दैनंदिन शेती क्रियाकलाप नोंदवा\n• पेरणी, सिंचन, खत, कापणी तारखा\n• Farmer Dashboard → Crop Diary",
    analytics: "📊 Analytics:\n• शेतकरी: विक्री चार्ट, शीर्ष उत्पादने\n• Admin: व्यासपीठ महसूल, वापरकर्ता वाढ\n• PDF अहवाल निर्यात करा",
    notification: "🔔 सूचना:\n• ऑर्डर placed/confirmed अलर्ट\n• डिलिव्हरी स्टेटस अपडेट\n• Dashboard → Notifications (bell icon)",
    profile: "👤 प्रोफाइल:\n• नाव, ईमेल, फोन, स्थान संपादित करा\n• प्रोफाइल फोटो अपलोड करा\n• पासवर्ड बदला\n• Dashboard → Profile",
    search: "🔍 शोध:\n• Marketplace च्या शीर्षावर search bar\n• उत्पादन नाव, शेतकरी नाव, श्रेणीनुसार शोधा",
    filter: "🔧 फिल्टर:\n• श्रेणी फिल्टर (sidebar)\n• किंमत श्रेणी\n• रेटिंग फिल्टर\n• Sort: किंमत, रेटिंग, नाव",
    pincode: "📍 Pincode तपासणी:\n• Marketplace sidebar → 'Check Delivery'\n• 6-अंकी pincode टाका\n• डिलिव्हरी उपलब्धता पहा",
    verify: "✅ शेतकरी सत्यापन:\n• नवीन शेतकरी 'Pending' स्टेटसने सुरू\n• Admin पुनरावलोकन आणि सत्यापन\n• Admin Dashboard → Farmers → Verify",
    fallback: "🤔 मी E-Kisan बद्दल काहीही सांगू शकतो! विचारा:\n• 'नोंदणी कशी करावी?'\n• 'खरेदी कशी करावी?'\n• 'विक्री कशी करावी?'\n• 'पेमेंट कसे करावे?'\n• 'ऑर्डर ट्रॅक करा'\n• 'शेतकरी डॅशबोर्ड'\n• 'ग्राहक डॅशबोर्ड'"
  }
};


function detectLang(msg) {
  if (/[\u0900-\u097F]/.test(msg)) {
    var marathiWords = ['आहे','आहेत','करा','करतो','आणि','मला','तुम्ही','काय','कसे','कुठे','नाही','होय','शेती','शेतकरी','किंमत','मोफत','पहा','जा','वापरा'];
    var hindiWords = ['है','हैं','करें','करता','और','मुझे','आप','क्या','कैसे','कहाँ','नहीं','हाँ','खेती','किसान','कीमत','मुफ्त','देखें','जाएं'];
    var mrCount = marathiWords.filter(function(w){ return msg.includes(w); }).length;
    var hiCount = hindiWords.filter(function(w){ return msg.includes(w); }).length;
    return mrCount >= hiCount ? 'mr' : 'hi';
  }
  return 'en';
}

function getReply(msg) {
  var lang = chatbotLang !== 'auto' ? chatbotLang : detectLang(msg);
  var L = R[lang] || R.en;
  var m = msg.toLowerCase();

  // Greetings
  if (m.match(/\b(hello|hi|hey|namaste|namaskar|नमस्ते|नमस्कार|नमस्कार)\b/)) return L.greeting;

  // About E-Kisan
  if (m.match(/what is ekisan|about ekisan|ekisan kya|ekisan che|e-kisan platform|what is this|platform kya|platform che|tell me about/)) return L.ekisan;

  // Features
  if (m.match(/feature|suvidha|visheshta|वैशिष्ट्य|विशेषता|what can|capabilities|functions/)) return L.features;

  // Register / Signup
  if (m.match(/register|signup|sign up|join|create account|new account|नोंदणी|पंजीकरण|account kasa|account kaise/)) return L.register;

  // Login / Sign in
  if (m.match(/\blogin\b|sign in|log in|लॉगिन|साइन इन|how to login|kaise login|kasa login/)) return L.login;

  // Forgot password
  if (m.match(/forgot|forget|password reset|reset password|change password|पासवर्ड भूल|पासवर्ड विसर|bhool gaya|visarla/)) return L.forgotpassword;

  // Demo accounts
  if (m.match(/demo|demo account|demo login|test account|try|sample login/)) return L.demoaccounts;

  // Buy / Purchase / Order
  if (m.match(/\bbuy\b|purchase|how to order|place order|kharedi|खरेदी|खरीद|shopping|shop|kaise kharide|kasa kharedi/)) return L.buy;

  // Sell / List product
  if (m.match(/\bsell\b|selling|vikri|विक्री|बेचना|list product|add product|publish product|how to sell|kaise beche|kasa vika/)) return L.sell;

  // Cart
  if (m.match(/\bcart\b|shopping cart|add to cart|kart|टोपली|कार्ट/)) return L.cart;

  // Payment
  if (m.match(/payment|pay|upi|razorpay|card|net banking|wallet|पेमेंट|भुगतान|how to pay|kaise pay|kasa pay/)) return L.payment;

  // UPI specifically
  if (m.match(/\bupi\b|gpay|google pay|phonepe|paytm|bhim|qr code|qr scan/)) return L.upi;

  // Delivery
  if (m.match(/deliver|shipping|dispatch|डिलिव्हरी|डिलीवरी|free delivery|muft delivery|kitne din/)) return L.delivery;

  // Track order
  if (m.match(/track|tracking|where is my order|order status|ऑर्डर कुठे|ऑर्डर कहाँ/)) return L.track;

  // My orders
  if (m.match(/my orders|order history|past orders|माझे ऑर्डर|मेरे ऑर्डर/)) return L.orders;

  // Wishlist
  if (m.match(/wishlist|wish list|favorite|favourite|saved|heart|आवडते|पसंदीदा/)) return L.wishlist;

  // Price / Rates
  if (m.match(/price|rate|cost|किंमत|कीमत|bhav|भाव|how much|kitna|kiti|दर/)) return L.price;

  // Marketplace / Market
  if (m.match(/marketplace|market|बाजार|मार्केट|bazaar|shop online/)) return L.market;

  // Categories
  if (m.match(/categor|श्रेणी|category|type of product|what products|कोणते उत्पाद|कौन से उत्पाद/)) return L.categories;

  // Crop advice
  if (m.match(/\bcrop\b|pik|फसल|पीक|grow|sow|plant|harvest|season|rabi|kharif|खरीफ|रबी/)) return L.crop;

  // Crop disease detection
  if (m.match(/disease detect|crop detect|leaf|photo upload|identify disease|रोग ओळख|रोग पहचान|crop photo|plant disease/)) return L.cropdetection;

  // Weather
  if (m.match(/weather|rain|hawa|हवामान|मौसम|forecast|temperature|humidity|barish|पाऊस/)) return L.weather;

  // Pest / Disease
  if (m.match(/pest|insect|kida|कीड|कीट|fungal|aphid|borer|spray|neem|disease control/)) return L.pest;

  // Organic
  if (m.match(/organic|sendra|सेंद्रिय|जैविक|natural|vermicompost|bio|certification/)) return L.organic;

  // Dairy
  if (m.match(/dairy|diary|milk|ghee|paneer|butter|doodh|दूध|तूप|घी|cow|गाय|makhan|buttermilk/)) return L.dairy;

  // Farmer benefits / info
  if (m.match(/farmer benefit|shetkari|शेतकरी|किसान benefit|zero commission|no middleman|farmer advantage/)) return L.farmer;

  // Farmer dashboard
  if (m.match(/farmer dashboard|farmer panel|farming tools|crop diary|add product|my products|farmer features/)) return L.farmerdashboard;

  // Customer benefits
  if (m.match(/customer benefit|buyer benefit|grahak|ग्राहक benefit|customer advantage/)) return L.customer;

  // Customer dashboard
  if (m.match(/customer dashboard|customer panel|my cart|my orders|browse products|customer features/)) return L.customerdashboard;

  // Admin
  if (m.match(/admin|administrator|admin dashboard|admin panel|admin features|platform manage/)) return L.admin;

  // Reports
  if (m.match(/report|pdf|download report|revenue report|farmer report|order report|export/)) return L.reports;

  // Verify farmer
  if (m.match(/verify|verification|approve farmer|pending farmer|farmer status|सत्यापन|सत्यापित/)) return L.verify;

  // Notifications
  if (m.match(/notification|alert|bell|सूचना|अलर्ट|notify/)) return L.notification;

  // Profile
  if (m.match(/profile|edit profile|update profile|photo|avatar|प्रोफाइल|account settings/)) return L.profile;

  // Search
  if (m.match(/search|find product|खोज|शोध|how to search/)) return L.search;

  // Filter
  if (m.match(/filter|sort|फ़िल्टर|फिल्टर|sort by|price filter|rating filter/)) return L.filter;

  // Pincode
  if (m.match(/pincode|pin code|zip|delivery area|serviceable|check delivery/)) return L.pincode;

  // Security
  if (m.match(/security|safe|secure|ssl|encrypt|trust|scam|fraud|सुरक्षा/)) return L.security;

  // Refund / Return
  if (m.match(/refund|return|cancel|money back|परतावा|वापस|रिफंड/)) return L.refund;

  // Bulk order
  if (m.match(/bulk|wholesale|large order|50kg|बल्क|घाऊक|थोक/)) return L.bulk;

  // Seeds
  if (m.match(/\bseed|बियाणे|बीज|tomato seed|rice seed|wheat seed|onion seed/)) return L.seeds;

  // Fertilizer
  if (m.match(/fertilizer|fertiliser|dap|urea|npk|खत|उर्वरक|vermicompost/)) return L.fertilizer;

  // Equipment
  if (m.match(/equipment|sprayer|drip|irrigation|soil test|weeder|उपकरण|यंत्र/)) return L.equipment;

  // Honey
  if (m.match(/honey|मध|शहद|forest honey|litchi honey|ajwain honey/)) return L.honey;

  // Spices
  if (m.match(/spice|chilli|turmeric|cumin|cardamom|coriander|मसाले|हळद|जिरे|वेलची/)) return L.spices;

  // Crop diary
  if (m.match(/crop diary|diary|farming log|activity log|record farming|पीक डायरी|फसल डायरी/)) return L.cropdiary;

  // Analytics
  if (m.match(/analytics|chart|graph|sales chart|revenue chart|statistics|stats|विश्लेषण/)) return L.analytics;

  // Contact
  if (m.match(/contact|support|help|मदत|मदद|phone|email|whatsapp|helpline/)) return L.contact;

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
  div.innerHTML = '<div class="msg-bubble">' + text.replace(/\n/g, '<br>') + '</div>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}
