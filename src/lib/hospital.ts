export const hospital = {
  name: "Ruqayya Medical Center",
  shortName: "RMC",
  tagline: "Trusted care, close to home.",
  urduLine: "آپ کے قریب، معتبر طبی دیکھ بھال",
  description:
    "Ruqayya Medical Center is a trusted multi-specialty hospital in PGECHS Phase 1, near WAPDA Town, Lahore. We provide accessible, patient-centered care with modern diagnostics, surgical facilities, 24/7 emergency cover, and experienced specialists.",
  address: {
    line1: "103 C-2",
    line2: "Punjab Government Employees Cooperative Housing Society (PGECHS) Phase 1",
    landmark: "Near WAPDA Town",
    city: "Lahore",
    region: "Punjab",
    country: "Pakistan",
    postalCode: "54770",
    mapsQuery:
      "103 C-2, Punjab Government Employees Cooperative Housing Society (PGECHS) Phase 1, near WAPDA Town, Lahore",
    lat: 31.438414,
    lng: 74.285817,
  },
  phoneDisplay: "0300 9400020",
  phoneTel: "+923009400020",
  whatsapp: "923209400020",
  whatsappDisplay: "0320 9400020",
  whatsappAlt: "923009400020",
  whatsappAltDisplay: "0300 9400020",
  email: "ruqayyahospital786@gmail.com",
  hours: "Open 24 hours — emergency and critical care never close",
  clinicHours:
    "Specialist clinics run on posted schedules. Reception confirms the next available slot.",
} as const;

