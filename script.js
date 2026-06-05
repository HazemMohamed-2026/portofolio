/**
 * Portfolio Script
 * Handles: Translations, Theme Toggle, Typing Animation, Scroll Effects
 * Contact Form: FormSubmit Integration
 */

// --- Translations Data ---
const translations = {
    en: {
        navHome: "HOME",
        navAbout: "ABOUT",
        navEducation: "EDUCATION",
        navSkills: "SKILLS",
        navExperience: "EXPERIENCE",
        navProjects: "PROJECTS",
        navVolunteer: "VOLUNTEER",
        expTitle: "My Professional Journey",
        heroGreeting: "Hello, I'm",
        heroSummary: "Turning financial insights into business results.",
        btnViewProjects: "View My Work",
        btnDownloadCVText: "Download CV",
        navContactBtn: "Contact Me",
        aboutTitle: "About Me",
        aboutText1: "I am a Financial & Administrative Manager and Senior Accountant with <span class='highlight-text'>over 4 years of experience</span> in financial reporting, accounting operations, payroll management, and business administration.",
        aboutText2: "Currently, I manage the financial and administrative operations of the Education Department at Salah El-Din Association, overseeing coordination across <span class='highlight-text'>13 academies</span> while ensuring accurate reporting, efficient payroll processing, and smooth operational workflows.",
        aboutText3: "My core expertise includes financial reporting and analysis, payroll and HR coordination, budget preparation, tax and social insurance compliance, and administrative operations management. I am also highly skilled in Microsoft Excel and financial data analysis. In addition to my accounting background, I have experience in public relations and marketing coordination, which strengthened my communication, leadership, and organizational skills.",
        eduHeader: "Education",
        eduDegree: "Bachelor of Accounting",
        eduInstitution: "Beni Suef University",
        eduMajor: "Major: Accounting",
        eduGPA: "Grade: Good",
        certHeader: "Certificates",
        // الشهادات الجديدة بس
        cert1Name: "Diploma in Electronic Accounting",
        cert1Inst: "Institute of Information Systems",
        cert1Date: "Jan 2018 - Jun 2018",
        cert2Name: "Public Relations Diploma",
        cert2Inst: "Public Relations Institute",
        cert2Date: "May 2017 - Jul 2017",
        btnViewCert: "View Certificate",
        tabTechnical: "TECHNICAL",
        tabSoft: "SOFT SKILLS",
        tabLanguages: "LANGUAGES",
        skillsTitle: "My Skills",
        projectsBadge: "Data & Financial Analytics",
        projectsSubtitle: "Transforming complex data into actionable insights",
        projectsTitle: "Featured Projects",
        // Project 1 - Samsung
        project1Title: "Samsung Sales Dashboard",
        project1Desc: "Interactive dashboard analyzing sales across multiple countries and regions.",
        project1Challenge: "Consolidating sales data from multiple regions to identify trends and optimize business decisions.",
        project1Action: "Built interactive KPIs, country comparisons, and product category analysis using Pivot Tables and Power Query.",
        project1Result: "Enabled data-driven decisions, improved revenue tracking, and visualized key performance indicators.",
        // Project 2 - Financial
        project2Title: "Financial Analysis Dashboard",
        project2Desc: "Income statement analysis for educational institutions with KPI tracking.",
        project2Challenge: "Presenting complex financial data in a clear, actionable format for management decision-making.",
        project2Action: "Prepared a full income statement with variance analysis and interactive KPI dashboards in Excel.",
        project2Result: "Enabled real-time financial performance tracking and improved strategic planning.",
        // Project 3 - Inventory
        project3Title: "Inventory Management System",
        project3Desc: "Complete system for tracking stock movements and generating reports.",
        project3Challenge: "Monitoring stock levels and movements across multiple warehouses with manual processes.",
        project3Action: "Developed an automated Excel-based system with real-time balances, transaction logging, and audit trails.",
        project3Result: "Reduced stock discrepancies by 95% and improved operational efficiency through automated reporting.",
        challengeLabel: "Challenge",
        actionLabel: "Action",
        resultLabel: "Result",
        viewProjectBtn: "View Project",
        btnSendMessage: "Send Message",
        footerCopyright: "© 2026 Hazem Mohamed. All rights reserved.",
        footerShyTitle: "DON'T BE SHY!",
        footerShyText: "Feel free to get in touch with me.",
        footerWhoTitle: "WHO AM I?",
        footerWhoText: "Finance & Administration Manager passionate about my work.",
        typingRoles: ["Manager", "Accountant", "Leader"],
        formSuccess: "✓ Message sent successfully! I'll get back to you soon.",
        formError: "✗ Failed to send message. Please try again.",
        prevExp: "Prev",
        nextExp: "Next",
        viewCertificate: "Certificate",
        volunteerBadge: "Giving Back",
        volunteerTitle: "Volunteer",
        volunteer1Title: "Vice Chairman – Youth Committee",
        volunteer1Org: "Fayoum (Mostaqbal Watan Party)",
        volunteer2Title: "Volunteer",
        volunteer2Org: "UNESCO",
        volunteer3Title: "Volunteer",
        volunteer3Org: "Ministry of Youth & Sports",
        volunteer4Title: "Volunteer",
        volunteer4Org: "Life Makers Organization"
    },
    ar: {
        navHome: "الرئيسية",
        navAbout: "من أنا",
        navEducation: "التعليم",
        navSkills: "مهاراتي",
        navExperience: "الخبرة",
        navProjects: "مشاريعي",
        navVolunteer: "تطوع",
        expTitle: "رحلتي المهنية",
        heroGreeting: "مرحباً، أنا",
        heroSummary: "تحويل الرؤى المالية إلى نتائج أعمال حقيقية.",
        btnViewProjects: "عرض أعمالي",
        btnDownloadCVText: "تحميل CV",
        navContactBtn: "تواصل معي",
        aboutTitle: "من أنا",
        aboutText1: "أنا مدير مالي وإداري ومحاسب أول بـ <span class='highlight-text'>أكثر من 4 سنوات خبرة</span> في إعداد التقارير المالية والعمليات المحاسبية وإدارة الرواتب والإدارة التجارية.",
        aboutText2: "حاليًا، أدير العمليات المالية والإدارية لقسم التعليم في جمعية صلاح الدين، مع الإشراف على التنسيق عبر <span class='highlight-text'>13 أكاديمية</span>، مع ضمان دقة التقارير وكفاءة معالجة الرواتب وسلاسة سير العمليات.",
        aboutText3: "تشمل خبرتي الأساسية: إعداد وتحليل التقارير المالية، تنسيق الرواتب والموارد البشرية، إعداد الميزانيات، الامتثال الضريبي والتأمينات الاجتماعية، وإدارة العمليات الإدارية. كما أتمتع بمهارة عالية في Microsoft Excel وتحليل البيانات المالية. وبفضل خلفيتي في العلاقات العامة والتسويق، طورت مهارات قوية في التواصل والقيادة والتنظيم.",
        eduHeader: "التعليم",
        eduDegree: "بكالوريوس المحاسبة",
        eduInstitution: "جامعة بني سويف",
        eduMajor: "التخصص: محاسبة",
        eduGPA: "التقدير: جيد",
        certHeader: "الشهادات",
        cert1Name: "دبلوم المحاسبة الإلكترونية",
        cert1Inst: "معهد نظم المعلومات",
        cert1Date: "يناير 2018 - يونيو 2018",
        cert2Name: "دبلوم العلاقات العامة",
        cert2Inst: "معهد العلاقات العامة",
        cert2Date: "مايو 2017 - يوليو 2017",
        btnViewCert: "عرض الشهادة",
        tabTechnical: "المهارات التقنية",
        tabSoft: "المهارات الشخصية",
        tabLanguages: "اللغات",
        skillsTitle: "مهاراتي",
        projectsBadge: "تحليلات البيانات والمالية",
        projectsSubtitle: "تحويل البيانات المعقدة إلى رؤى قابلة للتنفيذ",
        projectsTitle: "أبرز المشاريع",
        project1Title: "لوحة تحكم مبيعات سامسونج",
        project1Desc: "لوحة تحكم تفاعلية لتحليل المبيعات عبر عدة دول ومناطق.",
        project1Challenge: "دمج بيانات المبيعات من مناطق متعددة لتحديد الاتجاهات وتحسين القرارات التجارية.",
        project1Action: "بناء مؤشرات أداء رئيسية تفاعلية، ومقارنات بين الدول، وتحليل فئات المنتجات باستخدام Pivot Tables و Power Query.",
        project1Result: "تمكين القرارات المبنية على البيانات، وتحسين تتبع الإيرادات، وتصور مؤشرات الأداء الرئيسية.",
        project2Title: "لوحة التحليل المالي",
        project2Desc: "تحليل قائمة الدخل للمؤسسات التعليمية مع تتبع مؤشرات الأداء.",
        project2Challenge: "تقديم بيانات مالية معقدة بتنسيق واضح وقابل للتنفيذ لدعم قرارات الإدارة.",
        project2Action: "إعداد قائمة دخل كاملة مع تحليل الفروق ولوحات مؤشرات أداء تفاعلية في Excel.",
        project2Result: "تمكين تتبع الأداء المالي في الوقت الفعلي وتحسين التخطيط الاستراتيجي.",
        project3Title: "نظام إدارة المخزون",
        project3Desc: "نظام متكامل لتتبع حركة المخزون وإعداد التقارير.",
        project3Challenge: "مراقبة مستويات المخزون والحركات عبر مستودعات متعددة باستخدام عمليات يدوية.",
        project3Action: "تطوير نظام آلي باستخدام Excel مع أرصدة لحظية، وتسجيل المعاملات، ومسارات تدقيق.",
        project3Result: "تقليل فروقات المخزون بنسبة 95% وتحسين الكفاءة التشغيلية من خلال التقارير الآلية.",
        challengeLabel: "التحدي",
        actionLabel: "الإجراء",
        resultLabel: "النتيجة",
        viewProjectBtn: "عرض المشروع",
        btnSendMessage: "إرسال الرسالة",
        footerCopyright: "© 2026 حازم محمد. جميع الحقوق محفوظة.",
        footerShyTitle: "لا تكن خجولاً!",
        footerShyText: "لا تتردد في التواصل معي.",
        footerWhoTitle: "من أنا؟",
        footerWhoText: "مدير مالي وإداري شغوف بعملي.",
        typingRoles: ["مدير", "محاسب", "قائد"],
        formSuccess: "✓ تم إرسال الرسالة بنجاح! سأتواصل معك قريباً.",
        formError: "✗ فشل إرسال الرسالة. الرجاء المحاولة مرة أخرى.",
        prevExp: "السابق",
        nextExp: "التالي",
        viewCertificate: "الشهادة",
        volunteerBadge: "عطاء",
        volunteerTitle: "تطوع",
        volunteer1Title: "نائب رئيس – لجنة الشباب",
        volunteer1Org: "الفيوم (حزب مستقبل وطن)",
        volunteer2Title: "متطوع",
        volunteer2Org: "اليونسكو",
        volunteer3Title: "متطوع",
        volunteer3Org: "وزارة الشباب والرياضة",
        volunteer4Title: "متطوع",
        volunteer4Org: "مؤسسة صناع الحياة"
    }
};

