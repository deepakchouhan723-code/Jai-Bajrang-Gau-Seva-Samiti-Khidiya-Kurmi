/* ==========================================================================
   जय बजरंग गौ-सेवा समिति, खिड़िया कुर्मी
   Bilingual Data & Interactive Application (हिन्दी · English · Both)
   Verified figures from official committee posters:
     - आवक राशि (Income Poster):      ₹54,58,311
     - जावक खर्च (Expense Poster):    ₹58,92,500 (25 line items)
     - शेष कमी (Net Funding Gap):     -₹4,34,189
   ========================================================================== */

(() => {
  "use strict";

  const TOTAL_INCOME = 5458311;
  // Set to your deployed backend URL (e.g. "https://your-api.onrender.com") when hosting frontend on GitHub Pages
  const API_BASE = "";

  // Bilingual UI copy dictionary
  const UI_TEXT = {
    topMotto: {
      hi: "समस्त गौ-सेवक दानदाताओं द्वारा क्षेत्रीय योगदान",
      en: "Regional Contribution by All Gau-Sevak Donors"
    },
    topMeta: {
      hi: "ग्राम: खिड़िया कुर्मी · सार्वजनिक आय-व्यय पारदर्शिता पोर्टल",
      en: "Village: Khidiya Kurmi · Public Financial Transparency Portal"
    },
    mapLinkShort: { hi: "📍 लोकेशन देखें", en: "View Location" },
    mapDirectionsBtn: { hi: "📍 Google Maps पर रास्ता देखें", en: "Open in Google Maps" },
    mapBannerTitle: { hi: "गौशाला स्थल — Google Maps लोकेशन", en: "Gaushala Location on Google Maps" },
    mapBannerDesc: {
      hi: "जय बजरंग गौ-सेवा समिति, खिड़िया कुर्मी तक सीधे पहुँचने के लिए Google Maps खोलें।",
      en: "Open Google Maps directly for turn-by-turn directions to Jai Bajrang Gau-Seva Samiti, Khidiya Kurmi."
    },
    brandTitle: {
      hi: "जय बजरंग गौ-सेवा समिति",
      en: "Jai Bajrang Gau-Seva Samiti"
    },
    brandSub: {
      hi: "खिड़िया कुर्मी · गौशाला निर्माण विवरण",
      en: "Khidiya Kurmi · Gaushala Construction Record"
    },
    navHome: { hi: "होम", en: "Home" },
    navPortal: { hi: "पोर्टल", en: "Portal" },
    navDonors: { hi: "दान दाता", en: "Donor" },
    navNotices: { hi: "सूचना", en: "Notice" },
    navQuotes: { hi: "सुविचार", en: "Quotes" },
    navCowCare: { hi: "उपचार", en: "Care" },
    navHomeopathic: { hi: "होम्योपैथिक", en: "Homeopathic" },
    navAllopathic: { hi: "एलोपैथिक", en: "Allopathic" },
    navAccounts: { hi: "आय-व्यय", en: "Accounts" },
    navLedger: { hi: "खर्च सूची", en: "Ledger" },
    navPlan: { hi: "योजना", en: "Plan" },
    navGallery: { hi: "गैलरी", en: "Gallery" },
    navContact: { hi: "संपर्क", en: "Contact" },
    navPosters: { hi: "पोस्टर", en: "Posters" },
    donorsTitle: { hi: "दान दाता सूची (सत्र 2025-26)", en: "Donor List (2025–26)" },
    donorStatCount: { hi: "कुल दान दाता", en: "Total Donors" },
    donorStatCash: { hi: "नकद सहयोग योग", en: "Listed Cash Total" },
    donorStatInkind: { hi: "भूमि एवं सेवा सहयोग", en: "Land & In-Kind" },
    thDonorName: { hi: "दान दाता का नाम", en: "Donor Name" },
    thVillage: { hi: "ग्राम", en: "Village" },
    thContribution: { hi: "सहयोग राशि", en: "Contribution" },
    homeoTitle: { hi: "होम्योपैथिक उपचार", en: "Homeopathic Treatment" },
    alloTitle: { hi: "एलोपैथिक उपचार", en: "Allopathic Treatment" },
    careVetNote: {
      hi: "⚠️ किसी भी दवा या इंजेक्शन से पहले पशु चिकित्सक से परामर्श अवश्य लें।",
      en: "⚠️ Always consult a qualified veterinarian before giving any medicine or injection."
    },
    headerDonateBtn: { hi: "दान QR", en: "Donate" },
    donateQrBtn: { hi: "QR से दान करें", en: "Donate via QR" },
    footerQrTitle: { hi: "गौ-सेवा दान QR कोड", en: "Scan to Donate (UPI QR)" },
    footerQrEnlarge: { hi: "बड़ा QR देखें", en: "Enlarge QR" },
    footerQrDownload: { hi: "QR डाउनलोड", en: "Download QR" },
    footerLogoDownload: { hi: "लोगो डाउनलोड", en: "Download Logo" },
    donateModalBadge: { hi: "जय बजरंग गौ-सेवा समिति", en: "Jai Bajrang Gau-Seva Samiti" },
    donateModalTitle: { hi: "गौ-सेवा हेतु दान QR कोड", en: "Gau-Seva Donation QR Code" },
    donateModalSubtitle: { hi: "PhonePe, Google Pay, Paytm या किसी भी UPI ऐप से स्कैन करें।", en: "Scan using PhonePe, Google Pay, Paytm, or any UPI app." },
    donateModalNote: { hi: "आपकी प्रत्येक सहयोग राशि समिति के आधिकारिक रजिस्टर में दर्ज की जाती है।", en: "Every contribution is recorded transparently in the official Samiti register." },
    donateCloseBtn: { hi: "बंद करें", en: "Close" },

    heroEyebrow: {
      hi: "जय बजरंग गौ-सेवा समिति, खिड़िया कुर्मी",
      en: "Jai Bajrang Gau-Seva Samiti, Khidiya Kurmi"
    },
    heroTitle: {
      hi: "गौ-शाला निर्माण एवं पारदर्शी आय-व्यय लेखा",
      en: "Gaushala Construction & Transparency Ledger"
    },
    heroSubtitle: {
      hi: "समस्त गौ-सेवक दानदाताओं के क्षेत्रीय योगदान से निर्मित गौशाला की संपूर्ण आवक राशि, 25 मदों का जावक खर्च विवरण, आगामी निर्माण कार्य योजना और नामित स्थल छायाचित्र एक ही स्थान पर।",
      en: "Complete record of community donations received, all 25 itemized construction expenses, the upcoming Gaushala master plan, and named site photographs—presented transparently in Hindi and English."
    },
    heroCtaPortal: { hi: "पारदर्शिता पोर्टल", en: "Transparency Portal" },
    heroCtaAbout: { hi: "गौशाला परिचय", en: "About Gaushala" },
    heroCtaPlan: { hi: "भविष्य योजना", en: "Future Plan" },
    heroCtaLedger: { hi: "खर्च सूची देखें", en: "View Full Ledger" },

    noticeBadgeLabel: { hi: "महत्वपूर्ण सूचना", en: "Important Notice" },
    homeNoticeHeadline: {
      hi: "🙏 27 दिसंबर बैठक में पधारे समस्त क्षेत्रवासियों, गौभक्तों एवं दानदाताओं का हृदय से आभार!",
      en: "🙏 Heartfelt Gratitude to Everyone Who Attended the 27 December Meeting!"
    },
    homeNoticeBody: {
      hi: "जय गौमाता! जय श्री राम! बैठक में पधारकर अमूल्य समय एवं सुझाव देने हेतु समस्त गौसेवकों की ओर से कोटि-कोटि धन्यवाद।",
      en: "Jai Gaumata! Jai Shri Ram! Sincere thanks from all Gau-Sevaks for your valuable time, blessings, and suggestions."
    },
    homeNoticeBtn: { hi: "पूरी सूचना पढ़ें →", en: "Read Full Notice →" },
    noticesKicker: { hi: "समिति सूचना पट्ट", en: "Committee Bulletin" },
    noticesTitle: { hi: "महत्वपूर्ण सूचनाएँ", en: "Important Notices" },
    noticesDesc: {
      hi: "जय बजरंग गौ-सेवा समिति, खिड़िया कुर्मी की आधिकारिक सूचनाएँ, वित्तीय अपील एवं आगामी निर्माण संबंधी अपडेट।",
      en: "Official announcements, funding transparency updates, donation instructions, and upcoming expansion notices from Jai Bajrang Gau-Seva Samiti."
    },
    noticesFooterNote: {
      hi: "आगामी समिति बैठक की तिथियाँ, कार्यक्रम आमंत्रण या संपर्क नंबर समिति द्वारा यहाँ सीधे जोड़े जा सकते हैं।",
      en: "Upcoming meeting dates, event invitations, and official committee contact numbers can be posted directly to this notice board anytime."
    },
    newsCuttingsTitle: { hi: "समाचार पत्र कटिंग", en: "News Cuttings" },

    aboutKicker: { hi: "गौशाला परिचय", en: "About Our Gaushala" },
    aboutTitle: {
      hi: "जन-सहयोग से निर्मित सेवा एवं आस्था का केंद्र",
      en: "A Sanctuary Built Through Community Devotion"
    },
    aboutLead: {
      hi: "जय बजरंग गौ-सेवा समिति, खिड़िया कुर्मी क्षेत्र के समस्त गौ-सेवक दानदाताओं के सहयोग से संचालित एक समर्पित गौशाला है।",
      en: "Jai Bajrang Gau-Seva Samiti, Khidiya Kurmi is a community-led Gaushala built and sustained entirely through regional contributions from Gau-Sevak donors."
    },
    aboutBody: {
      hi: "पहाड़ियों की शांत पृष्ठभूमि में 2 एकड़ खरीदी गई भूमि पर मिट्टी व लाल कोपरा भराई, 12,000 वर्ग फिट टीन शेड और फर्श निर्माण, 300 ट्रॉली भूसा भण्डार, फेंसिंग जाली, बिजली सीमेंट खम्भे, पानी की मोटर, खनोटे तथा रखवाला आवास जैसे मूलभूत कार्य पूरे हो चुके हैं।",
      en: "Set against serene hills on 2 acres of purchased land, foundational works including black soil & red kopra leveling, a 12,000 sq. ft. tin shed and flooring, 300 trolleys of fodder storage, perimeter fencing, cement electric poles, water motor, feeding troughs, and caretaker quarters are already completed."
    },
    pillar1Title: { hi: "सुरक्षित गौ-आवास", en: "Safe Cattle Shelter" },
    pillar1Desc: { hi: "2 एकड़ भूमि पर 12,000 वर्ग फिट टीन शेड, फर्श एवं लेबर मकान।", en: "12,000 sq. ft. tin shed, concrete flooring & caretaker quarters on 2 acres." },
    pillar2Title: { hi: "चारा एवं जल व्यवस्था", en: "Fodder & Water" },
    pillar2Desc: { hi: "300 ट्रॉली भूसा, भूसा मशीन, खनोटे एवं पानी की मोटर।", en: "300 trolleys bhusa stock, filling machine, troughs & water pump." },
    pillar3Title: { hi: "क्षेत्रीय जन-भागीदारी", en: "Community Driven" },
    pillar3Desc: { hi: "समस्त गौ-सेवक दानदाताओं के स्वेच्छापूर्ण योगदान से संचालित।", en: "Powered by voluntary regional donations from Gau-Sevak families." },
    pillar4Title: { hi: "पूर्ण पारदर्शिता", en: "Open Transparency" },
    pillar4Desc: { hi: "सभी 25 खर्च मदें, आवक-जावक पोस्टर एवं रजिस्टर सार्वजनिक।", en: "All 25 expense items, original posters & committee register open to all." },
    aboutBtnPortal: { hi: "पारदर्शिता पोर्टल खोलें", en: "Open Transparency Portal" },
    aboutBtnPlan: { hi: "भविष्य योजना देखें", en: "Explore Future Plan" },
    mosaicAnimCap: { hi: "गौ-सेवा एवं गौशाला परिसर", en: "Gaushala Live Animation" },
    mosaicMainCap: { hi: "12,000 वर्ग फिट मुख्य टीन शेड", en: "12,000 sq. ft. Main Tin Shed" },
    mosaicSub1Cap: { hi: "समिति बैठक एवं जन-संवाद", en: "Committee & Community Gathering" },
    mosaicSub2Cap: { hi: "2 एकड़ भूमि समतलीकरण", en: "2-Acre Land Development" },
    mosaicSub3Cap: { hi: "फेंसिंग जाली, ट्रैक्टर-ट्रॉली एवं खम्भे", en: "Fencing Rolls, Tractor-Trolley & Poles" },
    heroCardBadge: { hi: "सत्यापित सारांश", en: "Verified Summary" },
    heroCardTitle: { hi: "गौशाला निर्माण वित्तीय स्थिति", en: "Construction Financial Status" },
    metricIncomeLabel: { hi: "कुल आवक राशि (दान)", en: "Total Funds Received" },
    metricExpenseLabel: { hi: "कुल जावक खर्च राशि", en: "Total Construction Spend" },
    metricBalanceLabel: { hi: "अतिरिक्त आवश्यकता (कमी)", en: "Funding Gap (Shortfall)" },
    heroProgressLabel: { hi: "खर्च की तुलना में प्राप्त राशि", en: "Funded vs. total spend" },

    accountsKicker: { hi: "आर्थिक पारदर्शिता", en: "Financial Transparency" },
    accountsTitle: { hi: "आय-व्यय का संपूर्ण सारांश", en: "Complete Income & Expense Summary" },
    accountsDesc: {
      hi: "समिति के आधिकारिक आवक और जावक पोस्टरों के अनुसार प्रत्येक रुपये का स्पष्ट विवरण नीचे दिया गया है।",
      en: "Every rupee accounted for directly from the committee's official Income (Aavak) and Expenditure (Javak) posters."
    },
    kpiIncomeNote: { hi: "आवक राशि पोस्टर के अनुसार", en: "Per official Aavak Rashi poster" },
    kpiExpenseNote: { hi: "सभी 25 निर्माण एवं संचालन मदों का योग", en: "Sum of all 25 verified line items" },
    kpiBalanceNote: { hi: "आवक ₹54,58,311 − खर्च ₹58,92,500", en: "Income ₹54,58,311 − Spend ₹58,92,500" },
    kpiInfraLabel: { hi: "प्रमुख निर्माण कार्य", en: "Key Assets Built" },
    kpiInfraValue: { hi: "2 एकड़ · 12,000 वर्ग फिट", en: "2 Acres · 12,000 sq ft" },
    kpiInfraNote: { hi: "भूमि, टीन शेड, फर्श एवं 300 ट्रॉली भूसा", en: "Land, tin shed, flooring & 300 trolleys fodder" },

    chartTitle: { hi: "श्रेणी अनुसार खर्च विभाजन", en: "Spending Breakdown by Category" },
    chartSub: { hi: "किसी भी श्रेणी पर क्लिक करके नीचे सूची फ़िल्टर करें।", en: "Click any slice or bar to filter the expense ledger below." },
    donutTotalLabel: { hi: "कुल खर्च", en: "Total Spend" },

    calloutTitle: { hi: "रजिस्टर सत्यापन सूचना", en: "Official Register Notice" },
    calloutQuote: {
      hi: "गौ-शाला निर्माण सहयोग राशि की जानकारी के लिए रजिस्टर पर सभी दानराशि खर्च विवरण विस्तार पूर्वक उपलब्ध है।",
      en: "Complete donor-wise contribution records and detailed expense bills are maintained in the official committee register."
    },
    fact1Label: { hi: "समिति", en: "Committee" },
    fact1Val: { hi: "जय बजरंग गौ-सेवा समिति", en: "Jai Bajrang Gau-Seva Samiti" },
    fact2Label: { hi: "स्थान", en: "Location" },
    fact2Val: { hi: "खिड़िया कुर्मी", en: "Khidiya Kurmi" },
    fact3Label: { hi: "सत्यापित मदें", en: "Verified Entries" },
    fact3Val: { hi: "25 जावक खर्च मदें", en: "25 Expense Line Items" },
    calloutBtn: { hi: "आवक राशि पोस्टर देखें", en: "View Income Poster" },

    ledgerKicker: { hi: "जावक खर्च रजिस्टर", en: "Outgoing Expense Ledger" },
    ledgerTitle: { hi: "जावक खर्च राशि — संपूर्ण 25 मदों की सूची", en: "Itemized Expenditure — All 25 Entries" },
    ledgerDesc: {
      hi: "खोजें, श्रेणी के अनुसार छानें, क्रम बदलें, प्रिंट करें या एक्सेल (CSV) फ़ाइल डाउनलोड करें।",
      en: "Search, filter by category, sort by amount, print for village display, or download as Excel-compatible CSV."
    },
    thParticulars: { hi: "खर्च का विवरण", en: "Particulars" },
    thCategory: { hi: "श्रेणी", en: "Category" },
    thShare: { hi: "हिस्सा (%)", en: "Share (%)" },
    thAmount: { hi: "राशि (₹)", en: "Amount (₹)" },
    totalRowLabel: { hi: "निर्माण खर्च टोटल (सत्यापित योग)", en: "Total Construction Expenditure" },
    btnCsv: { hi: "CSV डाउनलोड", en: "Export CSV" },
    btnPrint: { hi: "प्रिंट करें", en: "Print" },
    btnReset: { hi: "फ़िल्टर रीसेट करें", en: "Reset Filters" },
    emptyLedger: { hi: "आपकी खोज से मेल खाने वाला कोई खर्च मद नहीं मिला।", en: "No expense entries match your search or filter." },

    reconIncome: { hi: "कुल आवक (दान)", en: "Total Income" },
    reconExpense: { hi: "कुल जावक (खर्च)", en: "Total Expenses" },
    reconBalance: { hi: "शेष कमी (आवश्यक)", en: "Net Shortfall" },

    planKicker: { hi: "भविष्य योजना · Future Plan", en: "Future Plan" },
    planTitle: { hi: "आगामी गौ-शाला निर्माण कार्य योजना", en: "Future Gaushala Expansion Plan" },
    pmMainLabel: { hi: "मुख्य शेड", en: "Main Shed" },
    pmFodderLabel: { hi: "2× भूसा भण्डार", en: "2× Fodder Sheds" },
    pmSolarLabel: { hi: "2× सोलर शेड", en: "2× Solar Sheds" },
    pmHallLabel: { hi: "गौशाला हॉल", en: "Central Hall" },
    planPhotoTag: { hi: "सीधा किया गया मानचित्र", en: "Upright Master Plan" },
    planCaptionTitle: {
      hi: "आगामी गौ-शाला निर्माण कार्य योजना",
      en: "Gaushala Future Master Plan"
    },
    planCaptionText: {
      hi: "ज़ूम करने के लिए दाईं ओर नीचे मैग्नीफायर बटन दबाएँ।",
      en: "Click the zoom button on the image to inspect all labels and dimensions at full resolution."
    },

    galleryKicker: { hi: "नामित स्थल छायाचित्र", en: "Named Site Photographs" },
    galleryTitle: { hi: "गौशाला निर्माण एवं समिति फोटो गैलरी", en: "Construction & Community Photo Gallery" },
    galleryDesc: {
      hi: "प्रत्येक फोटो को स्पष्ट हिन्दी व अंग्रेज़ी नाम तथा फ़ाइल नाम आवंटित किया गया है। बड़ा देखने के लिए किसी भी फोटो पर क्लिक करें।",
      en: "Every photograph has been allotted a clear bilingual title and descriptive filename. Click any photo to open full-screen view."
    },

    postersKicker: { hi: "मूल प्रमाण एवं सत्यापन", en: "Original Verification" },
    postersTitle: { hi: "समिति के मूल आवक एवं जावक पोस्टर", en: "Original Official Posters" },
    postersDesc: {
      hi: "वेबसाइट के सभी आँकड़े सीधे समिति के इन दोनों मूल पोस्टरों से मिलान किए गए हैं।",
      en: "All website totals and line items can be cross-checked directly against the original Samiti posters below."
    },
    posterIncomeBadge: { hi: "आवक राशि", en: "Income" },
    posterExpenseBadge: { hi: "जावक खर्च", en: "Expenses" },
    posterIncomeTitle: { hi: "आवक राशि पोस्टर — ₹54,58,311", en: "Income Poster — ₹54,58,311" },
    posterIncomeDesc: {
      hi: "समस्त गौ-सेवक दानदाताओं द्वारा क्षेत्रीय योगदान एवं रजिस्टर विवरण की सूचना।",
      en: "Regional community contribution total along with the committee register transparency note."
    },
    posterExpenseTitle: { hi: "जावक खर्च पोस्टर — ₹58,92,500", en: "Expense Poster — ₹58,92,500" },
    posterExpenseDesc: {
      hi: "भूमि, टीन शेड, फर्श, भूसा भण्डार, फेंसिंग और रखवाला सहित सभी 25 खर्च मदें।",
      en: "All 25 itemized construction and operating expenses totaling ₹58,92,500/-."
    },
    btnViewFull: { hi: "पूरा पोस्टर देखें", en: "View Full Poster" },

    gratitudeTitle: {
      hi: "समस्त गौ-सेवक दानदाताओं का कोटिश धन्यवाद",
      en: "Heartfelt Gratitude to All Gau-Sevak Donors"
    },
    gratitudeDesc: {
      hi: "आप सभी के सहयोग से खिड़िया कुर्मी में गौ-सेवा का यह पुनीत कार्य निरंतर प्रगति पर है। विस्तृत दान व खर्च विवरण समिति के आधिकारिक रजिस्टर पर उपलब्ध है।",
      en: "With your generous support, the Gaushala in Khidiya Kurmi continues to grow. Full donor-wise contribution records and expense vouchers are open for inspection in the official Samiti register."
    },
    gratitudeBtn: { hi: "खर्च रजिस्टर देखें", en: "Inspect Ledger" },

    quotesTitle: { hi: "आज का पावन सुविचार", en: "Daily Sacred Thought" },
    dqPrevBtn: { hi: "← पिछला", en: "← Prev" },
    dqNextBtn: { hi: "अगला →", en: "Next →" },
    dqCopyBtn: { hi: "विचार कॉपी करें", en: "Copy Quote" },
    dqTodayBtn: { hi: "आज का विचार", en: "Today's Quote" },
    dqCollectionTitle: { hi: "31 पावन सुविचार संग्रह", en: "31-Day Scripture Quote Collection" },

    contactKicker: { hi: "संपर्क एवं सहयोग", en: "Contact & Support" },
    contactTitle: { hi: "समिति से संपर्क करें", en: "Contact Us" },
    contactDesc: {
      hi: "गौशाला निर्माण, दान रजिस्टर सत्यापन अथवा सुझाव साझा करने हेतु नीचे दी गई जानकारी देखें या अपना संदेश तैयार करके कॉपी करें।",
      en: "Reach out regarding Gaushala construction, register verification, donations, or community suggestions."
    },
    contactAddrTitle: { hi: "गौशाला स्थल पता", en: "Gaushala Location" },
    contactAddrBody: {
      hi: "जय बजरंग गौ-सेवा समिति, ग्राम खिड़िया कुर्मी, तहसील बुदनी, ज़िला सीहोर, मध्य प्रदेश — 466554",
      en: "Jai Bajrang Gau-Seva Samiti, Village Khidiya Kurmi, Tehsil Budni, District Sehore, Madhya Pradesh — 466554"
    },
    contactRegTitle: { hi: "दान एवं रजिस्टर सत्यापन", en: "Register & Donation Verification" },
    contactRegBody: {
      hi: "सभी दानराशि एवं खर्च विवरण समिति के आधिकारिक रजिस्टर पर विस्तार पूर्वक उपलब्ध हैं। किसी भी समय आवक-जावक पोस्टर से मिलान करें।",
      en: "Full donor-wise contribution records and expense vouchers are open for public verification in the official Samiti register."
    },
    contactPhoneTitle: { hi: "फ़ोन / WhatsApp / ईमेल", en: "Phone / WhatsApp / Email" },
    contactPhoneBody: {
      hi: "समिति के आधिकारिक फ़ोन नंबर, WhatsApp एवं ईमेल पते प्राप्त होते ही यहाँ जोड़े जा सकते हैं।",
      en: "Official Samiti phone numbers, WhatsApp, and email address can be added here directly once provided."
    },
    contactFormTitle: { hi: "संदेश / सुझाव भेजें", en: "Send a Message or Suggestion" },
    contactFormSub: {
      hi: "आपका संदेश सुरक्षित रूप से समिति के डेटाबेस में सहेजा जाएगा जिसे केवल एडमिन पैनल में देखा जा सकता है।",
      en: "Your message is saved securely in the committee database and reviewed in the Admin Panel."
    },
    cfNameLabel: { hi: "आपका नाम", en: "Your Name" },
    cfVillageLabel: { hi: "ग्राम / शहर", en: "Village / City" },
    cfPhoneLabel: { hi: "मोबाइल नंबर (वैकल्पिक)", en: "Mobile Number (Optional)" },
    cfMessageLabel: { hi: "आपका संदेश / सुझाव", en: "Your Message / Suggestion" },
    cfSubmitBtn: { hi: "संदेश भेजें", en: "Send Message" },
    cfCopyBtn: { hi: "कॉपी करें", en: "Copy Text" },
    footerAdminLink: { hi: "एडमिन पैनल", en: "Admin" },

    footerNote: {
      hi: "समस्त गौ-सेवक दानदाताओं द्वारा क्षेत्रीय योगदान से निर्मित व संचालित गौशाला।",
      en: "Built and sustained through regional contributions by Gau-Sevak donors."
    },
    footerNavTitle: { hi: "त्वरित लिंक", en: "Quick Links" },
    footerSummaryTitle: { hi: "वित्तीय सारांश", en: "Financial Snapshot" },
    footerRegisterHint: {
      hi: "संपर्क नंबर एवं दान खाते का विवरण समिति द्वारा सीधे जोड़ा जा सकता है।",
      en: "Official committee contact details and bank/UPI details can be added directly by the Samiti."
    },
    footerCopy: {
      hi: "© जय बजरंग गौ-सेवा समिति, खिड़िया कुर्मी",
      en: "© Jai Bajrang Gau-Seva Samiti, Khidiya Kurmi"
    },
    footerSource: {
      hi: "स्रोत: समिति के मूल आवक-जावक पोस्टर एवं स्थल छायाचित्र",
      en: "Source: Original Samiti posters & site photographs"
    },
    searchPlaceholder: {
      hi: "खर्च मद खोजें (उदा. टीन शेड, जमीन, भूसा, मोटर, फेंसिंग)...",
      en: "Search expenses (e.g., Tin Shed, Land, Fodder, Tractor, Pipe)..."
    }
  };

  // Expense Categories
  const CATEGORIES = {
    all: { hi: "सभी मदें", en: "All Items", color: "#6e1115" },
    construction: { hi: "निर्माण एवं शेड", en: "Construction & Shed", color: "#6e1115" },
    land: { hi: "भूमि एवं भराई", en: "Land & Earthwork", color: "#a86b18" },
    fodder: { hi: "भूसा एवं गौ-आवास", en: "Fodder & Troughs", color: "#2e5d3a" },
    infrastructure: { hi: "बिजली, पानी, फेंसिंग", en: "Utilities & Fencing", color: "#265973" },
    equipment: { hi: "वाहन एवं मशीन", en: "Vehicles & Machines", color: "#6b4b8a" },
    operations: { hi: "रखवाला एवं संचालन", en: "Caretaker & Ops", color: "#8f472d" }
  };

  // All 25 Verified Expense Line Items (Exact match with javak-kharch-expense-poster.jpg)
  const EXPENSES = [
    { id: 1,  hi: "वेयर हाउस से 30 ट्राली पुरानी ईंट एवं सीमेंट चादर", en: "30 Trolleys Old Bricks & Cement Sheets (Warehouse)", cat: "construction", amount: 150000 },
    { id: 2,  hi: "वेयर हाउस से 70 क्विंटल पुराना पाईप", en: "70 Quintals Old Steel Pipes (Warehouse)", cat: "construction", amount: 240000 },
    { id: 3,  hi: "पुराने ट्रेक्टर-ट्रॉली खरीदे", en: "Used Tractor & Trolley Purchase", cat: "equipment", amount: 140000 },
    { id: 4,  hi: "खेत कम्प्यूटर लेवल करवाया", en: "Computerized Land Leveling", cat: "land", amount: 150000 },
    { id: 5,  hi: "सिविल भीम कॉलम", en: "Civil Beam & Column Work", cat: "construction", amount: 320000 },
    { id: 6,  hi: "काली मिट्टी भरती 300 ट्राली", en: "Black Soil Filling (300 Trolleys)", cat: "land", amount: 140000 },
    { id: 7,  hi: "लाल कोपरा / सी.आर.एम.400 ट्राली", en: "Red Kopra / CRM Filling (400 Trolleys)", cat: "land", amount: 280000 },
    { id: 8,  hi: "टीन शेड निर्माण 12000 वर्ग फिट", en: "Tin Shed Construction (12,000 sq. ft.)", cat: "construction", amount: 1410000 },
    { id: 9,  hi: "फर्श निर्माण 12000 वर्ग फिट", en: "Flooring Construction (12,000 sq. ft.)", cat: "construction", amount: 340000 },
    { id: 10, hi: "लेबर मकान साइज 50x30", en: "Labor / Caretaker House (50×30 ft)", cat: "construction", amount: 120000 },
    { id: 11, hi: "बिजली सीमेन्ट खम्भा 100 नग", en: "Cement Electric Poles (100 units)", cat: "infrastructure", amount: 100000 },
    { id: 12, hi: "फेंसिंग जाली 80 बंडल", en: "Fencing Mesh Rolls (80 bundles)", cat: "infrastructure", amount: 250000 },
    { id: 13, hi: "भूसा भण्डार 300 ट्रॉली", en: "Fodder / Bhusa Stock (300 Trolleys)", cat: "fodder", amount: 600000 },
    { id: 14, hi: "भूसा लेबर भाड़ा", en: "Fodder Labor & Transport Charges", cat: "fodder", amount: 180000 },
    { id: 15, hi: "2 एकड़ जमीन खरीदी", en: "2 Acres Land Purchase", cat: "land", amount: 1050000 },
    { id: 16, hi: "खनोटे बनवाए", en: "Cattle Feeding & Water Troughs (Khanote)", cat: "fodder", amount: 85000 },
    { id: 17, hi: "01 रखवाला 12 माह खर्च", en: "1 Watchman / Caretaker Expense (12 Months)", cat: "operations", amount: 108000 },
    { id: 18, hi: "दान पात्र बनवाए", en: "Donation Boxes Fabrication (Daan Patra)", cat: "operations", amount: 72000 },
    { id: 19, hi: "बिजली बायर के बिल", en: "Electrical Wiring & Electricity Bills", cat: "infrastructure", amount: 65000 },
    { id: 20, hi: "भूसा भरने की मशीन", en: "Fodder Filling Machine", cat: "equipment", amount: 25000 },
    { id: 21, hi: "फेंसिंग तार 05 बंडल", en: "Fencing Wire (5 bundles)", cat: "infrastructure", amount: 15000 },
    { id: 22, hi: "पेड़ सुरक्षा जाली", en: "Tree Protection Guards / Mesh", cat: "infrastructure", amount: 20000 },
    { id: 23, hi: "पुरानी टाइल्स", en: "Reclaimed / Old Tiles", cat: "construction", amount: 12000 },
    { id: 24, hi: "पानी लक्कड़ पाईप", en: "Water Conduit & Pipes (Lakkar Pipe)", cat: "infrastructure", amount: 10500 },
    { id: 25, hi: "पानी की मोटर", en: "Water Pump Motor", cat: "equipment", amount: 10000 }
  ];

  // Upcoming Master Plan Structures (read directly from gaushala-future-master-plan.jpg)
  const PLAN_SPECS = [
    {
      cls: "",
      titleHi: "मुख्य गौशाला शेड",
      titleEn: "Main Gaushala Shed",
      dimHi: "210 × 84 फिट",
      dimEn: "210 × 84 ft",
      descHi: "17,640 वर्ग फिट क्षेत्रफल वाला हवादार मुख्य शेड, छत के पंखों व पशु आवास पंक्तियों सहित।",
      descEn: "17,640 sq. ft. ventilated main cattle shelter with overhead fans and central passage."
    },
    {
      cls: "spec-sage",
      titleHi: "2× विस्तारित शेड / भूसा भण्डार",
      titleEn: "2× Extended Sheds / Fodder Storage",
      dimHi: "84 × 44 फिट (प्रत्येक)",
      dimEn: "84 × 44 ft (each)",
      descHi: "मुख्य शेड के दोनों ओर दो बड़े भूसा भण्डार (EX SHED) — वर्ष भर के चारे के सुरक्षित भंडारण हेतु।",
      descEn: "Two dedicated side fodder storage sheds flanking the main structure for year-round bhusa stock."
    },
    {
      cls: "spec-gold",
      titleHi: "2× नए सोलर गौ-शेड",
      titleEn: "2× New Solar-Equipped Sheds",
      dimHi: "44 × 100 फिट (प्रत्येक)",
      dimEn: "44 × 100 ft (each)",
      descHi: "मुख्य द्वार के दोनों किनारों पर नए आधुनिक शेड, हरित प्रांगण एवं सौर ऊर्जा पैनल के साथ।",
      descEn: "Twin front-wing cattle sheds featuring landscaped side yards and rooftop solar arrays."
    },
    {
      cls: "spec-blue",
      titleHi: "केंद्रीय गौशाला हॉल व मुख्य द्वार",
      titleEn: "Central Hall & Main Gate",
      dimHi: "100 × 110 फिट",
      dimEn: "100 × 110 ft",
      descHi: "वृक्षारोपण, खुला प्रांगण, मुख्य प्रवेश द्वार (MAIN GATE) एवं चारों ओर पक्की परिधि सड़क।",
      descEn: "Central courtyard hall with shade trees, grand main gate entrance, and perimeter access road."
    }
  ];

  // Allotted Named Photographs Gallery
  const GALLERY = [
    {
      id: "tin-shed-exterior",
      src: "images/tin-shed-exterior-12000sqft.jpg",
      filename: "tin-shed-exterior-12000sqft.jpg",
      code: "PHOTO-01",
      cat: "construction",
      badgeHi: "निर्माण कार्य",
      badgeEn: "Construction",
      nameHi: "नवनिर्मित 12,000 वर्ग फिट टीन शेड (बाहरी दृश्य)",
      nameEn: "Newly Built 12,000 sq. ft. Tin Shed (Exterior)",
      descHi: "सफेद प्लास्टर दीवार, लोहे की संरचना और ध्वजारोहण के साथ गौशाला मुख्य शेड का बाहरी दृश्य।",
      descEn: "Completed steel-framed tin shed featuring white plastered boundary walls, flags, and visitor area."
    },
    {
      id: "samiti-baithak",
      src: "images/samiti-baithak-tin-shed.jpg",
      filename: "samiti-baithak-tin-shed.jpg",
      code: "PHOTO-02",
      cat: "community",
      badgeHi: "समिति बैठक",
      badgeEn: "Community",
      portrait: true,
      nameHi: "गौ-सेवा समिति बैठक एवं जन-संवाद (शेड परिसर)",
      nameEn: "Committee Meeting & Community Gathering",
      descHi: "नवनिर्मित टीन शेड के भीतर ग्रामवासियों, वरिष्ठ सदस्यों एवं दानदाताओं की समीक्षा बैठक।",
      descEn: "Village elders, committee members, and Gau-Sevak donors gathered inside the completed tin shed."
    },
    {
      id: "land-leveling",
      src: "images/land-leveling-site-view.jpg",
      filename: "land-leveling-site-view.jpg",
      code: "PHOTO-03",
      cat: "construction",
      badgeHi: "भूमि विकास",
      badgeEn: "Land Work",
      nameHi: "गौशाला भूमि समतलीकरण एवं लाल कोपरा भराई",
      nameEn: "Land Leveling & Red Soil Filling Site",
      descHi: "पहाड़ियों की मनोरम पृष्ठभूमि में ट्रैक्टर/डोज़र से भूमि समतलीकरण और दाईं ओर लेबर मकान।",
      descEn: "Active ground leveling with tractor/dozer against scenic hills and the labor quarters on the right."
    },
    {
      id: "fencing-materials",
      src: "images/fencing-materials-tractor-site.jpg",
      filename: "fencing-materials-tractor-site.jpg",
      code: "PHOTO-04",
      cat: "construction",
      badgeHi: "सामग्री एवं परिसर",
      badgeEn: "Materials",
      nameHi: "फेंसिंग जाली (80 बंडल), ट्रैक्टर-ट्रॉली एवं सीमेंट खम्भे",
      nameEn: "Fencing Mesh Rolls, Tractor-Trolley & Poles",
      descHi: "निर्माण स्थल पर रखी गई फेंसिंग जाली के बंडल, कृषि कार्य हेतु ट्रॉली और सीमेंट बिजली खम्भे।",
      descEn: "On-site fencing mesh bundles, utility tractor-trolley, electric cement poles, and community vehicles."
    },
    {
      id: "master-plan",
      src: "images/gaushala-future-master-plan.jpg",
      filename: "gaushala-future-master-plan.jpg",
      code: "PLAN-05",
      cat: "plan",
      badgeHi: "कार्य योजना",
      badgeEn: "Master Plan",
      nameHi: "आगामी गौ-शाला निर्माण कार्य योजना (मानचित्र)",
      nameEn: "Future Gaushala Construction Master Plan",
      descHi: "210×84 मुख्य शेड, दो 84×44 भूसा भण्डार, दो 44×100 सोलर शेड और 100×110 गौशाला हॉल की प्रस्तावित रूपरेखा।",
      descEn: "Architectural master plan showing the 210×84 main shed, twin fodder sheds, solar wings, and central hall."
    },
    {
      id: "income-poster",
      src: "images/aavak-rashi-income-poster.jpg",
      filename: "aavak-rashi-income-poster.jpg",
      code: "DOC-06",
      cat: "posters",
      badgeHi: "आवक पोस्टर",
      badgeEn: "Income Poster",
      poster: true,
      nameHi: "आधिकारिक आवक राशि पोस्टर (₹54,58,311)",
      nameEn: "Official Income Poster — Aavak Rashi (₹54,58,311)",
      descHi: "समस्त दानदाताओं से प्राप्त कुल सहयोग राशि एवं रजिस्टर पारदर्शिता सूचना का मूल पोस्टर।",
      descEn: "Original committee poster certifying total regional donations received and open register availability."
    },
    {
      id: "expense-poster",
      src: "images/javak-kharch-expense-poster.jpg",
      filename: "javak-kharch-expense-poster.jpg",
      code: "DOC-07",
      cat: "posters",
      badgeHi: "जावक पोस्टर",
      badgeEn: "Expense Poster",
      poster: true,
      nameHi: "आधिकारिक जावक खर्च पोस्टर (₹58,92,500)",
      nameEn: "Official Expense Poster — Javak Kharch (₹58,92,500)",
      descHi: "निर्माण, भूमि, भूसा एवं संचालन से जुड़ी सभी 25 खर्च मदों का मूल सत्यापित पोस्टर।",
      descEn: "Original committee poster listing all 25 construction and operational expenses totaling ₹58,92,500/-."
    },
    {
      id: "donor-list-2",
      src: "images/doner2.jpg",
      filename: "doner2.jpg",
      code: "DONOR-01",
      cat: "posters",
      badgeHi: "दान दाता सूची",
      badgeEn: "Donor List",
      poster: true,
      nameHi: "दान दाता सूची (सत्र 2025-26) — प्रमुख सहयोग",
      nameEn: "Donor List (2025–26) — Major Contributions",
      descHi: "40 दान दाता (भूमि, सीमेंट, रेत/गिट्टी एवं ₹51,000+ नकद सहयोग)।",
      descEn: "40 donors (land, cement, sand/gravel & ₹51,000+ cash contributions)."
    },
    {
      id: "donor-list-1",
      src: "images/doner1.jpg",
      filename: "doner1.jpg",
      code: "DONOR-02",
      cat: "posters",
      badgeHi: "दान दाता सूची",
      badgeEn: "Donor List",
      poster: true,
      nameHi: "दान दाता सूची (सत्र 2025-26) — भाग 2",
      nameEn: "Donor List (2025–26) — Part 2",
      descHi: "77 दान दाता (₹10,000 से ₹31,000 नकद सहयोग)।",
      descEn: "77 donors (₹10,000 to ₹31,000 cash contributions)."
    },
    {
      id: "news-cutting-1",
      src: "images/news2.jpg",
      filename: "",
      code: "NEWS-01",
      cat: "posters",
      badgeHi: "समाचार कटिंग",
      badgeEn: "News",
      poster: true,
      nameHi: "जय बजरंग गौशाला समिति द्वारा किया सार्वजनिक आय-व्यय का लेखा-जोखा",
      nameEn: "Public Income & Expenditure Report — News Coverage",
      descHi: "",
      descEn: ""
    },
    {
      id: "news-cutting-2",
      src: "images/newa3.jpg",
      filename: "",
      code: "NEWS-02",
      cat: "posters",
      badgeHi: "समाचार कटिंग",
      badgeEn: "News",
      poster: true,
      nameHi: "जय बजरंग गौशाला समिति ने सार्वजनिक किया आय-व्यय का लेखा-जोखा",
      nameEn: "Gaushala Committee Shares Public Accounts — News Coverage",
      descHi: "",
      descEn: ""
    }
  ];

  const GALLERY_CATS = [
    { id: "all", hi: "सभी चित्र", en: "All Photos" },
    { id: "construction", hi: "निर्माण कार्य", en: "Construction" },
    { id: "community", hi: "समिति बैठक", en: "Community" },
    { id: "plan", hi: "कार्य योजना", en: "Master Plan" },
    { id: "posters", hi: "मूल पोस्टर", en: "Posters" }
  ];

  // Important Notices Board Data (grounded strictly in committee posters & records)
  const NOTICES = [
    {
      code: "NOTICE-01",
      featured: true,
      cls: "notice-featured",
      tagHi: "27 दिसंबर बैठक · आभार संदेश",
      tagEn: "27 Dec Meeting · Gratitude",
      titleHi: "🙏 जय गौमाता 🙏 🚩 जय श्री राम 🚩 — हृदय से आभार एवं धन्यवाद!",
      titleEn: "🙏 Jai Gaumata 🙏 🚩 Jai Shri Ram 🚩 — Heartfelt Gratitude & Thanks!",
      bodyHi: `कल दिनांक 27 दिसंबर को खड़िया कुर्मी गौशाला प्रांगण में आयोजित बैठक में पधारे समस्त क्षेत्रवासियों, गौभक्तों एवं दानदाताओं का गौसेवकों की ओर से हृदय की गहराइयों से बहुत-बहुत धन्यवाद एवं आभार।

आप सभी ने अपना अमूल्य समय निकालकर बैठक में सहभागिता की और गौमाता की सेवा एवं गौशाला के निर्माण व संचालन से जुड़े विषयों पर अपने विचार एवं सुझाव साझा किए।

गौसेवा केवल कुछ लोगों की जिम्मेदारी नहीं, बल्कि हम सभी का सामूहिक धर्म और कर्तव्य है। आपका साथ, विश्वास और सहयोग ही हमारी सबसे बड़ी ताकत है।

आशा है कि भविष्य में भी आपका प्रेम, आशीर्वाद एवं सहयोग इसी प्रकार मिलता रहेगा।

गौमाता की सेवा में आपका एक-एक कदम हमारे लिए अनमोल है।

🙏 समस्त गौसेवकों की ओर से आप सभी का कोटि-कोटि धन्यवाद!

जय गौमाता! जय गोपाल! 🐄`,
      bodyEn: `From the depths of our hearts, all Gau-Sevaks express sincere gratitude and thanks to every villager, Gau-bhakt, and donor who attended the meeting held on 27 December at the Khadiya Kurmi Gaushala premises.

You took out your precious time to participate in the meeting and shared valuable thoughts and suggestions on the service of Gaumata and the construction and management of the Gaushala.

Gau-seva is not the responsibility of just a few individuals, but our shared dharma and duty. Your companionship, trust, and support are our greatest strength.

We hope to continue receiving your love, blessings, and cooperation in the future as well.

Every single step you take in the service of Gaumata is priceless to us.

🙏 Heartfelt thanks from all Gau-Sevaks!

Jai Gaumata! Jai Gopal! 🐄`,
      actions: [
        { type: "lightbox", target: "samiti-baithak", cls: "btn-gold", hi: "बैठक का फोटो देखें", en: "View Meeting Photo" },
        { type: "donate", cls: "btn-maroon", hi: "QR से दान करें", en: "Donate via QR" }
      ]
    },
    {
      code: "NOTICE-02",
      cls: "",
      tagHi: "आधिकारिक सूचना",
      tagEn: "Official",
      titleHi: "रजिस्टर पर संपूर्ण दान एवं खर्च विवरण उपलब्ध",
      titleEn: "Complete Records Open in Official Register",
      bodyHi: "गौ-शाला निर्माण सहयोग राशि की जानकारी के लिए समिति के रजिस्टर पर सभी दानराशि और खर्च का विवरण विस्तार पूर्वक उपलब्ध है। किसी भी समय आवक व जावक पोस्टर से मिलान किया जा सकता है।",
      bodyEn: "Detailed donor-wise contribution records and all expense bills are maintained in the official committee register for transparent public inspection.",
      actions: [
        { type: "poster", target: "income", cls: "btn-maroon", hi: "आवक पोस्टर देखें", en: "View Income Poster" },
        { type: "link", href: "#ledger", cls: "btn-outline-maroon", hi: "25 मद खर्च सूची", en: "25-Item Ledger" }
      ]
    },
    {
      code: "NOTICE-03",
      cls: "notice-gold",
      tagHi: "वित्तीय अपील",
      tagEn: "Funding Appeal",
      titleHi: "शेष निर्माण खर्च हेतु ₹4,34,189 का सहयोग अपेक्षित",
      titleEn: "₹4,34,189 Additional Support Needed",
      bodyHi: "कुल आवक राशि ₹54,58,311 के मुकाबले अब तक का कुल निर्माण एवं संचालन खर्च ₹58,92,500 रहा है। शेष ₹4,34,189 की पूर्ति तथा आगे के गौ-सेवा कार्य हेतु समस्त दानदाताओं से स्वेच्छापूर्ण सहयोग का विनम्र आग्रह है।",
      bodyEn: "Against ₹54,58,311 received in donations, total construction and operating expenditure stands at ₹58,92,500. Voluntary contributions are warmly requested to bridge the ₹4,34,189 gap.",
      actions: [
        { type: "donate", cls: "btn-gold", hi: "QR से दान करें", en: "Donate via QR" },
        { type: "link", href: "#accounts", cls: "btn-outline-maroon", hi: "आय-व्यय सारांश", en: "View Summary" }
      ]
    },
    {
      code: "NOTICE-04",
      cls: "notice-sage",
      tagHi: "दान सूचना",
      tagEn: "Donation",
      titleHi: "आधिकारिक UPI दान QR कोड के माध्यम से सहयोग",
      titleEn: "Contribute Directly via Official UPI QR",
      bodyHi: "आप ₹11, ₹51, ₹101, ₹501, ₹1,001, ₹5,001 या स्वेच्छा अनुसार राशि PhonePe, Google Pay, Paytm अथवा किसी भी UPI ऐप से QR कोड स्कैन करके दान कर सकते हैं। प्रत्येक सहयोग राशि रजिस्टर में दर्ज होती है।",
      bodyEn: "Scan the official Samiti QR code using PhonePe, Google Pay, Paytm, or any UPI app to donate ₹11, ₹51, ₹101, ₹501, ₹1,001, ₹5,001, or any amount of your choice.",
      actions: [
        { type: "donate", cls: "btn-maroon", hi: "बड़ा QR कोड खोलें", en: "Open Donation QR" },
        { type: "download", href: "images/donation-qr-code.jpg", filename: "jai-bajrang-gaushala-donation-qr.jpg", cls: "btn-outline-maroon", hi: "QR डाउनलोड", en: "Download QR" }
      ]
    },
    {
      code: "NOTICE-05",
      cls: "notice-blue",
      tagHi: "भविष्य योजना",
      tagEn: "Expansion",
      titleHi: "आगामी गौ-शाला निर्माण कार्य योजना मानचित्र",
      titleEn: "Upcoming Gaushala Expansion Layout",
      bodyHi: "210×84 फिट मुख्य शेड, दो 84×44 फिट भूसा भण्डार, दो 44×100 फिट नए सोलर शेड और 100×110 फिट केंद्रीय गौशाला हॉल की प्रस्तावित रूपरेखा 'भविष्य योजना' टैब में देखी जा सकती है।",
      bodyEn: "View the proposed 210×84 ft main shed, twin 84×44 ft fodder storage sheds, twin 44×100 ft solar sheds, and 100×110 ft central hall inside the Future Plan tab.",
      actions: [
        { type: "link", href: "#future-plan", cls: "btn-maroon", hi: "भविष्य योजना देखें", en: "Open Future Plan" },
        { type: "link", href: "#gallery", cls: "btn-outline-maroon", hi: "स्थल फोटो गैलरी", en: "Photo Gallery" }
      ]
    }
  ];

  // 31 Positive Quotes from Hindu Scriptures & Mythology (auto-updates daily!)
  const DAILY_QUOTES = [
    {
      sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।",
      hi: "आपका अधिकार केवल कर्म करने में है, फल की चिंता करने में नहीं। निस्वार्थ भाव से श्रेष्ठ कर्म करें।",
      en: "You have the right to perform your duty sincerely, never to cling anxiously to its fruits.",
      sourceHi: "श्रीमद्भगवद्गीता · अध्याय 2, श्लोक 47",
      sourceEn: "Bhagavad Gita · 2.47"
    },
    {
      sanskrit: "सर्वे भवन्तु सुखिनः, सर्वे सन्तु निरामयाः।",
      hi: "सभी प्राणी सुखी हों, सभी रोगमुक्त हों और सबका कल्याण हो।",
      sourceHi: "बृहदारण्यक उपनिषद् · शांति मंत्र",
      sourceEn: "Vedic Peace Invocation",
      en: "May all beings be happy, may all be healthy, and may everyone witness goodness."
    },
    {
      sanskrit: "अहिंसा परमो धर्मः।",
      hi: "करुणा और अहिंसा ही सबसे बड़ा धर्म है। सभी जीवों के प्रति दया रखें।",
      en: "Compassion and non-violence toward all living beings are the highest dharma.",
      sourceHi: "महाभारत · अनुशासन पर्व",
      sourceEn: "Mahabharata · Anushasana Parva"
    },
    {
      sanskrit: "गावो विश्वस्य मातरः।",
      hi: "गौमाता संपूर्ण विश्व की माता हैं; उनकी सेवा से जीवन में सुख, शांति और समृद्धि आती है।",
      en: "The sacred cow is the mother of the universe; serving her brings peace, grace, and prosperity.",
      sourceHi: "अथर्ववेद / वैदिक परंपरा",
      sourceEn: "Vedic Tradition"
    },
    {
      sanskrit: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत्।",
      hi: "अपने मन और कर्मों से स्वयं का उत्थान करें, कभी निराश न हों — आप स्वयं अपने सबसे अच्छे मित्र हैं।",
      en: "Uplift yourself by the power of your own mind and actions; never let yourself fall into despair.",
      sourceHi: "श्रीमद्भगवद्गीता · अध्याय 6, श्लोक 5",
      sourceEn: "Bhagavad Gita · 6.5"
    },
    {
      sanskrit: "तमसो मा ज्योतिर्गमय।",
      hi: "हे प्रभु, हमें अज्ञान के अंधकार से ज्ञान और आशा के प्रकाश की ओर ले चलें।",
      en: "Lead us from darkness into the light of knowledge, hope, and wisdom.",
      sourceHi: "बृहदारण्यक उपनिषद् · 1.3.28",
      sourceEn: "Brihadaranyaka Upanishad · 1.3.28"
    },
    {
      sanskrit: "सत्यमेव जयते नानृतम्।",
      hi: "अंत में सदैव सत्य की ही विजय होती है, असत्य की नहीं।",
      en: "Truth alone triumphs in the end, never falsehood.",
      sourceHi: "मुण्डक उपनिषद् · 3.1.6",
      sourceEn: "Mundaka Upanishad · 3.1.6"
    },
    {
      sanskrit: "वसुधैव कुटुम्बकम्।",
      hi: "उदार हृदय वालों के लिए संपूर्ण संसार ही एक परिवार है।",
      en: "For those of noble and generous heart, the entire world is one single family.",
      sourceHi: "महोपनिषद् · अध्याय 6, श्लोक 71",
      sourceEn: "Maha Upanishad · 6.71"
    },
    {
      sanskrit: "परहित सरिस धर्म नहिं भाई।",
      hi: "दूसरों की भलाई और सेवा करने से बड़ा कोई धर्म नहीं है।",
      en: "There is no greater dharma than serving others and wishing for their well-being.",
      sourceHi: "श्रीरामचरितमानस · उत्तरकाण्ड",
      sourceEn: "Ramcharitmanas · Uttara Kanda"
    },
    {
      sanskrit: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।",
      hi: "सच्चाई और धर्म के मार्ग पर चलने वालों की रक्षा स्वयं ईश्वर करते हैं — साहस बनाए रखें।",
      en: "Whenever righteousness declines, divine grace rises to protect goodness — keep faith and courage.",
      sourceHi: "श्रीमद्भगवद्गीता · अध्याय 4, श्लोक 7",
      sourceEn: "Bhagavad Gita · 4.7"
    },
    {
      sanskrit: "आ नो भद्राः क्रतवो यन्तु विश्वतः।",
      hi: "हमारे पास चारों दिशाओं से श्रेष्ठ, शुभ और सकारात्मक विचार आएँ।",
      en: "Let noble, uplifting, and auspicious thoughts come to us from every direction.",
      sourceHi: "ऋग्वेद · मण्डल 1, सूक्त 89",
      sourceEn: "Rigveda · 1.89.1"
    },
    {
      sanskrit: "योगः कर्मसु कौशलम्।",
      hi: "अपने प्रत्येक कार्य को पूर्ण ध्यान, प्रेम और उत्कृष्टता से करना ही सच्चा योग है।",
      en: "Excellence, grace, and mindfulness in every action is the true spirit of Yoga.",
      sourceHi: "श्रीमद्भगवद्गीता · अध्याय 2, श्लोक 50",
      sourceEn: "Bhagavad Gita · 2.50"
    },
    {
      sanskrit: "मातृदेवो भव। पितृदेवो भव।",
      hi: "माता, पिता और गुरु का सम्मान ही सच्ची संस्कृति और जीवन की सफलता की नींव है।",
      en: "Reverence for mother, father, and teacher forms the timeless foundation of a blessed life.",
      sourceHi: "तैत्तिरीय उपनिषद् · 1.11.2",
      sourceEn: "Taittiriya Upanishad · 1.11.2"
    },
    {
      sanskrit: "श्रद्धावान् लभते ज्ञानम्।",
      hi: "सच्ची श्रद्धा, धैर्य और लगन रखने वाले को अवश्य ही ज्ञान और सफलता प्राप्त होती है।",
      en: "One who walks with sincere faith and devotion attains true wisdom and peace.",
      sourceHi: "श्रीमद्भगवद्गीता · अध्याय 4, श्लोक 39",
      sourceEn: "Bhagavad Gita · 4.39"
    },
    {
      sanskrit: "धर्मो रक्षति रक्षितः।",
      hi: "जो व्यक्ति सत्य, सेवा और धर्म की रक्षा करता है, धर्म सदैव उसकी रक्षा करता है।",
      en: "Dharma protects those who uphold truth, duty, and compassion.",
      sourceHi: "महाभारत · वन पर्व",
      sourceEn: "Mahabharata · Vana Parva"
    },
    {
      sanskrit: "विद्या ददाति विनयम्।",
      hi: "सच्ची विद्या विनम्रता देती है, और विनम्रता से जीवन में सम्मान व सुख मिलता है।",
      en: "True wisdom bestows humility, and humility brings grace, respect, and lasting joy.",
      sourceHi: "हितोपदेश · सुभाषित",
      sourceEn: "Hitopadesha · Sanskrit Wisdom"
    },
    {
      sanskrit: "संगच्छध्वं संवदध्वं सं वो मनांसि जानताम्।",
      hi: "हम सब मिलकर आगे बढ़ें, प्रेम से संवाद करें और एक-दूसरे के मन का सम्मान करें।",
      en: "May we move together in harmony, speak kindly, and unite our hearts in a noble purpose.",
      sourceHi: "ऋग्वेद · मण्डल 10, सूक्त 191",
      sourceEn: "Rigveda · 10.191.2"
    },
    {
      sanskrit: "समत्वं योग उच्यते।",
      hi: "सुख और दुख, सफलता और चुनौती में मन का संतुलन बनाए रखना ही सच्चा योग है।",
      en: "Evenness of mind in both joy and challenge is the essence of inner peace.",
      sourceHi: "श्रीमद्भगवद्गीता · अध्याय 2, श्लोक 48",
      sourceEn: "Bhagavad Gita · 2.48"
    },
    {
      sanskrit: "धैर्यं सर्वत्र साधनम्।",
      hi: "धैर्य और शांत मन से किया गया प्रयास बड़ी से बड़ी कठिन राह भी आसान बना देता है।",
      en: "Patience and steady resolve open the way through every challenge in life.",
      sourceHi: "संस्कृत सुभाषित",
      sourceEn: "Classical Sanskrit Subhashita"
    },
    {
      sanskrit: "दया धर्म का मूल है।",
      hi: "हर प्राणी के प्रति दया और करुणा ही धर्म की सच्ची जड़ है।",
      en: "Kindness and mercy toward every living being is the true root of righteousness.",
      sourceHi: "गोस्वामी तुलसीदास · रामचरितमानस",
      sourceEn: "Goswami Tulsidas · Ramcharitmanas"
    },
    {
      sanskrit: "मन एव मनुष्याणां कारणं बन्धमोक्षयोः।",
      hi: "हमारा सकारात्मक और शांत मन ही हमारे सुख और प्रगति का सबसे बड़ा आधार है।",
      en: "A calm, positive mind is the key to freedom, strength, and fulfillment.",
      sourceHi: "अमृतबिन्दु उपनिषद्",
      sourceEn: "Amritabindu Upanishad"
    },
    {
      sanskrit: "क्षमा वीरस्य भूषणम्।",
      hi: "क्षमा करना कमजोरी नहीं, बल्कि सच्चे साहसी और उदार व्यक्ति का सबसे सुंदर आभूषण है।",
      en: "Forgiveness is not weakness — it is the noblest ornament of the truly courageous heart.",
      sourceHi: "महाभारत · सुभाषित",
      sourceEn: "Mahabharata Wisdom"
    },
    {
      sanskrit: "परोपकाराय सतां विभूतयः।",
      hi: "सज्जनों की शक्ति, समय और धन सदैव दूसरों के हित व सेवा में लगते हैं।",
      en: "The blessings and strength of noble souls are always dedicated to helping others.",
      sourceHi: "भर्तृहरि · नीतिशतक",
      sourceEn: "Bhartrihari · Niti Shataka"
    },
    {
      sanskrit: "अनायासः शुभाशयः।",
      hi: "निरंतर अच्छे विचारों और शुभ संकल्पों से मन तथा वातावरण दोनों पवित्र बनते हैं।",
      en: "Pure intentions and steady goodwill brighten both the heart and the community around you.",
      sourceHi: "वैदिक सद्भाव परंपरा",
      sourceEn: "Vedic Tradition"
    },
    {
      sanskrit: "न हि ज्ञानेन सदृशं पवित्रमिह विद्यते।",
      hi: "इस संसार में सच्चे ज्ञान और आत्मबोध के समान कुछ भी पवित्र नहीं है।",
      en: "In this world, there is nothing more purifying than true knowledge and self-awareness.",
      sourceHi: "श्रीमद्भगवद्गीता · अध्याय 4, श्लोक 38",
      sourceEn: "Bhagavad Gita · 4.38"
    },
    {
      sanskrit: "उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः।",
      hi: "केवल सोचने से नहीं, बल्कि निरंतर परिश्रम और अच्छे प्रयास से ही सभी कार्य सफल होते हैं।",
      en: "Goals are accomplished through dedicated effort and action, not by wishing alone.",
      sourceHi: "हितोपदेश / संस्कृत सुभाषित",
      sourceEn: "Hitopadesha · Sanskrit Wisdom"
    },
    {
      sanskrit: "माता भूमिः पुत्रोऽहं पृथिव्याः।",
      hi: "यह धरती हमारी माता है और हम सब इसकी संतान हैं — प्रकृति व जीवों की रक्षा हमारा कर्तव्य है।",
      en: "The Earth is our mother and we are her children — caring for nature and all creatures is our sacred duty.",
      sourceHi: "अथर्ववेद · पृथ्वी सूक्त",
      sourceEn: "Atharvaveda · Prithvi Sukta"
    },
    {
      sanskrit: "संतोषः परमं सुखम्।",
      hi: "आभार और संतोष से बड़ा कोई धन या सुख नहीं है।",
      en: "Gratitude and contentment are the highest forms of happiness and wealth.",
      sourceHi: "पतंजलि योगसूत्र · नियम",
      sourceEn: "Patanjali Yoga Sutras"
    },
    {
      sanskrit: "जहाँ प्रेम और एकता है, वहीं ईश्वर का वास है।",
      hi: "परिवार और समाज में आपसी प्रेम, सद्भाव और सेवा से ही साक्षात ईश्वर की कृपा मिलती है।",
      en: "Where love, unity, and selfless service reside, divine blessings naturally flow.",
      sourceHi: "भक्ति परंपरा · सद्भाव संदेश",
      sourceEn: "Bhakti Tradition"
    },
    {
      sanskrit: "अप्प दीपो भव / स्वयं अपना प्रकाश बनो।",
      hi: "अपने अच्छे कर्मों और सकारात्मक सोच से स्वयं अपना और समाज का मार्ग प्रकाशित करें।",
      en: "Let your own virtues, wisdom, and kindness become a guiding light for others.",
      sourceHi: "भारतीय दर्शन परंपरा",
      sourceEn: "Ancient Indian Philosophy"
    },
    {
      sanskrit: "गाव्यः सुखप्रदाः नित्यं सेविताः शुभदायिकाः।",
      hi: "गौमाता की निष्काम सेवा से घर, गाँव और समाज में मंगल, आरोग्य एवं शांति का वास होता है।",
      en: "Selfless service to Gaumata brings lasting auspiciousness, health, and harmony to the community.",
      sourceHi: "गौ-सेवा परंपरा · पावन सुविचार",
      sourceEn: "Gau-Seva Sacred Wisdom"
    }
  ];

  function getTodayQuoteIndex() {
    const now = new Date();
    const utcDay = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    return ((utcDay % DAILY_QUOTES.length) + DAILY_QUOTES.length) % DAILY_QUOTES.length;
  }

  // App State
  const state = {
    lang: localStorage.getItem("jbgs_lang") || "both",
    tab: "home",
    category: "all",
    search: "",
    sort: "poster",
    donorTier: "all",
    donorVillage: "all",
    donorSearch: "",
    donorSort: "list",
    galleryCat: "all",
    quoteIndex: getTodayQuoteIndex(),
    lightboxList: [],
    lightboxIndex: 0
  };

  // Cow Diseases & Treatments (Homeopathic & Allopathic)
  const COW_HOMEOPATHIC = [
    {
      hi: "खुरपका-मुँहपका (FMD)",
      en: "Foot & Mouth Disease (FMD)",
      symHi: "मुँह व खुर में छाले, लार गिरना, बुखार",
      symEn: "Blisters in mouth/hooves, drooling, fever",
      medHi: "Mercurius Sol. 200, Borax 30, Calendula (घाव धोने हेतु)",
      medEn: "Mercurius Sol. 200, Borax 30, Calendula wash"
    },
    {
      hi: "थनैला रोग (Mastitis)",
      en: "Mastitis (Udder Infection)",
      symHi: "थन में सूजन, दर्द, दूध में थक्के",
      symEn: "Swollen painful udder, clotted milk",
      medHi: "Phytolacca 200, Belladonna 200, Bryonia 200",
      medEn: "Phytolacca 200, Belladonna 200, Bryonia 200"
    },
    {
      hi: "लम्पी स्किन रोग (LSD)",
      en: "Lumpy Skin Disease (LSD)",
      symHi: "त्वचा पर गाँठें, तेज बुखार, कमजोरी",
      symEn: "Skin nodules, high fever, weakness",
      medHi: "Thuja 200, Antim Crud. 200, Arsenicum Album 200",
      medEn: "Thuja 200, Antim Crud. 200, Arsenicum Album 200"
    },
    {
      hi: "अफारा (Bloat / Tympany)",
      en: "Bloat / Gas (Tympany)",
      symHi: "पेट फूलना, बेचैनी, सांस लेने में तकलीफ",
      symEn: "Swollen left flank, restlessness, breathing difficulty",
      medHi: "Colchicum 30, Nux Vomica 30, Carbo Veg 30",
      medEn: "Colchicum 30, Nux Vomica 30, Carbo Veg 30"
    },
    {
      hi: "दस्त / पेचिश",
      en: "Diarrhea / Dysentery",
      symHi: "पतला गोबर, पानी की कमी, सुस्ती",
      symEn: "Loose stool, dehydration, lethargy",
      medHi: "Arsenicum Album 30, Podophyllum 30, China 30",
      medEn: "Arsenicum Album 30, Podophyllum 30, China 30"
    },
    {
      hi: "घाव / चोट / कीड़े",
      en: "Wounds / Injury / Maggots",
      symHi: "खुला घाव, खून या मवाद, कीड़े पड़ना",
      symEn: "Open cut, pus, maggot infestation",
      medHi: "Calendula Q, Arnica 200, Silicea 200",
      medEn: "Calendula Q wash, Arnica 200, Silicea 200"
    }
  ];

  const COW_ALLOPATHIC = [
    {
      hi: "खुरपका-मुँहपका (FMD)",
      en: "Foot & Mouth Disease (FMD)",
      symHi: "मुँह व खुर में छाले, लार गिरना, बुखार",
      symEn: "Blisters in mouth/hooves, drooling, fever",
      medHi: "पोटेशियम परमैंगनेट (लाल दवा) से धोना, Anti-inflammatory, Broad-spectrum Antibiotic, FMD टीकाकरण",
      medEn: "KMnO4 antiseptic wash, Anti-inflammatory, Broad-spectrum Antibiotic, preventive FMD Vaccine"
    },
    {
      hi: "थनैला रोग (Mastitis)",
      en: "Mastitis (Udder Infection)",
      symHi: "थन में सूजन, दर्द, दूध में थक्के",
      symEn: "Swollen painful udder, clotted milk",
      medHi: "Intramammary Antibiotic tube, Analgesic / Anti-inflammatory, हल्की गुनगुनी सिकाई",
      medEn: "Intramammary Antibiotic tube, Analgesic / Anti-inflammatory, gentle warm compress"
    },
    {
      hi: "लम्पी स्किन रोग (LSD)",
      en: "Lumpy Skin Disease (LSD)",
      symHi: "त्वचा पर गाँठें, तेज बुखार, कमजोरी",
      symEn: "Skin nodules, high fever, weakness",
      medHi: "Antipyretic / Pain reliever, Secondary-infection Antibiotic, Antihistamine, LSD टीकाकरण",
      medEn: "Antipyretic / Analgesic, Antibiotic (secondary infection), Antihistamine, LSD Vaccine"
    },
    {
      hi: "अफारा (Bloat / Tympany)",
      en: "Bloat / Gas (Tympany)",
      symHi: "पेट फूलना, बेचैनी, सांस लेने में तकलीफ",
      symEn: "Swollen left flank, restlessness, breathing difficulty",
      medHi: "Anti-bloat oral emulsion (Simethicone / Poloxalene), Vet supervision में stomach tube",
      medEn: "Anti-bloat oral emulsion (Simethicone / Poloxalene), veterinary stomach tube if severe"
    },
    {
      hi: "बुखार / सुस्ती",
      en: "Fever / Weakness",
      symHi: "तेज तापमान, चारा न खाना, सुस्त रहना",
      symEn: "High temperature, loss of appetite, dullness",
      medHi: "Antipyretic (Meloxicam / Paracetamol vet), Vitamin B-Complex, Electrolyte fluid",
      medEn: "Antipyretic (Vet Meloxicam / Paracetamol), Vitamin B-Complex, Electrolyte fluids"
    },
    {
      hi: "दस्त / कृमि / किलनी",
      en: "Diarrhea / Worms / Ticks",
      symHi: "पतला गोबर, कमजोरी, शरीर पर जूँ/किलनी",
      symEn: "Loose stool, weakness, ticks/parasites",
      medHi: "ORS / Fluid therapy, Antidiarrheal, Dewormer (Albendazole / Fenbendazole), Ectoparasiticide",
      medEn: "Oral/IV Rehydration, Antidiarrheal, Dewormer (Albendazole / Fenbendazole), Ectoparasiticide"
    }
  ];

  // Map URL hashes to their parent tab panel
  const HASH_TO_TAB = {
    "": "home",
    home: "home",
    about: "home",
    portal: "portal",
    accounts: "portal",
    ledger: "portal",
    posters: "portal",
    notices: "notices",
    donors: "donors",
    quotes: "quotes",
    "cow-care": "cow-care",
    homeopathic: "cow-care",
    allopathic: "cow-care",
    "future-plan": "future-plan",
    gallery: "gallery",
    contact: "contact"
  };

  function switchTab(tabId, scrollToId, updateHash = true) {
    const validTab = ["home", "portal", "donors", "notices", "quotes", "cow-care", "future-plan", "gallery", "contact"].includes(tabId) ? tabId : "home";
    state.tab = validTab;

    document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
      const active = panel.dataset.tabPanel === validTab;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });

    document.querySelectorAll("[data-tab-link]").forEach((link) => {
      const active = link.dataset.tabLink === validTab;
      link.classList.toggle("active", active);
      link.setAttribute("aria-current", active ? "page" : "false");
    });

    if (updateHash && window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    if (scrollToId && scrollToId !== validTab) {
      const target = document.getElementById(scrollToId);
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
      }
    } else {
      window.scrollTo(0, 0);
    }
  }

  function applyHashRoute(smoothScroll) {
    const raw = window.location.hash.replace(/^#/, "").trim();
    const mappedTab = HASH_TO_TAB[raw] || "home";
    const subTarget = raw && raw !== mappedTab && raw !== "donate" ? raw : null;
    switchTab(mappedTab, subTarget, false);
    if (!smoothScroll && subTarget) {
      const el = document.getElementById(subTarget);
      if (el) el.scrollIntoView();
    }
  }

  if (!["hi", "en", "both"].includes(state.lang)) state.lang = "both";

  // Totals computed strictly from EXPENSES array
  const TOTAL_EXPENSE = EXPENSES.reduce((sum, item) => sum + item.amount, 0);
  const NET_BALANCE = TOTAL_INCOME - TOTAL_EXPENSE;

  // Format currency in Indian numbering style (e.g., 58,92,500)
  function formatINR(num) {
    return "₹" + Math.abs(num).toLocaleString("en-IN");
  }

  function formatSignedINR(num) {
    return (num < 0 ? "−" : "") + formatINR(num);
  }

  // Bilingual HTML helper
  function biHtml(hi, en) {
    if (state.lang === "hi") return escapeHtml(hi);
    if (state.lang === "en") return escapeHtml(en);
    return `<span class="bi-hi">${escapeHtml(hi)}</span><span class="bi-en">${escapeHtml(en)}</span>`;
  }

  function biPlain(hi, en) {
    if (state.lang === "hi") return hi;
    if (state.lang === "en") return en;
    return `${hi} / ${en}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Apply static i18n labels
  function applyStaticText() {
    document.body.dataset.lang = state.lang;
    document.documentElement.lang = state.lang === "en" ? "en" : "hi";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const entry = UI_TEXT[key];
      if (!entry) return;
      el.innerHTML = biHtml(entry.hi, entry.en);
    });

    const searchInput = document.getElementById("ledger-search");
    if (searchInput) {
      searchInput.placeholder = biPlain(
        UI_TEXT.searchPlaceholder.hi,
        UI_TEXT.searchPlaceholder.en
      );
    }

    const sortSelect = document.getElementById("ledger-sort");
    if (sortSelect) {
      const current = state.sort;
      sortSelect.innerHTML = [
        ["poster", biPlain("पोस्टर क्रम", "Poster Order")],
        ["desc", biPlain("राशि: अधिक से कम", "Amount: High → Low")],
        ["asc", biPlain("राशि: कम से अधिक", "Amount: Low → High")]
      ]
        .map(([val, label]) => `<option value="${val}"${val === current ? " selected" : ""}>${escapeHtml(label)}</option>`)
        .join("");
    }

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const active = btn.dataset.setLang === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  // Render hero & KPI totals dynamically
  function renderTotals() {
    const pct = Math.min(100, (TOTAL_INCOME / TOTAL_EXPENSE) * 100);
    document.getElementById("hero-income").textContent = formatINR(TOTAL_INCOME);
    document.getElementById("hero-expense").textContent = formatINR(TOTAL_EXPENSE);
    document.getElementById("hero-balance").textContent = formatSignedINR(NET_BALANCE);
    document.getElementById("hero-progress-fill").style.width = `${pct.toFixed(2)}%`;
    document.getElementById("hero-progress-pct").textContent = `${pct.toFixed(1)}%`;

    document.getElementById("kpi-income").textContent = formatINR(TOTAL_INCOME);
    document.getElementById("kpi-expense").textContent = formatINR(TOTAL_EXPENSE);
    document.getElementById("kpi-balance").textContent = formatSignedINR(NET_BALANCE);

    document.getElementById("donut-total").textContent = formatINR(TOTAL_EXPENSE);
    document.getElementById("donut-items-count").textContent = biPlain(
      `${EXPENSES.length} मदें`,
      `${EXPENSES.length} items`
    );
  }

  // Compute category totals
  function getCategorySummary() {
    const map = {};
    Object.keys(CATEGORIES).forEach((k) => {
      if (k !== "all") map[k] = { key: k, total: 0, count: 0 };
    });
    EXPENSES.forEach((item) => {
      map[item.cat].total += item.amount;
      map[item.cat].count += 1;
    });
    return Object.values(map).sort((a, b) => b.total - a.total);
  }

  // Render Donut SVG + Category Bar list
  function renderCategoryChart() {
    const summary = getCategorySummary();
    const svg = document.getElementById("donut-svg");
    const barsEl = document.getElementById("category-bars");

    const r = 82;
    const circumference = 2 * Math.PI * r;
    let offset = 0;

    svg.innerHTML = summary
      .map((row) => {
        const frac = row.total / TOTAL_EXPENSE;
        const dash = frac * circumference;
        const cat = CATEGORIES[row.key];
        const seg = `<circle
          class="donut-slice"
          cx="110" cy="110" r="${r}"
          fill="none"
          stroke="${cat.color}"
          stroke-width="32"
          stroke-dasharray="${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}"
          stroke-dashoffset="${(-offset).toFixed(2)}"
          data-filter-cat="${row.key}"
        ><title>${escapeHtml(biPlain(cat.hi, cat.en))}: ${formatINR(row.total)} (${(frac * 100).toFixed(1)}%)</title></circle>`;
        offset += dash;
        return seg;
      })
      .join("");

    barsEl.innerHTML = summary
      .map((row) => {
        const pct = (row.total / TOTAL_EXPENSE) * 100;
        const cat = CATEGORIES[row.key];
        return `
          <button type="button" class="cat-bar-btn" data-filter-cat="${row.key}">
            <div class="cat-bar-top">
              <span class="cat-bar-name">
                <span class="cat-swatch" style="background:${cat.color}"></span>
                <span>${escapeHtml(biPlain(cat.hi, cat.en))}</span>
              </span>
              <span class="cat-bar-val">${formatINR(row.total)} · ${pct.toFixed(1)}%</span>
            </div>
            <div class="cat-bar-track">
              <div class="cat-bar-fill" style="width:${pct.toFixed(1)}%; background:${cat.color}"></div>
            </div>
          </button>`;
      })
      .join("");
  }

  // Render category filter chips for ledger
  function renderLedgerChips() {
    const wrap = document.getElementById("category-filters");
    const counts = { all: EXPENSES.length };
    EXPENSES.forEach((e) => {
      counts[e.cat] = (counts[e.cat] || 0) + 1;
    });

    wrap.innerHTML = Object.entries(CATEGORIES)
      .map(([key, meta]) => {
        const active = state.category === key;
        const dot = key !== "all" ? `<span class="cat-swatch" style="background:${active ? "#fff" : meta.color}"></span>` : "";
        return `
          <button type="button" class="chip${active ? " active" : ""}" data-chip-cat="${key}" aria-pressed="${active}">
            ${dot}
            <span>${escapeHtml(biPlain(meta.hi, meta.en))}</span>
            <span class="chip-count">(${counts[key] || 0})</span>
          </button>`;
      })
      .join("");
  }

  // Get filtered & sorted expenses
  function getFilteredExpenses() {
    const q = state.search.trim().toLowerCase();
    let list = EXPENSES.filter((item) => {
      if (state.category !== "all" && item.cat !== state.category) return false;
      if (!q) return true;
      const cat = CATEGORIES[item.cat];
      return (
        item.hi.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        cat.hi.toLowerCase().includes(q) ||
        cat.en.toLowerCase().includes(q) ||
        String(item.amount).includes(q) ||
        String(item.id) === q
      );
    });

    if (state.sort === "desc") {
      list = [...list].sort((a, b) => b.amount - a.amount);
    } else if (state.sort === "asc") {
      list = [...list].sort((a, b) => a.amount - b.amount);
    } else {
      list = [...list].sort((a, b) => a.id - b.id);
    }
    return list;
  }

  // Render Expense Ledger Table
  function renderLedger() {
    renderLedgerChips();
    const list = getFilteredExpenses();
    const tbody = document.getElementById("ledger-tbody");
    const emptyEl = document.getElementById("ledger-empty");
    const tableScroll = document.querySelector(".table-scroll");

    const filteredSum = list.reduce((s, r) => s + r.amount, 0);
    const filteredPct = (filteredSum / TOTAL_EXPENSE) * 100;

    document.getElementById("ledger-showing").textContent = biPlain(
      `प्रदर्शित: ${list.length} / ${EXPENSES.length} मदें`,
      `Showing ${list.length} of ${EXPENSES.length} entries`
    );
    document.getElementById("ledger-subtotal").textContent = biPlain(
      `चयनित योग: ${formatINR(filteredSum)}/- (${filteredPct.toFixed(1)}%)`,
      `Subtotal: ${formatINR(filteredSum)}/- (${filteredPct.toFixed(1)}%)`
    );

    if (list.length === 0) {
      tableScroll.hidden = true;
      emptyEl.hidden = false;
      return;
    }

    tableScroll.hidden = false;
    emptyEl.hidden = true;

    tbody.innerHTML = list
      .map((item) => {
        const cat = CATEGORIES[item.cat];
        const share = (item.amount / TOTAL_EXPENSE) * 100;
        let particularsHtml = "";
        if (state.lang === "hi") {
          particularsHtml = `<span class="item-title-hi">${escapeHtml(item.hi)}</span>`;
        } else if (state.lang === "en") {
          particularsHtml = `<span class="item-title-hi">${escapeHtml(item.en)}</span>`;
        } else {
          particularsHtml = `<span class="item-title-hi">${escapeHtml(item.hi)}</span><span class="item-title-en">${escapeHtml(item.en)}</span>`;
        }
        return `
          <tr>
            <td class="col-num">${item.id}</td>
            <td class="col-item">${particularsHtml}</td>
            <td class="col-cat">
              <span class="cat-pill">
                <span class="cat-swatch" style="background:${cat.color}"></span>
                <span>${escapeHtml(biPlain(cat.hi, cat.en))}</span>
              </span>
            </td>
            <td class="col-share">
              <div>${share.toFixed(1)}%</div>
              <div class="share-track"><div class="share-fill" style="width:${Math.min(100, share * 3.4).toFixed(1)}%; background:${cat.color}"></div></div>
            </td>
            <td class="col-amt">${formatINR(item.amount)}/-</td>
          </tr>`;
      })
      .join("");

    document.getElementById("ledger-total-pct").textContent = `${filteredPct.toFixed(1)}%`;
    document.getElementById("ledger-total-amt").textContent = `${formatINR(filteredSum)}/-`;
  }

  // Render Master Plan Specification Cards
  function renderMasterPlanSpecs() {
    const el = document.getElementById("plan-specs");
    el.innerHTML = PLAN_SPECS.map(
      (s) => `
        <article class="spec-card ${s.cls}">
          <div class="spec-top">
            <span class="spec-title">${biHtml(s.titleHi, s.titleEn)}</span>
            <span class="spec-dim">${escapeHtml(state.lang === "hi" ? s.dimHi : s.dimEn)}</span>
          </div>
          <p class="spec-desc">${biHtml(s.descHi, s.descEn)}</p>
        </article>`
    ).join("");
  }

  // Render Named Photo Gallery
  function renderGallery() {
    const filtersEl = document.getElementById("gallery-filters");
    const counts = { all: GALLERY.length };
    GALLERY.forEach((p) => {
      counts[p.cat] = (counts[p.cat] || 0) + 1;
    });

    filtersEl.innerHTML = GALLERY_CATS.map((c) => {
      const active = state.galleryCat === c.id;
      return `
        <button type="button" class="chip${active ? " active" : ""}" data-gallery-cat="${c.id}" aria-pressed="${active}">
          <span>${escapeHtml(biPlain(c.hi, c.en))}</span>
          <span class="chip-count">(${counts[c.id] || 0})</span>
        </button>`;
    }).join("");

    const visible = state.galleryCat === "all"
      ? GALLERY
      : GALLERY.filter((g) => g.cat === state.galleryCat);

    const grid = document.getElementById("gallery-grid");
    grid.innerHTML = visible
      .map((photo) => {
        const fitCls = photo.poster ? " poster-fit" : photo.portrait ? " portrait-fit" : "";
        return `
          <article class="photo-card">
            <div class="photo-media${fitCls}" data-lightbox-id="${photo.id}" role="button" tabindex="0" aria-label="${escapeHtml(photo.nameEn)}">
              <img src="${photo.src}" alt="${escapeHtml(photo.nameHi)} — ${escapeHtml(photo.nameEn)}" loading="lazy" />
              <span class="photo-tag">${escapeHtml(biPlain(photo.badgeHi, photo.badgeEn))}</span>
              <span class="photo-allotted-code">${escapeHtml(photo.code)}</span>
            </div>
            <div class="photo-body">
              <h3 class="photo-name">${biHtml(photo.nameHi, photo.nameEn)}</h3>
              <p class="photo-desc">${biHtml(photo.descHi, photo.descEn)}</p>
              <div class="photo-footer">
                <button type="button" class="photo-open-link" data-lightbox-id="${photo.id}">
                  ${escapeHtml(biPlain("देखें →", "Open →"))}
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  // Lightbox Logic
  function openLightbox(photoId, listOverride) {
    const list = listOverride || GALLERY;
    const idx = Math.max(0, list.findIndex((p) => p.id === photoId));
    state.lightboxList = list;
    state.lightboxIndex = idx;
    updateLightboxView();
    document.getElementById("lightbox").hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightbox-close").focus();
  }

  function updateLightboxView() {
    const photo = state.lightboxList[state.lightboxIndex];
    if (!photo) return;
    const img = document.getElementById("lightbox-img");
    img.src = photo.src;
    img.alt = `${photo.nameHi} — ${photo.nameEn}`;
    document.getElementById("lightbox-badge").textContent = biPlain(photo.badgeHi, photo.badgeEn);
    document.getElementById("lightbox-counter").textContent = `${state.lightboxIndex + 1} / ${state.lightboxList.length}`;
    document.getElementById("lightbox-title").innerHTML = biHtml(photo.nameHi, photo.nameEn);
    document.getElementById("lightbox-desc").innerHTML = biHtml(photo.descHi, photo.descEn);

    const showNav = state.lightboxList.length > 1;
    document.getElementById("lightbox-prev").style.display = showNav ? "block" : "none";
    document.getElementById("lightbox-next").style.display = showNav ? "block" : "none";
  }

  function closeLightbox() {
    document.getElementById("lightbox").hidden = true;
    document.body.style.overflow = "";
  }

  // Donation QR Modal Logic
  function openDonateModal() {
    const modal = document.getElementById("donate-modal");
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("donate-close").focus();
  }

  function closeDonateModal() {
    const modal = document.getElementById("donate-modal");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    const len = state.lightboxList.length;
    if (len <= 1) return;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightboxView();
  }

  // Export CSV (UTF-8 with BOM so Hindi opens cleanly in Excel)
  function exportCSV() {
    const rows = getFilteredExpenses();
    const header = [
      "Sr. No.",
      "Particulars (Hindi)",
      "Particulars (English)",
      "Category (Hindi)",
      "Category (English)",
      "Amount (INR)",
      "Share (%)"
    ];
    const lines = [header.map(csvCell).join(",")];
    rows.forEach((r) => {
      const cat = CATEGORIES[r.cat];
      const share = ((r.amount / TOTAL_EXPENSE) * 100).toFixed(2) + "%";
      lines.push([r.id, r.hi, r.en, cat.hi, cat.en, r.amount, share].map(csvCell).join(","));
    });
    const subtotal = rows.reduce((s, r) => s + r.amount, 0);
    lines.push(["", "निर्माण खर्च टोटल", "Total Expenditure", "", "", subtotal, ((subtotal / TOTAL_EXPENSE) * 100).toFixed(2) + "%"].map(csvCell).join(","));
    lines.push(["", "आवक राशि (दान)", "Total Income Received", "", "", TOTAL_INCOME, ""].map(csvCell).join(","));
    lines.push(["", "शेष कमी", "Net Funding Gap", "", "", NET_BALANCE, ""].map(csvCell).join(","));

    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jai-bajrang-gaushala-khidiya-kurmi-ledger.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function csvCell(val) {
    const s = String(val);
    return `"${s.replace(/"/g, '""')}"`;
  }

  // Render Important Notices Board Cards
  function renderNotices() {
    const el = document.getElementById("notices-grid");
    if (!el) return;
    el.innerHTML = NOTICES.map((n) => {
      const actionsHtml = n.actions
        .map((act) => {
          const label = escapeHtml(biPlain(act.hi, act.en));
          if (act.type === "donate") {
            return `<button type="button" class="btn ${act.cls} btn-sm" data-open-donate>${label}</button>`;
          }
          if (act.type === "poster") {
            return `<button type="button" class="btn ${act.cls} btn-sm" data-open-poster="${act.target}">${label}</button>`;
          }
          if (act.type === "lightbox") {
            return `<button type="button" class="btn ${act.cls} btn-sm" data-lightbox-id="${act.target}">${label}</button>`;
          }
          if (act.type === "download") {
            return `<a href="${act.href}" download="${act.filename}" class="btn ${act.cls} btn-sm">${label}</a>`;
          }
          return `<a href="${act.href}" class="btn ${act.cls} btn-sm">${label}</a>`;
        })
        .join("");

      return `
        <article class="notice-card ${n.cls}">
          <div class="notice-card-top">
            <span class="notice-tag">${escapeHtml(biPlain(n.tagHi, n.tagEn))}</span>
            <span class="notice-num">${escapeHtml(n.code)}</span>
          </div>
          <h3>${biHtml(n.titleHi, n.titleEn)}</h3>
          <p>${biHtml(n.bodyHi, n.bodyEn)}</p>
          <div class="notice-card-actions">${actionsHtml}</div>
        </article>`;
    }).join("");
  }

  // Render Daily Quotes (auto-updated daily from Hindu mythology & scriptures)
  function renderQuotes() {
    const badgeEl = document.getElementById("dq-badge");
    const dateEl = document.getElementById("dq-date");
    const sanskritEl = document.getElementById("dq-sanskrit");
    const meaningEl = document.getElementById("dq-meaning");
    const sourceEl = document.getElementById("dq-source");
    const todayBtn = document.getElementById("dq-today-btn");
    const gridEl = document.getElementById("dq-grid");
    if (!sanskritEl || !gridEl) return;

    const todayIdx = getTodayQuoteIndex();
    const activeIdx = ((state.quoteIndex % DAILY_QUOTES.length) + DAILY_QUOTES.length) % DAILY_QUOTES.length;
    const q = DAILY_QUOTES[activeIdx];
    const isToday = activeIdx === todayIdx;

    const formattedDate = new Date().toLocaleDateString(
      state.lang === "hi" ? "hi-IN" : "en-IN",
      { weekday: "long", day: "numeric", month: "long", year: "numeric" }
    );

    badgeEl.textContent = isToday
      ? biPlain("आज का सुविचार", "Quote of the Day")
      : biPlain(`सुविचार #${activeIdx + 1} / ${DAILY_QUOTES.length}`, `Quote #${activeIdx + 1} / ${DAILY_QUOTES.length}`);
    dateEl.textContent = isToday ? formattedDate : biPlain(`दैनिक संग्रह · #${activeIdx + 1}`, `Daily Collection · #${activeIdx + 1}`);
    sanskritEl.textContent = `“${q.sanskrit}”`;
    meaningEl.innerHTML = biHtml(q.hi, q.en);
    sourceEl.textContent = `— ${biPlain(q.sourceHi, q.sourceEn)}`;
    if (todayBtn) todayBtn.hidden = isToday;

    gridEl.innerHTML = DAILY_QUOTES.map((item, idx) => {
      const todayMark = idx === todayIdx;
      return `
        <button type="button" class="dq-card${todayMark ? " is-today" : ""}" data-quote-idx="${idx}">
          <div class="dq-card-top">
            <span class="dq-card-day">#${idx + 1}</span>
            ${todayMark ? `<span class="dq-card-today-pill">${escapeHtml(biPlain("आज", "Today"))}</span>` : ""}
          </div>
          <p class="dq-card-quote">“${escapeHtml(item.sanskrit)}”</p>
          <p class="dq-card-meaning">${biHtml(item.hi, item.en)}</p>
          <span class="dq-card-source">${escapeHtml(biPlain(item.sourceHi, item.sourceEn))}</span>
        </button>`;
    }).join("");
  }

  // Render Cow Diseases & Treatment Cards (Homeopathic & Allopathic)
  function renderCowCare() {
    const homeoEl = document.getElementById("homeo-grid");
    const alloEl = document.getElementById("allo-grid");
    const renderList = (el, items, isAllo) => {
      if (!el) return;
      el.innerHTML = items
        .map(
          (item) => `
          <article class="care-card${isAllo ? " allo" : ""}">
            <h3>${biHtml(item.hi, item.en)}</h3>
            <div class="care-row"><strong>${escapeHtml(biPlain("लक्षण", "Symptoms"))}:</strong> ${escapeHtml(biPlain(item.symHi, item.symEn))}</div>
            <div class="care-row"><strong>${escapeHtml(biPlain("उपचार", "Treatment"))}:</strong> ${escapeHtml(biPlain(item.medHi, item.medEn))}</div>
          </article>`
        )
        .join("");
    };
    renderList(homeoEl, COW_HOMEOPATHIC, false);
    renderList(alloEl, COW_ALLOPATHIC, true);
  }

  // Render Donor List (from donors.js — doner1.jpg & doner2.jpg)
  function renderDonors() {
    const tbody = document.getElementById("donor-tbody");
    const chipsEl = document.getElementById("donor-tier-chips");
    const villageSel = document.getElementById("donor-village");
    const sortSel = document.getElementById("donor-sort");
    const searchInput = document.getElementById("donor-search");
    if (!tbody || !Array.isArray(window.DONORS_DATA)) return;

    const ALL = window.DONORS_DATA;
    const totalCash = ALL.reduce((s, d) => s + (d.amount || 0), 0);
    const inkindCount = ALL.filter((d) => d.kind === "inkind").length;

    document.getElementById("donor-stat-total").textContent = ALL.length;
    document.getElementById("donor-stat-cash").textContent = formatINR(totalCash);
    document.getElementById("donor-stat-inkind").textContent = inkindCount;

    if (searchInput) {
      searchInput.placeholder = biPlain("नाम या ग्राम खोजें...", "Search name or village...");
    }

    const villages = [...new Set(ALL.map((d) => d.village).filter(Boolean))].sort((a, b) => a.localeCompare(b, "hi"));
    if (villageSel) {
      villageSel.innerHTML =
        `<option value="all">${escapeHtml(biPlain("सभी ग्राम", "All Villages"))}</option>` +
        villages
          .map((v) => `<option value="${escapeHtml(v)}"${v === state.donorVillage ? " selected" : ""}>${escapeHtml(v)}</option>`)
          .join("");
    }
    if (sortSel) {
      sortSel.innerHTML = [
        ["list", biPlain("सूची क्रम", "List Order")],
        ["desc", biPlain("राशि: अधिक → कम", "Amount: High → Low")],
        ["asc", biPlain("राशि: कम → अधिक", "Amount: Low → High")]
      ]
        .map(([val, label]) => `<option value="${val}"${val === state.donorSort ? " selected" : ""}>${escapeHtml(label)}</option>`)
        .join("");
    }

    const tiers = [
      ["all", biPlain("सभी", "All"), ALL.length],
      ["inkind", biPlain("भूमि / सेवा", "Land / In-Kind"), inkindCount],
      ["100k", "₹1,00,000+", ALL.filter((d) => d.amount >= 100000).length],
      ["51k", "₹51,000", ALL.filter((d) => d.amount === 51000).length],
      ["21k", "₹21,000–31,000", ALL.filter((d) => d.amount >= 21000 && d.amount <= 31000).length],
      ["10k", "₹10,000–15,000", ALL.filter((d) => d.amount >= 10000 && d.amount < 21000).length]
    ];
    if (chipsEl) {
      chipsEl.innerHTML = tiers
        .map(
          ([key, label, count]) => `
          <button type="button" class="chip${state.donorTier === key ? " active" : ""}" data-donor-tier="${key}">
            <span>${escapeHtml(label)}</span>
            <span class="chip-count">(${count})</span>
          </button>`
        )
        .join("");
    }

    const q = state.donorSearch.trim().toLowerCase();
    let list = ALL.filter((d) => {
      if (state.donorVillage !== "all" && d.village !== state.donorVillage) return false;
      if (state.donorTier === "inkind" && d.kind !== "inkind") return false;
      if (state.donorTier === "100k" && !(d.amount >= 100000)) return false;
      if (state.donorTier === "51k" && d.amount !== 51000) return false;
      if (state.donorTier === "21k" && !(d.amount >= 21000 && d.amount <= 31000)) return false;
      if (state.donorTier === "10k" && !(d.amount >= 10000 && d.amount < 21000)) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        (d.village || "").toLowerCase().includes(q) ||
        (d.text || "").toLowerCase().includes(q) ||
        String(d.amount || "").includes(q)
      );
    });

    if (state.donorSort === "desc") {
      list = [...list].sort((a, b) => (b.amount || 99999999) - (a.amount || 99999999));
    } else if (state.donorSort === "asc") {
      list = [...list].sort((a, b) => (a.amount || 99999999) - (b.amount || 99999999));
    }

    const subCash = list.reduce((s, d) => s + (d.amount || 0), 0);
    document.getElementById("donor-showing").textContent = biPlain(
      `प्रदर्शित: ${list.length} / ${ALL.length}`,
      `Showing ${list.length} of ${ALL.length}`
    );
    document.getElementById("donor-subtotal").textContent = `${biPlain("योग", "Total")}: ${formatINR(subCash)}`;

    tbody.innerHTML = list
      .map(
        (d, idx) => `
        <tr>
          <td class="col-num">${idx + 1}</td>
          <td class="col-item"><span class="item-title-hi">${escapeHtml(d.name)}</span></td>
          <td>${escapeHtml(d.village || "—")}</td>
          <td class="col-amt">${
            d.kind === "inkind"
              ? `<span class="donor-inkind-pill">${escapeHtml(d.text)}</span>`
              : `${formatINR(d.amount)}/-`
          }</td>
        </tr>`
      )
      .join("");
  }

  // Full Render Cycle
  function renderAll() {
    applyStaticText();
    renderTotals();
    renderCategoryChart();
    renderLedger();
    renderDonors();
    renderNotices();
    renderQuotes();
    renderCowCare();
    renderMasterPlanSpecs();
    renderGallery();
  }

  // Wire Events
  function bindEvents() {
    // Language switcher
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.setLang;
        localStorage.setItem("jbgs_lang", state.lang);
        renderAll();
      });
    });

    // Mobile menu
    const menuBtn = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");
    const cowDropdown = document.getElementById("cow-care-dropdown");
    const cowTrigger = document.getElementById("cow-care-trigger");
    if (cowTrigger && cowDropdown) {
      cowTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = cowDropdown.classList.toggle("open");
        cowTrigger.setAttribute("aria-expanded", String(isOpen));
      });
      document.addEventListener("click", (e) => {
        if (!cowDropdown.contains(e.target)) {
          cowDropdown.classList.remove("open");
          cowTrigger.setAttribute("aria-expanded", "false");
        }
      });
    }
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Header scroll shadow
    const header = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }, { passive: true });

    // Highlight active navigation link on tab switch & handle hash routing
    document.addEventListener("click", (e) => {
      const anchor = e.target.closest("a[href^='#']");
      if (!anchor) return;
      const hash = anchor.getAttribute("href").replace(/^#/, "");
      if (hash === "donate") return;
      if (Object.prototype.hasOwnProperty.call(HASH_TO_TAB, hash)) {
        e.preventDefault();
        const targetTab = HASH_TO_TAB[hash];
        const subId = hash !== targetTab ? hash : null;
        switchTab(targetTab, subId, true);
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        if (cowDropdown && cowTrigger) {
          cowDropdown.classList.remove("open");
          cowTrigger.setAttribute("aria-expanded", "false");
          if (anchor.closest(".nav-submenu")) anchor.blur();
        }
      }
    });
    window.addEventListener("hashchange", () => applyHashRoute(true));

    // Search & sort
    document.getElementById("ledger-search").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderLedger();
    });
    document.getElementById("ledger-sort").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderLedger();
    });

    // Donor search / filter / sort controls
    const donorSearch = document.getElementById("donor-search");
    const donorVillage = document.getElementById("donor-village");
    const donorSort = document.getElementById("donor-sort");
    if (donorSearch) {
      donorSearch.addEventListener("input", (e) => {
        state.donorSearch = e.target.value;
        renderDonors();
      });
    }
    if (donorVillage) {
      donorVillage.addEventListener("change", (e) => {
        state.donorVillage = e.target.value;
        renderDonors();
      });
    }
    if (donorSort) {
      donorSort.addEventListener("change", (e) => {
        state.donorSort = e.target.value;
        renderDonors();
      });
    }

    // Delegated clicks for chips, chart slices, lightbox, posters
    document.addEventListener("click", (e) => {
      const donorChip = e.target.closest("[data-donor-tier]");
      if (donorChip) {
        state.donorTier = donorChip.dataset.donorTier;
        renderDonors();
        return;
      }
      const chip = e.target.closest("[data-chip-cat]");
      if (chip) {
        state.category = chip.dataset.chipCat;
        renderLedger();
        return;
      }

      const chartTarget = e.target.closest("[data-filter-cat]");
      if (chartTarget) {
        state.category = chartTarget.dataset.filterCat;
        renderLedger();
        switchTab("portal", "ledger", true);
        return;
      }

      const galleryChip = e.target.closest("[data-gallery-cat]");
      if (galleryChip) {
        state.galleryCat = galleryChip.dataset.galleryCat;
        renderGallery();
        return;
      }

      const posterTrigger = e.target.closest("[data-open-poster]");
      if (posterTrigger) {
        const id = posterTrigger.dataset.openPoster === "income" ? "income-poster" : "expense-poster";
        openLightbox(id, GALLERY);
        return;
      }

      const lbTrigger = e.target.closest("[data-lightbox-id]");
      if (lbTrigger) {
        openLightbox(lbTrigger.dataset.lightboxId, GALLERY);
        return;
      }

      const donateTrigger = e.target.closest("[data-open-donate]");
      if (donateTrigger) {
        openDonateModal();
      }
    });

    // Keyboard activation for poster/photo divs
    document.addEventListener("keydown", (e) => {
      const donateModal = document.getElementById("donate-modal");
      if (donateModal && !donateModal.hidden) {
        if (e.key === "Escape") closeDonateModal();
        return;
      }
      const lightbox = document.getElementById("lightbox");
      if (!lightbox.hidden) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") stepLightbox(1);
        if (e.key === "ArrowLeft") stepLightbox(-1);
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        const target = e.target.closest("[data-lightbox-id], [data-open-poster]");
        if (target && target.tagName !== "BUTTON") {
          e.preventDefault();
          target.click();
        }
      }
    });

    // Reset filters
    document.getElementById("reset-filters-btn").addEventListener("click", () => {
      state.category = "all";
      state.search = "";
      document.getElementById("ledger-search").value = "";
      renderLedger();
    });

    // Export CSV & Print
    document.getElementById("export-csv-btn").addEventListener("click", exportCSV);
    document.getElementById("print-ledger-btn").addEventListener("click", () => window.print());

    // Lightbox controls
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-backdrop").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));

    // Donation QR Modal controls
    document.getElementById("donate-close").addEventListener("click", closeDonateModal);
    document.getElementById("donate-backdrop").addEventListener("click", closeDonateModal);
    document.getElementById("donate-done-btn").addEventListener("click", closeDonateModal);

    // Homepage Animation Video Controls
    const animVideo = document.getElementById("home-animation-video");
    const playBtn = document.getElementById("video-toggle-play");
    const muteBtn = document.getElementById("video-toggle-mute");
    if (animVideo && playBtn && muteBtn) {
      playBtn.addEventListener("click", () => {
        if (animVideo.paused) {
          animVideo.play().catch(() => {});
          playBtn.textContent = "❚❚";
          playBtn.setAttribute("aria-label", "Pause animation");
        } else {
          animVideo.pause();
          playBtn.textContent = "▶";
          playBtn.setAttribute("aria-label", "Play animation");
        }
      });
      muteBtn.addEventListener("click", () => {
        animVideo.muted = !animVideo.muted;
        muteBtn.textContent = animVideo.muted ? "🔇" : "🔊";
        muteBtn.setAttribute("aria-label", animVideo.muted ? "Unmute animation" : "Mute animation");
      });
    }

    // Daily Quotes Navigation & Copy Controls
    const dqPrev = document.getElementById("dq-prev-btn");
    const dqNext = document.getElementById("dq-next-btn");
    const dqToday = document.getElementById("dq-today-btn");
    const dqCopy = document.getElementById("dq-copy-btn");
    const dqToast = document.getElementById("dq-toast");
    const dqGrid = document.getElementById("dq-grid");

    if (dqPrev) {
      dqPrev.addEventListener("click", () => {
        state.quoteIndex = (state.quoteIndex - 1 + DAILY_QUOTES.length) % DAILY_QUOTES.length;
        renderQuotes();
      });
    }
    if (dqNext) {
      dqNext.addEventListener("click", () => {
        state.quoteIndex = (state.quoteIndex + 1) % DAILY_QUOTES.length;
        renderQuotes();
      });
    }
    if (dqToday) {
      dqToday.addEventListener("click", () => {
        state.quoteIndex = getTodayQuoteIndex();
        renderQuotes();
      });
    }
    if (dqGrid) {
      dqGrid.addEventListener("click", (e) => {
        const card = e.target.closest("[data-quote-idx]");
        if (!card) return;
        state.quoteIndex = Number(card.dataset.quoteIdx);
        renderQuotes();
        document.getElementById("quotes").scrollIntoView({ behavior: "smooth" });
      });
    }
    if (dqCopy && dqToast) {
      dqCopy.addEventListener("click", () => {
        const q = DAILY_QUOTES[state.quoteIndex];
        const txt = `“${q.sanskrit}”\n\n${q.hi}\n${q.en}\n\n— ${q.sourceHi} (${q.sourceEn})\nजय बजरंग गौ-सेवा समिति, खिड़िया कुर्मी`;
        const showToast = (msg) => {
          dqToast.textContent = msg;
          dqToast.hidden = false;
          setTimeout(() => { dqToast.hidden = true; }, 2600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(txt)
            .then(() => showToast(biPlain("सुविचार कॉपी हो गया!", "Quote copied to clipboard!")))
            .catch(() => showToast(biPlain("कृपया मैन्युअल कॉपी करें।", "Please copy manually.")));
        } else {
          showToast(biPlain("कृपया मैन्युअल कॉपी करें।", "Please copy manually."));
        }
      });
    }

    // Contact Us Form -> Saves directly to MongoDB via POST /api/contact (with Copy fallback)
    const contactForm = document.getElementById("contact-form");
    const cfStatus = document.getElementById("cf-status");
    const cfSubmitBtn = document.getElementById("cf-submit-btn");
    const cfCopyBtn = document.getElementById("cf-copy-btn");

    function buildContactText() {
      const name = document.getElementById("cf-name").value.trim();
      const village = document.getElementById("cf-village").value.trim();
      const phone = document.getElementById("cf-phone").value.trim();
      const msg = document.getElementById("cf-message").value.trim();
      return {
        name,
        village,
        phone,
        message: msg,
        formatted: [
          "जय बजरंग गौ-सेवा समिति, खिड़िया कुर्मी",
          `नाम / Name: ${name}`,
          village ? `ग्राम / Village: ${village}` : "",
          phone ? `मोबाइल / Phone: ${phone}` : "",
          `संदेश / Message: ${msg}`
        ]
          .filter(Boolean)
          .join("\n")
      };
    }

    function showCfStatus(msg, isError = false) {
      if (!cfStatus) return;
      cfStatus.textContent = msg;
      cfStatus.classList.toggle("is-error", isError);
      cfStatus.hidden = false;
    }

    if (contactForm && cfStatus) {
      contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = buildContactText();
        if (!payload.name || !payload.message) return;

        cfSubmitBtn.disabled = true;
        showCfStatus(biPlain("संदेश भेजा जा रहा है...", "Sending message..."), false);

        try {
          const res = await fetch(`${API_BASE}/api/contact`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: payload.name,
              village: payload.village,
              phone: payload.phone,
              message: payload.message
            })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) {
            showCfStatus(
              data.error || biPlain("संदेश भेजने में त्रुटि आई। कृपया पुनः प्रयास करें।", "Could not send message. Please try again."),
              true
            );
          } else {
            contactForm.reset();
            showCfStatus(
              biPlain(
                `धन्यवाद! आपका संदेश सुरक्षित सहेजा गया है (संदर्भ ID: #${data.ref})।`,
                `Thank you! Your message has been saved securely (Ref ID: #${data.ref}).`
              ),
              false
            );
          }
        } catch {
          showCfStatus(
            biPlain(
              "बैकएंड सर्वर उपलब्ध नहीं है। आप 'कॉपी करें' बटन से संदेश कॉपी कर सकते हैं।",
              "Backend server is currently offline. You can click 'Copy Text' to copy your message."
            ),
            true
          );
        } finally {
          cfSubmitBtn.disabled = false;
        }
      });
    }

    if (cfCopyBtn && cfStatus) {
      cfCopyBtn.addEventListener("click", () => {
        const { formatted } = buildContactText();
        const doneMsg = biPlain(
          "संदेश कॉपी हो गया है! अब आप इसे WhatsApp पर साझा कर सकते हैं।",
          "Message copied! You can now paste and share it on WhatsApp."
        );
        const failMsg = biPlain(
          "संदेश तैयार है — कृपया इसे मैन्युअल रूप से कॉपी करें।",
          "Message ready — please copy it manually from your browser."
        );
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(formatted)
            .then(() => showCfStatus(doneMsg, false))
            .catch(() => showCfStatus(failMsg, true));
        } else {
          showCfStatus(failMsg, true);
        }
      });
    }
  }

  // Initialize
  renderAll();
  bindEvents();
  applyHashRoute(false);
})();
