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
 tracks: [
  {
   id: "foundations", name: "الأساسيات", en: "Cloud Foundations", hue: "#9ad1ff",
   tagline: "أول خطوة: تفهم مصطلحات الكلاود، تفتح حساب على كل مزود، وتطلع بشهادة تأسيسية تبدأ بيها.",
   demand: ["مصطلحات: compute، storage، network", "حساب وأمان أساسي على AWS وAzure", "قراءة الفاتورة وفهم التكلفة", "shared responsibility model", "شهادة تأسيسية كأول سطر في الـCV"],
   ladder: {
    aws: [
    { name: "AWS Certified Cloud Practitioner", code: "CLF-C02", level: "Foundational", cost: "100 USD", link: "https://aws.amazon.com/certification/certified-cloud-practitioner/", note: "أرخص وأسرع شهادة AWS: 90 دقيقة، وصالحيتها 3 سنين.", verified: "2026-12-26" },
    ],
    azure: [
    { name: "Microsoft Certified: Azure Fundamentals", code: "AZ-900", level: "Fundamentals", cost: "99 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/", note: "مدخل Azure: خدمات، تسعير، حكم، وأمان أساسي.", verified: "2026-12-26" },
    ],
    gcp: [
    { name: "Google Cloud Digital Leader", level: "Foundational", cost: "99 USD", link: "https://cloud.google.com/learn/certification/cloud-digital-leader", note: "مدخل غير تقني لأساسيات السحابة وGoogle Cloud.", verified: "2026-12-26" },
    ],
    oracle: [
    { name: "OCI Foundations Associate", level: "Foundational", cost: "مجاني", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "مجانية بالكامل: تدريب + امتحان، وبمحاولات مفتوحة.", verified: "2026-12-26" },
    ]
   },
   trainings: 
   [
    { title: "Google IT Support Professional Certificate", provider: "Coursera", level: "Beginner", length: "3 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس IT: شبكات، أنظمة تشغيل، إدارة، وأمان — أول وظيفة دعم/IT.", link: "https://www.coursera.org/professional-certificates/google-it-support", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Google Cloud Fundamentals: Explore Core Cloud Services", provider: "Coursera", level: "Beginner", length: "8 ساعات", cost: "مشمول في اشتراكك", note: "أساسيات Google Cloud: compute، storage، شبكات، وأدوات الإدارة.", link: "https://www.coursera.org/learn/gcp-fundamentals", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "AWS 1: Intro to Cloud Computing", provider: "Manara", level: "مبتدئ", length: "مسار كامل · امتحان CLF-C02", cost: "مشمول في اشتراكك", note: "مسار Manara اللي بيحضّرك لـCloud Practitioner وبيأهلك لسيت امتحان مجاني.", link: "https://support.manara.tech/knowledge/aws-1-intro-to-cloud-computing", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Azure: Fundamentals", provider: "Manara", level: "مبتدئ", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "أساسيات Azure وتجهيز AZ-900.", link: "https://support.manara.tech/knowledge/azure-fundamentals", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Pre Security", provider: "TryHackMe", level: "مبتدئ", length: "7 وحدات · 31 lab · 19 ساعة", cost: "مشمول في اشتراكك", note: "شبكات وويندوز ولينكس وأساسيات الأمن من الصفر.", link: "https://tryhackme.com/path/outline/presecurity", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "linux", name: "لينكس والشبكات", en: "Linux & Networking", hue: "#a0e57c",
   tagline: "الأساس اللي كل حاجة بتتبني فوقه: لينكس، TCP/IP، وDNS قبل أي كلاود.",
   demand: ["سطر أوامر لينكس وbash", "TCP/IP وDNS وHTTP", "subnetting وVPC basics", "troubleshooting بالـlogs", "صلاحيات وأمان النظام"],
   ladder: {
    azure: [
    { name: "Microsoft Certified: Azure Network Engineer Associate", code: "AZ-700", level: "Associate", cost: "على صفحة Microsoft", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-network-engineer-associate/", note: "أقرب شهادة شبكات سحابية رسمية: تصميم وتأمين شبكة Azure.", verified: "2026-12-26" },
    ],
    gcp: [
    { name: "Google Professional Cloud Network Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/cloud-network-engineer", note: "شبكات GCP: VPC، hybrid connectivity، وload balancing.", verified: "2026-12-26" },
    ],
    vendor: [
    { name: "CompTIA Network+", code: "N10-009", level: "Associate", cost: "على صفحة CompTIA", link: "https://www.comptia.org/certifications/network", note: "الشهادة اللي بتتسأل في أول انترفيو شبكات.", verified: "2026-12-26" },
    { name: "Linux Foundation Certified System Administrator (LFCS)", code: "LFCS", level: "Hands-on", cost: "على صفحة Linux Foundation", link: "https://training.linuxfoundation.org/certification/linux-foundation-certified-sysadmin-lfcs/", note: "أقوى إثبات عملي على لينكس، وامتحان عملي مش اختيار من متعدد.", verified: "2026-12-26" },
    ]
   },
   trainings: 
   [
    { title: "The Bits and Bytes of Computer Networking", provider: "Coursera", level: "Beginner", length: "دورة كاملة · 5 وحدات", cost: "مشمول في اشتراكك", note: "TCP/IP، DNS، HTTP، والراوتنج — الأساس النظري لأي شغل شبكات.", link: "https://www.coursera.org/learn/computer-networking", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Cyber Security 101", provider: "TryHackMe", level: "مبتدئ", length: "14 وحدة · 56 lab · 46 ساعة", cost: "مشمول في اشتراكك", note: "شبكات ولينكس وويندوز وأساسيات الهجوم والدفاع.", link: "https://tryhackme.com/path/outline/cybersecurity101", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Kubernetes وGitOps labs", provider: "KodeKloud", level: "متوسط", length: "مختبرات عملية", cost: "من 15$/شهر", note: "مختبرات لينكس وشبكات عملي — مش داخل اشتراكاتك.", link: "https://kodekloud.com/", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], verified: "2026-12-26" },
   ]
  },
  {
   id: "containers", name: "الحاويات وKubernetes", en: "Containers & Kubernetes", hue: "#7fb2ff",
   tagline: "Docker وKubernetes: الحاجة اللي كل خدمة بتتشحن جواها. مفيش شهادة حاويات من AWS أو Azure أو Google، فالاعتماد هنا من CNCF وDocker.",
   demand: ["Docker images وDockerfile", "Kubernetes: pods، deployments، services", "Helm وGitOps", "شبكات وتخزين الكلاستر", "أمان الكلاستر والـsupply chain"],
   ladder: {
    vendor: [
    { name: "Kubernetes and Cloud Native Associate (KCNA)", code: "KCNA", level: "Foundational", cost: "250 USD", link: "https://training.linuxfoundation.org/certification/kubernetes-cloud-native-associate/", note: "مدخل Kubernetes للي لسه بيبدأ، اختيار من متعدد.", verified: "2026-12-26" },
    { name: "Docker Certified Associate (DCA)", code: "DCA", level: "Associate", cost: "199 USD", link: "https://training.mirantis.com/certification/dca-certification-exam/", note: "شهادة Docker الرسمية، بتتدار من Mirantis: أساسيات الصور والحاويات.", verified: "2026-12-26" },
    { name: "Certified Kubernetes Administrator (CKA)", code: "CKA", level: "Hands-on", cost: "445 USD", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "الشهادة العملية اللي بيطلبها سوق الـDevOps والـPlatform.", verified: "2026-12-26" },
    { name: "Certified Kubernetes Application Developer (CKAD)", code: "CKAD", level: "Hands-on", cost: "445 USD", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/", note: "نفس المنصة لكن للمطوّر: بناء ونشر التطبيقات.", verified: "2026-12-26" },
    { name: "Certified Kubernetes Security Specialist (CKS)", code: "CKS", level: "Hands-on", cost: "445 USD", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/", note: "أمان الكلاستر: hardening، RBAC، وsupply chain — بعد CKA.", verified: "2026-12-26" },
    ]
   },
   trainings: 
   [
    { title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", provider: "Coursera", level: "Intermediate", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "أساسيات الحاويات وDocker وK8s وOpenShift من IBM.", link: "https://www.coursera.org/learn/ibm-containers-docker-kubernetes-openshift", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Architecting with Google Kubernetes Engine", provider: "Coursera", level: "Beginner", length: "تخصص كامل", cost: "مشمول في اشتراكك", note: "بناء كلاستر على GKE: نشر، شبكات، ومراقبة.", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل · 26 درس · 17 فيديو", cost: "مشمول في اشتراكك", note: "بيغطي Docker وKubernetes وCI/CD وIaC.", link: "https://support.manara.tech/knowledge/devops", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Kubernetes Hardening", provider: "TryHackMe", level: "متوسط", length: "وحدة · غرف عملية", cost: "مشمول في اشتراكك", note: "هاردنينج الكلاستر: RBAC، شبكة، وسياسات.", link: "https://tryhackme.com/module/kubernetes-hardening", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Container Security", provider: "TryHackMe", level: "متوسط", length: "وحدة · غرف عملية", cost: "مشمول في اشتراكك", note: "أمان الحاويات: الصور، الـruntime، والاكتشاف.", link: "https://tryhackme.com/module/container-security", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Kubernetes labs عملي", provider: "KodeKloud", level: "متوسط", length: "مختبرات عملية", cost: "من 15$/شهر", note: "مختبرات Kubernetes عملية — مش داخل اشتراكاتك.", link: "https://kodekloud.com/", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], verified: "2026-12-26" },
   ]
  },
  {
   id: "devops", name: "Cloud DevOps", en: "Cloud DevOps", hue: "#6fe3a0",
   tagline: "الأتمتة: كود، build، نشر، وبنية تحتية ككود — من غير ما تفتح السيرفر بإيدك.",
   demand: ["CI/CD pipelines", "IaC: Terraform وCloudFormation", "Git والـbranching", "مراقبة وتنبيهات", "إدارة الأسرار والإصدارات"],
   ladder: {
    aws: [
    { name: "AWS Certified CloudOps Engineer – Associate", code: "SOA-C03", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-cloudops-engineer-associate/", note: "الاسم الجديد لـSysOps Administrator من 30 سبتمبر 2025.", released: "2025-09", verified: "2026-12-26" },
    { name: "AWS Certified DevOps Engineer – Professional", code: "DOP-C02", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "أعلى شهادة أتمتة على AWS.", verified: "2026-12-26" },
    ],
    azure: [
    { name: "Microsoft Certified: Azure Administrator Associate", code: "AZ-104", level: "Associate", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/", note: "الأساس اللي كل مسار Azure بيعتمد عليه.", verified: "2026-12-26" },
    { name: "Microsoft Certified: DevOps Engineer Expert", code: "AZ-400", level: "Expert", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/", note: "Azure DevOps وGitHub Actions. هيتقفل 1 فبراير 2027.", verified: "2026-12-26" },
    ],
    gcp: [
    { name: "Google Professional Cloud DevOps Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/cloud-devops-engineer", note: "SRE وCI/CD على GCP.", verified: "2026-12-26" },
    ],
    vendor: [
    { name: "HashiCorp Terraform Associate", level: "Associate", cost: "السعر على الصفحة الرسمية", link: "https://developer.hashicorp.com/certifications/infrastructure-automation", note: "IaC هي اللغة المشتركة لأي شغل DevOps.", verified: "2026-12-26" },
    ]
   },
   lanes: [
   {
    id: "platform", name: "هندسة المنصات وSRE", en: "Platform Engineering & SRE",
    tagline: "تبني منصة داخلية تخلي الفرق تنشر لوحدها، وتقيس الموثوقية بـSLO.",
    ladder: {
     aws: [
     { name: "AWS Certified Solutions Architect – Professional", code: "SAP-C02", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-professional/", note: "تصميم المنصة لازم يفهم المعمارية كلها.", verified: "2026-12-26" },
     { name: "AWS Certified DevOps Engineer – Professional", code: "DOP-C02", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "الأتمتة هي قلب المنصة.", verified: "2026-12-26" },
     ],
     gcp: [
     { name: "Google Professional Cloud DevOps Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/cloud-devops-engineer", note: "SRE هو الأساس النظري للمنصات.", verified: "2026-12-26" },
     ],
     vendor: [
     { name: "Certified Kubernetes Administrator (CKA)", code: "CKA", level: "Hands-on", cost: "445 USD", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "المنصات الحديثة كلها حول Kubernetes.", verified: "2026-12-26" },
     { name: "Certified Kubernetes Application Developer (CKAD)", code: "CKAD", level: "Hands-on", cost: "445 USD", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/", note: "قوالب النشر وتجربة المطوّر.", verified: "2026-12-26" },
     ]
    },
    trainings: 
    [
     { title: "Architecting with Google Kubernetes Engine", provider: "Coursera", level: "Beginner", length: "تخصص كامل", cost: "مشمول في اشتراكك", note: "بناء منصة على GKE: نشر، شبكات، ومراقبة.", link: "https://www.coursera.org/specializations/architecting-google-kubernetes-engine", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
     { title: "System Design and Architecture", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تصميم أنظمة: scaling، microservices، وتقديرات.", link: "https://support.manara.tech/knowledge/system-design-and-architecture", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
     { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "IaC وCI/CD وDocker وKubernetes.", link: "https://support.manara.tech/knowledge/devops", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
     { title: "Kubernetes وGitOps labs", provider: "KodeKloud", level: "متوسط", length: "مختبرات عملية", cost: "من 15$/شهر", note: "ArgoCD وHelm labs — مش داخل اشتراكاتك.", link: "https://kodekloud.com/", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], verified: "2026-12-26" },
    ]
   }
   ],
   trainings: 
   [
    { title: "IBM DevOps and Software Engineering Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "CI/CD وGit وDocker وK8s وTDD — المسار الكامل لشغل DevOps.", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل · 26 درس · 17 فيديو", cost: "مشمول في اشتراكك", note: "IaC وCI/CD وDocker وKubernetes.", link: "https://support.manara.tech/knowledge/devops", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "DevSecOps", provider: "TryHackMe", level: "متوسط", length: "5 وحدات · 18 lab · 27 ساعة", cost: "مشمول في اشتراكك", note: "أمن خط الإنتاج: CI/CD، IaC، وحاويات.", link: "https://tryhackme.com/path/outline/devsecops", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "security", name: "أمن الكلاود", en: "Cloud Security", hue: "#4fe0c8",
   tagline: "تحمي حسابات الكلاود: صلاحيات، تشفير، وكشف تهديدات قبل ما تحصل.",
   demand: ["IAM وصلاحيات أقل ما يمكن (least privilege)", "شبكات وVPC وحدود الثقة", "تشفير وKMS وإدارة الأسرار", "مراقبة وكشف تهديدات", "امتثال: CIS، ISO 27001، PCI DSS"],
   ladder: {
    aws: [
    { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "الأمن مبني على فهم المعمارية مش حفظ خدمات.", verified: "2026-12-26" },
    { name: "AWS Certified Security – Specialty", code: "SCS-C02", level: "Specialty", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-security-specialty/", note: "الشهادة الأساسية في المسار: هوية، تشفير، مراقبة، استجابة.", verified: "2026-12-26" },
    ],
    azure: [
    { name: "Microsoft Certified: Cloud and AI Security Engineer Associate", code: "SC-500", level: "Associate", cost: "على صفحة Microsoft", link: "https://learn.microsoft.com/en-us/credentials/certifications/cloud-and-ai-security-engineer-associate/", note: "بديل AZ-500 اللي اتقفل 31 أغسطس 2026: أمن Azure والهجين وبيئات الـAI.", released: "2026-07", verified: "2026-12-26" },
    { name: "Microsoft Certified: Cybersecurity Architect Expert", code: "SC-100", level: "Expert", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/cybersecurity-architect-expert/", note: "تصميم استراتيجية أمن على مستوى المؤسسة.", verified: "2026-12-26" },
    ],
    gcp: [
    { name: "Google Professional Cloud Security Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/cloud-security-engineer", note: "مكافئ SCS-C02 على GCP.", verified: "2026-12-26" },
    { name: "Google Professional Security Operations Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/security-operations-engineer", note: "SOC على GCP: كشف واستجابة ومراقبة.", released: "2025-09", verified: "2026-12-26" },
    ],
    oracle: [
    { name: "OCI Security Professional", level: "Professional", cost: "245 USD", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "التدريب مجاني، الامتحان 245 دولار.", verified: "2026-12-26" },
    ]
   },
   lanes: [
   {
    id: "devsecops", name: "DevSecOps", en: "DevSecOps",
    tagline: "أمن جوه خط الإنتاج: كود، صور، أسرار، وIaC.",
    ladder: {
     aws: [
     { name: "AWS Certified DevOps Engineer – Professional", code: "DOP-C02", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "الأتمتة شرط قبل ما تأمّن الـpipeline.", verified: "2026-12-26" },
     ],
     azure: [
     { name: "Microsoft Certified: DevOps Engineer Expert", code: "AZ-400", level: "Expert", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/", note: "بيغطي GitHub Advanced Security وGitOps. هيتقفل 1 فبراير 2027.", verified: "2026-12-26" },
     ],
     vendor: [
     { name: "HashiCorp Terraform Associate", level: "Associate", cost: "السعر على الصفحة الرسمية", link: "https://developer.hashicorp.com/certifications/infrastructure-automation", note: "IaC آمن: سياسات وفحص قبل الـapply.", verified: "2026-12-26" },
     { name: "Certified Kubernetes Security Specialist (CKS)", code: "CKS", level: "Hands-on", cost: "445 USD", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/", note: "أمان الكلاستر والـsupply chain.", verified: "2026-12-26" },
     ]
    },
    trainings: 
    [
     { title: "DevSecOps", provider: "TryHackMe", level: "متوسط", length: "5 وحدات · 18 lab · 27 ساعة", cost: "مشمول في اشتراكك", note: "أمن خط الإنتاج: CI/CD، IaC، وحاويات.", link: "https://tryhackme.com/path/outline/devsecops", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
     { title: "Container Security", provider: "TryHackMe", level: "متوسط", length: "وحدة · غرف عملية", cost: "مشمول في اشتراكك", note: "أمان الحاويات: الصور، الـruntime، والاكتشاف.", link: "https://tryhackme.com/module/container-security", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
     { title: "IBM DevOps and Software Engineering Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "CI/CD وGit وDocker — الأساس اللي الأمن بيتبني عليه.", link: "https://www.coursera.org/professional-certificates/devops-and-software-engineering", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
     { title: "DevOps", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "IaC وCI/CD — سياق الـDevSecOps.", link: "https://support.manara.tech/knowledge/devops", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    ]
   },
   {
    id: "offensive", name: "اختبار اختراق الكلاود", en: "Cloud Offensive Security",
    tagline: "تفكر كالمهاجم: تستغل، تثبت، وتكتب تقرير.",
    ladder: {
     aws: [
     { name: "AWS Certified Security – Specialty", code: "SCS-C02", level: "Specialty", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-security-specialty/", note: "لازم تفهم الأمن الدفاعي قبل ما تكسره.", verified: "2026-12-26" },
     ],
     vendor: [
     { name: "OSCP (PEN-200)", code: "OSCP", level: "Hands-on", cost: "من 1,699 USD", link: "https://www.offsec.com/courses/pen-200/", note: "أقوى شهادة اختراق عملية، وامتحان 24 ساعة.", verified: "2026-12-26" },
     { name: "Web Security Academy", level: "Hands-on", cost: "مجاني", link: "https://portswigger.net/web-security", note: "مختبرات ويب مجانية من فريق Burp Suite.", verified: "2026-12-26" },
     ]
    },
    trainings: 
    [
     { title: "Jr Penetration Tester", provider: "TryHackMe", level: "متوسط", length: "18 وحدة · 98 lab · 95 ساعة", cost: "مشمول في اشتراكك", note: "دورة حياة الاختراق كاملة: recon، ويب، شبكات، وActive Directory.", link: "https://tryhackme.com/path/outline/jrpenetrationtester", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
     { title: "Practical Pentesting", provider: "Coursera", level: "Intermediate", length: "دورة كاملة", cost: "مشمول في اشتراكك", note: "اختراق عملي بأدوات حقيقية.", link: "https://www.coursera.org/learn/packt-practical-pentesting-j8zaz", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
     { title: "Ethical Hacking Fundamentals", provider: "Coursera", level: "Beginner", length: "9 ساعات", cost: "مشمول في اشتراكك", note: "أساسيات الاختراق الأخلاقي والمصطلحات.", link: "https://www.coursera.org/learn/ethical-hacking-basics", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    ]
   }
   ],
   trainings: 
   [
    { title: "Google Cybersecurity Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 7 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس الأمن: SIEM، لينكس، SQL، وتحليل التهديدات — أول وظيفة SOC.", link: "https://www.coursera.org/professional-certificates/google-cybersecurity", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "IBM Cybersecurity Analyst Professional Certificate", provider: "Coursera", level: "Beginner", length: "4 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تحليل تهديدات، استجابة، وتحقيقات جنائية.", link: "https://www.coursera.org/professional-certificates/ibm-cybersecurity-analyst", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "AWS 2: Becoming a Solutions Architect", provider: "Manara", level: "متقدم", length: "مسار كامل · 16 اختبار", cost: "مشمول في اشتراكك", note: "بيغطي تأمين الوصول وتأمين بيئة AWS جوه مسار SAA.", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Security Engineer", provider: "TryHackMe", level: "متوسط", length: "6 وحدات · 34 lab · 65 ساعة", cost: "مشمول في اشتراكك", note: "هندسة أمن الشبكات والأنظمة والتطبيقات.", link: "https://tryhackme.com/path/outline/security-engineer-training", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Defending AWS", provider: "TryHackMe", level: "مبتدئ", length: "5 وحدات · 23 lab · 15.5 ساعة", cost: "مشمول في اشتراكك", note: "تأمين خدمات AWS الشائعة وإصلاح الـmisconfigurations.", link: "https://tryhackme.com/path/outline/defendingaws", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, released: "2025-11", verified: "2026-12-26" },
    { title: "SOC Level 1", provider: "TryHackMe", level: "مبتدئ", length: "14 وحدة · 65 lab · 65.5 ساعة", cost: "مشمول في اشتراكك", note: "شغل SOC: SIEM، مراقبة، واستجابة.", link: "https://tryhackme.com/path/outline/soclevel1", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "data", name: "هندسة البيانات والتحليلات", en: "Data Engineering & Analytics", hue: "#58c8f0",
   tagline: "من المصدر للتقرير: pipelines، نمذجة بيانات، وجودة — على AWS وAzure وGCP.",
   demand: ["pipelines موثوقة ومجدولة", "نمذجة بيانات وwarehousing", "streaming وbatch", "جودة البيانات والاختبارات", "تكلفة التخزين والاستعلام"],
   ladder: {
    aws: [
    { name: "AWS Certified Data Engineer – Associate", code: "DEA-C01", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-data-engineer-associate/", note: "Glue وRedshift وKinesis: أنابيب بيانات على AWS.", verified: "2026-12-26" },
    ],
    azure: [
    { name: "Microsoft Certified: Fabric Data Engineer Associate", code: "DP-700", level: "Associate", cost: "على صفحة Microsoft", link: "https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/", note: "بديل DP-203 اللي اتقفل 31 مارس 2025: هندسة بيانات على Microsoft Fabric.", verified: "2026-12-26" },
    { name: "Microsoft Certified: Azure Database Administrator Associate", code: "DP-300", level: "Associate", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/", note: "إدارة قواعد البيانات على Azure.", verified: "2026-12-26" },
    ],
    gcp: [
    { name: "Google Associate Data Practitioner", level: "Associate", cost: "125 USD", link: "https://cloud.google.com/learn/certification/data-practitioner", note: "مدخل بيانات على GCP، وأرخص امتحان في المسار.", verified: "2026-12-26" },
    { name: "Google Professional Data Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/data-engineer", note: "BigQuery هو محور الامتحان.", verified: "2026-12-26" },
    { name: "Google Professional Cloud Database Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/cloud-database-engineer", note: "تصميم قواعد بيانات سحابية قابلة للتوسع.", verified: "2026-12-26" },
    ],
    oracle: [
    { name: "OCI Data Platform Foundations Associate", level: "Foundational", cost: "مجاني", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "مجانية بالكامل، وواحدة من ثلاث شهادات أساس مجانية من Oracle.", verified: "2026-12-26" },
    ],
    ibm: [
    { name: "IBM Data Engineering credentials", level: "متعدد", cost: "التفاصيل على صفحة IBM", link: "https://www.ibm.com/training/credentials", note: "badges وشهادات في data engineering.", verified: "2026-12-26" },
    ],
    alibaba: [
    { name: "Alibaba Cloud ACA – Big Data Engineer", level: "Associate", cost: "السعر على صفحة Alibaba", link: "https://www.alibabacloud.com/en/certification", note: "مدخل بيانات على Alibaba Cloud.", verified: "2026-12-23" },
    ]
   },
   trainings: 
   [
    { title: "IBM Data Engineering Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "SQL وPython وSpark وwarehousing وETL.", link: "https://www.coursera.org/professional-certificates/ibm-data-engineer", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Google Data Analytics Professional Certificate", provider: "Coursera", level: "Beginner", length: "6 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تحليل بيانات عملي: Sheets، SQL، R، وTableau.", link: "https://www.coursera.org/professional-certificates/google-data-analytics", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Data Engineering", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "نمذجة، warehousing، وETL بـPython وPySpark.", link: "https://support.manara.tech/knowledge/data-engineering", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Data Analytics using Python", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تحليل بيانات بـPython من الصفر.", link: "https://support.manara.tech/knowledge/data-analytics-using-python", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Databases", provider: "Manara", level: "متوسط", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "SQL وNoSQL ونمذجة قواعد البيانات.", link: "https://support.manara.tech/knowledge/databases", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Data Engineering Zoomcamp", provider: "DataTalksClub", level: "متوسط", length: "9 أسابيع", cost: "مجاني", note: "أقوى كورس مجاني عملي في هندسة البيانات.", link: "https://github.com/DataTalksClub/data-engineering-zoomcamp", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], verified: "2026-12-26" },
   ]
  },
  {
   id: "aiml", name: "AI و ML على الكلاود", en: "Cloud AI/ML", hue: "#c58bff",
   tagline: "تبني وتشغّل موديلات على الكلاود: بيانات، تدريب، ونشر بتكلفة معقولة.",
   demand: ["RAG والـembeddings", "تدريب وضبط الموديلات", "نشر الموديل ومراقبته", "اختيار GPU/TPU والتكلفة", "أمان البيانات والخصوصية"],
   ladder: {
    aws: [
    { name: "AWS Certified AI Practitioner", code: "AIF-C01", level: "Foundational", cost: "100 USD", link: "https://aws.amazon.com/certification/certified-ai-practitioner/", note: "أول شهادة AI من AWS: مفاهيم ومصطلحات.", verified: "2026-12-26" },
    { name: "AWS Certified Machine Learning Engineer – Associate", code: "MLA-C01", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/", note: "هندسة ML عمليًا: pipelines ونشر.", verified: "2026-12-26" },
    { name: "AWS Certified Generative AI Developer – Professional", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/", note: "بناء تطبيقات GenAI على AWS.", verified: "2026-12-26" },
    { name: "AWS Certified AI Business Strategist (beta)", code: "AIB-C01", level: "Business", cost: "50 USD في البيتا · 100 USD بعدها", link: "https://aws.amazon.com/certification/certified-ai-business-strategist/", note: "شهادة أعمال مش تقنية. badge Early Adopter لو خلصتها قبل 15 فبراير 2027.", released: "2026-09", verified: "2026-12-26" },
    ],
    azure: [
    { name: "Microsoft Certified: Azure AI Apps and Agents Developer Associate", code: "AI-103", level: "Associate", cost: "على صفحة Microsoft", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/", note: "بديل AI-102 اللي اتقفل 30 يونيو 2026: بناء AI apps وagents على Azure.", released: "2026-06", verified: "2026-12-26" },
    ],
    gcp: [
    { name: "Google Professional Machine Learning Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/machine-learning-engineer", note: "أقوى شهادة ML سحابية، وتغطي Gemini وVertex AI.", verified: "2026-12-26" },
    { name: "Google Professional Agentic Architect", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/agentic-architect", note: "تصميم أنظمة agents: امتحان + labs عملية.", released: "2026-11", verified: "2026-12-26" },
    ],
    ibm: [
    { name: "IBM watsonx / AI Engineering credentials", level: "متعدد", cost: "التفاصيل على صفحة IBM", link: "https://www.ibm.com/training/credentials", note: "IBM بتدي badges وشهادات في AI.", verified: "2026-12-26" },
    ]
   },
   trainings: 
   [
    { title: "Machine Learning Specialization", provider: "Coursera", level: "Beginner", length: "شهرين · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "أساس ML: انحدار، تصنيف، وتوصيات.", link: "https://www.coursera.org/specializations/machine-learning-introduction", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Deep Learning Specialization", provider: "Coursera", level: "Intermediate", length: "3 أشهر · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "شبكات عصبية، CNN، RNN، وتحسين الموديلات.", link: "https://www.coursera.org/specializations/deep-learning", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "AWS : AI Practitioner Certificate", provider: "Manara", level: "مبتدئ", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "تجهيز AIF-C01: خدمات AI/ML على AWS.", link: "https://support.manara.tech/knowledge/aws-ai-practitioner-certificate", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "AWS: Becoming a Machine Learning Engineer", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "SageMaker وGlue وRedshift وتجهيز MLA-C01.", link: "https://support.manara.tech/knowledge/aws-becoming-a-machine-learning-engineer", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Intro to Gen AI & Prompt Engineering", provider: "Manara", level: "مبتدئ", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "أساسيات LLMs والـprompting.", link: "https://support.manara.tech/knowledge/intro-to-gen-ai-prompt-engineering", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "Agentic AI Security", provider: "TryHackMe", level: "متوسط", length: "5 وحدات · 24 lab · 22.5 ساعة", cost: "مشمول في اشتراكك", note: "هجوم ودفاع على الـagents: OWASP ASI01–ASI10.", link: "https://tryhackme.com/path/outline/agentic-ai-security", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
   ]
  },
  {
   id: "architecture", name: "معمارية الحلول", en: "Solutions Architecture", hue: "#b8b8ff",
   tagline: "تحوّل المتطلبات لتصميم: تكلفة، موثوقية، أمان، وتوسّع. آخر مسار في الترتيب لأن بيفترض خبرة اللي قبله.",
   demand: ["تصميم multi-tier وmicroservices", "Well-Architected: 6 أعمدة", "تكلفة وتوسّع", "disaster recovery وRTO/RPO", "توثيق القرارات والـtradeoffs"],
   ladder: {
    aws: [
    { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "أشهر شهادة كلاود في السوق، وأول خطوة في المعمارية.", verified: "2026-12-26" },
    { name: "AWS Certified Solutions Architect – Professional", code: "SAP-C02", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-professional/", note: "تصميم على مستوى المؤسسة: multi-account وmigration.", verified: "2026-12-26" },
    ],
    azure: [
    { name: "Microsoft Certified: Azure Administrator Associate", code: "AZ-104", level: "Associate", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/", note: "لازم تدير Azure قبل ما تصممه.", verified: "2026-12-26" },
    { name: "Microsoft Certified: Azure Solutions Architect Expert", code: "AZ-305", level: "Expert", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/", note: "تصميم حلول Azure: هوية، بيانات، وبنية تحتية.", verified: "2026-12-26" },
    ],
    gcp: [
    { name: "Google Professional Cloud Architect", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/cloud-architect", note: "تصميم على GCP، وواحدة من أعلى الشهادات أجرًا.", verified: "2026-12-26" },
    ],
    oracle: [
    { name: "OCI Architect Associate", level: "Associate", cost: "245 USD", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "التدريب مجاني، الامتحان 245 دولار.", verified: "2026-12-26" },
    { name: "OCI Architect Professional", level: "Professional", cost: "245 USD", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "أعلى مستوى معماري على OCI.", verified: "2026-12-26" },
    ]
   },
   lanes: [
   {
    id: "finops", name: "التكلفة والحكم", en: "FinOps & Cloud Governance",
    tagline: "تقرأ الفاتورة، تظبط التاجز والحدود، وتبني حكم على الكلاود بدل مفاجآت آخر الشهر.",
    ladder: {
     vendor: [
     { name: "AWS Certified Cloud Practitioner", code: "CLF-C02", level: "Foundational", cost: "100 USD", link: "https://aws.amazon.com/certification/certified-cloud-practitioner/", note: "أساس تسعير AWS اللي أي شغل تكلفة بيبدأ منه.", verified: "2026-12-26" },
     { name: "FinOps Certified Practitioner (FOCP)", code: "FOCP", level: "Associate", cost: "على صفحة FinOps Foundation", link: "https://www.finops.org/training-certification/recommended/practitioner/", note: "الشهادة الرسمية في FinOps: تخصيص تكلفة، توقّع، وتحسين.", verified: "2026-12-26" },
     ]
    },
    trainings: 
    [
     { title: "Cloud FinOps", provider: "Coursera", level: "Intermediate", length: "4 ساعات", cost: "مشمول في اشتراكك", note: "مفاهيم FinOps: تخصيص، توقّع، وتحسين التكلفة.", link: "https://www.coursera.org/learn/cloud-finops", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
     { title: "AWS Skill Builder — Cloud Financial Management", provider: "AWS Skill Builder", level: "مبتدئ", length: "دورات قصيرة", cost: "مجاني · 29$/شهر", note: "أدوات AWS للتكلفة: Cost Explorer، Budgets، وتقارير.", link: "https://skillbuilder.aws/", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], verified: "2026-12-26" },
    ]
   }
   ],
   trainings: 
   [
    { title: "AWS Cloud Solutions Architect Professional Certificate", provider: "Coursera", level: "Intermediate", length: "شهرين · 10 س/أسبوع", cost: "مشمول في اشتراكك", note: "تصميم على AWS: حسابات، شبكات، وتكلفة.", link: "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "AWS 2: Becoming a Solutions Architect", provider: "Manara", level: "متقدم", length: "مسار كامل · 2 mock exams", cost: "مشمول في اشتراكك", note: "SAA-C03: خدمات أساسية، serverless، وتأمين.", link: "https://support.manara.tech/knowledge/aws-2-becoming-a-solutions-architect", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "AWS 3: Solutions Architect Professional", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "SAP-C02: multi-account، resilience، وتكلفة.", link: "https://support.manara.tech/knowledge/aws-3-solutions-architect-professional", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
    { title: "System Design and Architecture", provider: "Manara", level: "متقدم", length: "مسار كامل", cost: "مشمول في اشتراكك", note: "system design للانترفيوهات: scaling وmicroservices.", link: "https://support.manara.tech/knowledge/system-design-and-architecture", providers: ["aws","azure","gcp","oracle","ibm","alibaba","vendor"], included: true, verified: "2026-12-26" },
   ]
  }
 ],
 vouchers: [
 { id: "aws-exam-pass", name: "AWS Exam Pass Benefit", provider: "aws", saves: "خصم 50% على أي امتحان AWS بعد أول شهادة", eligible: "أي حد نجح في امتحان AWS واحد أو جدّد شهادة", deadline: null, status: "open", link: "https://aws.amazon.com/certification/benefits/", verified: "2026-12-26", note: "بيوصل تلقائيًا في حسابك بعد النجاح، صلاحيته 3 سنين." },
 { id: "aws-student", name: "AWS Student Rewards", provider: "aws", saves: "فاوتشر 100$ + 20$ كريدت + badges", eligible: "طالب 18 سنة أو أكبر، مسجل في جامعة أو معهد، الحالة الدراسية متحققة", deadline: null, status: "open", link: "https://builder.aws.com/student-rewards", verified: "2026-12-26", note: "7 badges = 10$ كريدت، 14 = 20$، 21 = فاوتشر 100$ للامتحان التأسيسي." },
 { id: "aws-etc", name: "AWS Emerging Talent Community", provider: "aws", saves: "فاوتشر امتحان مجاني لأعضاء ETC", eligible: "أعضاء ETC المسجلين قبل 9 ديسمبر 2026", deadline: "2026-12-31T12:00:00Z", status: "closing", link: "https://builder.aws.com/content/3KxsYBu5j0UNRrIFYX9ljwVc28S/aws-emerging-talent-community-is-retiring-on-9-december-2026-what-learners-need-to-know", verified: "2026-12-26", note: "البرنامج اتقفل 9 ديسمبر 2026. طلب الفاوتشر المجاني لازم يوصل قبل 12:00 UTC يوم 31 ديسمبر، وPearson بترد لحد 15 يناير 2027. المصدر مقال AWS Builder Center وإحنا معلمين إن الصفحة الرسمية للطلب مش متاحة." },
 { id: "manara-seat", name: "Manara exam seat (AWS1/AWS2)", provider: "vendor", saves: "سيت امتحان AWS مدفوع بالكامل", eligible: "شروط Manara: 4 محاكيات، 80% في اتنين، كورس 11، كويز Reward & Exam 100%، خلال 6 أسابيع", deadline: null, status: "open", link: "https://support.manara.tech/knowledge/referral-program-eligibility-requirements-for-the-exam-seat", verified: "2026-12-26", note: "AWS2 بيحتاج شروط أعلى، والشروط على صفحة Manara." },
 { id: "oracle-free", name: "Oracle OCI Foundations مجانًا", provider: "oracle", saves: "امتحان الأساس مجاني بالكامل + التدريب", eligible: "أي حد يعمل حساب Oracle University", deadline: null, status: "open", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", verified: "2026-12-26", note: "ثلاث شهادات أساس مجانية، وباقي الشهادات 245 دولار والتدريب مجاني." },
 { id: "ms-learn", name: "Microsoft Learn (تدريب مجاني)", provider: "azure", saves: "تدريب كامل مجاني لكل مسارات Azure", eligible: "أي حد بحساب Microsoft", deadline: null, status: "open", link: "https://learn.microsoft.com/en-us/training/", verified: "2026-12-23", note: "التدريب مجاني، الامتحان مدفوع (165$ للـAssociate/Expert، 99$ للـFundamentals)." },
 { id: "gcp-skills", name: "Google Cloud Skills Boost", provider: "gcp", saves: "مختبرات ومسارات رسمية + كريدت تجريبي", eligible: "أي حد بحساب Google", deadline: null, status: "open", link: "https://www.cloudskillsboost.google/", verified: "2026-12-23", note: "فيه مسارات مجانية ومختبرات مدفوعة، والاشتراك الشهري بيدي كل حاجة." },
 { id: "coursera-plus", name: "Coursera (متاح لك بالكامل)", provider: "vendor", saves: "كل كتالوج Coursera داخل اشتراكك", eligible: "حسابك الحالي على Coursera", deadline: null, status: "open", link: "https://www.coursera.org/courseraplus", verified: "2026-12-26", note: "الاشتراك بيغطي الكتالوج، فالتكلفة مش عامل في أي دورة Coursera مرشحة في المسارات." }
 ]
};