// --- Skills Data ---
const skillsData = {
    technical: [
        { name: "Microsoft Excel", desc: "VLOOKUP, Pivot Tables, Financial Modeling", icon: "table-2" },
        { name: "Financial Reporting", desc: "Preparation & analysis of financial statements", icon: "file-bar-chart" },
        { name: "General Ledger (GL)", desc: "Full GL management and maintenance", icon: "book-open" },
        { name: "Budgeting & Forecasting", desc: "Budget preparation and financial forecasting", icon: "trending-up" },
        { name: "Accounts Payable/Receivable", desc: "AP & AR management and reconciliation", icon: "wallet" },
        { name: "Bank Reconciliation", desc: "Accurate monthly bank reconciliation", icon: "landmark" },
        { name: "Payroll Management", desc: "Payroll processing, deductions & bonuses", icon: "users" },
        { name: "Tax & Social Insurance", desc: "Monthly compliance and regulatory submissions", icon: "shield-check" },
        { name: "Cost Control", desc: "Monitoring and controlling operational costs", icon: "sliders-horizontal" },
        { name: "ERP Systems", desc: "ERP system concepts and electronic accounting", icon: "monitor" },
        { name: "Audit Documentation", desc: "Reviewing and preparing audit-ready documents", icon: "clipboard-check" },
        { name: "Financial Analysis", desc: "Data-driven analysis to support decisions", icon: "bar-chart-2" }
    ],
    soft: [
        { name: "Team Leadership", desc: "Leading teams toward organizational goals", icon: "users" },
        { name: "Stakeholder Coordination", desc: "Managing relationships with multiple partners", icon: "handshake" },
        { name: "Problem Solving", desc: "Resolving complex operational challenges", icon: "lightbulb" },
        { name: "Strategic Communication", desc: "Clear and effective professional communication", icon: "message-square" },
        { name: "Contract Negotiation", desc: "Negotiating and finalizing institutional agreements", icon: "file-signature" },
        { name: "Time Management", desc: "Prioritizing tasks and meeting all deadlines", icon: "clock" },
        { name: "Public Relations", desc: "Building and maintaining professional relationships", icon: "globe" },
        { name: "Project Logistics", desc: "Coordinating project workflows efficiently", icon: "layout-list" }
    ],
    languages: [
        { name: "Arabic", desc: "Native", icon: "star" },
        { name: "English", desc: "Very Good", icon: "check-circle" }
    ]
};