export const labPartner = {
  name: "Chughtai Lab",
  url: "https://chughtailab.com/",
  role: "Pathology collection partner",
  plaque: "Chughtai Lab collection centre — the plaque on our reception wall",
  line: "The sample is taken at our granite desk. The report is Chughtai Lab’s. You do not leave the building for a vial, and families already know the name on the report.",
  points: [
    { t: "Collected here", d: "Phlebotomy at reception, under the same Ruqayya mark as the clinics." },
    { t: "Reported by Chughtai", d: "Pathology goes through Chughtai Lab — a national network, not a nameless counter." },
    { t: "Back to your doctor", d: "Results return to the specialist who asked for them, in this building." },
  ],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/doctors", label: "Doctors" },
  { href: "/inside", label: "Inside" },
  { href: "/appointments", label: "Book" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Visit us" },
] as const;

export type Service = {
  slug: string;
  title: string;
  summary: string;
  details: string[];
  audience: string;
};

export const services: Service[] = [
  {
    slug: "emergency",
    title: "24/7 Emergency & Critical Care",
    summary:
      "Walk in at any hour. Stabilisation, urgent assessment, and admission pathways without waiting for weekday clinic hours.",
    details: [
      "Round-the-clock emergency desk and on-call clinical cover",
      "Rapid assessment for trauma, chest pain, breathing difficulty, and acute medical illness",
      "Critical-care support with a path to inpatient beds when needed",
      "Direct phone line so families near WAPDA Town can reach us before they arrive",
    ],
    audience: "Families who need a hospital they can reach at 2 a.m., not only at 2 p.m.",
  },
  {
    slug: "outpatient",
    title: "Outpatient Clinics",
    summary:
      "Same-building OPD for medicine, surgery, orthopedics, gynecology, dermatology, physiotherapy, and psychology — so follow-up does not mean a city-wide commute.",
    details: [
      "Scheduled specialist clinics with reception-managed appointments",
      "Walk-in OPD for general complaints during posted hours",
      "Orthopedics, trauma, and joint-replacement clinic with Dr. Waqas Ahmad Bhullar",
      "Continuity of care: labs, pharmacy, and review in one place",
      "Clear next-visit instructions before you leave the desk",
    ],
    audience: "Residents of PGECHS, WAPDA Town, and nearby societies who want local specialists.",
  },
  {
    slug: "surgery",
    title: "General & Laparoscopic Surgery",
    summary:
      "Elective and urgent surgery led by Dr. Mohammad Akmal Shafiq, including laparoscopic gallbladder and hernia surgery, thyroid, breast, varicose veins, and haemorrhoids.",
    details: [
      "Hernia, gallbladder, thyroid, breast, and abdominal surgery",
      "Laparoscopic (keyhole) options where clinically appropriate",
      "Pre-operative assessment and post-operative follow-up on site",
      "Emergency surgical cover coordinated with the 24/7 desk",
    ],
    audience: "Patients who want an experienced FCPS surgeon without travelling across Lahore.",
  },
  {
    slug: "orthopedics",
    title: "Orthopedics, Trauma & Joint Replacement",
    summary:
      "Hip and knee replacement, joint reconstruction, trauma, and sports injuries with Dr. Waqas Ahmad Bhullar, with digital X-ray in the same building.",
    details: [
      "Hip and knee replacement, including complex joint replacement",
      "Joint reconstruction, arthroscopy, and sports injuries",
      "Trauma and fracture care, paediatric orthopedics, and elbow reconstruction",
      "Digital X-ray on site, then a clear next step — rest, plaster, or theatre",
    ],
    audience: "Patients with bone and joint problems who need a named orthopedic surgeon near WAPDA Town.",
  },
  {
    slug: "gynecology",
    title: "Gynecology",
    summary:
      "Women’s health with Dr. Shazia Ali, Consultant Gynaecologist and Obstetrician — reproductive health, pregnancy care, and menopause, at Ruqayya Medical Center.",
    details: [
      "Women’s reproductive health, menstrual disorders, PCOS, and infertility assessment",
      "Pregnancy care, high-risk pregnancy, antenatal and postnatal care",
      "Menopausal health and preventive women’s healthcare",
      "Private consultation in the same building as diagnostics and pharmacy",
    ],
    audience: "Women who prefer a neighbourhood hospital over a downtown waiting lounge.",
  },
  {
    slug: "dermatology",
    title: "Dermatology & Cosmetology",
    summary:
      "Skin, hair, and aesthetic care with Dr. Asim Suhail — MCPS Dermatology, DABRM, Diplomate in Facial Aesthetics — including The Clear Skin by Asim at this hospital.",
    details: [
      "General dermatology, acne and scarring, pigmentation, hair and scalp",
      "Skin rejuvenation, laser procedures, and regenerative aesthetics",
      "Evidence-based care with 17+ years of dermatology and aesthetic practice",
      "Follow-up in the same building as pharmacy and labs",
    ],
    audience: "Patients who want a named dermatologist near WAPDA Town, not a mall-counter skin clinic.",
  },
  {
    slug: "medicine",
    title: "General Medicine",
    summary:
      "Adult medicine for diabetes, blood pressure, infections, chest complaints, and everyday illness — with time to explain the plan.",
    details: [
      "Chronic disease follow-up and acute medical care",
      "Health checks and investigation review",
      "Referral into surgery, gynecology, or psychology when needed",
      "Evening clinic with Prof. Dr. Waseem Iqbal, founder and owner of Ruqayya Medical Center",
    ],
    audience: "Adults who need a physician they can return to, not a one-off counter visit.",
  },
  {
    slug: "psychology",
    title: "Psychology",
    summary:
      "Clinical psychology with Ms. Najma Badar for anxiety, depression, family strain, and confidence — treated as healthcare, not a last resort.",
    details: [
      "Confidential sessions for adults and families",
      "Support for anxiety, low mood, stress, and relationship concerns",
      "Coordination with medical teams when symptoms overlap with physical illness",
      "Appointments that respect privacy at reception",
    ],
    audience: "People who want mental health care inside a trusted medical center.",
  },
  {
    slug: "physiotherapy",
    title: "Physiotherapy & Pain Management",
    summary:
      "Movement, joint, and pain care with Dr. Faisal, Dr. Sana Ali, and Dr. Mehwish Ashfaq — DPT-trained physiotherapists covering orthopedic manual therapy, musculoskeletal therapy, and rehabilitation.",
    details: [
      "Assessment and treatment of musculoskeletal pain and stiffness",
      "Orthopedic manual therapy after injury, surgery, or long-standing joint problems",
      "Pain-management plans that sit beside the orthopedic and medical clinics",
      "Clinic hours confirmed at reception",
    ],
    audience: "Patients who need skilled hands-on therapy without leaving PGECHS.",
  },
  {
    slug: "diagnostics",
    title: "Digital X-ray & Laboratory",
    summary:
      "An in-house digital X-ray lab — table, tube, and console — plus Chughtai Lab collection at reception, so the film and the blood work stay in this building.",
    details: [
      "Dedicated X-ray room with examination table, overhead tube, and wall stand",
      "Digital console: the image is on the monitor, then printed if your doctor needs a hard copy",
      "Trauma, orthopedic, and follow-up films the same visit — including post-fixation checks",
      "Chughtai Lab collection at reception for pathology, with results routed to the treating doctor",
      "Pre-operative work-up without a second trip across Lahore",
    ],
    audience: "Patients who need a film or a lab today, in the same hospital as the clinic.",
  },
  {
    slug: "pharmacy",
    title: "Hafiz Medicos",
    summary:
      "The ground-floor pharmacy of Ruqayya Medical Center, run by its owner. Collect the script downstairs before you go home.",
    details: [
      "Hafiz Medicos is the in-house pharmacy at street level",
      "Meet the owner at the counter — this is not an anonymous chain shop",
      "Dispensing for OPD, admitted patients, and walk-in prescriptions",
      "Ask reception if a medicine is in stock before you leave the clinic desk",
    ],
    audience: "Anyone who should not have to hunt for a late-night pharmacy after discharge.",
  },
];

export type DoctorPortrait = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Doctor = {
  slug: string;
  name: string;
  honorific: string;
  specialty: string;
  credentials: string;
  experience: string;
  clinic: string;
  bio: string;
  bioParagraphs?: string[];
  quote?: string;
  practiceNote?: string;
  roleNote?: string;
  showFullCard?: boolean;
  qualifications?: string[];
  consultationLocations?: { when?: string; where: string }[];
  expertise?: { title: string; detail: string }[];
  publications?: string[];
  responsibilities?: string[];
  philosophy?: { lead: string; points: { title: string; detail: string }[] };
  profileContacts?: { label: string; value: string; href?: string }[];
  focus: string[];
  portrait?: DoctorPortrait;
};

export const doctors: Doctor[] = [
  {
    slug: "dr-waseem-iqbal",
    name: "Prof. Dr. Waseem Iqbal",
    honorific: "Consultant Physician | Professor of Medicine",
    specialty: "Consultant Physician",
    credentials: "MBBS, FCPS, MAES, CHPE",
    experience: "25+ years of clinical and academic experience",
    showFullCard: true,
    clinic:
      "Morning: Hameed Latif Hospital, Lahore. Evening: Ruqayya Medical Center, Lahore.",
    bio: "Prof. Dr. Waseem Iqbal is a highly experienced Consultant Physician with over 25 years of extensive clinical and academic experience at some of Lahore’s prestigious healthcare and medical education institutions.",
    bioParagraphs: [
      "Prof. Dr. Waseem Iqbal is a highly experienced Consultant Physician with over 25 years of extensive clinical and academic experience at some of Lahore’s prestigious healthcare and medical education institutions.",
      "He has previously served as Vice Principal, Professor of Medicine, and Head of the Department of Medicine at a renowned private medical college, reflecting his strong academic leadership and commitment to excellence in medical practice.",
      "With exceptional clinical expertise and a comprehensive approach to patient care, he provides consultation and management for a wide range of medical conditions, including Diabetes, Obesity, Hypertension, Cardiovascular Diseases, Gastrointestinal Disorders, Respiratory Diseases, and Rheumatological Conditions, among other general medical ailments.",
      "Combining decades of clinical experience with academic excellence, Prof. Dr. Waseem Iqbal is committed to delivering evidence-based, personalized, and compassionate healthcare, with a focus on accurate diagnosis, effective treatment, and long-term disease management.",
    ],
    consultationLocations: [
      { when: "Morning", where: "Hameed Latif Hospital, Lahore" },
      { when: "Evening", where: "Ruqayya Medical Center, Lahore" },
    ],
    focus: [
      "Diabetes",
      "Obesity",
      "Hypertension",
      "Cardiovascular diseases",
      "Gastrointestinal disorders",
      "Respiratory diseases",
      "Rheumatological conditions",
      "General medical ailments",
    ],
    portrait: {
      src: "/media/dr-waseem.jpg",
      alt: "Prof. Dr. Waseem Iqbal, consultant physician, professor of medicine, and owner of Ruqayya Medical Center",
      width: 1088,
      height: 1280,
    },
  },
  {
    slug: "prof-dr-mohammad-akmal-shafiq",
    name: "Dr. Mohammad Akmal Shafiq",
    honorific:
      "MBBS, FCPS, CHPE | Professor of Surgery | Consultant General & Laparoscopic Surgeon",
    specialty: "Consultant General & Laparoscopic Surgeon",
    credentials: "MBBS, FCPS, CHPE",
    experience: "25+ years of surgical experience",
    showFullCard: true,
    clinic: "",
    bio: "Dr. Mohammad Akmal Shafiq is a highly experienced Consultant General and Laparoscopic Surgeon with over 25 years of extensive surgical experience. With a distinguished background in surgical practice and medical education, he brings a wealth of clinical expertise and professional excellence to patient care.",
    bioParagraphs: [
      "Dr. Mohammad Akmal Shafiq is a highly experienced Consultant General and Laparoscopic Surgeon with over 25 years of extensive surgical experience. With a distinguished background in surgical practice and medical education, he brings a wealth of clinical expertise and professional excellence to patient care.",
      "He has particular expertise in Minimally Invasive (Laparoscopic) Surgery, Gallbladder Surgery (Laparoscopic Cholecystectomy), Hernia Repair, Abdominoplasty (Tummy Tuck), Thyroid Surgery, Breast Surgery, Varicose Vein Surgery, and Haemorrhoid Surgery.",
      "Combining decades of surgical experience with a patient-centred approach, Dr. Mohammad Akmal Shafiq is committed to providing safe, effective, evidence-based surgical care, with an emphasis on accurate diagnosis, appropriate treatment planning, and optimal patient outcomes.",
    ],
    consultationLocations: [
      { where: "Evercare Hospital, Lahore" },
      { where: "Ruqayya Medical Center, Lahore" },
    ],
    focus: [
      "Minimally invasive (laparoscopic) surgery",
      "Gallbladder surgery (laparoscopic cholecystectomy)",
      "Hernia repair",
      "Abdominoplasty (tummy tuck)",
      "Thyroid surgery",
      "Breast surgery",
      "Varicose vein surgery",
      "Haemorrhoid surgery",
    ],
    portrait: {
      src: "/media/dr-akmal-portrait.jpg",
      alt: "Dr. Mohammad Akmal Shafiq, consultant general and laparoscopic surgeon at Ruqayya Medical Center",
      width: 496,
      height: 845,
    },
  },
  {
    slug: "dr-waqas-ahmad-bhullar",
    name: "Dr. Waqas Ahmad Bhullar",
    honorific: "Consultant Orthopedic & Trauma Surgeon",
    specialty: "Hip & Knee Replacement | Joint Reconstruction | Trauma & Sports Injuries",
    credentials: "MBBS, FCPS (Orthopedic Surgery)",
    experience: "FCPS Orthopedic Surgery, 2021",
    clinic: "Private practice at Ruqayya Medical Center. Also listed at Services Hospital, Lahore.",
    bio: "Dr. Waqas Ahmad is a Consultant Orthopedic and Trauma Surgeon with specialized training and experience in orthopedic surgery, joint replacement and musculoskeletal disorders. He is dedicated to restoring mobility, relieving pain and improving quality of life through evidence-based orthopedic care.",
    bioParagraphs: [
      "Dr. Waqas Ahmad is a Consultant Orthopedic and Trauma Surgeon with specialized training and experience in orthopedic surgery, joint replacement and musculoskeletal disorders.",
      "He completed his MBBS from Quaid-e-Azam Medical College, Bahawalpur, followed by postgraduate training in Orthopedic Surgery at Services Hospital, Lahore. He obtained his FCPS in Orthopedic Surgery from the College of Physicians and Surgeons of Pakistan in 2021.",
      "With a special interest in hip and knee arthroplasty, joint reconstruction and arthroscopy, he is committed to providing comprehensive orthopedic care using modern surgical principles and evidence-based treatment approaches.",
      "His approach combines clinical expertise, compassionate patient care and individualized treatment planning, with the ultimate goal of restoring mobility, reducing pain and helping patients return to their everyday activities.",
    ],
    quote: "A commitment to better movement and a pain-free life.",
    qualifications: [
      "FCPS — Orthopedic Surgery, College of Physicians and Surgeons of Pakistan (2021)",
      "MBBS — Quaid-e-Azam Medical College, Bahawalpur (2013)",
      "One-year Fellowship in Orthopedic Arthroplasty, Pakistan Orthopedic Association (2023)",
      "APAC Primary Hip & Knee Bioskills, Chiang Mai University, Thailand (2024)",
      "Primary Total Hip & Total Knee Arthroplasty Live and Cadaveric Surgery Workshop, Mayo Hospital (2023)",
      "Basic & Advanced Ilizarov Course, Aga Khan (2023)",
    ],
    expertise: [
      {
        title: "Hip & Knee Replacement Surgery",
        detail:
          "Primary and complex joint replacement procedures for patients suffering from advanced arthritis and other degenerative joint conditions.",
      },
      {
        title: "Joint Reconstruction & Arthroplasty",
        detail:
          "Surgical management of complex joint disorders, joint deformities and conditions affecting mobility.",
      },
      {
        title: "Sports Injuries & Arthroscopy",
        detail:
          "Diagnosis and management of ligament injuries, meniscal injuries and other sports-related musculoskeletal conditions.",
      },
      {
        title: "Trauma & Fracture Management",
        detail:
          "Comprehensive treatment of fractures, complex injuries and orthopedic trauma.",
      },
      {
        title: "Pediatric Orthopedics",
        detail:
          "Assessment and treatment of childhood musculoskeletal conditions and orthopedic injuries.",
      },
      {
        title: "Elbow Reconstruction",
        detail:
          "Management of complex elbow injuries, joint disorders and reconstructive conditions.",
      },
    ],
    publications: [
      "Gap Non-Union Managed in Radius and Ulna by Non-Vascularized Fibula Graft in Adults — PJMHS, 2022.",
      "Management of Hallux Valgus in Adults by Chevron Corrective Osteotomy — PJMHS, 2022.",
      "Comparison of Dynamic Compression Plate Versus Locking Compression Plate Used for Fixation of Humeral Fractures — MedERA, 2025.",
    ],
    practiceNote:
      "Dr. Waqas Ahmad has gained extensive clinical and surgical experience through his postgraduate training and professional appointments at major tertiary-care teaching hospitals.",
    responsibilities: [
      "Management of complex orthopedic and trauma cases",
      "Surgical management of fractures and musculoskeletal disorders",
      "Joint replacement and reconstructive procedures",
      "Supervision and teaching of postgraduate residents",
      "Clinical research and academic activities",
      "Multidisciplinary patient care",
    ],
    philosophy: {
      lead: "Every patient deserves the opportunity to move without pain.",
      points: [
        {
          title: "Patient-centered care",
          detail: "Understanding every patient’s needs, expectations and lifestyle.",
        },
        {
          title: "Evidence-based treatment",
          detail:
            "Choosing appropriate treatment strategies based on modern medical research and clinical expertise.",
        },
        {
          title: "Restoring quality of life",
          detail: "Helping patients regain mobility, independence and confidence.",
        },
      ],
    },
    consultationLocations: [
      { where: "Services Hospital, Lahore" },
      { where: "Ruqayya Medical Center, Lahore" },
    ],
    profileContacts: [
      { label: "Phone", value: "+92 321 4300805", href: "tel:+923214300805" },
      { label: "Email", value: "bhullar.ahmad@gmail.com", href: "mailto:bhullar.ahmad@gmail.com" },
    ],
    focus: [
      "Hip and knee replacement",
      "Joint reconstruction and arthroplasty",
      "Sports injuries and arthroscopy",
      "Trauma and fracture management",
      "Pediatric orthopedics",
      "Elbow reconstruction",
    ],
    portrait: {
      src: "/media/dr-waqas.jpg",
      alt: "Dr. Waqas Ahmad Bhullar, consultant orthopedic, trauma and arthroplasty surgeon at Ruqayya Medical Center",
      width: 800,
      height: 800,
    },
  },
  {
    slug: "dr-shazia-ali",
    name: "Dr. Shazia Ali",
    honorific: "MBBS, MCPS, FCPS, CMT | Consultant Gynaecologist & Obstetrician",
    specialty: "Consultant Gynaecologist & Obstetrician",
    credentials: "MBBS, MCPS, FCPS, CMT",
    experience: "15–18 years in women’s healthcare",
    clinic: "",
    bio: "Dr. Shazia Ali is an experienced Consultant Gynaecologist and Obstetrician with 15–18 years of extensive clinical experience in women’s healthcare. She is dedicated to providing comprehensive, compassionate, and evidence-based care to women at different stages of life.",
    bioParagraphs: [
      "Dr. Shazia Ali is an experienced Consultant Gynaecologist and Obstetrician with 15–18 years of extensive clinical experience in women’s healthcare. She is dedicated to providing comprehensive, compassionate, and evidence-based care to women at different stages of life.",
      "With a strong academic background and extensive clinical expertise, she provides consultation and management for a wide range of gynaecological and obstetric conditions, including Women’s Reproductive Health, Menstrual Disorders, Polycystic Ovary Syndrome (PCOS), Infertility Assessment, Pregnancy Care, High-Risk Pregnancy, Antenatal and Postnatal Care, and Menopausal Health.",
      "Her approach focuses on individualized treatment, preventive women’s healthcare, maternal well-being, and the delivery of safe and quality medical care.",
      "Combining years of clinical experience with a compassionate approach, Dr. Shazia Ali is committed to supporting women through every stage of their reproductive and maternal health journey.",
    ],
    consultationLocations: [{ where: "Ruqayya Medical Center, Lahore" }],
    focus: [
      "Women’s reproductive health",
      "Menstrual disorders",
      "Polycystic ovary syndrome (PCOS)",
      "Infertility assessment",
      "Pregnancy care and high-risk pregnancy",
      "Antenatal and postnatal care",
      "Menopausal health",
    ],
    portrait: {
      src: "/media/dr-shazia-portrait.jpg",
      alt: "Dr. Shazia Ali, consultant gynaecologist and obstetrician at Ruqayya Medical Center",
      width: 460,
      height: 684,
    },
  },
  {
    slug: "dr-asim-suhail",
    name: "Dr. Asim Suhail",
    honorific: "Consultant Dermatologist & Aesthetic Physician",
    specialty: "Dermatology & Aesthetic Medicine",
    credentials:
      "MCPS (Dermatology), DABRM, Diplomate in Facial Aesthetics",
    experience: "17+ years in dermatology and aesthetic medicine",
    clinic:
      "The Clear Skin by Asim, at Ruqayya Medical Center. Clinic hours confirmed at reception.",
    bio: "Dr. Asim Suhail is an experienced dermatologist with more than 17 years in dermatology and aesthetic medicine. He holds MCPS (Dermatology), is a Diplomate of the American Board of Regenerative Medicine (DABRM), and a Diplomate in Facial Aesthetics.",
    bioParagraphs: [
      "Dr. Asim Suhail is an experienced dermatologist with extensive clinical experience spanning over 17 years in dermatology and aesthetic medicine. He holds MCPS (Dermatology) and is a Diplomate of the American Board of Regenerative Medicine (DABRM) as well as Diplomate in Facial Aesthetics.",
      "With more than 16 years of experience as Consultant Dermatologist at Sheikh Zayed Hospital Lahore, alongside 16 years of private clinical practice, Dr. Asim has developed a strong commitment to providing evidence-based dermatological care and advanced aesthetic solutions.",
      "His clinical interests encompass general dermatology, acne and acne scarring, pigmentation disorders, hair and scalp conditions, skin rejuvenation, laser procedures, and regenerative aesthetic treatments.",
      "His approach combines sound clinical judgment, modern treatment technologies, individualized patient care, and a commitment to natural-looking results.",
    ],
    quote:
      "Healthy skin is not merely about appearance; it is about confidence, wellbeing, and quality of life.",
    practiceNote:
      "At The Clear Skin by Asim, our philosophy is to combine medical expertise with modern technology, prioritizing patient safety, ethical practice, personalized treatment plans, and lasting skin health.",
    qualifications: [
      "MCPS (Dermatology) — 2009",
      "DABRM — Diplomate, American Board of Regenerative Medicine — 2025",
      "Diplomate in Facial Aesthetics",
      "More than 16 years as Senior Consultant Dermatologist at Sheikh Zayed Hospital, Lahore",
      "16 years of private dermatology and aesthetic clinical practice in Lahore",
      "17 years as a visiting consultant at outstation clinics",
    ],
    focus: [
      "General dermatology",
      "Acne and acne scarring",
      "Pigmentation disorders",
      "Hair and scalp conditions",
      "Skin rejuvenation, laser procedures, and regenerative aesthetics",
    ],
    portrait: {
      src: "/media/dr-asim-portrait.jpg",
      alt: "Dr. Asim Suhail, dermatologist and cosmetologist at Ruqayya Medical Center",
      width: 410,
      height: 486,
    },
  },
  {
    slug: "ms-najma-badar",
    name: "Ms. Najma Badar",
    honorific: "Clinical Psychologist",
    specialty: "Psychology",
    credentials: "BS Clinical Psychology, MS Clinical Psychology",
    experience: "9+ years",
    clinic: "By appointment — ask reception for the next psychology slot.",
    bio: "Ms. Najma Badar offers clinical psychology inside a medical center, so mental health is treated with the same seriousness as a surgical or medical visit. Sessions are confidential and appointment-based.",
    focus: [
      "Anxiety, low mood, and stress",
      "Family and confidence-related concerns",
      "Confidential, appointment-only care",
    ],
    portrait: {
      src: "/media/ms-najma.jpg",
      alt: "Ms. Najma Badar, clinical psychologist at Ruqayya Medical Center",
      width: 680,
      height: 680,
    },
  },
  {
    slug: "dr-faisal",
    name: "Dr. Faisal",
    honorific: "Physiotherapist · Pain Management",
    specialty: "Physiotherapy, Orthopedic Manual Therapy & Pain Management",
    credentials:
      "DPT (UOL), MS (Orthopedic Manual Therapy) UOL, PGD (Pain Management) HSA Islamabad",
    experience: "Doctor of Physical Therapy",
    clinic: "Physiotherapy clinic hours confirmed at reception.",
    bio: "Dr. Faisal provides physiotherapy and pain management at Ruqayya Medical Center. He holds a Doctor of Physical Therapy and an MS in Orthopedic Manual Therapy from the University of Lahore, with a postgraduate diploma in pain management from HSA Islamabad — so joint pain, stiffness after injury, and rehabilitation can be treated in the same building as X-ray and the orthopedic clinic.",
    focus: [
      "Physiotherapy and rehabilitation",
      "Orthopedic manual therapy",
      "Pain management for musculoskeletal conditions",
    ],
    portrait: {
      src: "/media/dr-faisal.jpg",
      alt: "Dr. Faisal, physiotherapist and pain-management specialist at Ruqayya Medical Center",
      width: 1159,
      height: 1357,
    },
  },
  {
    slug: "dr-sana-ali",
    name: "Dr. Sana Ali",
    honorific: "Physiotherapist",
    specialty: "Physiotherapy · Musculoskeletal Physical Therapy",
    credentials: "DPT (UOL), MS (Musculoskeletal Physical Therapy) UOL",
    experience: "Doctor of Physical Therapy",
    clinic: "Physiotherapy clinic hours confirmed at reception.",
    bio: "Dr. Sana Ali is a physical therapist at Ruqayya Medical Center. She holds a Doctor of Physical Therapy and an MS in Musculoskeletal Physical Therapy from the University of Lahore, and sees patients for joint, muscle, and movement problems in the same building as X-ray and the orthopedic clinic.",
    focus: [
      "Musculoskeletal physiotherapy",
      "Rehabilitation after injury or surgery",
      "Joint, muscle, and movement care",
    ],
  },
  {
    slug: "dr-mehwish-ashfaq",
    name: "Dr. Mehwish Ashfaq",
    honorific: "Physiotherapist",
    specialty: "Physiotherapy",
    credentials: "DPT (Riphah International University Lahore)",
    experience: "Ex House Officer, Ghurki Trust Teaching Hospital",
    clinic: "Physiotherapy clinic hours confirmed at reception.",
    bio: "Dr. Mehwish Ashfaq is a physical therapist at Ruqayya Medical Center. She holds a Doctor of Physical Therapy from Riphah International University Lahore and has served as House Officer at Ghurki Trust Teaching Hospital. She sees patients for joint, muscle, and movement problems in the same building as X-ray and the orthopedic clinic.",
    focus: [
      "Physiotherapy and rehabilitation",
      "Musculoskeletal assessment and treatment",
      "Post-injury and post-hospital movement care",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getDoctor(slug: string) {
  return doctors.find((d) => d.slug === slug);
}

export function whatsappLink(message: string, number: "primary" | "alt" = "primary") {
  const wa = number === "alt" ? hospital.whatsappAlt : hospital.whatsapp;
  return `https://wa.me/${wa}?text=${encodeURIComponent(message)}`;
}

export function emailLink(subject: string, body: string) {
  return `mailto:${hospital.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const digitalXray = {
  name: "Digital X-ray lab",
  kicker: "Diagnostics in this building",
  lead: "The DIGITAL X-RAY board on the building is not decoration. Inside is a working lab: the table and tube, a digital console, and films that go straight back to your doctor — surgery, orthopedics, emergency, or clinic.",
  steps: [
    { t: "The room", d: "Lie on the table or stand at the wall bucky. The tube is here; you are not sent to another campus." },
    { t: "The console", d: "The image appears on the workstation. A lightbox and printer sit beside it if a hard copy is needed." },
    { t: "The film", d: "Trauma and orthopedic views — ankle, arm, post-plating — stay with this visit so the next decision happens downstairs, not tomorrow across town." },
  ],
} as const;

export const pharmacy = {
  name: "Hafiz Medicos",
  ownerLabel: "Owner",
  role: "Ground-floor pharmacy",
  bio: "Hafiz Medicos is the pharmacy inside Ruqayya Medical Center, run by its owner from the same building. After clinic or discharge, you collect medicines downstairs — stocked shelves, a glass counter, and a person who knows this hospital’s prescriptions.",
} as const;

export const defaultWhatsappMessage =
  "Assalamualaikum, I would like to book an appointment at Ruqayya Medical Center.";

export const dummyBooking = {
  name: "Ahsan Ikram",
  phone: "0320 9400020",
  visitType: "In-person visit" as const,
  doctor: "Dr. Shazia Ali",
  service: "Gynecology",
  when: "Tonight — night consultation",
  notes: "Dummy / test booking from the website.",
};

export function bookingMessage(fields: {
  name: string;
  phone: string;
  visitType: string;
  doctor: string;
  service: string;
  when: string;
  notes?: string;
}) {
  return [
    "Assalamualaikum, I would like to book at Ruqayya Medical Center.",
    `Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
    `Visit: ${fields.visitType}`,
    `Doctor: ${fields.doctor}`,
    `Service: ${fields.service}`,
    `Preferred time: ${fields.when}`,
    fields.notes ? `Notes: ${fields.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export const dummyBookingMessage = bookingMessage(dummyBooking);

export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  hospital.address.mapsQuery
)}`;

export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(hospital.address.mapsQuery)}&z=16&output=embed`;
