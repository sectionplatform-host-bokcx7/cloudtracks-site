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
 id: "security", name: "أمن الكلاود", en: "Cloud Security", hue: "#4fe0c8",
 tagline: "تحمي حسابات الكلاود: صلاحيات، تشفير، وكشف تهديدات قبل ما تحصل.",
 demand: ["IAM وصلاحيات أقل ما يمكن (least privilege)", "شبكات وVPC وحدود الثقة", "تشفير وKMS وإدارة الأسرار", "مراقبة وكشف تهديدات", "امتثال: CIS، ISO 27001، PCI DSS"],
 ladder: {
 aws: [
 { name: "AWS Certified Security – Specialty", code: "SCS-C02", level: "Specialty", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-security-specialty/", note: "الشهادة الأساسية في المسار: هوية، تشفير، مراقبة، استجابة." },
 { name: "AWS Certified Cloud Practitioner", code: "CLF-C02", level: "Foundational", cost: "100 USD", link: "https://aws.amazon.com/certification/certified-cloud-practitioner/", note: "ابدأ بيها لو لسه جديد على السحابة." },
 { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "الأمن مبني على فهم المعمارية مش حفظ خدمات." }
 ],
 azure: [
 { name: "Microsoft Certified: Cloud and AI Security Engineer Associate", code: "SC-500", level: "Associate", cost: "على صفحة Microsoft", link: "https://learn.microsoft.com/en-us/credentials/certifications/cloud-and-ai-security-engineer-associate/", note: "بديل AZ-500 اللي اتقفل 31 أغسطس 2026: أمن Azure والهجين وبيئات الـAI.", released: "2026-07", verified: "2026-12-26" },
 { name: "Microsoft Certified: Azure Fundamentals", code: "AZ-900", level: "Fundamentals", cost: "99 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/", note: "نقطة البداية، وأرخص امتحان في المسار." },
 { name: "Microsoft Certified: Cybersecurity Architect Expert", code: "SC-100", level: "Expert", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/cybersecurity-architect-expert/", note: "تصميم استراتيجية أمن على مستوى المؤسسة." }
 ],
 gcp: [
 { name: "Google Professional Cloud Security Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/cloud-security-engineer", note: "مكافئ SCS-C02 على GCP." },
 { name: "Google Professional Security Operations Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/security-operations-engineer", note: "SOC على GCP: كشف واستجابة ومراقبة.", released: "2025-09", verified: "2026-12-26" },
 { name: "Google Cloud Digital Leader", level: "Foundational", cost: "99 USD", link: "https://cloud.google.com/learn/certification/cloud-digital-leader", note: "مدخل غير تقني لأساسيات السحابة." }
 ],
 oracle: [
 { name: "OCI Foundations Associate", level: "Foundational", cost: "مجاني", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "أوراكل بتدي شهادات الأساس مجانًا بالكامل: تدريب + امتحان." },
 { name: "OCI Security Professional", level: "Professional", cost: "245 USD", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "التدريب مجاني، الامتحان 245 دولار." }
 ]
 },
 trainings: [
 { title: "Security Engineer (مسار كامل)", provider: "TryHackMe", cost: "Premium 16.99$/شهر", link: "https://tryhackme.com/paths", note: "غرف عملية على أدوات أمن حقيقية.", released: "2025-06" },
 { title: "Defending AWS", provider: "TryHackMe", cost: "Premium", link: "https://tryhackme.com/paths", note: "اكتشاف واستجابة داخل بيئة سحابية.", released: "2025-11" },
 { title: "AWS Security Fundamentals + labs", provider: "AWS Skill Builder", cost: "مجاني · 29$/شهر", link: "https://skillbuilder.aws/", note: "المحتوى الرسمي من AWS وفيه Free tier." },
 { title: "مسارات الشبكات والأمن", provider: "Mahara Tech (ITI)", cost: "مجاني", link: "https://maharatech.gov.eg/course/index.php", note: "منحة ITI المصرية بشهادات حضور مجانية." }
 ]
 },
 {
 id: "devsecops", name: "DevSecOps", en: "DevSecOps", hue: "#ff9f6e",
 tagline: "تدخّل الأمن جوّه خط الإنتاج: كود، صور، أسرار، وبنية تحتية.",
 demand: ["CI/CD pipelines", "فحص الكود والتبعيات (SAST/SCA)", "إدارة الأسرار", "IaC آمن وسياسات", "مراقبة بعد النشر"],
 ladder: {
 aws: [
 { name: "AWS Certified DevOps Engineer – Professional", code: "DOP-C02", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "أقرب شهادة AWS للـDevSecOps: أتمتة وأمان ومراقبة." },
 { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "الأساس اللي كل مسار AWS بيبني عليه." }
 ],
 azure: [
 { name: "Microsoft Certified: DevOps Engineer Expert", code: "AZ-400", level: "Expert", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/", note: "مكافئ DOP-C02: pipelines، إصدارات، أمان السلسلة. هيتقفل 1 فبراير 2027." },
 { name: "Microsoft Certified: Azure Administrator Associate", code: "AZ-104", level: "Associate", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/", note: "لازم تفهم إدارة الاشتراكات قبل الأتمتة." }
 ],
 gcp: [
 { name: "Google Professional Cloud DevOps Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification", note: "SRE وCI/CD على GCP." }
 ],
 vendor: [
 { name: "Certified Kubernetes Administrator (CKA)", provider: "CNCF / Linux Foundation", level: "Hands-on", cost: "445 USD", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "امتحان عملي بالكامل، قوي جدًا في السوق." },
 { name: "HashiCorp Terraform Associate", provider: "HashiCorp", level: "Associate", cost: "السعر على الصفحة الرسمية", link: "https://developer.hashicorp.com/certifications/infrastructure-automation", note: "Terraform بقى لغة البنية التحتية." }
 ]
 },
 trainings: [
 { title: "DevSecOps (مسار)", provider: "TryHackMe", cost: "Premium 16.99$/شهر", link: "https://tryhackme.com/paths", note: "أمن داخل pipeline فعلي." },
 { title: "DevOps وKubernetes وTerraform", provider: "KodeKloud", cost: "من 15$/شهر", link: "https://kodekloud.com/", note: "مختبرات تفاعلية، أحسن من فيديوهات بس." },
 { title: "AWS Skill Builder — DevOps labs", provider: "AWS Skill Builder", cost: "مجاني · 29$/شهر", link: "https://skillbuilder.aws/", note: "Labs رسمية على AWS." }
 ]
 },
 {
 id: "architecture", name: "معمارية الحلول", en: "Solutions Architecture", hue: "#8ea2ff",
 tagline: "تصمّم أنظمة تشيل حمل حقيقي وبتتكلف أقل، وتقدر تشرح كل قرار.",
 demand: ["تصميم High availability وmulti-region", "اختيار الخدمة الصح لكل حالة", "التكلفة والأداء (trade-offs)", "أمن ومعمارية جاهزة للتوسع", "توثيق وشرح القرارات"],
 ladder: {
 aws: [
 { name: "AWS Certified Solutions Architect – Professional", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-professional/", note: "أعلى مستوى معمارية في AWS." },
 { name: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/", note: "أشهر شهادة سحابة في السوق المصري والخليجي." }
 ],
 azure: [
 { name: "Microsoft Certified: Azure Solutions Architect Expert", code: "AZ-305", level: "Expert", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/", note: "مكافئ SAP-C02 على Azure." },
 { name: "Microsoft Certified: Azure Administrator Associate", code: "AZ-104", level: "Associate", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/", note: "شرط عملي قبل AZ-305." }
 ],
 gcp: [
 { name: "Google Professional Cloud Architect", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/cloud-architect", note: "من أعلى الشهادات سعرًا في السوق عالميًا." }
 ],
 oracle: [
 { name: "OCI Architect Associate", level: "Associate", cost: "245 USD", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", note: "التدريب مجاني على Oracle University." }
 ]
 },
 trainings: [
 { title: "AWS Solutions Architect (مسار)", provider: "KodeKloud / Coursera", cost: "من 15$/شهر · Coursera Plus 199$/سنة", link: "https://kodekloud.com/", note: "شرح + labs قبل الامتحان." },
 { title: "Well-Architected Labs", provider: "AWS Skill Builder", cost: "مجاني", link: "https://skillbuilder.aws/", note: "تمارين على أعمدة Well-Architected." }
 ]
 },
 {
 id: "aiml", name: "AI و ML على الكلاود", en: "Cloud AI/ML", hue: "#c58bff",
 tagline: "تبني وتشغّل موديلات على الكلاود: بيانات، تدريب، ونشر بتكلفة معقولة.",
 demand: ["RAG والـembeddings", "تدريب وضبط الموديلات", "نشر الموديل ومراقبته", "اختيار GPU/TPU والتكلفة", "أمان البيانات والخصوصية"],
 ladder: {
 aws: [
 { name: "AWS Certified AI Practitioner", code: "AIF-C01", level: "Foundational", cost: "100 USD", link: "https://aws.amazon.com/certification/certified-ai-practitioner/", note: "أول شهادة AI من AWS، مناسبة كبداية." },
 { name: "AWS Certified Machine Learning Engineer – Associate", code: "MLA-C01", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/", note: "هندسة ML عمليًا: pipelines ونشر." },
 { name: "AWS Certified Generative AI Developer – Professional", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/", note: "أحدث شهادة GenAI من AWS." },
 { name: "AWS Certified AI Business Strategist (beta)", code: "AIB-C01", level: "Business", cost: "50 USD في البيتا · 100 USD بعدها", link: "https://aws.amazon.com/certification/certified-ai-business-strategist/", note: "شهادة أعمال مش تقنية (مش بتسأل عن خدمات AWS). badge Early Adopter لو خلصتها قبل 15 فبراير 2027.", released: "2026-09", verified: "2026-12-26" },
 ],
 azure: [
 { name: "Microsoft Certified: Azure AI Apps and Agents Developer Associate", code: "AI-103", level: "Associate", cost: "على صفحة Microsoft", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/", note: "بديل AI-102 اللي اتقفل 30 يونيو 2026: بناء AI apps وagents على Azure.", released: "2026-06", verified: "2026-12-26" },
 { name: "Microsoft Certified: Azure Fundamentals", code: "AZ-900", level: "Fundamentals", cost: "99 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/", note: "ابدأ من هنا لو Azure جديد عليك." }
 ],
 gcp: [
 { name: "Google Professional Machine Learning Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/machine-learning-engineer", note: "أقوى شهادة ML سحابية، وتغطي Gemini وVertex AI." },
 { name: "Google Professional Agentic Architect", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/agentic-architect", note: "تصميم أنظمة agents: امتحان + labs عملية، واتعلنت نوفمبر 2026.", released: "2026-11", verified: "2026-12-26" },
 ],
 ibm: [
 { name: "IBM watsonx / AI Engineering credentials", level: "متعدد", cost: "التفاصيل على صفحة IBM", link: "https://www.ibm.com/training/credentials", note: "IBM بتدي badges وشهادات في watsonx، مفيدة لو الشركة بتستخدم IBM." }
 ]
 },
 trainings: [
 { title: "Google Cloud Skills Boost — Generative AI", provider: "Google Cloud Skills Boost", cost: "الاشتراك على صفحة Google", link: "https://www.cloudskillsboost.google/", note: "مختبرات Gemini وVertex AI رسمية.", released: "2026-09" },
 { title: "AWS Skill Builder — AI/ML", provider: "AWS Skill Builder", cost: "مجاني · 29$/شهر", link: "https://skillbuilder.aws/", note: "مسارات Bedrock وSageMaker." },
 { title: "Machine Learning Specialization", provider: "Coursera", cost: "Coursera Plus 199$/سنة", link: "https://www.coursera.org/courseraplus", note: "أساس نظري قوي قبل الشهادات." }
 ]
 },
 {
 id: "pentest", name: "اختبار اختراق الكلاود", en: "Cloud Pentesting", hue: "#ff7d9c",
 tagline: "تهاجم بيئة سحابية بإذن: تثغرات الصلاحيات والشبكة والتخزين.",
 demand: ["هجوم على IAM وصلاحيات زايدة", "تثغرات metadata وSSRF", "تصعيد صلاحيات في الكلاود", "تقييم تخزين وKMS", "كتابة تقرير وتوصيات"],
 ladder: {
 aws: [
 { name: "AWS Certified Security – Specialty", code: "SCS-C02", level: "Specialty", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-security-specialty/", note: "تفهم الدفاع قبل ما تهاجم." },
 { name: "AWS Certified Penetration Testing (متوقف عن الاستلام)", level: "Specialty", cost: "—", link: "https://aws.amazon.com/certification/", note: "AWS وقفت استلام امتحان اختبار الاختراق، فالسوق بيعتمد على OSCP وCPTS." }
 ],
 vendor: [
 { name: "OSCP (PEN-200)", provider: "OffSec", level: "Hands-on", cost: "من 1,699 USD", link: "https://www.offsec.com/courses/pen-200/", note: "أشهر شهادة اختراق عملية، مش سحابية بس." },
 { name: "Web Security Academy", provider: "PortSwigger", level: "مجاني", cost: "مجاني", link: "https://portswigger.net/web-security", note: "أحسن محتوى مجاني لثغرات الويب اللي بتوصل للسحابة." }
 ]
 },
 trainings: [
 { title: "مسارات Offensive Security", provider: "TryHackMe", cost: "Premium 16.99$/شهر", link: "https://tryhackme.com/paths", note: "غرف هجوم عملية، وبعضها سحابي." },
 { title: "Cloud Pentesting labs", provider: "Hack The Box / PortSwigger", cost: "مجاني · اشتراك اختياري", link: "https://portswigger.net/web-security", note: "ابدأ بالمجاني وكمّل بلابات مدفوعة." }
 ]
 },
 {
 id: "data", name: "بيانات الكلاود", en: "Cloud Data", hue: "#7fd4ff",
 tagline: "تخزين ومعالجة بيانات بحجم كبير: مستودعات، streaming، وتكلفة.",
 demand: ["مستودعات بيانات (warehouse)", "ETL/ELT وpipelines", "Streaming وKafka/Kinesis", "تحسين استعلامات وتكلفة", "جودة البيانات والحكم عليها"],
 ladder: {
 aws: [
 { name: "AWS Certified Data Engineer – Associate", code: "DEA-C01", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-data-engineer-associate/", note: "الشهادة الأساسية لبيانات AWS." },
 { name: "AWS Certified Machine Learning Engineer – Associate", code: "MLA-C01", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/", note: "تكمّل مسار البيانات لو رايح AI." }
 ],
 azure: [
 { name: "Microsoft Certified: Fabric Data Engineer Associate", code: "DP-700", level: "Associate", cost: "على صفحة Microsoft", link: "https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/", note: "بديل DP-203 اللي اتقفل 31 مارس 2025: هندسة بيانات على Microsoft Fabric.", verified: "2026-12-26" },
 { name: "Microsoft Certified: Azure Database Administrator Associate", code: "DP-300", level: "Associate", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/", note: "لو شغلك قواعد بيانات أكتر من pipelines." }
 ],
 gcp: [
 { name: "Google Professional Data Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/data-engineer", note: "BigQuery وDataflow، من أقوى شهادات البيانات." },
 { name: "Google Associate Data Practitioner", level: "Associate", cost: "125 USD", link: "https://cloud.google.com/learn/certification/data-practitioner", note: "مدخل بيانات على GCP، وأرخص امتحان في المسار.", verified: "2026-12-26" },
 ],
 alibaba: [
 { name: "Alibaba Cloud ACA – Big Data Engineer", level: "Associate", cost: "السعر على صفحة Alibaba", link: "https://www.alibabacloud.com/en/certification", note: "نسخة 2026 صدرت في مايو 2026، مفيدة لو السوق آسيوي." }
 ]
 },
 trainings: [
 { title: "Data Engineering على AWS", provider: "KodeKloud / Coursera", cost: "من 15$/شهر · Coursera Plus 199$/سنة", link: "https://kodekloud.com/", note: "labs على Glue وRedshift." },
 { title: "BigQuery وDataflow labs", provider: "Google Cloud Skills Boost", cost: "الاشتراك على صفحة Google", link: "https://www.cloudskillsboost.google/", note: "مختبرات رسمية من Google." }
 ]
 },
 {
 id: "devops", name: "Cloud DevOps", en: "Cloud DevOps", hue: "#6fe3a0",
 tagline: "تنشر بسرعة وبأمان: أتمتة، مراقبة، وبنية تحتية ككود.",
 demand: ["IaC (Terraform/CDK)", "CI/CD وأتمتة الإصدارات", "Kubernetes وإدارة الحاويات", "مراقبة وSLO", "إدارة الحوادث"],
 ladder: {
 aws: [
 { name: "AWS Certified DevOps Engineer – Professional", code: "DOP-C02", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "أعلى شهادة DevOps في AWS." },
 { name: "AWS Certified CloudOps Engineer – Associate", code: "SOA-C03", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-cloudops-engineer-associate/", note: "ده الاسم الجديد لـSysOps Administrator من 30 سبتمبر 2025، ونفس المسار.", released: "2025-09", verified: "2026-12-26" },
 ],
 azure: [
 { name: "Microsoft Certified: DevOps Engineer Expert", code: "AZ-400", level: "Expert", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/", note: "Azure DevOps وGitHub Actions. هيتقفل 1 فبراير 2027." },
 { name: "Microsoft Certified: Azure Administrator Associate", code: "AZ-104", level: "Associate", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/", note: "الأساس الإداري." }
 ],
 gcp: [
 { name: "Google Professional Cloud DevOps Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification", note: "SRE وCI/CD على GCP." }
 ],
 vendor: [
 { name: "Certified Kubernetes Administrator (CKA)", provider: "CNCF", level: "Hands-on", cost: "445 USD", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "الامتحان العملي الأشهر للكونتينرات." }
 ]
 },
 trainings: [
 { title: "DevOps وKubernetes", provider: "KodeKloud", cost: "من 15$/شهر", link: "https://kodekloud.com/", note: "مختبرات تفاعلية على Kubernetes وTerraform." },
 { title: "AWS Skill Builder — DevOps", provider: "AWS Skill Builder", cost: "مجاني · 29$/شهر", link: "https://skillbuilder.aws/", note: "Labs رسمية." }
 ]
 },
 {
 id: "dataeng", name: "هندسة البيانات", en: "Data Engineering", hue: "#58c8f0",
 tagline: "تبني الأنابيب اللي بتنقل البيانات من المصدر للموديل والتقرير.",
 demand: ["pipelines موثوقة ومجدولة", "نمذجة بيانات (dimensional)", "streaming وbatch", "جودة البيانات والاختبارات", "تكلفة التخزين والحوسبة"],
 ladder: {
 aws: [
 { name: "AWS Certified Data Engineer – Associate", code: "DEA-C01", level: "Associate", cost: "150 USD", link: "https://aws.amazon.com/certification/certified-data-engineer-associate/", note: "Glue وAthena وRedshift." }
 ],
 azure: [
 { name: "Microsoft Certified: Fabric Data Engineer Associate", code: "DP-700", level: "Associate", cost: "على صفحة Microsoft", link: "https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/", note: "بديل DP-203 اللي اتقفل 31 مارس 2025: هندسة بيانات على Microsoft Fabric.", verified: "2026-12-26" },
 ],
 gcp: [
 { name: "Google Professional Data Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification/data-engineer", note: "BigQuery هو محور الامتحان." },
 { name: "Google Associate Data Practitioner", level: "Associate", cost: "125 USD", link: "https://cloud.google.com/learn/certification/data-practitioner", note: "مدخل بيانات على GCP، وأرخص امتحان في المسار.", verified: "2026-12-26" },
 ],
 ibm: [
 { name: "IBM Data Engineering credentials", level: "متعدد", cost: "التفاصيل على صفحة IBM", link: "https://www.ibm.com/training/credentials", note: "badges وشهادات في data engineering." }
 ]
 },
 trainings: [
 { title: "Data Engineering Zoomcamp", provider: "DataTalksClub", cost: "مجاني", link: "https://github.com/DataTalksClub/data-engineering-zoomcamp", note: "أقوى كورس مجاني عملي في المجال." },
 { title: "BigQuery labs", provider: "Google Cloud Skills Boost", cost: "الاشتراك على صفحة Google", link: "https://www.cloudskillsboost.google/", note: "مختبرات رسمية." }
 ]
 },
 {
 id: "platform", name: "هندسة المنصات", en: "Platform Engineering", hue: "#b8b8ff",
 tagline: "تبني منصة داخلية تخلي الفرق تنشر لوحدها من غير ما تعطّل بعض.",
 demand: ["منصة داخلية (IDP) وقوالب", "Kubernetes وGitOps", "IaC وسياسات (OPA)", "SLO ومراقبة", "تجربة المطوّر (developer experience)"],
 ladder: {
 aws: [
 { name: "AWS Certified Solutions Architect – Professional", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-solutions-architect-professional/", note: "تصميم المنصة لازم يفهم المعمارية كلها." },
 { name: "AWS Certified DevOps Engineer – Professional", code: "DOP-C02", level: "Professional", cost: "300 USD", link: "https://aws.amazon.com/certification/certified-devops-engineer-professional/", note: "الأتمتة هي قلب المنصة." }
 ],
 azure: [
 { name: "Microsoft Certified: DevOps Engineer Expert", code: "AZ-400", level: "Expert", cost: "165 USD", link: "https://learn.microsoft.com/en-us/credentials/certifications/", note: "يشمل GitHub Advanced Security وGitOps. هيتقفل 1 فبراير 2027." }
 ],
 gcp: [
 { name: "Google Professional Cloud DevOps Engineer", level: "Professional", cost: "200 USD", link: "https://cloud.google.com/learn/certification", note: "SRE هو الأساس النظري للمنصات." }
 ],
 vendor: [
 { name: "CKA + CKAD", provider: "CNCF", level: "Hands-on", cost: "445 USD لكل امتحان", link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "المنصات الحديثة كلها حول Kubernetes." }
 ]
 },
 trainings: [
 { title: "Kubernetes وGitOps", provider: "KodeKloud", cost: "من 15$/شهر", link: "https://kodekloud.com/", note: "ArgoCD وHelm labs." },
 { title: "Platform Engineering مسار", provider: "Coursera / TryHackMe", cost: "Coursera Plus 199$/سنة", link: "https://www.coursera.org/courseraplus", note: "محتوى متجدد بسرعة." }
 ]
 }
 ],
 vouchers: [
 { id: "aws-exam-pass", name: "AWS Exam Pass Benefit", provider: "aws", saves: "خصم 50% على أي امتحان AWS بعد أول شهادة", eligible: "أي حد نجح في امتحان AWS واحد أو جدّد شهادة", deadline: null, status: "open", link: "https://aws.amazon.com/certification/benefits/", verified: "2026-12-23", note: "بيوصل تلقائيًا في حسابك بعد النجاح، صلاحيته 3 سنين." },
 { id: "aws-student", name: "AWS Student Rewards", provider: "aws", saves: "فاوتشر 100$ + 20$ كريدت + badges", eligible: "طالب 18 سنة أو أكبر، مسجل في جامعة أو معهد، الحالة الدراسية متحققة", deadline: null, status: "open", link: "https://builder.aws.com/student-rewards", verified: "2026-12-23", note: "7 badges = 10$ كريدت، 14 = 20$، 21 = فاوتشر 100$ للامتحان التأسيسي." },
 { id: "aws-etc", name: "AWS Emerging Talent Community", provider: "aws", saves: "فاوتشر امتحان مجاني لأعضاء ETC", eligible: "أعضاء ETC المسجلين قبل 9 ديسمبر 2026", deadline: "2026-12-31T12:00:00Z", status: "closing", link: "https://builder.aws.com/content/3KxsYBu5j0UNRrIFYX9ljwVc28S/aws-emerging-talent-community-is-retiring-on-9-december-2026-what-learners-need-to-know", verified: "2026-12-23", note: "البرنامج اتقفل 9 ديسمبر 2026. طلب الفاوتشر المجاني لازم يوصل قبل 12:00 UTC يوم 31 ديسمبر، وPearson بترد لحد 15 يناير 2027. المصدر مقال AWS Builder Center وإحنا معلمين إن الصفحة الرسمية للطلب مش متاحة." },
 { id: "manara-seat", name: "Manara exam seat (AWS1/AWS2)", provider: "vendor", saves: "سيت امتحان AWS مدفوع بالكامل", eligible: "شروط Manara: 4 محاكيات، 80% في اتنين، كورس 11، كويز Reward & Exam 100%، خلال 6 أسابيع", deadline: null, status: "open", link: "https://support.manara.tech/knowledge/referral-program-eligibility-requirements-for-the-exam-seat", verified: "2026-12-23", note: "AWS2 بيحتاج شروط أعلى، والشروط على صفحة Manara." },
 { id: "oracle-free", name: "Oracle OCI Foundations مجانًا", provider: "oracle", saves: "امتحان الأساس مجاني بالكامل + التدريب", eligible: "أي حد يعمل حساب Oracle University", deadline: null, status: "open", link: "https://blogs.oracle.com/oracleuniversity/what-does-it-cost-to-get-oracle-certified", verified: "2026-12-23", note: "ثلاث شهادات أساس مجانية، وباقي الشهادات 245 دولار والتدريب مجاني." },
 { id: "ms-learn", name: "Microsoft Learn (تدريب مجاني)", provider: "azure", saves: "تدريب كامل مجاني لكل مسارات Azure", eligible: "أي حد بحساب Microsoft", deadline: null, status: "open", link: "https://learn.microsoft.com/en-us/training/", verified: "2026-12-23", note: "التدريب مجاني، الامتحان مدفوع (165$ للـAssociate/Expert، 99$ للـFundamentals)." },
 { id: "gcp-skills", name: "Google Cloud Skills Boost", provider: "gcp", saves: "مختبرات ومسارات رسمية + كريدت تجريبي", eligible: "أي حد بحساب Google", deadline: null, status: "open", link: "https://www.cloudskillsboost.google/", verified: "2026-12-23", note: "فيه مسارات مجانية ومختبرات مدفوعة، والاشتراك الشهري بيدي كل حاجة." },
 { id: "coursera-plus", name: "Coursera Plus", provider: "vendor", saves: "كل الكتالوج بسعر واحد (199$ بدل 399$)", eligible: "أي حد، والعرض بيظهر وقت التسجيل", deadline: null, status: "open", link: "https://www.coursera.org/courseraplus", verified: "2026-12-23", note: "في كمان Financial Aid مجاني لكل كورس على حدة." }
 ]
};