const skillsArData = {
    technical: [
        { name: "Microsoft Excel", desc: "VLOOKUP، جداول محورية، النمذجة المالية", icon: "table-2" },
        { name: "التقارير المالية", desc: "إعداد وتحليل القوائم المالية", icon: "file-bar-chart" },
        { name: "دفتر الأستاذ العام", desc: "إدارة وصيانة دفتر الأستاذ بالكامل", icon: "book-open" },
        { name: "الميزانية والتوقعات", desc: "إعداد الميزانيات والتوقعات المالية", icon: "trending-up" },
        { name: "الذمم المدينة والدائنة", desc: "إدارة ومطابقة الحسابات", icon: "wallet" },
        { name: "المطابقة البنكية", desc: "مطابقة بنكية شهرية دقيقة", icon: "landmark" },
        { name: "إدارة الرواتب", desc: "معالجة الرواتب والاستقطاعات والمكافآت", icon: "users" },
        { name: "الضرائب والتأمينات", desc: "الامتثال الشهري والتقديم التنظيمي", icon: "shield-check" },
        { name: "ضبط التكاليف", desc: "مراقبة والتحكم في التكاليف التشغيلية", icon: "sliders-horizontal" },
        { name: "أنظمة ERP", desc: "مفاهيم نظام ERP والمحاسبة الإلكترونية", icon: "monitor" },
        { name: "توثيق المراجعة", desc: "مراجعة وإعداد مستندات التدقيق", icon: "clipboard-check" },
        { name: "التحليل المالي", desc: "تحليل مبني على البيانات لدعم القرار", icon: "bar-chart-2" }
    ],
    soft: [
        { name: "قيادة الفريق", desc: "قيادة الفرق نحو الأهداف المؤسسية", icon: "users" },
        { name: "تنسيق أصحاب المصلحة", desc: "إدارة العلاقات مع شركاء متعددين", icon: "handshake" },
        { name: "حل المشكلات", desc: "حل التحديات التشغيلية المعقدة", icon: "lightbulb" },
        { name: "التواصل الاستراتيجي", desc: "تواصل مهني واضح وفعّال", icon: "message-square" },
        { name: "التفاوض على العقود", desc: "التفاوض وإتمام الاتفاقيات المؤسسية", icon: "file-signature" },
        { name: "إدارة الوقت", desc: "تحديد الأولويات والوفاء بالمواعيد", icon: "clock" },
        { name: "العلاقات العامة", desc: "بناء وصون العلاقات المهنية", icon: "globe" },
        { name: "لوجستيات المشاريع", desc: "تنسيق سير العمل بكفاءة", icon: "layout-list" }
    ],
    languages: [
        { name: "العربية", desc: "اللغة الأم", icon: "star" },
        { name: "الإنجليزية", desc: "جيد جداً", icon: "check-circle" }
    ]
};

