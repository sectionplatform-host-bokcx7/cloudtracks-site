/* Cloud Tracks — jobs module.
   كل وظيفة هنا اتفتحت صفحتها واتأكدنا إنها لسه مفتوحة بتاريخ 2026-12-28.
   refresh: بدّل الملف ده بس وارفع — الرندر هيعيد النشر لوحده.
   group: "remote" = ريموت تقدر تشتغل منها من مصر · "egypt" = مصر (مكتب أو ريموت مصري) */
window.JOBS = {
  verified: "2026-12-31",
  verifiedLabel: "٣١ ديسمبر ٢٠٢٦",
  note: "كل رابط هنا اتفتح النهاردة واتأكدنا إن التقديم عليه لسه شغال. أي وظيفة تقفل أو تشيل زرار التقديم بتتشال من الليستة.",
  items: [
    /* ---------- مصر ---------- */
    {
      id: "robusta-devops",
      group: "egypt",
      title: "DevOps Engineer (Mid-level / Senior) - RTG",
      company: "Robusta Technology Group",
      place: "ريموت — القاهرة",
      mode: "remote",
      level: "Mid / Senior",
      elig: "خبرة 2–4 سنين للـMid أو 4+ للـSenior، وبكالوريوس علوم حاسب أو هندسة (أو خبرة معادلة)",
      posted: "2026-12-24",
      source: "Workable",
      link: "https://jobs.workable.com/view/qEQUh3vvPsWvvKBdwf8Lqy/remote-devops-engineer-(mid-level-%2F-senior)---rtg-in-cairo-at-robusta-technology-group",
      note: "بنية تحتية وCI/CD لبيئات كلاود، وتأمينها وتكلفتها."
    },
    {
      id: "sumerge-platform-engineer",
      group: "egypt",
      title: "Platform Engineer",
      company: "Sumerge",
      place: "القاهرة، هجين",
      mode: "hybrid",
      level: "Junior · ~سنتين خبرة",
      source: "Workable",
      link: "https://jobs.workable.com/view/bpJU2vJ6qzy962bKZwZ4i3/hybrid-platform-engineer-in-cairo-at-sumerge",
      elig: "بكالوريوس أو دبلوم في علوم الحاسب أو هندسة أو مجال قريب · خبرة حوالي سنتين في Platform Engineering أو DevOps أو Infrastructure أو SysAdmin",
      note: "أتمتة وCI/CD على Kubernetes وOpenShift، مراقبة بـPrometheus وGrafana وELK، وIaC. الإعلان منشور من حوالي ٣ شهور ولسه مفتوح للتقديم."
    },
    {
      id: "madar-m365-junior",
      group: "egypt",
      title: "Junior Microsoft 365 Engineer",
      company: "Madar",
      place: "القاهرة — ريموت",
      mode: "remote",
      level: "Junior · 1–2 سنوات",
      source: "Workable",
      link: "https://jobs.workable.com/view/9sQ1kP2TWMHfDDhvnWuAD2/remote-junior-microsoft-365-engineer-in-cairo-at-madar",
      elig: "خبرة 1–2 سنين في إدارة Microsoft 365 أو دعم IT · إنجليزي كويس · البكالوريوس «ميزة» مش شرط · عقد (Contract) مش توظيف دائم",
      note: "إدارة Exchange Online وSharePoint وEntra ID (Azure AD)، سكريبتات PowerShell، وحماية الإيميل بـSPF وDKIM وDMARC. الإعلان منشور من حوالي شهر ولسه مفتوح."
    },
    {
      id: "pwc-cloudsec-graduate",
      group: "egypt",
      title: "Cyber Security - Cloud Security - Graduate Program",
      company: "PwC ETIC",
      place: "القاهرة — ETIC، من المكتب",
      mode: "onsite",
      level: "Graduate · Intern/Trainee",
      elig: "0–4 سنين خبرة · مفيش رعاية تأشيرة (Work Visa Sponsorship: No)",
      minYears: 0,
      applyBy: "2027-10-19",
      source: "PwC Careers",
      link: "https://pwc.wd3.myworkdayjobs.com/en-US/Global_Experienced_Careers/job/ETIC--Cyber-Security---Cloud-Security---Graduate-Program_768012WD",
      note: "برنامج تخرّج في أمن الكلاود: 0–4 سنين خبرة، و«الخبرة السابقة مفيدة بس مش مطلوبة»، والتقديم مفتوح لحد أكتوبر ٢٠٢٧."
    },
    {
      id: "pwc-aws-associate",
      group: "egypt",
      title: "ETIC, AWS Cloud Engineer - Associate",
      company: "PwC ETIC",
      place: "القاهرة — ETIC، من المكتب",
      mode: "onsite",
      level: "Associate",
      posted: "2025-11-04",
      source: "PwC Careers",
      link: "https://pwc.wd3.myworkdayjobs.com/en-US/Global_Experienced_Careers/job/ETIC--AWS-Cloud-Engineer---Associate_673228WD",
      note: "مهندس AWS بمستوى Associate: خدمات AWS الأساسية وAmazon Connect/Lex وIaC، وبيطلب شهادة AWS (Cloud Practitioner أو SAA). الإعلان مفتوح ومستمر من ٢٠٢٥."
    },
    {
      id: "pwc-devops-associate",
      group: "egypt",
      title: "ETIC, DevOps Engineer - Associate",
      company: "PwC ETIC",
      place: "القاهرة — ETIC، من المكتب",
      mode: "onsite",
      level: "Associate",
      posted: "2026-09-21",
      source: "PwC Careers",
      link: "https://pwc.wd3.myworkdayjobs.com/en-US/Global_Experienced_Careers/job/ETIC--DevOps-Engineer--Associate_762177WD",
      note: "مهندس DevOps بمستوى Associate جوه ETIC: تشغيل وإدارة البنية السحابية والعمليات لعملاء الشركة."
    },
    {
      id: "pwc-cloud-intern",
      group: "egypt",
      title: "ETIC, Cloud Engineering Intern",
      company: "PwC ETIC",
      place: "القاهرة — ETIC، من المكتب",
      mode: "onsite",
      level: "Intern/Trainee",
      elig: "طلبة السنة النهائية (تخرّج ٢٠٢٦) · دوام كامل · Contingent Workforce، مش توظيف مباشر في PwC",
      minYears: 0,
      source: "PwC Careers",
      link: "https://pwc.wd3.myworkdayjobs.com/en-US/Global_Campus_Careers/job/ETIC--Cloud-Engineering-Intern_685361WD",
      note: "برنامج تدريب شتوي في الكلاود جوه ETIC. الصفحة مش ناشرة تاريخ إعلان."
    },
    {
      id: "pwc-cloudsec-associate",
      group: "egypt",
      title: "Cyber Security - Cloud Security Associate",
      company: "PwC ETIC",
      place: "القاهرة — ETIC، من المكتب",
      mode: "onsite",
      level: "Associate",
      elig: "0–4 سنين خبرة",
      minYears: 0,
      applyBy: "2027-10-19",
      source: "PwC Careers",
      link: "https://pwc.wd3.myworkdayjobs.com/en-US/Global_Experienced_Careers/job/ETIC--Cyber-Security---Cloud-Security-Associate_768015WD",
      note: "نفس الفريق بمستوى Associate (0–4 سنين خبرة): مراجعات أمن البيئات السحابية وCSPM، وبيذكروا AZ-900 وSC-900 وAWS Cloud Practitioner."
    },
    {
      id: "t63-cloud",
      group: "egypt",
      title: "Cloud Engineer",
      company: "T63 (Talent 360)",
      place: "المعادي — القاهرة، من المكتب",
      mode: "onsite",
      level: "Mid · 3–5 سنوات",
      elig: "3–5 سنين خبرة في هندسة الكلاود أو البنية التحتية أو إدارة الأنظمة",
      minYears: 3,
      posted: "2026-12-23",
      source: "Workable",
      link: "https://apply.workable.com/j/B1C074D1D6",
      note: "Azure وOracle Cloud (OCI): ترحيل أنظمة وقواعد بيانات أوراكل، تأمينها ومراقبتها وتكلفتها."
    },
    {
      id: "zaintech-cloudnet",
      group: "egypt",
      title: "Cloud Network & Security Onboarding Engineer",
      company: "ZainTECH",
      place: "القاهرة الجديدة — من المكتب",
      mode: "onsite",
      level: "Mid",
      posted: "2026-12-18",
      source: "Workable",
      link: "https://jobs.workable.com/view/ap226DSPfvQsLtDj6HTXfs/cloud-network-%26-security-onboarding-engineer-in-new-cairo-city-at-zaintech",
      note: "أمن شبكات الكلاود الخاص: تقسيم الشبكة، سياسات، وتهيئة عملاء على VMware Cloud."
    },

    /* ---------- ريموت ---------- */
    {
      id: "canonical-assoc-support",
      group: "remote",
      title: "Associate Linux Support Engineer",
      company: "Canonical",
      place: "ريمونت — من أي مكان في العالم",
      mode: "remote",
      level: "Associate · مفيش سنوات مطلوبة",
      source: "Canonical Careers",
      link: "https://job-boards.greenhouse.io/canonical/jobs/6448444",
      elig: "بكالوريوس في تخصص تقني (أو مسار بديل مقنع) · سجل أكاديمي قوي · شغل في ويك إند روتيشن",
      note: "دعم لينكس وسحابة لعملاء Ubuntu: تشخيص اللوجز وملفات الإعداد، وشغل على Kubernetes وOpenStack. من البيت من أي مكان في العالم."
    },
    {
      id: "canonical-grad",
      group: "remote",
      title: "Graduate Software Engineer, Open Source and Linux",
      company: "Canonical",
      place: "ريمونت — من أي مكان في العالم",
      mode: "remote",
      level: "Graduate · 2026/2027",
      elig: "بكالوريوس في علوم الحاسب أو Business Informatics أو رياضيات أو تخصص STEM، وسجل أكاديمي قوي",
      posted: "2026-12-18",
      source: "Canonical",
      link: "https://job-boards.greenhouse.io/canonical/jobs/8456286",
      note: "وظيفة تخرّج مفتوحة لأي مكان في العالم — أقرب باب هنا لبداية من مصر."
    },
  ]
};
