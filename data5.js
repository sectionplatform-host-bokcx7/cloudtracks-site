/* Cloud Tracks — data module. كل سعر أو ميعاد هنا متأكد منه من الصفحة الرسمية بتاريخ 2026-12-26.
 refresh: بدّل الملف ده بس وارفع — الرندر هيعيد النشر لوحده. */
window.DATA = {
 updated: "2026-12-26",
 updatedLabel: "٢٦ ديسمبر ٢٠٢٦",
 providers: [
  { id: "aws", name: "AWS", short: "AWS" },
  { id: "azure", name: "Azure", short: "Azure" },
  { id: "gcp", name: "Google Cloud", short: "GCP" },
  { id: "oracle", name: "Oracle Cloud", short: "Oracle" },
  { id: "ibm", name: "IBM Cloud", short: "IBM" },
  { id: "alibaba", name: "Alibaba Cloud", short: "Alibaba" },
  { id: "vendor", name: "مزودين مستقلين", short: "Vendors" }
 ],
 groups: [
  { id: "prereq", name: "الأساسيات المطلوبة", en: "Prerequisites", note: "لازم تخلصها قبل أي مسار شغل: كلاود، لينكس، شبكات، برمجة، وGit." },
  { id: "career", name: "مسارات الشغل", en: "Career tracks", note: "الوظايف اللي السوق بيوظّفها فعلًا، كل مسار بشهاداته وتدريباته." }
 ],
 tracks: [
  {
   id: "foundations", group: "prereq", name: "الأساسيات", en: "Cloud Foundations", hue: "#9ad1ff",
   tagline: "أول خطوة قبل أي مسار شغل: مصطلحات الكلاود، حساب على كل مزود، وأول شهادة تأسيسية.",
   demand: ["مصطلحات: compute، storage، network", "حساب وأمان أساسي على AWS وAzure", "قراءة الفاتورة وفهم التكلفة", "shared responsibility model", "شهادة تأسيسية كأول سطر في الـCV"],
   path: [
    { title: "AWS 1: Intro to Cloud Computing", provider: "Manara", level: "مبتدئ", length: "مسار كامل · امتحان CLF-C02", cost: "مشمول في اشتراكك", note: "مسار Manara اللي بيحضّرك لـCloud Practitioner.", link: "https://support.manara.tech/knowledge/aws-1-intro-to-cloud-computing", included: true, verified: "2026-12-26" },
    { title: "Azure: Fundamentals", provider: "Manara", level: "مبتدئ", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "أساسيات Azure وتجهيز AZ-900.", link: "https://support.manara.tech/knowledge/azure-fundamentals", included: true, verified: "2026-12-26" },
    { title: "Google IT Support Professional Certificate", provider: "Coursera", level: "Beginner", length: "3 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس IT: شبكات، أنظمة تشغيل، إدارة، وأمان.", link: "https://www.coursera.org/professional-certificates/google-it-support", included: true, verified: "2026-12-26" },
    { title: "Pre Security", provider: "TryHackMe", level: "مبتدئ", length: "7 وحدات · 31 lab · 19 ساعة", cost: "مشمول في اشتراكك", note: "شبكات وويندوز ولينكس من الصفر.", link: "https://tryhackme.com/path/outline/presecurity", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified Cloud Practitioner", code: "CLF-C02", level: "Foundational", price: "100 USD", costToYou: "مجاني لو وصلت 21 badge في Student Rewards، أو 50% بعد أول شهادة، وإلا 100 USD.", link: "https://aws.amazon.com/certification/certified-cloud-practitioner/", note: "أرخص وأسرع شهادة AWS: 90 دقيقة، وصالحيتها 3 سنين.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }, { name: "AWS Student Rewards — فاوتشر 100$", link: "https://builder.aws.com/student-rewards", note: "21 badge على Builder Center = فاوتشر 100$، وده بيغطي امتحان تأسيسي كامل." }], routes: [{ kind: "Manara", title: "AWS 1: Intro to Cloud Computing", link: "https://support.manara.tech/knowledge/aws-1-intro-to-cloud-computing", included: true, verified: "2026-12-26" }, { kind: "Coursera", title: "Google Cloud Fundamentals: Explore Core Cloud Services", link: "https://www.coursera.org/learn/gcp-fundamentals", included: true, verified: "2026-12-26" }], freeRoute: "AWS 1: Intro to Cloud Computing", verified: "2026-12-26" },
    ],
    azure: [
     { name: "Microsoft Certified: Azure Fundamentals", code: "AZ-900", level: "Fundamentals", price: "99 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان 99 USD.", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/", note: "مدخل Azure: خدمات، تسعير، حكم، وأمان أساسي.", routes: [{ kind: "Manara", title: "Azure: Fundamentals", link: "https://support.manara.tech/knowledge/azure-fundamentals", included: true, verified: "2026-12-26" }], freeRoute: "Azure: Fundamentals", verified: "2026-12-26" },
    ],
    gcp: [
     { name: "Google Cloud Digital Leader", level: "Foundational", price: "99 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 99 USD.", link: "https://cloud.google.com/learn/certification/cloud-digital-leader", note: "مدخل غير تقني لأساسيات السحابة.", routes: [{ kind: "Coursera", title: "Google Cloud Fundamentals: Explore Core Cloud Services", link: "https://www.coursera.org/learn/gcp-fundamentals", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ],
    oracle: [
     { name: "OCI Foundations Associate", level: "Foundational", price: "مجاني", costToYou: "مجاني بالكامل لو شهادة أساس، أو 245$ مع تدريب مجاني.", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "مجانية بالكامل: تدريب + امتحان، وبمحاولات مفتوحة.", vouchers: [{ name: "Oracle Foundations مجانًا", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "الأساس مجاني بالكامل (تدريب + امتحان)؛ الباقي 245$ والتدريب مجاني." }], verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "Google IT Support Professional Certificate", provider: "Coursera", level: "Beginner", length: "3 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس IT: شبكات، أنظمة تشغيل، إدارة، وأمان.", link: "https://www.coursera.org/professional-certificates/google-it-support", included: true, verified: "2026-12-26" },
    { title: "AWS 1: Intro to Cloud Computing", provider: "Manara", level: "مبتدئ", length: "مسار كامل · امتحان CLF-C02", cost: "مشمول في اشتراكك", note: "مسار Manara اللي بيحضّرك لـCloud Practitioner.", link: "https://support.manara.tech/knowledge/aws-1-intro-to-cloud-computing", included: true, verified: "2026-12-26" },
    { title: "Azure: Fundamentals", provider: "Manara", level: "مبتدئ", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "أساسيات Azure وتجهيز AZ-900.", link: "https://support.manara.tech/knowledge/azure-fundamentals", included: true, verified: "2026-12-26" },
    { title: "Pre Security", provider: "TryHackMe", level: "مبتدئ", length: "7 وحدات · 31 lab · 19 ساعة", cost: "مشمول في اشتراكك", note: "شبكات وويندوز ولينكس من الصفر.", link: "https://tryhackme.com/path/outline/presecurity", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "linux", group: "prereq", name: "لينكس", en: "Linux", hue: "#a0e57c",
   tagline: "لينكس هو نظام التشغيل اللي كل سيرفر كلاود بيشتغل عليه. من غيره مفيش مسار.",
   demand: ["سطر الأوامر وbash", "الصلاحيات والمستخدمين", "systemd والعمليات", "اللوجات والتشخيص", "bash scripting"],
   path: [
    { title: "Cyber Security 101", provider: "TryHackMe", level: "مبتدئ", length: "14 وحدة · 56 lab · 46 ساعة", cost: "مشمول في اشتراكك", note: "لينكس وشبكات وويندوز من الصفر.", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" },
    { title: "Google IT Support Professional Certificate", provider: "Coursera", level: "Beginner", length: "3 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "أنظمة التشغيل وسطر الأوامر.", link: "https://www.coursera.org/professional-certificates/google-it-support", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    vendor: [
     { name: "CompTIA Linux+", code: "XK0-005", level: "Associate", price: "على صفحة CompTIA", costToYou: "مدفوع على صفحة CompTIA — مفيش فاوتشر معلن ليه.", link: "https://www.comptia.org/certifications/linux", note: "مدخل لينكس رسمي ومعترف به في أول وظيفة.", routes: [{ kind: "TryHackMe", title: "Cyber Security 101", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
     { name: "Linux Foundation Certified System Administrator (LFCS)", code: "LFCS", level: "Hands-on", price: "على صفحة Linux Foundation", costToYou: "مدفوع على صفحة Linux Foundation — مفيش فاوتشر معلن ليه.", link: "https://training.linuxfoundation.org/certification/linux-foundation-certified-sysadmin-lfcs/", note: "امتحان عملي على لينكس حقيقي، وأقوى إثبات مهارة.", routes: [{ kind: "TryHackMe", title: "Cyber Security 101", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" }], freeRoute: "Cyber Security 101", verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "Cyber Security 101", provider: "TryHackMe", level: "مبتدئ", length: "14 وحدة · 56 lab · 46 ساعة", cost: "مشمول في اشتراكك", note: "لينكس وشبكات وويندوز من الصفر.", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" },
    { title: "Google IT Support Professional Certificate", provider: "Coursera", level: "Beginner", length: "3 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "أنظمة التشغيل وسطر الأوامر.", link: "https://www.coursera.org/professional-certificates/google-it-support", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "networking", group: "prereq", name: "الشبكات", en: "Networking", hue: "#8fd6a8",
   tagline: "TCP/IP وDNS والراوتنج: اللغة اللي كل خدمة كلاود بتتكلمها.",
   demand: ["TCP/IP وsubnetting", "DNS وHTTP وTLS", "راوتنج وسويتشنج", "firewalls وNAT", "تحليل الترافيك"],
   path: [
    { title: "The Bits and Bytes of Computer Networking", provider: "Coursera", level: "Beginner", length: "دورة كاملة · 5 وحدات", cost: "مشمول في اشتراكك", note: "TCP/IP وDNS وHTTP والراوتنج.", link: "https://www.coursera.org/learn/computer-networking", included: true, verified: "2026-12-26" },
    { title: "Cyber Security 101", provider: "TryHackMe", level: "مبتدئ", length: "14 وحدة · 56 lab · 46 ساعة", cost: "مشمول في اشتراكك", note: "شبكات عملية مع غرف تفاعلية.", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    vendor: [
     { name: "CompTIA Network+", code: "N10-009", level: "Associate", price: "على صفحة CompTIA", costToYou: "مدفوع على صفحة CompTIA — مفيش فاوتشر معلن ليه.", link: "https://www.comptia.org/certifications/network", note: "الشهادة اللي بتتسأل في أول انترفيو شبكات.", routes: [{ kind: "Coursera", title: "The Bits and Bytes of Computer Networking", link: "https://www.coursera.org/learn/computer-networking", included: true, verified: "2026-12-26" }, { kind: "TryHackMe", title: "Cyber Security 101", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" }], freeRoute: "The Bits and Bytes of Computer Networking", verified: "2026-12-26" },
     { name: "Cisco CCNA", code: "CCNA", level: "Associate", price: "على صفحة Cisco", costToYou: "مدفوع على صفحة Cisco — مفيش فاوتشر معلن ليه.", link: "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html", note: "أشهر شهادة شبكات في السوق، ومطلوبة في وظايف NOC/Network.", routes: [{ kind: "Coursera", title: "The Bits and Bytes of Computer Networking", link: "https://www.coursera.org/learn/computer-networking", included: true, verified: "2026-12-26" }], freeRoute: "The Bits and Bytes of Computer Networking", verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "The Bits and Bytes of Computer Networking", provider: "Coursera", level: "Beginner", length: "دورة كاملة · 5 وحدات", cost: "مشمول في اشتراكك", note: "TCP/IP وDNS وHTTP والراوتنج.", link: "https://www.coursera.org/learn/computer-networking", included: true, verified: "2026-12-26" },
    { title: "Cyber Security 101", provider: "TryHackMe", level: "مبتدئ", length: "14 وحدة · 56 lab · 46 ساعة", cost: "مشمول في اشتراكك", note: "شبكات عملية مع غرف تفاعلية.", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "scripting", group: "prereq", name: "البرمجة والسكربت", en: "Scripting & Programming", hue: "#b6e0ff",
   tagline: "Python وbash: الأتمتة هي الفرق بين اللي بيعمل الحاجة 10 مرات واللي بيعملها مرة.",
   demand: ["Python أساسيات", "التعامل مع APIs وJSON", "bash للأتمتة", "Git workflows", "قراءة الكود مش كتابته بس"],
   path: [
    { title: "Python for Everybody", provider: "Coursera", level: "Beginner", length: "تخصص كامل · 5 دورات", cost: "مشمول في اشتراكك", note: "Python من الصفر للتعامل مع البيانات والـAPIs.", link: "https://www.coursera.org/specializations/python", included: true, verified: "2026-12-26" },
    { title: "Version Control with Git", provider: "Coursera", level: "Beginner", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "Git من الأساسيات للـbranching والـmerge.", link: "https://www.coursera.org/learn/version-control-with-git", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    vendor: [
     { name: "PCEP – Certified Entry-Level Python Programmer", code: "PCEP", level: "Foundational", price: "على صفحة Python Institute", costToYou: "مدفوع على صفحة Python Institute — مفيش فاوتشر معلن ليه.", link: "https://pythoninstitute.org/pcep", note: "أرخص شهادة Python، وبتثبت الأساسيات بشكل رسمي.", routes: [{ kind: "Coursera", title: "Python for Everybody", link: "https://www.coursera.org/specializations/python", included: true, verified: "2026-12-26" }], freeRoute: "Python for Everybody", verified: "2026-12-26" },
     { name: "GitHub Foundations", level: "Foundational", price: "99 USD", costToYou: "مدفوع 99 USD — مفيش فاوتشر معلن ليه.", link: "https://resources.github.com/learn/certifications/", note: "شهادة GitHub الرسمية: Git والتعاون وإدارة الريبو.", routes: [{ kind: "Coursera", title: "Version Control with Git", link: "https://www.coursera.org/learn/version-control-with-git", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "Python for Everybody", provider: "Coursera", level: "Beginner", length: "تخصص كامل · 5 دورات", cost: "مشمول في اشتراكك", note: "Python من الصفر للتعامل مع البيانات والـAPIs.", link: "https://www.coursera.org/specializations/python", included: true, verified: "2026-12-26" },
    { title: "Version Control with Git", provider: "Coursera", level: "Beginner", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "Git من الأساسيات للـbranching والـmerge.", link: "https://www.coursera.org/learn/version-control-with-git", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "git", group: "prereq", name: "Git وإدارة الإصدارات", en: "Git & Version Control", hue: "#cfd6e6",
   tagline: "كل حاجة في الكلاود بتتبني من ريبو: Git هو أول أداة بتفتحها كل يوم.",
   demand: ["commit وbranch وmerge", "pull requests ومراجعة كود", "حل التعارضات", "tagging وإصدارات", "أمان الريبو والأسرار"],
   path: [
    { title: "Version Control with Git", provider: "Coursera", level: "Beginner", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "Git عملي: commits، branches، وmerge conflicts.", link: "https://www.coursera.org/learn/version-control-with-git", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    vendor: [
     { name: "GitHub Foundations", level: "Foundational", price: "99 USD", costToYou: "مدفوع 99 USD — مفيش فاوتشر معلن ليه.", link: "https://resources.github.com/learn/certifications/", note: "شهادة GitHub الرسمية، وأول خطوة في مسار Actions وAdvanced Security.", routes: [{ kind: "Coursera", title: "Version Control with Git", link: "https://www.coursera.org/learn/version-control-with-git", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
     { name: "GitHub Actions", level: "Associate", price: "على صفحة GitHub", costToYou: "مدفوع على صفحة GitHub — مفيش فاوتشر معلن ليه.", link: "https://resources.github.com/learn/certifications/", note: "أتمتة الـCI/CD جوه GitHub — بتتبني على Foundations.", routes: [{ kind: "Coursera", title: "Version Control with Git", link: "https://www.coursera.org/learn/version-control-with-git", included: true, verified: "2026-12-26" }, { kind: "Coursera", title: "IBM DevOps and Software Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "Version Control with Git", provider: "Coursera", level: "Beginner", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "Git عملي: commits، branches، وmerge conflicts.", link: "https://www.coursera.org/learn/version-control-with-git", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "security", group: "career", name: "أمن الكلاود", en: "Cloud Security", hue: "#4fe0c8",
   tagline: "تحمي حسابات الكلاود: صلاحيات، تشفير، وكشف تهديدات قبل ما تحصل.",
   demand: ["IAM وصلاحيات أقل ما يمكن", "شبكات وVPC وحدود الثقة", "تشفير وKMS وإدارة الأسرار", "مراقبة وكشف تهديدات", "امتثال: CIS، ISO 27001، PCI DSS"],
   path: [
    { title: "Google Cybersecurity Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 7 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس الأمن: SIEM ولينكس وتحليل تهديدات.", link: "https://www.coursera.org/professional-certificates/google-cybersecurity", included: true, verified: "2026-12-26" },
    { title: "IBM Cybersecurity Analyst Professional Certificate", provider: "Coursera", level: "Beginner", length: "4 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تحليل تهديدات واستجابة وتحقيقات.", link: "https://www.coursera.org/professional-certificates/ibm-cybersecurity-analyst", included: true, verified: "2026-12-26" },
    { title: "AWS 2: Becoming a Solutions Architect", provider: "Manara", level: "متقدم", length: "مسار كامل · 16 اختبار", cost: "مشمول في اشتراكك", note: "تأمين الوصول وتأمين بيئة AWS.", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", included: true, verified: "2026-12-26" },
    { title: "Security Engineer", provider: "TryHackMe", level: "متوسط", length: "6 وحدات · 34 lab · 65 ساعة", cost: "مشمول في اشتراكك", note: "هندسة أمن الشبكات والأنظمة.", link: "https://tryhackme.com/path/outline/security-engineer-training", included: true, verified: "2026-12-26" },
    { title: "Defending AWS", provider: "TryHackMe", level: "مبتدئ", length: "5 وحدات · 23 lab · 15.5 ساعة", cost: "مشمول في اشتراكك", note: "تأمين خدمات AWS وإصلاح الـmisconfigurations.", link: "https://tryhackme.com/path/outline/defendingaws", included: true, released: "2025-11", verified: "2026-12-26" },
    { title: "SOC Level 1", provider: "TryHackMe", level: "مبتدئ", length: "14 وحدة · 65 lab · 65.5 ساعة", cost: "مشمول في اشتراكك", note: "شغل SOC: SIEM ومراقبة واستجابة.", link: "https://tryhackme.com/path/outline/soclevel1", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", level: "Associate", price: "150 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 150 USD.", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "الأمن مبني على فهم المعمارية مش حفظ خدمات.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Coursera", title: "AWS Cloud Solutions Architect Professional Certificate", link: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect", included: true, verified: "2026-12-26" }, { kind: "Manara", title: "AWS 2: Becoming a Solutions Architect", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", included: true, verified: "2026-12-26" }], freeRoute: "AWS 2: Becoming a Solutions Architect", verified: "2026-12-26" },
     { name: "AWS Certified Security – Specialty", code: "SCS-C02", level: "Specialty", price: "300 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 300 USD.", link: "https://aws.amazon.com/certification/certified-security-specialty/", note: "الشهادة الأساسية في المسار: هوية، تشفير، مراقبة، استجابة.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "TryHackMe", title: "Defending AWS", link: "https://tryhackme.com/path/outline/defendingaws", included: true, verified: "2026-12-26" }, { kind: "TryHackMe", title: "Security Engineer", link: "https://tryhackme.com/path/outline/security-engineer-training", included: true, verified: "2026-12-26" }, { kind: "Manara", title: "AWS 2: Becoming a Solutions Architect", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", included: true, verified: "2026-12-26" }], freeRoute: "Defending AWS", verified: "2026-12-26" },
    ],
    azure: [
     { name: "Microsoft Certified: Cloud and AI Security Engineer Associate", code: "SC-500", level: "Associate", price: "على صفحة Microsoft", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان على صفحة Microsoft.", link: "https://learn.microsoft.com/en-us/credentials/certifications/cloud-and-ai-security-engineer-associate/", note: "بديل AZ-500 اللي اتقفل 31 أغسطس 2026.", routes: [{ kind: "Coursera", title: "Google Cybersecurity Professional Certificate", link: "https://www.coursera.org/professional-certificates/google-cybersecurity", included: true, verified: "2026-12-26" }, { kind: "Coursera", title: "IBM Cybersecurity Analyst Professional Certificate", link: "https://www.coursera.org/professional-certificates/ibm-cybersecurity-analyst", included: true, verified: "2026-12-26" }], freeRoute: "Google Cybersecurity Professional Certificate", released: "2026-07", verified: "2026-12-26" },
     { name: "Microsoft Certified: Cybersecurity Architect Expert", code: "SC-100", level: "Expert", price: "165 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان 165 USD.", link: "https://learn.microsoft.com/en-us/credentials/certifications/cybersecurity-architect-expert/", note: "تصميم استراتيجية أمن على مستوى المؤسسة.", routes: [{ kind: "TryHackMe", title: "Security Engineer", link: "https://tryhackme.com/path/outline/security-engineer-training", included: true, verified: "2026-12-26" }], freeRoute: "Security Engineer", verified: "2026-12-26" },
    ],
    gcp: [
     { name: "Google Professional Cloud Security Engineer", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/cloud-security-engineer", note: "مكافئ SCS-C02 على GCP.", routes: [{ kind: "Coursera", title: "Google Cybersecurity Professional Certificate", link: "https://www.coursera.org/professional-certificates/google-cybersecurity", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
     { name: "Google Professional Security Operations Engineer", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/security-operations-engineer", note: "SOC على GCP: كشف واستجابة.", routes: [{ kind: "TryHackMe", title: "SOC Level 1", link: "https://tryhackme.com/path/outline/soclevel1", included: true, verified: "2026-12-26" }], released: "2025-09", verified: "2026-12-26" },
    ],
    oracle: [
     { name: "OCI Security Professional", level: "Professional", price: "245 USD", costToYou: "التدريب مجاني، الامتحان 245$ — مفيش فاوتشر.", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "التدريب مجاني، الامتحان 245 دولار.", vouchers: [{ name: "Oracle Foundations مجانًا", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "الأساس مجاني بالكامل (تدريب + امتحان)؛ الباقي 245$ والتدريب مجاني." }], verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "Google Cybersecurity Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 7 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس الأمن: SIEM ولينكس وتحليل تهديدات.", link: "https://www.coursera.org/professional-certificates/google-cybersecurity", included: true, verified: "2026-12-26" },
    { title: "IBM Cybersecurity Analyst Professional Certificate", provider: "Coursera", level: "Beginner", length: "4 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تحليل تهديدات واستجابة وتحقيقات.", link: "https://www.coursera.org/professional-certificates/ibm-cybersecurity-analyst", included: true, verified: "2026-12-26" },
    { title: "AWS 2: Becoming a Solutions Architect", provider: "Manara", level: "متقدم", length: "مسار كامل · 16 اختبار", cost: "مشمول في اشتراكك", note: "تأمين الوصول وتأمين بيئة AWS.", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", included: true, verified: "2026-12-26" },
    { title: "Security Engineer", provider: "TryHackMe", level: "متوسط", length: "6 وحدات · 34 lab · 65 ساعة", cost: "مشمول في اشتراكك", note: "هندسة أمن الشبكات والأنظمة.", link: "https://tryhackme.com/path/outline/security-engineer-training", included: true, verified: "2026-12-26" },
    { title: "Defending AWS", provider: "TryHackMe", level: "مبتدئ", length: "5 وحدات · 23 lab · 15.5 ساعة", cost: "مشمول في اشتراكك", note: "تأمين خدمات AWS وإصلاح الـmisconfigurations.", link: "https://tryhackme.com/path/outline/defendingaws", included: true, released: "2025-11", verified: "2026-12-26" },
    { title: "SOC Level 1", provider: "TryHackMe", level: "مبتدئ", length: "14 وحدة · 65 lab · 65.5 ساعة", cost: "مشمول في اشتراكك", note: "شغل SOC: SIEM ومراقبة واستجابة.", link: "https://tryhackme.com/path/outline/soclevel1", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "devsecops", group: "career", name: "DevSecOps", en: "DevSecOps", hue: "#ff9f6e",
   related: ["security", "devops"],
   tagline: "أمن جوه خط الإنتاج: كود، صور، أسرار، وIaC.",
   demand: ["أمن الكود وSAST/SCA", "أمان CI/CD والـsecrets", "أمان IaC والسياسات", "تأمين الصور والـsupply chain", "مراقبة ما بعد النشر"],
   path: [
    { title: "DevSecOps", provider: "TryHackMe", level: "متوسط", length: "5 وحدات · 18 lab · 27 ساعة", cost: "مشمول في اشتراكك", note: "أمن خط الإنتاج: CI/CD وIaC وحاويات.", link: "https://tryhackme.com/path/outline/devsecops", included: true, verified: "2026-12-26" },
    { title: "Container Security", provider: "TryHackMe", level: "متوسط", length: "وحدة · غرف عملية", cost: "مشمول في اشتراكك", note: "أمان الحاويات: الصور والـruntime.", link: "https://tryhackme.com/module/container-security", included: true, verified: "2026-12-26" },
    { title: "IBM DevOps and Software Engineering Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "CI/CD وGit وDocker.", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" },
    { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "IaC وCI/CD — سياق الـDevSecOps.", link: "https://support.manara.tech/knowledge/devops", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified DevOps Engineer – Professional", code: "DOP-C02", level: "Professional", price: "300 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 300 USD.", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "الأتمتة شرط قبل ما تأمّن الـpipeline.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Coursera", title: "IBM DevOps and Software Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" }, { kind: "TryHackMe", title: "DevSecOps", link: "https://tryhackme.com/path/outline/devsecops", included: true, verified: "2026-12-26" }], freeRoute: "IBM DevOps and Software Engineering Professional Certificate", verified: "2026-12-26" },
    ],
    azure: [
     { name: "Microsoft Certified: DevOps Engineer Expert", code: "AZ-400", level: "Expert", price: "165 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان 165 USD.", link: "https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/", note: "بيغطي GitHub Advanced Security. هيتقفل 1 فبراير 2027.", routes: [{ kind: "Coursera", title: "IBM DevOps and Software Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" }], freeRoute: "IBM DevOps and Software Engineering Professional Certificate", verified: "2026-12-26" },
    ],
    vendor: [
     { name: "HashiCorp Terraform Associate", level: "Associate", price: "السعر على الصفحة الرسمية", costToYou: "مدفوع السعر على الصفحة الرسمية — مفيش فاوتشر معلن ليه.", link: "https://developer.hashicorp.com/certifications/infrastructure-automation", note: "IaC آمن: سياسات وفحص قبل الـapply.", routes: [{ kind: "Coursera", title: "IBM DevOps and Software Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
     { name: "Certified Kubernetes Security Specialist (CKS)", code: "CKS", level: "Hands-on", price: "445 USD", costToYou: "مدفوع 445 USD — مفيش فاوتشر معلن ليه.", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/", note: "أمان الكلاستر والـsupply chain.", routes: [{ kind: "TryHackMe", title: "Kubernetes Hardening", link: "https://tryhackme.com/module/kubernetes-hardening", included: true, verified: "2026-12-26" }, { kind: "TryHackMe", title: "Container Security", link: "https://tryhackme.com/module/container-security", included: true, verified: "2026-12-26" }], freeRoute: "Container Security", verified: "2026-12-26" },
    ]
   },
   trainings: [
   ]
  },
  {
   id: "offensive", group: "career", name: "اختبار اختراق الكلاود", en: "Cloud Offensive Security", hue: "#ff8f8f",
   related: ["security"],
   tagline: "تفكر كالمهاجم: تستغل، تثبت، وتكتب تقرير.",
   demand: ["recon واستطلاع", "استغلال ويب وAPIs", "الحركة الجانبية داخل الكلاود", "الاستجابة والتوثيق", "كتابة تقرير يفهمه العميل"],
   path: [
    { title: "Jr Penetration Tester", provider: "TryHackMe", level: "متوسط", length: "18 وحدة · 98 lab · 95 ساعة", cost: "مشمول في اشتراكك", note: "دورة حياة الاختراق كاملة.", link: "https://tryhackme.com/path/outline/jrpenetrationtester", included: true, verified: "2026-12-26" },
    { title: "Practical Pentesting", provider: "Coursera", level: "Intermediate", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "اختراق عملي بأدوات حقيقية.", link: "https://www.coursera.org/learn/packt-practical-pentesting-j8zaz", included: true, verified: "2026-12-26" },
    { title: "Ethical Hacking Fundamentals", provider: "Coursera", level: "Beginner", length: "9 ساعات", cost: "مشمول في اشتراكك", note: "أساسيات الاختراق الأخلاقي.", link: "https://www.coursera.org/learn/ethical-hacking-basics", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified Security – Specialty", code: "SCS-C02", level: "Specialty", price: "300 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 300 USD.", link: "https://aws.amazon.com/certification/certified-security-specialty/", note: "لازم تفهم الأمن الدفاعي قبل ما تكسره.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "TryHackMe", title: "Defending AWS", link: "https://tryhackme.com/path/outline/defendingaws", included: true, verified: "2026-12-26" }, { kind: "TryHackMe", title: "Security Engineer", link: "https://tryhackme.com/path/outline/security-engineer-training", included: true, verified: "2026-12-26" }], freeRoute: "Defending AWS", verified: "2026-12-26" },
    ],
    vendor: [
     { name: "OSCP (PEN-200)", code: "OSCP", level: "Hands-on", price: "من 1,699 USD", costToYou: "مدفوع من 1,699 USD — مفيش فاوتشر معلن ليه.", link: "https://www.offsec.com/courses/pen-200/", note: "أقوى شهادة اختراق عملية، وامتحان 24 ساعة.", routes: [{ kind: "TryHackMe", title: "Jr Penetration Tester", link: "https://tryhackme.com/path/outline/jrpenetrationtester", included: true, verified: "2026-12-26" }, { kind: "Coursera", title: "Practical Pentesting", link: "https://www.coursera.org/learn/packt-practical-pentesting-j8zaz", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
     { name: "Web Security Academy", level: "Hands-on", price: "مجاني", costToYou: "مدفوع مجاني — مفيش فاوتشر معلن ليه.", link: "https://portswigger.net/web-security", note: "مختبرات ويب مجانية من فريق Burp Suite.", routes: [{ kind: "Coursera", title: "Ethical Hacking Fundamentals", link: "https://www.coursera.org/learn/ethical-hacking-basics", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ]
   },
   trainings: [
   ]
  },
  {
   id: "admin", group: "career", name: "إدارة ودعم الكلاود", en: "Cloud Administration & Support", hue: "#7fd4ff",
   tagline: "الوظيفة اللي بيبدأ بيها أغلب الناس: تدير الموارد، تحل التذاكر، وتخلي البيئة شغالة.",
   demand: ["إدارة موارد وحسابات", "مراقبة وتنبيهات", "نسخ احتياطي واستعادة", "صلاحيات ومستخدمين", "دعم وتذاكر وتشخيص"],
   path: [
    { title: "Google IT Support Professional Certificate", provider: "Coursera", level: "Beginner", length: "3 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس الدعم الفني وإدارة الأنظمة.", link: "https://www.coursera.org/professional-certificates/google-it-support", included: true, verified: "2026-12-26" },
    { title: "Azure: Administrator Associate Certificate Training", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تجهيز AZ-104 عمليًا.", link: "https://support.manara.tech/knowledge/azure-administrator-associate-certificate-training", included: true, verified: "2026-12-26" },
    { title: "Cyber Security 101", provider: "TryHackMe", level: "مبتدئ", length: "14 وحدة · 56 lab · 46 ساعة", cost: "مشمول في اشتراكك", note: "أساس أنظمة وشبكات للدعم.", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified CloudOps Engineer – Associate", code: "SOA-C03", level: "Associate", price: "150 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 150 USD.", link: "https://aws.amazon.com/certification/certified-cloudops-engineer-associate/", note: "الاسم الجديد لـSysOps من سبتمبر 2025، وأول شهادة تشغيل.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "TryHackMe", title: "Cyber Security 101", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" }], freeRoute: "DevSecOps", released: "2025-09", verified: "2026-12-26" },
    ],
    azure: [
     { name: "Microsoft Certified: Azure Administrator Associate", code: "AZ-104", level: "Associate", price: "165 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان 165 USD.", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/", note: "أهم شهادة إدارة Azure، وشرط لكل مسار Azure بعده.", routes: [{ kind: "Manara", title: "Azure: Administrator Associate Certificate Training", link: "https://support.manara.tech/knowledge/azure-administrator-associate-certificate-training", included: true, verified: "2026-12-26" }, { kind: "Coursera", title: "Google IT Support Professional Certificate", link: "https://www.coursera.org/professional-certificates/google-it-support", included: true, verified: "2026-12-26" }], freeRoute: "Azure: Administrator Associate Certificate Training", verified: "2026-12-26" },
    ],
    gcp: [
     { name: "Google Associate Cloud Engineer", level: "Associate", price: "125 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 125 USD.", link: "https://cloud.google.com/learn/certification/cloud-engineer", note: "أرخص شهادة تشغيل على GCP وأكثرها طلبًا للمبتدئين.", routes: [{ kind: "Coursera", title: "Google Cloud Fundamentals: Explore Core Cloud Services", link: "https://www.coursera.org/learn/gcp-fundamentals", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ],
    oracle: [
     { name: "OCI Foundations Associate", level: "Foundational", price: "مجاني", costToYou: "مجاني بالكامل لو شهادة أساس، أو 245$ مع تدريب مجاني.", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "مدخل مجاني لإدارة OCI.", vouchers: [{ name: "Oracle Foundations مجانًا", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "الأساس مجاني بالكامل (تدريب + امتحان)؛ الباقي 245$ والتدريب مجاني." }], verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "Google IT Support Professional Certificate", provider: "Coursera", level: "Beginner", length: "3 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس الدعم الفني وإدارة الأنظمة.", link: "https://www.coursera.org/professional-certificates/google-it-support", included: true, verified: "2026-12-26" },
    { title: "Azure: Administrator Associate Certificate Training", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تجهيز AZ-104 عمليًا.", link: "https://support.manara.tech/knowledge/azure-administrator-associate-certificate-training", included: true, verified: "2026-12-26" },
    { title: "Cyber Security 101", provider: "TryHackMe", level: "مبتدئ", length: "14 وحدة · 56 lab · 46 ساعة", cost: "مشمول في اشتراكك", note: "أساس أنظمة وشبكات للدعم.", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "cloudnet", group: "career", name: "شبكات الكلاود", en: "Cloud Networking", hue: "#6ec5d8",
   tagline: "شبكات الكلاود وظيفة قائمة بذاتها: VPC، hybrid connectivity، وDNS على نطاق مؤسسة.",
   demand: ["VPC وتصميم subnetting", "hybrid connectivity وVPN/Direct Connect", "load balancing وDNS", "firewalls وsecurity groups", "مراقبة الشبكة وتكلفتها"],
   path: [
    { title: "The Bits and Bytes of Computer Networking", provider: "Coursera", level: "Beginner", length: "دورة كاملة · 5 وحدات", cost: "مشمول في اشتراكك", note: "TCP/IP والراوتنج.", link: "https://www.coursera.org/learn/computer-networking", included: true, verified: "2026-12-26" },
    { title: "Google Cloud Fundamentals: Explore Core Cloud Services", provider: "Coursera", level: "Beginner", length: "8 ساعات", cost: "مشمول في اشتراكك", note: "شبكات وVPC على GCP.", link: "https://www.coursera.org/learn/gcp-fundamentals", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    azure: [
     { name: "Microsoft Certified: Azure Network Engineer Associate", code: "AZ-700", level: "Associate", price: "على صفحة Microsoft", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان على صفحة Microsoft.", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-network-engineer-associate/", note: "شهادة شبكات Azure الرسمية.", routes: [{ kind: "Coursera", title: "The Bits and Bytes of Computer Networking", link: "https://www.coursera.org/learn/computer-networking", included: true, verified: "2026-12-26" }], freeRoute: "The Bits and Bytes of Computer Networking", verified: "2026-12-26" },
    ],
    gcp: [
     { name: "Google Professional Cloud Network Engineer", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/cloud-network-engineer", note: "شبكات GCP: VPC وhybrid وload balancing.", routes: [{ kind: "Coursera", title: "The Bits and Bytes of Computer Networking", link: "https://www.coursera.org/learn/computer-networking", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ],
    aws: [
     { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", level: "Associate", price: "150 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 150 USD.", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "AWS مالهاش شهادة شبكات مخصصة دلوقتي، والمعمارية هي الطريق.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Coursera", title: "AWS Cloud Solutions Architect Professional Certificate", link: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect", included: true, verified: "2026-12-26" }], freeRoute: "AWS 2: Becoming a Solutions Architect", verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "The Bits and Bytes of Computer Networking", provider: "Coursera", level: "Beginner", length: "دورة كاملة · 5 وحدات", cost: "مشمول في اشتراكك", note: "TCP/IP والراوتنج.", link: "https://www.coursera.org/learn/computer-networking", included: true, verified: "2026-12-26" },
    { title: "Google Cloud Fundamentals: Explore Core Cloud Services", provider: "Coursera", level: "Beginner", length: "8 ساعات", cost: "مشمول في اشتراكك", note: "شبكات وVPC على GCP.", link: "https://www.coursera.org/learn/gcp-fundamentals", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "dev", group: "career", name: "تطوير الكلاود وserverless", en: "Cloud Development & Serverless", hue: "#c0a6ff",
   tagline: "تكتب الخدمة نفسها: APIs، functions، وqueues — وتنشرها من غير ما تدير سيرفر.",
   demand: ["APIs وREST وauth", "serverless: Lambda وFunctions وCloud Run", "قواعد بيانات مُدارة", "SDK وأتمتة النشر", "اختبارات ومراقبة التطبيق"],
   path: [
    { title: "Python for Everybody", provider: "Coursera", level: "Beginner", length: "تخصص كامل · 5 دورات", cost: "مشمول في اشتراكك", note: "Python والتعامل مع APIs والبيانات.", link: "https://www.coursera.org/specializations/python", included: true, verified: "2026-12-26" },
    { title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", provider: "Coursera", level: "Intermediate", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "حاويات ونشر التطبيقات.", link: "https://www.coursera.org/learn/ibm-containers-docker-kubernetes-openshift", included: true, verified: "2026-12-26" },
    { title: "Intro to Gen AI & Prompt Engineering", provider: "Manara", level: "مبتدئ", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "بناء تطبيقات AI حديثة.", link: "https://support.manara.tech/knowledge/intro-to-gen-ai-prompt-engineering", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified Developer – Associate", code: "DVA-C02", level: "Associate", price: "على صفحة AWS", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا على صفحة AWS.", link: "https://aws.amazon.com/certification/certified-developer-associate/", note: "تطوير وتشغيل تطبيقات على AWS: Lambda وAPI Gateway وDynamoDB.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Coursera", title: "Python for Everybody", link: "https://www.coursera.org/specializations/python", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ],
    azure: [
     { name: "Microsoft Certified: Azure Developer Associate", code: "AZ-204", level: "Associate", price: "على صفحة Microsoft", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان على صفحة Microsoft.", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-developer/", note: "بناء حلول Azure: Functions وApp Service وStorage.", routes: [{ kind: "Coursera", title: "Python for Everybody", link: "https://www.coursera.org/specializations/python", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ],
    gcp: [
     { name: "Google Associate Cloud Engineer", level: "Associate", price: "125 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 125 USD.", link: "https://cloud.google.com/learn/certification/cloud-engineer", note: "مدخل تشغيل وتطوير على GCP.", routes: [{ kind: "Coursera", title: "Google Cloud Fundamentals: Explore Core Cloud Services", link: "https://www.coursera.org/learn/gcp-fundamentals", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
     { name: "Google Professional Cloud Developer", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/cloud-developer", note: "بناء ونشر تطبيقات على GCP.", routes: [{ kind: "Coursera", title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", link: "https://www.coursera.org/learn/ibm-containers-docker-kubernetes-openshift", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "Python for Everybody", provider: "Coursera", level: "Beginner", length: "تخصص كامل · 5 دورات", cost: "مشمول في اشتراكك", note: "Python والتعامل مع APIs والبيانات.", link: "https://www.coursera.org/specializations/python", included: true, verified: "2026-12-26" },
    { title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", provider: "Coursera", level: "Intermediate", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "حاويات ونشر التطبيقات.", link: "https://www.coursera.org/learn/ibm-containers-docker-kubernetes-openshift", included: true, verified: "2026-12-26" },
    { title: "Intro to Gen AI & Prompt Engineering", provider: "Manara", level: "مبتدئ", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "بناء تطبيقات AI حديثة.", link: "https://support.manara.tech/knowledge/intro-to-gen-ai-prompt-engineering", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "devops", group: "career", name: "Cloud DevOps", en: "Cloud DevOps", hue: "#6fe3a0",
   tagline: "الأتمتة: كود، build، نشر، وبنية تحتية ككود.",
   demand: ["CI/CD pipelines", "IaC: Terraform وCloudFormation", "Git والـbranching", "مراقبة وتنبيهات", "إدارة الأسرار والإصدارات"],
   path: [
    { title: "IBM DevOps and Software Engineering Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "CI/CD وGit وDocker وK8s.", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" },
    { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل · 26 درس · 17 فيديو", cost: "مشمول في اشتراكك", note: "IaC وCI/CD وDocker وKubernetes.", link: "https://support.manara.tech/knowledge/devops", included: true, verified: "2026-12-26" },
    { title: "DevSecOps", provider: "TryHackMe", level: "متوسط", length: "5 وحدات · 18 lab · 27 ساعة", cost: "مشمول في اشتراكك", note: "أمن خط الإنتاج.", link: "https://tryhackme.com/path/outline/devsecops", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified CloudOps Engineer – Associate", code: "SOA-C03", level: "Associate", price: "150 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 150 USD.", link: "https://aws.amazon.com/certification/certified-cloudops-engineer-associate/", note: "أول درجة في مسار الأتمتة.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "TryHackMe", title: "Cyber Security 101", link: "https://tryhackme.com/path/outline/cybersecurity101", included: true, verified: "2026-12-26" }], freeRoute: "DevSecOps", released: "2025-09", verified: "2026-12-26" },
     { name: "AWS Certified DevOps Engineer – Professional", code: "DOP-C02", level: "Professional", price: "300 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 300 USD.", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "أعلى شهادة أتمتة على AWS.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Coursera", title: "IBM DevOps and Software Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" }], freeRoute: "IBM DevOps and Software Engineering Professional Certificate", verified: "2026-12-26" },
    ],
    azure: [
     { name: "Microsoft Certified: Azure Administrator Associate", code: "AZ-104", level: "Associate", price: "165 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان 165 USD.", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/", note: "الأساس اللي كل مسار Azure بيعتمد عليه.", routes: [{ kind: "Manara", title: "Azure: Administrator Associate Certificate Training", link: "https://support.manara.tech/knowledge/azure-administrator-associate-certificate-training", included: true, verified: "2026-12-26" }], freeRoute: "Azure: Administrator Associate Certificate Training", verified: "2026-12-26" },
     { name: "Microsoft Certified: DevOps Engineer Expert", code: "AZ-400", level: "Expert", price: "165 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان 165 USD.", link: "https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/", note: "Azure DevOps وGitHub Actions. هيتقفل 1 فبراير 2027.", routes: [{ kind: "Coursera", title: "IBM DevOps and Software Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" }], freeRoute: "IBM DevOps and Software Engineering Professional Certificate", verified: "2026-12-26" },
    ],
    gcp: [
     { name: "Google Professional Cloud DevOps Engineer", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/cloud-devops-engineer", note: "SRE وCI/CD على GCP.", routes: [{ kind: "Coursera", title: "Architecting with Google Kubernetes Engine", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ],
    vendor: [
     { name: "HashiCorp Terraform Associate", level: "Associate", price: "السعر على الصفحة الرسمية", costToYou: "مدفوع السعر على الصفحة الرسمية — مفيش فاوتشر معلن ليه.", link: "https://developer.hashicorp.com/certifications/infrastructure-automation", note: "IaC هي اللغة المشتركة لأي شغل DevOps.", routes: [{ kind: "Coursera", title: "IBM DevOps and Software Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "IBM DevOps and Software Engineering Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "CI/CD وGit وDocker وK8s.", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" },
    { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل · 26 درس · 17 فيديو", cost: "مشمول في اشتراكك", note: "IaC وCI/CD وDocker وKubernetes.", link: "https://support.manara.tech/knowledge/devops", included: true, verified: "2026-12-26" },
    { title: "DevSecOps", provider: "TryHackMe", level: "متوسط", length: "5 وحدات · 18 lab · 27 ساعة", cost: "مشمول في اشتراكك", note: "أمن خط الإنتاج.", link: "https://tryhackme.com/path/outline/devsecops", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "platform", group: "career", name: "هندسة المنصات", en: "Platform Engineering", hue: "#a8b6ff",
   related: ["devops", "containers"],
   tagline: "تبني منصة داخلية تخلي الفرق تنشر لوحدها.",
   demand: ["منصة داخلية (IDP) وقوالب", "GitOps وArgoCD", "Kubernetes كمنصة", "SLO وobservability", "تجربة المطوّر"],
   path: [
    { title: "Architecting with Google Kubernetes Engine", provider: "Coursera", level: "Beginner", length: "تخصص كامل", cost: "مشمول في اشتراكك", note: "بناء منصة على GKE.", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", included: true, verified: "2026-12-26" },
    { title: "System Design and Architecture", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تصميم أنظمة: scaling وmicroservices.", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" },
    { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "IaC وCI/CD.", link: "https://support.manara.tech/knowledge/devops", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified Solutions Architect – Professional", code: "SAP-C02", level: "Professional", price: "300 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 300 USD.", link: "https://aws.amazon.com/certification/certified-solutions-architect-professional/", note: "تصميم المنصة لازم يفهم المعمارية كلها.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Manara", title: "AWS 3: Solutions Architect Professional", link: "https://support.manara.tech/knowledge/aws-3-solutions-architect-professional", included: true, verified: "2026-12-26" }, { kind: "Manara", title: "System Design and Architecture", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" }], freeRoute: "AWS 3: Solutions Architect Professional", verified: "2026-12-26" },
    ],
    vendor: [
     { name: "Certified Kubernetes Administrator (CKA)", code: "CKA", level: "Hands-on", price: "445 USD", costToYou: "مدفوع 445 USD — مفيش فاوتشر معلن ليه.", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "المنصات الحديثة كلها حول Kubernetes.", routes: [{ kind: "TryHackMe", title: "Kubernetes Hardening", link: "https://tryhackme.com/module/kubernetes-hardening", included: true, verified: "2026-12-26" }, { kind: "Coursera", title: "Architecting with Google Kubernetes Engine", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", included: true, verified: "2026-12-26" }], freeRoute: "Architecting with Google Kubernetes Engine", verified: "2026-12-26" },
     { name: "Certified Kubernetes Application Developer (CKAD)", code: "CKAD", level: "Hands-on", price: "445 USD", costToYou: "مدفوع 445 USD — مفيش فاوتشر معلن ليه.", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/", note: "قوالب النشر وتجربة المطوّر.", routes: [{ kind: "Coursera", title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", link: "https://www.coursera.org/learn/ibm-containers-docker-kubernetes-openshift", included: true, verified: "2026-12-26" }], freeRoute: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", verified: "2026-12-26" },
    ]
   },
   trainings: [
   ]
  },
  {
   id: "containers", group: "career", name: "الحاويات وKubernetes", en: "Containers & Kubernetes", hue: "#7fb2ff",
   tagline: "Docker وKubernetes: الحاجة اللي كل خدمة بتتشحن جواها. مفيش شهادة حاويات من AWS أو Azure أو Google، فالاعتماد هنا من CNCF وDocker.",
   demand: ["Docker images وDockerfile", "Kubernetes: pods وdeployments وservices", "Helm وGitOps", "شبكات وتخزين الكلاستر", "أمان الكلاستر والـsupply chain"],
   path: [
    { title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", provider: "Coursera", level: "Intermediate", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "أساسيات الحاويات وDocker وK8s.", link: "https://www.coursera.org/learn/ibm-containers-docker-kubernetes-openshift", included: true, verified: "2026-12-26" },
    { title: "Architecting with Google Kubernetes Engine", provider: "Coursera", level: "Beginner", length: "تخصص كامل", cost: "مشمول في اشتراكك", note: "بناء كلاستر على GKE.", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", included: true, verified: "2026-12-26" },
    { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "Docker وKubernetes وCI/CD.", link: "https://support.manara.tech/knowledge/devops", included: true, verified: "2026-12-26" },
    { title: "Kubernetes Hardening", provider: "TryHackMe", level: "متوسط", length: "وحدة · غرف عملية", cost: "مشمول في اشتراكك", note: "هاردنينج الكلاستر.", link: "https://tryhackme.com/module/kubernetes-hardening", included: true, verified: "2026-12-26" },
    { title: "Container Security", provider: "TryHackMe", level: "متوسط", length: "وحدة · غرف عملية", cost: "مشمول في اشتراكك", note: "أمان الحاويات.", link: "https://tryhackme.com/module/container-security", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    vendor: [
     { name: "Kubernetes and Cloud Native Associate (KCNA)", code: "KCNA", level: "Foundational", price: "250 USD", costToYou: "مدفوع 250 USD — مفيش فاوتشر معلن ليه.", link: "https://training.linuxfoundation.org/certification/kubernetes-cloud-native-associate/", note: "مدخل Kubernetes، اختيار من متعدد.", routes: [{ kind: "TryHackMe", title: "Kubernetes Hardening", link: "https://tryhackme.com/module/kubernetes-hardening", included: true, verified: "2026-12-26" }, { kind: "Coursera", title: "Architecting with Google Kubernetes Engine", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", included: true, verified: "2026-12-26" }], freeRoute: "Kubernetes Hardening", verified: "2026-12-26" },
     { name: "Docker Certified Associate (DCA)", code: "DCA", level: "Associate", price: "199 USD", costToYou: "مدفوع 199 USD — مفيش فاوتشر معلن ليه.", link: "https://training.mirantis.com/certification/dca-certification-exam/", note: "شهادة Docker الرسمية، بتتدار من Mirantis.", routes: [{ kind: "Coursera", title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", link: "https://www.coursera.org/learn/ibm-containers-docker-kubernetes-openshift", included: true, verified: "2026-12-26" }], freeRoute: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", verified: "2026-12-26" },
     { name: "Certified Kubernetes Administrator (CKA)", code: "CKA", level: "Hands-on", price: "445 USD", costToYou: "مدفوع 445 USD — مفيش فاوتشر معلن ليه.", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "الشهادة العملية اللي بيطلبها السوق.", routes: [{ kind: "TryHackMe", title: "Kubernetes Hardening", link: "https://tryhackme.com/module/kubernetes-hardening", included: true, verified: "2026-12-26" }, { kind: "Coursera", title: "Architecting with Google Kubernetes Engine", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", included: true, verified: "2026-12-26" }], freeRoute: "Architecting with Google Kubernetes Engine", verified: "2026-12-26" },
     { name: "Certified Kubernetes Application Developer (CKAD)", code: "CKAD", level: "Hands-on", price: "445 USD", costToYou: "مدفوع 445 USD — مفيش فاوتشر معلن ليه.", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/", note: "نفس المنصة لكن للمطوّر.", routes: [{ kind: "Coursera", title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", link: "https://www.coursera.org/learn/ibm-containers-docker-kubernetes-openshift", included: true, verified: "2026-12-26" }], freeRoute: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", verified: "2026-12-26" },
     { name: "Certified Kubernetes Security Specialist (CKS)", code: "CKS", level: "Hands-on", price: "445 USD", costToYou: "مدفوع 445 USD — مفيش فاوتشر معلن ليه.", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/", note: "أمان الكلاستر بعد CKA.", routes: [{ kind: "TryHackMe", title: "Container Security", link: "https://tryhackme.com/module/container-security", included: true, verified: "2026-12-26" }, { kind: "TryHackMe", title: "Kubernetes Hardening", link: "https://tryhackme.com/module/kubernetes-hardening", included: true, verified: "2026-12-26" }], freeRoute: "Container Security", verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", provider: "Coursera", level: "Intermediate", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "أساسيات الحاويات وDocker وK8s.", link: "https://www.coursera.org/learn/ibm-containers-docker-kubernetes-openshift", included: true, verified: "2026-12-26" },
    { title: "Architecting with Google Kubernetes Engine", provider: "Coursera", level: "Beginner", length: "تخصص كامل", cost: "مشمول في اشتراكك", note: "بناء كلاستر على GKE.", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", included: true, verified: "2026-12-26" },
    { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "Docker وKubernetes وCI/CD.", link: "https://support.manara.tech/knowledge/devops", included: true, verified: "2026-12-26" },
    { title: "Kubernetes Hardening", provider: "TryHackMe", level: "متوسط", length: "وحدة · غرف عملية", cost: "مشمول في اشتراكك", note: "هاردنينج الكلاستر.", link: "https://tryhackme.com/module/kubernetes-hardening", included: true, verified: "2026-12-26" },
    { title: "Container Security", provider: "TryHackMe", level: "متوسط", length: "وحدة · غرف عملية", cost: "مشمول في اشتراكك", note: "أمان الحاويات.", link: "https://tryhackme.com/module/container-security", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "sre", group: "career", name: "SRE والموثوقية", en: "SRE & Reliability", hue: "#8ee3c4",
   tagline: "الموثوقية هندسة: SLO، مراقبة، وأتمتة تمنع الحادثة قبل ما تحصل. مفيش شهادة SRE مخصصة، فالطريق جوجل وKubernetes.",
   demand: ["SLO/SLI وerror budgets", "مراقبة وobservability", "incident response", "أتمتة toil", "chaos وcapacity planning"],
   path: [
    { title: "Architecting with Google Kubernetes Engine", provider: "Coursera", level: "Beginner", length: "تخصص كامل", cost: "مشمول في اشتراكك", note: "نشر ومراقبة على GKE.", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", included: true, verified: "2026-12-26" },
    { title: "System Design and Architecture", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "scaling وtradeoffs.", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" },
    { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "CI/CD وIaC.", link: "https://support.manara.tech/knowledge/devops", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    gcp: [
     { name: "Google Professional Cloud DevOps Engineer", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/cloud-devops-engineer", note: "أقرب شهادة رسمية لفلسفة SRE.", routes: [{ kind: "Coursera", title: "Architecting with Google Kubernetes Engine", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", included: true, verified: "2026-12-26" }, { kind: "Manara", title: "System Design and Architecture", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ],
    vendor: [
     { name: "Certified Kubernetes Administrator (CKA)", code: "CKA", level: "Hands-on", price: "445 USD", costToYou: "مدفوع 445 USD — مفيش فاوتشر معلن ليه.", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "الموثوقية بتبدأ من إدارة الكلاستر.", routes: [{ kind: "TryHackMe", title: "Kubernetes Hardening", link: "https://tryhackme.com/module/kubernetes-hardening", included: true, verified: "2026-12-26" }], freeRoute: "Architecting with Google Kubernetes Engine", verified: "2026-12-26" },
    ],
    aws: [
     { name: "AWS Certified DevOps Engineer – Professional", code: "DOP-C02", level: "Professional", price: "300 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 300 USD.", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "الموثوقية على AWS بتتبني بالأتمتة.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Coursera", title: "IBM DevOps and Software Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", included: true, verified: "2026-12-26" }], freeRoute: "IBM DevOps and Software Engineering Professional Certificate", verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "Architecting with Google Kubernetes Engine", provider: "Coursera", level: "Beginner", length: "تخصص كامل", cost: "مشمول في اشتراكك", note: "نشر ومراقبة على GKE.", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", included: true, verified: "2026-12-26" },
    { title: "System Design and Architecture", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "scaling وtradeoffs.", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" },
    { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "CI/CD وIaC.", link: "https://support.manara.tech/knowledge/devops", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "data", group: "career", name: "هندسة البيانات والتحليلات", en: "Data Engineering & Analytics", hue: "#58c8f0",
   tagline: "من المصدر للتقرير: pipelines، نمذجة بيانات، وجودة.",
   demand: ["pipelines موثوقة ومجدولة", "نمذجة بيانات وwarehousing", "streaming وbatch", "جودة البيانات والاختبارات", "تكلفة التخزين والاستعلام"],
   path: [
    { title: "IBM Data Engineering Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "SQL وPython وSpark وETL.", link: "https://www.coursera.org/professional-certificates/ibm-data-engineer", included: true, verified: "2026-12-26" },
    { title: "Google Data Analytics Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تحليل بيانات عملي.", link: "https://www.coursera.org/professional-certificates/google-data-analytics", included: true, verified: "2026-12-26" },
    { title: "Data Engineering", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "نمذجة وwarehousing وETL.", link: "https://support.manara.tech/knowledge/data-engineering", included: true, verified: "2026-12-26" },
    { title: "Data Analytics using Python", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تحليل بيانات بـPython.", link: "https://support.manara.tech/knowledge/data-analytics-using-python", included: true, verified: "2026-12-26" },
    { title: "Databases", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "SQL وNoSQL.", link: "https://support.manara.tech/knowledge/databases", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified Data Engineer – Associate", code: "DEA-C01", level: "Associate", price: "150 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 150 USD.", link: "https://aws.amazon.com/certification/certified-data-engineer-associate/", note: "Glue وRedshift وKinesis.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Coursera", title: "IBM Data Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/ibm-data-engineer", included: true, verified: "2026-12-26" }, { kind: "Manara", title: "Data Engineering", link: "https://support.manara.tech/knowledge/data-engineering", included: true, verified: "2026-12-26" }], freeRoute: "IBM Data Engineering Professional Certificate", verified: "2026-12-26" },
    ],
    azure: [
     { name: "Microsoft Certified: Fabric Data Engineer Associate", code: "DP-700", level: "Associate", price: "على صفحة Microsoft", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان على صفحة Microsoft.", link: "https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/", note: "بديل DP-203 اللي اتقفل 31 مارس 2025.", routes: [{ kind: "Coursera", title: "IBM Data Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/ibm-data-engineer", included: true, verified: "2026-12-26" }], freeRoute: "IBM Data Engineering Professional Certificate", verified: "2026-12-26" },
     { name: "Microsoft Certified: Azure Database Administrator Associate", code: "DP-300", level: "Associate", price: "165 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان 165 USD.", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/", note: "إدارة قواعد البيانات على Azure.", routes: [{ kind: "Manara", title: "Databases", link: "https://support.manara.tech/knowledge/databases", included: true, verified: "2026-12-26" }], freeRoute: "Databases", verified: "2026-12-26" },
    ],
    gcp: [
     { name: "Google Associate Data Practitioner", level: "Associate", price: "125 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 125 USD.", link: "https://cloud.google.com/learn/certification/data-practitioner", note: "مدخل بيانات على GCP.", routes: [{ kind: "Manara", title: "Data Analytics using Python", link: "https://support.manara.tech/knowledge/data-analytics-using-python", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
     { name: "Google Professional Data Engineer", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/data-engineer", note: "BigQuery هو محور الامتحان.", routes: [{ kind: "Coursera", title: "Google Data Analytics Professional Certificate", link: "https://www.coursera.org/professional-certificates/google-data-analytics", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
     { name: "Google Professional Cloud Database Engineer", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/cloud-database-engineer", note: "تصميم قواعد بيانات سحابية.", routes: [{ kind: "Manara", title: "Databases", link: "https://support.manara.tech/knowledge/databases", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ],
    oracle: [
     { name: "OCI Data Platform Foundations Associate", level: "Foundational", price: "مجاني", costToYou: "مجاني بالكامل لو شهادة أساس، أو 245$ مع تدريب مجاني.", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "مجانية بالكامل.", vouchers: [{ name: "Oracle Foundations مجانًا", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "الأساس مجاني بالكامل (تدريب + امتحان)؛ الباقي 245$ والتدريب مجاني." }], verified: "2026-12-26" },
    ],
    ibm: [
     { name: "IBM Data Engineering credentials", level: "متعدد", price: "التفاصيل على صفحة IBM", costToYou: "التفاصيل والسعر على صفحة IBM؛ مفيش فاوتشر معلن.", link: "https://www.ibm.com/training/credentials", note: "badges وشهادات في data engineering.", routes: [{ kind: "Coursera", title: "IBM Data Engineering Professional Certificate", link: "https://www.coursera.org/professional-certificates/ibm-data-engineer", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "IBM Data Engineering Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "SQL وPython وSpark وETL.", link: "https://www.coursera.org/professional-certificates/ibm-data-engineer", included: true, verified: "2026-12-26" },
    { title: "Google Data Analytics Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تحليل بيانات عملي.", link: "https://www.coursera.org/professional-certificates/google-data-analytics", included: true, verified: "2026-12-26" },
    { title: "Data Engineering", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "نمذجة وwarehousing وETL.", link: "https://support.manara.tech/knowledge/data-engineering", included: true, verified: "2026-12-26" },
    { title: "Data Analytics using Python", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تحليل بيانات بـPython.", link: "https://support.manara.tech/knowledge/data-analytics-using-python", included: true, verified: "2026-12-26" },
    { title: "Databases", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "SQL وNoSQL.", link: "https://support.manara.tech/knowledge/databases", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "aiml", group: "career", name: "AI و ML على الكلاود", en: "Cloud AI/ML", hue: "#c58bff",
   tagline: "تبني وتشغّل موديلات على الكلاود: بيانات، تدريب، ونشر.",
   demand: ["RAG والـembeddings", "تدريب وضبط الموديلات", "نشر الموديل ومراقبته", "اختيار GPU/TPU والتكلفة", "أمان البيانات والخصوصية"],
   path: [
    { title: "Machine Learning Specialization", provider: "Coursera", level: "Beginner", length: "شهرين · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس ML.", link: "https://www.coursera.org/specializations/machine-learning-introduction", included: true, verified: "2026-12-26" },
    { title: "Deep Learning Specialization", provider: "Coursera", level: "Intermediate", length: "3 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "شبكات عصبية وتحسين الموديلات.", link: "https://www.coursera.org/specializations/deep-learning", included: true, verified: "2026-12-26" },
    { title: "AWS : AI Practitioner Certificate", provider: "Manara", level: "مبتدئ", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تجهيز AIF-C01.", link: "https://support.manara.tech/knowledge/aws-ai-practitioner-certificate", included: true, verified: "2026-12-26" },
    { title: "AWS: Becoming a Machine Learning Engineer", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "SageMaker وتجهيز MLA-C01.", link: "https://support.manara.tech/knowledge/aws-becoming-a-machine-learning-engineer", included: true, verified: "2026-12-26" },
    { title: "Agentic AI Security", provider: "TryHackMe", level: "متوسط", length: "5 وحدات · 24 lab · 22.5 ساعة", cost: "مشمول في اشتراكك", note: "هجوم ودفاع على الـagents.", link: "https://tryhackme.com/path/outline/agentic-ai-security", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified AI Practitioner", code: "AIF-C01", level: "Foundational", price: "100 USD", costToYou: "مجاني لو وصلت 21 badge في Student Rewards، أو 50% بعد أول شهادة، وإلا 100 USD.", link: "https://aws.amazon.com/certification/certified-ai-practitioner/", note: "أول شهادة AI من AWS.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }, { name: "AWS Student Rewards — فاوتشر 100$", link: "https://builder.aws.com/student-rewards", note: "21 badge على Builder Center = فاوتشر 100$، وده بيغطي امتحان تأسيسي كامل." }], routes: [{ kind: "Manara", title: "AWS : AI Practitioner Certificate", link: "https://support.manara.tech/knowledge/aws-ai-practitioner-certificate", included: true, verified: "2026-12-26" }], freeRoute: "AWS : AI Practitioner Certificate", verified: "2026-12-26" },
     { name: "AWS Certified Machine Learning Engineer – Associate", code: "MLA-C01", level: "Associate", price: "150 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 150 USD.", link: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/", note: "هندسة ML عمليًا.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Coursera", title: "Machine Learning Specialization", link: "https://www.coursera.org/specializations/machine-learning-introduction", included: true, verified: "2026-12-26" }, { kind: "Manara", title: "AWS: Becoming a Machine Learning Engineer", link: "https://support.manara.tech/knowledge/aws-becoming-a-machine-learning-engineer", included: true, verified: "2026-12-26" }], freeRoute: "AWS: Becoming a Machine Learning Engineer", verified: "2026-12-26" },
     { name: "AWS Certified Generative AI Developer – Professional", level: "Professional", price: "300 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 300 USD.", link: "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/", note: "بناء تطبيقات GenAI.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Manara", title: "Intro to Gen AI & Prompt Engineering", link: "https://support.manara.tech/knowledge/intro-to-gen-ai-prompt-engineering", included: true, verified: "2026-12-26" }, { kind: "Coursera", title: "Deep Learning Specialization", link: "https://www.coursera.org/specializations/deep-learning", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
     { name: "AWS Certified AI Business Strategist (beta)", code: "AIB-C01", level: "Business", price: "50 USD في البيتا · 100 USD بعدها", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 50 USD في البيتا · 100 USD بعدها.", link: "https://aws.amazon.com/certification/certified-ai-business-strategist/", note: "شهادة أعمال مش تقنية. Early Adopter badge قبل 15 فبراير 2027.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], released: "2026-09", verified: "2026-12-26" },
    ],
    azure: [
     { name: "Microsoft Certified: Azure AI Apps and Agents Developer Associate", code: "AI-103", level: "Associate", price: "على صفحة Microsoft", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان على صفحة Microsoft.", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/", note: "بديل AI-102 اللي اتقفل 30 يونيو 2026.", routes: [{ kind: "Manara", title: "Intro to Gen AI & Prompt Engineering", link: "https://support.manara.tech/knowledge/intro-to-gen-ai-prompt-engineering", included: true, verified: "2026-12-26" }], freeRoute: "Intro to Gen AI & Prompt Engineering", released: "2026-06", verified: "2026-12-26" },
    ],
    gcp: [
     { name: "Google Professional Machine Learning Engineer", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/machine-learning-engineer", note: "أقوى شهادة ML سحابية.", routes: [{ kind: "Coursera", title: "Machine Learning Specialization", link: "https://www.coursera.org/specializations/machine-learning-introduction", included: true, verified: "2026-12-26" }, { kind: "Coursera", title: "Deep Learning Specialization", link: "https://www.coursera.org/specializations/deep-learning", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
     { name: "Google Professional Agentic Architect", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/agentic-architect", note: "تصميم أنظمة agents: امتحان + labs.", routes: [{ kind: "TryHackMe", title: "Agentic AI Security", link: "https://tryhackme.com/path/outline/agentic-ai-security", included: true, verified: "2026-12-26" }], released: "2026-11", verified: "2026-12-26" },
    ],
    ibm: [
     { name: "IBM watsonx / AI Engineering credentials", level: "متعدد", price: "التفاصيل على صفحة IBM", costToYou: "التفاصيل والسعر على صفحة IBM؛ مفيش فاوتشر معلن.", link: "https://www.ibm.com/training/credentials", note: "badges وشهادات AI.", verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "Machine Learning Specialization", provider: "Coursera", level: "Beginner", length: "شهرين · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس ML.", link: "https://www.coursera.org/specializations/machine-learning-introduction", included: true, verified: "2026-12-26" },
    { title: "Deep Learning Specialization", provider: "Coursera", level: "Intermediate", length: "3 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "شبكات عصبية وتحسين الموديلات.", link: "https://www.coursera.org/specializations/deep-learning", included: true, verified: "2026-12-26" },
    { title: "AWS : AI Practitioner Certificate", provider: "Manara", level: "مبتدئ", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تجهيز AIF-C01.", link: "https://support.manara.tech/knowledge/aws-ai-practitioner-certificate", included: true, verified: "2026-12-26" },
    { title: "AWS: Becoming a Machine Learning Engineer", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "SageMaker وتجهيز MLA-C01.", link: "https://support.manara.tech/knowledge/aws-becoming-a-machine-learning-engineer", included: true, verified: "2026-12-26" },
    { title: "Agentic AI Security", provider: "TryHackMe", level: "متوسط", length: "5 وحدات · 24 lab · 22.5 ساعة", cost: "مشمول في اشتراكك", note: "هجوم ودفاع على الـagents.", link: "https://tryhackme.com/path/outline/agentic-ai-security", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "architecture", group: "career", name: "معمارية الحلول", en: "Solutions Architecture", hue: "#b8b8ff",
   tagline: "تحوّل المتطلبات لتصميم: تكلفة، موثوقية، أمان، وتوسّع.",
   demand: ["تصميم multi-tier وmicroservices", "Well-Architected: 6 أعمدة", "تكلفة وتوسّع", "disaster recovery وRTO/RPO", "توثيق القرارات والـtradeoffs"],
   path: [
    { title: "AWS Cloud Solutions Architect Professional Certificate", provider: "Coursera", level: "Intermediate", length: "شهرين · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تصميم على AWS.", link: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect", included: true, verified: "2026-12-26" },
    { title: "AWS 2: Becoming a Solutions Architect", provider: "Manara", level: "متقدم", length: "مسار كامل · 2 mock exams", cost: "مشمول في اشتراكك", note: "تجهيز SAA-C03.", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", included: true, verified: "2026-12-26" },
    { title: "AWS 3: Solutions Architect Professional", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تجهيز SAP-C02.", link: "https://support.manara.tech/knowledge/aws-3-solutions-architect-professional", included: true, verified: "2026-12-26" },
    { title: "System Design and Architecture", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "system design للانترفيوهات.", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", level: "Associate", price: "150 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 150 USD.", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "أشهر شهادة كلاود في السوق.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Coursera", title: "AWS Cloud Solutions Architect Professional Certificate", link: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect", included: true, verified: "2026-12-26" }, { kind: "Manara", title: "AWS 2: Becoming a Solutions Architect", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", included: true, verified: "2026-12-26" }], freeRoute: "AWS 2: Becoming a Solutions Architect", verified: "2026-12-26" },
     { name: "AWS Certified Solutions Architect – Professional", code: "SAP-C02", level: "Professional", price: "300 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 300 USD.", link: "https://aws.amazon.com/certification/certified-solutions-architect-professional/", note: "تصميم على مستوى المؤسسة.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Manara", title: "AWS 3: Solutions Architect Professional", link: "https://support.manara.tech/knowledge/aws-3-solutions-architect-professional", included: true, verified: "2026-12-26" }, { kind: "Manara", title: "System Design and Architecture", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" }], freeRoute: "AWS 3: Solutions Architect Professional", verified: "2026-12-26" },
    ],
    azure: [
     { name: "Microsoft Certified: Azure Administrator Associate", code: "AZ-104", level: "Associate", price: "165 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان 165 USD.", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/", note: "لازم تدير Azure قبل ما تصممه.", routes: [{ kind: "Manara", title: "Azure: Administrator Associate Certificate Training", link: "https://support.manara.tech/knowledge/azure-administrator-associate-certificate-training", included: true, verified: "2026-12-26" }], freeRoute: "Azure: Administrator Associate Certificate Training", verified: "2026-12-26" },
     { name: "Microsoft Certified: Azure Solutions Architect Expert", code: "AZ-305", level: "Expert", price: "165 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان 165 USD.", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/", note: "تصميم حلول Azure.", routes: [{ kind: "Manara", title: "System Design and Architecture", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" }], freeRoute: "System Design and Architecture", verified: "2026-12-26" },
    ],
    gcp: [
     { name: "Google Professional Cloud Architect", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/cloud-architect", note: "من أعلى الشهادات أجرًا.", routes: [{ kind: "Manara", title: "System Design and Architecture", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ],
    oracle: [
     { name: "OCI Architect Associate", level: "Associate", price: "245 USD", costToYou: "التدريب مجاني، الامتحان 245$ — مفيش فاوتشر.", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "التدريب مجاني.", vouchers: [{ name: "Oracle Foundations مجانًا", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "الأساس مجاني بالكامل (تدريب + امتحان)؛ الباقي 245$ والتدريب مجاني." }], verified: "2026-12-26" },
     { name: "OCI Architect Professional", level: "Professional", price: "245 USD", costToYou: "التدريب مجاني، الامتحان 245$ — مفيش فاوتشر.", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "أعلى مستوى معماري على OCI.", vouchers: [{ name: "Oracle Foundations مجانًا", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "الأساس مجاني بالكامل (تدريب + امتحان)؛ الباقي 245$ والتدريب مجاني." }], verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "AWS Cloud Solutions Architect Professional Certificate", provider: "Coursera", level: "Intermediate", length: "شهرين · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تصميم على AWS.", link: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect", included: true, verified: "2026-12-26" },
    { title: "AWS 2: Becoming a Solutions Architect", provider: "Manara", level: "متقدم", length: "مسار كامل · 2 mock exams", cost: "مشمول في اشتراكك", note: "تجهيز SAA-C03.", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", included: true, verified: "2026-12-26" },
    { title: "AWS 3: Solutions Architect Professional", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تجهيز SAP-C02.", link: "https://support.manara.tech/knowledge/aws-3-solutions-architect-professional", included: true, verified: "2026-12-26" },
    { title: "System Design and Architecture", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "system design للانترفيوهات.", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "finops", group: "career", name: "التكلفة والحكم", en: "FinOps & Cloud Governance", hue: "#d9c48a",
   related: ["architecture"],
   tagline: "تقرأ الفاتورة، تظبط التاجز والحدود، وتبني حكم على الكلاود.",
   demand: ["تخصيص التكلفة والتاجز", "توقّع الميزانية", "تحسين التكلفة (rightsizing)", "حكم وتقارير للإدارة", "ربط التكلفة بالمعمارية"],
   path: [
    { title: "Cloud FinOps", provider: "Coursera", level: "Intermediate", length: "4 ساعات", cost: "مشمول في اشتراكك", note: "تخصيص وتوقّع وتحسين التكلفة.", link: "https://www.coursera.org/learn/cloud-finops", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    vendor: [
     { name: "AWS Certified Cloud Practitioner", code: "CLF-C02", level: "Foundational", price: "100 USD", costToYou: "مدفوع 100 USD — مفيش فاوتشر معلن ليه.", link: "https://aws.amazon.com/certification/certified-cloud-practitioner/", note: "أساس تسعير AWS.", routes: [{ kind: "Manara", title: "AWS 1: Intro to Cloud Computing", link: "https://support.manara.tech/knowledge/aws-1-intro-to-cloud-computing", included: true, verified: "2026-12-26" }], freeRoute: "AWS 1: Intro to Cloud Computing", verified: "2026-12-26" },
     { name: "FinOps Certified Practitioner (FOCP)", code: "FOCP", level: "Associate", price: "على صفحة FinOps Foundation", costToYou: "مدفوع على صفحة FinOps Foundation — مفيش فاوتشر معلن ليه.", link: "https://www.finops.org/training-certification/recommended/practitioner/", note: "الشهادة الرسمية في FinOps.", routes: [{ kind: "Coursera", title: "Cloud FinOps", link: "https://www.coursera.org/learn/cloud-finops", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ]
   },
   trainings: [
   ]
  },
  {
   id: "migration", group: "career", name: "ترحيل الكلاود", en: "Cloud Migration", hue: "#ffc98a",
   tagline: "تنقل شغل قائم لكلاود من غير ما توقّفه: تقييم، خطة، wave، وتحقق.",
   demand: ["assessment وdiscovery", "6 Rs: rehost وreplatform وrefactor", "wave planning والاعتماديات", "cutover وrollback", "تحسين التكلفة بعد الترحيل"],
   path: [
    { title: "AWS Cloud Solutions Architect Professional Certificate", provider: "Coursera", level: "Intermediate", length: "شهرين · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تصميم وترحيل على AWS.", link: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect", included: true, verified: "2026-12-26" },
    { title: "System Design and Architecture", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تصميم الأنظمة قبل نقلها.", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" },
   ],
   ladder: {
    aws: [
     { name: "AWS Certified Solutions Architect – Professional", code: "SAP-C02", level: "Professional", price: "300 USD", costToYou: "سيت Manara مجاني لو خلصت المسار، أو 50% بـExam Pass، وإلا 300 USD.", link: "https://aws.amazon.com/certification/certified-solutions-architect-professional/", note: "الترحيل على AWS بيتطلب تصميم مؤسسي.", vouchers: [{ name: "سيت امتحان Manara", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", note: "مجاني لو خلصت مسار Manara المطابق: كل المهام والاختبارات، 80% في محاكيين، وتسليم المشروع، وبعدها زرار Request Reward." }, { name: "AWS Exam Pass — خصم 50%", link: "https://aws.amazon.com/certification/benefits/", note: "بيوصلك تلقائيًا بعد أول شهادة AWS، وصلاحيته 3 سنين، وينفع لأي امتحان." }], routes: [{ kind: "Manara", title: "AWS 3: Solutions Architect Professional", link: "https://support.manara.tech/knowledge/aws-3-solutions-architect-professional", included: true, verified: "2026-12-26" }], freeRoute: "AWS 3: Solutions Architect Professional", verified: "2026-12-26" },
    ],
    azure: [
     { name: "Microsoft Certified: Azure Solutions Architect Expert", code: "AZ-305", level: "Expert", price: "165 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Microsoft. التدريب على Microsoft Learn مجاني، والامتحان 165 USD.", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/", note: "تصميم الترحيل والهوية والبيانات.", routes: [{ kind: "Manara", title: "System Design and Architecture", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" }], freeRoute: "System Design and Architecture", verified: "2026-12-26" },
    ],
    gcp: [
     { name: "Google Professional Cloud Architect", level: "Professional", price: "200 USD", costToYou: "مفيش فاوتشر امتحان مجاني معلن من Google. التحضير على Google Cloud Skills Boost، والامتحان 200 USD.", link: "https://cloud.google.com/learn/certification/cloud-architect", note: "تصميم الترحيل على GCP.", routes: [{ kind: "Manara", title: "System Design and Architecture", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" }], verified: "2026-12-26" },
    ]
   },
   trainings: [
    { title: "AWS Cloud Solutions Architect Professional Certificate", provider: "Coursera", level: "Intermediate", length: "شهرين · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تصميم وترحيل على AWS.", link: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect", included: true, verified: "2026-12-26" },
    { title: "System Design and Architecture", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تصميم الأنظمة قبل نقلها.", link: "https://support.manara.tech/knowledge/system-design-and-architecture", included: true, verified: "2026-12-26" },
   ]
  }
 ],
 vouchers: [
  { id: "aws-exam-pass", name: "AWS Exam Pass Benefit", provider: "aws", saves: "خصم 50% على أي امتحان AWS بعد أول شهادة", eligible: "أي حد نجح في امتحان AWS واحد أو جدّد شهادة", deadline: null, status: "open", link: "https://aws.amazon.com/certification/benefits/", verified: "2026-12-26", note: "بيوصل تلقائيًا في حسابك بعد النجاح، صلاحيته 3 سنين." },
  { id: "aws-student", name: "AWS Student Rewards", provider: "aws", saves: "فاوتشر 100$ + 20$ كريدت + badges", eligible: "طالب 18 سنة أو أكبر، مسجل في جامعة أو معهد، الحالة الدراسية متحققة", deadline: null, status: "open", link: "https://builder.aws.com/student-rewards", verified: "2026-12-26", note: "7 badges = 10$ كريدت، 14 = 20$، 21 = فاوتشر 100$." },
  { id: "aws-etc", name: "AWS Emerging Talent Community", provider: "aws", saves: "فاوتشر امتحان مجاني لأعضاء ETC", eligible: "أعضاء ETC المسجلين قبل 9 ديسمبر 2026", deadline: "2026-12-31T12:00:00Z", status: "closing", link: "https://builder.aws.com/content/3KxsYBu5j0UNRrIFYX9ljwVc28S/aws-emerging-talent-community-is-retiring-on-9-december-2026-what-learners-need-to-know", verified: "2026-12-26", note: "البرنامج اتقفل 9 ديسمبر 2026. طلب الفاوتشر لازم يوصل قبل 12:00 UTC يوم 31 ديسمبر. المصدر مقال AWS Builder Center، وصفحة الطلب الرسمية مش متاحة." },
  { id: "manara-seat", name: "Manara exam seat (AWS1/AWS2)", provider: "vendor", saves: "سيت امتحان AWS مدفوع بالكامل", eligible: "شروط Manara: 4 محاكيات، 80% في اتنين، كورس 11، كويز Reward & Exam 100%، خلال 6 أسابيع", deadline: null, status: "open", link: "https://support.manara.tech/knowledge/referral-program-eligibility-requirements-for-the-exam-seat", verified: "2026-12-26", note: "AWS2 بيحتاج شروط أعلى." },
  { id: "oracle-free", name: "Oracle OCI Foundations مجانًا", provider: "oracle", saves: "امتحان الأساس مجاني بالكامل + التدريب", eligible: "أي حد يعمل حساب Oracle University", deadline: null, status: "open", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", verified: "2026-12-26", note: "ثلاث شهادات أساس مجانية، والباقي 245 دولار." },
  { id: "ms-learn", name: "Microsoft Learn (تدريب مجاني)", provider: "azure", saves: "تدريب كامل مجاني لكل مسارات Azure", eligible: "أي حد بحساب Microsoft", deadline: null, status: "open", link: "https://learn.microsoft.com/en-us/training/", verified: "2026-12-23", note: "التدريب مجاني، الامتحان مدفوع." },
  { id: "gcp-skills", name: "Google Cloud Skills Boost", provider: "gcp", saves: "مختبرات ومسارات رسمية", eligible: "أي حد بحساب Google", deadline: null, status: "open", link: "https://www.cloudskillsboost.google/", verified: "2026-12-23", note: "مسارات مجانية ومختبرات مدفوعة." },
  { id: "coursera-plus", name: "Coursera (متاح لك بالكامل)", provider: "vendor", saves: "كل كتالوج Coursera داخل اشتراكك", eligible: "حسابك الحالي على Coursera", deadline: null, status: "open", link: "https://www.coursera.org/courseraplus", verified: "2026-12-26", note: "الاشتراك بيغطي الكتالوج، فالتكلفة مش عامل في أي دورة مرشحة." }
 ]
};