// --- Experience Data with Certificates ---
const experienceData = {
    en: [
        {
            title: "Finance & Administration Manager",
            company: "Salah El-Din Association",
            period: "Nov 2022 – Present",
            location: "Cairo, Egypt",
            responsibilities: [
                "Managing financial and administrative operations across 13 academies with complex payroll, tax compliance, and multi-partner contract oversight.",
                "Preparing monthly financial reports, overseeing 5+ institutional contracts and agreements, managing payroll including deductions/bonuses/overtime.",
                "Submitting monthly tax and social insurance contributions, ensuring 100% regulatory compliance across all 13 academies.",
                "Supporting strategic planning through data-driven reporting and improving financial tracking accuracy."
            ],
            certificate: null
        },
        {
            title: "Accountant",
            company: "Green Galaxy for Export",
            period: "Sep 2021 – Oct 2022",
            location: "Cairo, Egypt",
            responsibilities: [
                "Prepared and reviewed 12 monthly financial statements annually for export operations.",
                "Reviewed 150+ financial documents for audit submissions, ensuring full compliance and error-free audits.",
                "Refined financial record organization processes, reducing reporting time by approximately 20%.",
                "Maintained accurate financial reporting while ensuring audit compliance across high-volume documents."
            ],
            certificate: "https://drive.google.com/file/d/1u5r9OeuM6wVjSjOv5JG-uX1bjv9ZTg7j/view?usp=sharing"
        },
        {
            title: "Public Relations Manager",
            company: "We Can for Marketing Consulting",
            period: "Feb 2019 – Feb 2021",
            location: "Cairo, Egypt",
            responsibilities: [
                "Coordinated 20+ informational interviews and business meetings to build institutional partnerships.",
                "Negotiated and finalized 10+ institutional contracts, securing sponsorships and funding for corporate events.",
                "Supported sponsorship activities for 5+ major corporate events, boosting client engagement and conversion rates.",
                "Successfully secured vital funding and campaigns through impactful presentations."
            ],
            certificate: "https://drive.google.com/file/d/11ahxMGBDYksXo3VUCos73Njy2OqJ5hu0/view?usp=sharing"
        },
        {
            title: "Marketing Manager's Assistant",
            company: "Roaa Advertising and Media Group",
            period: "Jan 2017 – Dec 2018",
            location: "Cairo, Egypt",
            responsibilities: [
                "Managed financial tracking and logistics for 10+ digital advertising projects.",
                "Prepared 10+ client presentations and proposals, assisting in closing high-value marketing agreements.",
                "Coordinated financial tracking across multiple digital advertising campaigns supporting contract closures.",
                "Maximized marketing execution efficiency and contributed to successful contract closures."
            ],
            certificate: "https://drive.google.com/file/d/146gl_WKMe1sV0SmzXlgnyyDqwSH6JJN1/view?usp=sharing"
        }
    ],
    ar: [
        {
            title: "مدير مالي وإداري",
            company: "جمعية صلاح الدين",
            period: "نوفمبر 2022 – الحاضر",
            location: "القاهرة، مصر",
            responsibilities: [
                "إدارة العمليات المالية والإدارية عبر 13 أكاديمية مع تعقيدات الرواتب والامتثال الضريبي والإشراف على عقود متعددة الأطراف.",
                "إعداد التقارير المالية الشهرية، الإشراف على أكثر من 5 عقود ومشاركات مؤسسية، إدارة الرواتب بما يشمل الاستقطاعات والمكافآت.",
                "تقديم اشتراكات الضرائب والتأمين الاجتماعي شهرياً، وضمان امتثال تنظيمي بنسبة 100% عبر جميع الأكاديميات.",
                "دعم التخطيط الاستراتيجي من خلال التقارير القائمة على البيانات وتحسين دقة التتبع المالي."
            ],
            certificate: null
        },
        {
            title: "محاسب",
            company: "جرين جالاكسي للتصدير",
            period: "سبتمبر 2021 – أكتوبر 2022",
            location: "القاهرة، مصر",
            responsibilities: [
                "إعداد ومراجعة 12 قائمة مالية شهرية سنوياً لعمليات التصدير.",
                "مراجعة أكثر من 150 مستنداً مالياً لتقديمات التدقيق، وضمان الامتثال الكامل وتدقيق خالٍ من الأخطاء.",
                "تطوير أساليب تنظيم السجلات المالية، مما قلل وقت إعداد التقارير بنسبة 20% تقريباً.",
                "الحفاظ على دقة التقارير المالية مع ضمان امتثال التدقيق عبر المستندات عالية الحجم."
            ],
            certificate: "https://drive.google.com/file/d/1u5r9OeuM6wVjSjOv5JG-uX1bjv9ZTg7j/view?usp=sharing"
        },
        {
            title: "مدير علاقات عامة",
            company: "We Can للاستشارات التسويقية",
            period: "فبراير 2019 – فبراير 2021",
            location: "القاهرة، مصر",
            responsibilities: [
                "تنسيق أكثر من 20 مقابلة معلوماتية واجتماع عمل لبناء شراكات مؤسسية.",
                "التفاوض وإنهاء أكثر من 10 عقود ومشاركات مؤسسية، وتأمين الرعايات والتمويل للفعاليات المؤسسية.",
                "دعم أنشطة الرعاية لأكثر من 5 فعاليات مؤسسية كبرى، وتعزيز تفاعل العملاء ومعدلات التحويل.",
                "تأمين التمويل الحيوي والحملات بنجاح من خلال عروض تقديمية مؤثرة."
            ],
            certificate: "https://drive.google.com/file/d/11ahxMGBDYksXo3VUCos73Njy2OqJ5hu0/view?usp=sharing"
        },
        {
            title: "مساعد مدير التسويق",
            company: "مجموعة رؤى للإعلان والإعلام",
            period: "يناير 2017 – ديسمبر 2018",
            location: "القاهرة، مصر",
            responsibilities: [
                "إدارة التتبع المالي واللوجستيات لأكثر من 10 مشاريع إعلانية رقمية.",
                "إعداد أكثر من 10 عروض ومقترحات للعملاء، والمساعدة في إغلاق اتفاقيات تسويقية عالية القيمة.",
                "تنسيق التتبع المالي عبر حملات إعلانية رقمية متعددة مع دعم إغلاق العقود.",
                "تعظيم كفاءة تنفيذ التسويق والمساهمة في إغلاق العقود بنجاح."
            ],
            certificate: "https://drive.google.com/file/d/146gl_WKMe1sV0SmzXlgnyyDqwSH6JJN1/view?usp=sharing"
        }
    ]
};

// --- State Management ---
let currentLang = localStorage.getItem('lang') || 'en';
let currentTheme = localStorage.getItem('theme') || 'dark';
let currentExpIndex = 0;

// --- DOM Elements ---
const langToggle = document.getElementById('lang-toggle');
const themeToggle = document.getElementById('theme-toggle');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const navbar = document.querySelector('.navbar');
const typingElement = document.getElementById('typing-text');
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const scrollTopBtn = document.getElementById('scroll-top');
const skillsContainer = document.getElementById('skills-container');
const tabBtns = document.querySelectorAll('.tab-btn');

// ==================== CONTACT FORM ====================
if (contactForm) {
    contactForm.action = 'https://formsubmit.co/hazemmhamed69@gmail.com';
    contactForm.method = 'POST';
    
    if (!contactForm.querySelector('input[name="_subject"]')) {
        const subjectInput = document.createElement('input');
        subjectInput.type = 'hidden';
        subjectInput.name = '_subject';
        subjectInput.value = 'New message from Hazem\'s Portfolio!';
        contactForm.appendChild(subjectInput);
    }
    
    if (!contactForm.querySelector('input[name="_captcha"]')) {
        const captchaInput = document.createElement('input');
        captchaInput.type = 'hidden';
        captchaInput.name = '_captcha';
        captchaInput.value = 'false';
        contactForm.appendChild(captchaInput);
    }
    
    if (!contactForm.querySelector('input[name="_template"]')) {
        const templateInput = document.createElement('input');
        templateInput.type = 'hidden';
        templateInput.name = '_template';
        templateInput.value = 'table';
        contactForm.appendChild(templateInput);
    }
}

// --- Theme Logic ---
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(currentTheme);
        localStorage.setItem('theme', currentTheme);
    });
}

function applyTheme(theme) {
    if (theme === 'light') {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
    }
}

// --- Language Logic ---
if (langToggle) {
    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        applyLanguage(currentLang);
        localStorage.setItem('lang', currentLang);
        rebuildExpSidebar();
        renderExperienceDetails(currentExpIndex);
    });
}

function applyLanguage(lang) {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (langToggle) {
        langToggle.textContent = lang === 'en' ? 'AR' : 'EN';
    }
    
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang][key]) {
            if (key === 'aboutText1' || key === 'aboutText2' || key === 'aboutText3') {
                el.innerHTML = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });
    
    if (skillsContainer && skillsContainer.style.display !== 'none') {
        const activeTabBtn = document.querySelector('.tab-btn.active');
        if (activeTabBtn) {
            const activeTab = activeTabBtn.getAttribute('data-tab');
            renderSkills(activeTab);
        }
    }
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    if (nameInput && emailInput && messageInput) {
        if (lang === 'ar') {
            nameInput.placeholder = "اسمك";
            emailInput.placeholder = "بريدك الإلكتروني";
            messageInput.placeholder = "رسالتك";
        } else {
            nameInput.placeholder = "Your Name";
            emailInput.placeholder = "Your Email";
            messageInput.placeholder = "Your Message";
        }
    }
    
    const submitBtn = document.querySelector('#contact-form button[type="submit"]');
    if (submitBtn) {
        submitBtn.textContent = translations[lang].btnSendMessage;
    }
}

// --- Navbar Logic ---
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Scroll Effects
window.addEventListener('scroll', () => {
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    if (scrollTopBtn) {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
    
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') && item.getAttribute('href').slice(1) === current) {
            item.classList.add('active');
        }
    });
}

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- Intersection Observer for Animations ---
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const revealElements = document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-zoom, .stagger-container, .info-card, .service-card, .skill-item, .volunteer-card'
    );
    
    revealElements.forEach(el => {
        observer.observe(el);
    });

    // Project cards: staggered card-visible animation
    const projectObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('card-visible');
                projectObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.project-card-enhanced').forEach(card => {
        projectObserver.observe(card);
    });
}

// --- Skills Functions ---
function renderSkills(category) {
    const data = currentLang === 'en' ? skillsData[category] : skillsArData[category];
    if (!skillsContainer) return;
    
    skillsContainer.innerHTML = '';
    
    data.forEach((skill, index) => {
        const card = document.createElement('div');
        card.className = `skill-card ${category}-card`;
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        const iconHtml = `<i data-lucide="${skill.icon}" class="skill-lucide-icon"></i>`;
        
        card.innerHTML = `
            <div class="skill-icon-wrapper">
                ${iconHtml}
            </div>
            <h3>${skill.name}</h3>
            <p class="skill-desc">${skill.desc}</p>
        `;
        
        skillsContainer.appendChild(card);

        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.classList.add('animate-card');
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, index * 80);
    });
}

// --- Experience Functions ---
function renderExperienceDetails(index) {
    const data = experienceData[currentLang];
    if (!data || index >= data.length) return;
    
    const exp = data[index];
    const container = document.getElementById('exp-main-content');
    if (!container) return;
    
    const certificateHtml = exp.certificate ? `
        <div class="exp-certificate">
            <a href="${exp.certificate}" target="_blank" class="exp-cert-link">
                <i data-lucide="award"></i>
                <span data-key="viewCertificate">${translations[currentLang].viewCertificate}</span>
                <i data-lucide="external-link"></i>
            </a>
        </div>
    ` : '';
    
    container.innerHTML = `
        <div class="exp-details">
            <div class="exp-header">
                <h3>${exp.title}</h3>
                <div class="exp-meta">
                    <span><i data-lucide="building-2"></i> ${exp.company}</span>
                    <span><i data-lucide="calendar"></i> ${exp.period}</span>
                    <span><i data-lucide="map-pin"></i> ${exp.location}</span>
                </div>
            </div>
            <div class="exp-body">
                <h4>Key Responsibilities & Achievements</h4>
                <ul>
                    ${exp.responsibilities.map(res => `<li>${res}</li>`).join('')}
                </ul>
            </div>
            ${certificateHtml}
        </div>
    `;
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    document.querySelectorAll('.exp-item-btn').forEach((btn, idx) => {
        if (idx === index) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function rebuildExpSidebar() {
    const container = document.getElementById('exp-list');
    if (!container) return;
    
    const data = experienceData[currentLang];
    if (!data) return;
    
    container.innerHTML = '';
    
    data.forEach((exp, idx) => {
        const btn = document.createElement('button');
        btn.className = `exp-item-btn ${idx === currentExpIndex ? 'active' : ''}`;
        btn.innerHTML = `<span>${exp.title}</span><small style="display:block;font-size:0.65rem;opacity:0.7">${exp.company}</small>`;
        btn.addEventListener('click', () => {
            currentExpIndex = idx;
            renderExperienceDetails(currentExpIndex);
        });
        container.appendChild(btn);
    });
}

function setupExpNavigation() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const data = experienceData[currentLang];
            if (data && currentExpIndex > 0) {
                currentExpIndex--;
                renderExperienceDetails(currentExpIndex);
            } else if (data && currentExpIndex === 0) {
                currentExpIndex = data.length - 1;
                renderExperienceDetails(currentExpIndex);
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const data = experienceData[currentLang];
            if (data && currentExpIndex < data.length - 1) {
                currentExpIndex++;
                renderExperienceDetails(currentExpIndex);
            } else if (data && currentExpIndex === data.length - 1) {
                currentExpIndex = 0;
                renderExperienceDetails(currentExpIndex);
            }
        });
    }
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    
    if (skillsContainer) {
        skillsContainer.style.display = 'none';
    }
    
    initScrollAnimations();
    
    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.getAttribute('data-tab');
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (skillsContainer) {
                    skillsContainer.style.display = 'grid';
                    skillsContainer.innerHTML = '';
                    renderSkills(tab);
                }
            });
        });
    }
    
    if (document.getElementById('exp-list')) {
        rebuildExpSidebar();
        renderExperienceDetails(0);
        setupExpNavigation();
    }
});
// ============================================================
// ✨ FULL PORTFOLIO ANIMATION SYSTEM
// ============================================================

function initFullAnimations() {
    // Universal observer factory
    function makeObserver(onEnter, options = {}) {
        return new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    onEnter(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px', ...options });
    }

    // --- Section titles: animate underline + text ---
    const titleObs = makeObserver(el => {
        el.classList.add('title-visible');
        titleObs.unobserve(el);
    });
    document.querySelectorAll('.section-title').forEach(el => titleObs.observe(el));

    // --- About card ---
    const aboutObs = makeObserver(el => {
        el.classList.add('animate-in');
        aboutObs.unobserve(el);
    });
    document.querySelectorAll('.about-card').forEach(el => aboutObs.observe(el));

    // --- Education card ---
    const eduObs = makeObserver(el => {
        el.style.animation = 'fadeRight 0.7s cubic-bezier(.4,0,.2,1) both';
        el.style.opacity = '1';
        eduObs.unobserve(el);
    });
    document.querySelectorAll('.education-card').forEach(el => {
        el.style.opacity = '0';
        eduObs.observe(el);
    });

    // --- Cert cards staggered ---
    const certObs = makeObserver(el => {
        certObs.unobserve(el);
    });
    document.querySelectorAll('.cert-card').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity .6s ease ${i * 0.12}s, transform .6s ease ${i * 0.12}s`;
        const obs = makeObserver(target => {
            target.style.opacity = '1';
            target.style.transform = 'translateY(0)';
        });
        obs.observe(el);
    });

    // --- Experience wrapper ---
    const expObs = makeObserver(el => {
        el.classList.add('animate-in');
        expObs.unobserve(el);
    });
    document.querySelectorAll('.experience-wrapper').forEach(el => expObs.observe(el));

    // --- Volunteer cards staggered ---
    document.querySelectorAll('.volunteer-card').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(-30px)';
        el.style.transition = `opacity .55s ease ${i * 0.1}s, transform .55s ease ${i * 0.1}s`;
        const obs = makeObserver(target => {
            target.style.opacity = '1';
            target.style.transform = 'translateX(0)';
        });
        obs.observe(el);
    });

    // --- Contact info cards staggered ---
    document.querySelectorAll('.info-item-card').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(-25px)';
        el.style.transition = `opacity .5s ease ${i * 0.1}s, transform .5s ease ${i * 0.1}s`;
        const obs = makeObserver(target => {
            target.style.opacity = '1';
            target.style.transform = 'translateX(0)';
        });
        obs.observe(el);
    });

    // --- Contact form ---
    const formObs = makeObserver(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateX(0)';
        formObs.unobserve(el);
    });
    document.querySelectorAll('.contact-form').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(40px)';
        el.style.transition = 'opacity .7s ease .2s, transform .7s ease .2s';
        formObs.observe(el);
    });

    // --- Footer columns ---
    const footerObs = makeObserver(el => {
        el.classList.add('animate-in');
    }, { threshold: 0.05 });
    document.querySelectorAll('.footer-col').forEach(el => footerObs.observe(el));

    // --- Social btn micro-animation ---
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-5px) scale(1.15) rotate(-5deg)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    // --- Nav actions hover ripple ---
    document.querySelectorAll('.icon-btn, .lang-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'scale(1.1)';
            btn.style.borderColor = 'var(--accent-color)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
            btn.style.borderColor = '';
        });
    });

    // --- Skills tab switch: animate out → re-render ---
    // Wrap existing renderSkills with fade
    const originalRenderSkills = window._origRender || renderSkills;
    window._origRender = originalRenderSkills;

    // --- Skill card icon bounce on individual hover ---
    function addSkillHoverEffects() {
        document.querySelectorAll('.skill-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                const icon = card.querySelector('.skill-icon-wrapper');
                if (icon) {
                    icon.style.animation = 'none';
                    requestAnimationFrame(() => {
                        icon.style.animation = 'iconBounce .5s ease';
                    });
                }
            });
        });
    }

    // observe skills container for new cards
    if (document.getElementById('skills-container')) {
        const mutObs = new MutationObserver(() => {
            setTimeout(addSkillHoverEffects, 200);
        });
        mutObs.observe(document.getElementById('skills-container'), { childList: true });
    }

    // --- Smooth number / badge entrance ---
    document.querySelectorAll('.badge').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-12px)';
        el.style.transition = `opacity .5s ease ${i * 0.08}s, transform .5s ease ${i * 0.08}s`;
        const obs = makeObserver(target => {
            target.style.opacity = '1';
            target.style.transform = 'translateY(0)';
        });
        obs.observe(el);
    });

    // --- projects-subtitle fade ---
    document.querySelectorAll('.projects-subtitle').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(15px)';
        el.style.transition = 'opacity .6s ease .2s, transform .6s ease .2s';
        const obs = makeObserver(t => { t.style.opacity = '1'; t.style.transform = 'translateY(0)'; });
        obs.observe(el);
    });

    // --- Project detail items stagger on hover ---
    document.querySelectorAll('.project-card-enhanced').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.querySelectorAll('.detail-item').forEach((item, i) => {
                item.style.transition = `opacity .3s ease ${i * 0.06}s, transform .3s ease ${i * 0.06}s`;
                item.style.opacity = '0.6';
                item.style.transform = 'translateX(3px)';
                requestAnimationFrame(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                });
            });
        });
    });

    // --- Cursor glow on hero (subtle) ---
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', e => {
            const rect = hero.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
            const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
            hero.style.setProperty('--mx', `${x}%`);
            hero.style.setProperty('--my', `${y}%`);
        });
    }
}

// Run after DOM ready — extend DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFullAnimations);
} else {
    initFullAnimations();
}

// ========== LIGHTBOX FOR PROJECT IMAGES ==========
function initProjectLightbox() {
    // Create overlay once
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = `
        <button class="lightbox-close" aria-label="Close">✕</button>
        <img src="" alt="Project Preview">
    `;
    document.body.appendChild(overlay);

    const lightImg = overlay.querySelector('img');
    const closeBtn = overlay.querySelector('.lightbox-close');

    function openLightbox(src, alt) {
        lightImg.src = src;
        lightImg.alt = alt || 'Project image';
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
        setTimeout(() => { lightImg.src = ''; }, 350);
    }

    // Click on project images
    document.querySelectorAll('.project-image img').forEach(img => {
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            openLightbox(img.src, img.alt);
        });
        img.style.cursor = 'zoom-in';
    });

    // Also click on the image wrapper
    document.querySelectorAll('.project-image').forEach(wrapper => {
        wrapper.addEventListener('click', () => {
            const img = wrapper.querySelector('img');
            if (img) openLightbox(img.src, img.alt);
        });
    });

    // Close via overlay click / close btn / Escape
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeLightbox();
    });
    closeBtn.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectLightbox);
} else {
    initProjectLightbox();
}

// ========== PROJECT IMAGE BLURRED BG ==========
function initProjectImageBg() {
    document.querySelectorAll('.project-image').forEach(wrapper => {
        const img = wrapper.querySelector('img');
        if (!img) return;
        const src = img.src || img.getAttribute('src');
        if (src) {
            wrapper.style.backgroundImage = `url('${src}')`;
            wrapper.style.backgroundSize = 'cover';
            wrapper.style.backgroundPosition = 'center';
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectImageBg);
} else {
    initProjectImageBg();
}