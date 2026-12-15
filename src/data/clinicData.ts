export const CLINIC_INFO = {
  name: 'SK Aura Dental',
  bengaliName: 'এসকে অরা ডেন্টাল',
  category: 'Dental Clinic',
  rating: '5.0/5',
  reviewCount: 80,
  phoneDisplay: '070021 49454',
  phoneHref: 'tel:+917002149454',
  whatsappNumber: '9197002149454',
  address: '443, Kalikapur Rd, Sukhpally, Haltu, Kolkata, West Bengal 700078, India.',
  shortAddress: '443, Kalikapur Rd, Sukhpally, Haltu, Kolkata, West Bengal 700078',
  plusCode: 'G92R+WC Kolkata, West Bengal',
  openingInfo: 'Google listing indicates Closed and opens at 10:00 AM on Wednesday.',
  openingShort: 'Opens at 10:00 AM on Wednesday (please call to confirm full weekly hours)',
  inclusivity: 'LGBTQ+ Friendly',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=SK+Aura+Dental%2C+443+Kalikapur+Road%2C+Haltu%2C+Kolkata+700078',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=SK+Aura+Dental,+443,+Kalikapur+Rd,+Sukhpally,+Haltu,+Kolkata,+West+Bengal+700078&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export const CLINIC_IMAGES = {
  heroConsultation: '/src/assets/images/hero_dental_consultation_1797354767432.jpg',
  clinicInterior: '/src/assets/images/dental_clinic_interior_1797354767978.jpg',
  dentalExamination: '/src/assets/images/dental_examination_care_1797354768962.jpg',
  healthySmile: '/src/assets/images/healthy_smile_portrait_1797354769136.jpg',
  doctorSohail: '/src/assets/images/doctor_sohail_portrait_1797354769899.jpg',
  doctorKarishma: '/src/assets/images/doctor_karishma_portrait_1797354769185.jpg',
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#clinic-location' },
  { label: 'Dental Treatments', href: '#treatments' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Our Doctors', href: '#our-doctors' },
  { label: 'Patient Reviews', href: '#patient-reviews' },
  { label: 'Contact', href: '#book-appointment' },
];

export interface ActiveTreatment {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt: string;
  imageFocus?: string;
  visualType?: 'consultation' | 'preventive';
  patientFeedbackSupported: boolean;
}

export const ACTIVE_TREATMENTS: ActiveTreatment[] = [
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    description:
      'Learn about root canal treatment and how it may help address problems involving the inner tissues of a tooth.',
    image: CLINIC_IMAGES.dentalExamination,
    imageAlt: 'Dentist performing a gentle dental examination for root canal evaluation',
    imageFocus: 'object-center',
    patientFeedbackSupported: true,
  },
  {
    id: 'tooth-extraction',
    title: 'Tooth Extraction',
    description:
      'Explore dental extraction procedures when removal of a tooth is considered necessary following professional assessment.',
    image: CLINIC_IMAGES.clinicInterior,
    imageAlt: 'Clean dental treatment suite prepared for tooth extraction care',
    imageFocus: 'object-center',
    patientFeedbackSupported: true,
  },
  {
    id: 'wisdom-tooth',
    title: 'Wisdom Tooth Removal',
    description:
      'Understand wisdom tooth concerns and available treatment options for problematic wisdom teeth.',
    image: CLINIC_IMAGES.heroConsultation,
    imageAlt: 'Dental consultation discussing wisdom tooth removal options',
    imageFocus: 'object-right',
    patientFeedbackSupported: true,
  },
  {
    id: 'dental-consultation',
    title: 'Dental Consultation',
    description:
      'Get professional guidance about your dental concerns and understand suitable treatment options.',
    image: CLINIC_IMAGES.healthySmile,
    imageAlt: 'Patient with a healthy smile following a dental consultation',
    imageFocus: 'object-top',
    visualType: 'consultation',
    patientFeedbackSupported: false,
  },
  {
    id: 'preventive-care',
    title: 'Preventive Dental Care',
    description:
      'Learn about regular dental check-ups, oral hygiene, and preventive care for maintaining healthy teeth and gums.',
    imageAlt: 'Preventive dental care and routine oral hygiene check-up illustration',
    visualType: 'preventive',
    patientFeedbackSupported: false,
  },
];

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'friendly-staff',
    number: '01',
    title: 'Friendly Doctors and Staff',
    description:
      'Patient reviews consistently highlight the warm, polite, and supportive behaviour of our doctors and clinic staff from arrival to check-out.',
  },
  {
    id: 'patient-comfort',
    number: '02',
    title: 'Patient Comfort',
    description:
      'Patients share reassuring feedback about gentle, unhurried consultations that help ease nervousness, especially during first-time dental visits.',
  },
  {
    id: 'clean-hygienic',
    number: '03',
    title: 'Clean and Hygienic Environment',
    description:
      'Feedback notes the clean, tidy, and hygienic atmosphere maintained across the clinic spaces for patient peace of mind.',
  },
  {
    id: 'clear-explanations',
    number: '04',
    title: 'Clear Treatment Explanations',
    description:
      'Doctors take time to explain dental findings and procedure steps clearly so you can make informed decisions comfortably.',
  },
  {
    id: 'patient-focused',
    number: '05',
    title: 'Patient-Focused Care',
    description:
      'Every appointment centers on listening carefully to your symptoms, discomfort level, and individual oral health needs.',
  },
  {
    id: 'welcoming-environment',
    number: '06',
    title: 'Welcoming Environment',
    description:
      'SK Aura Dental is proud to be listed as an LGBTQ+ friendly clinic, committed to respectful, inclusive care for every patient.',
  },
];

export interface DentalProblem {
  id: string;
  title: string;
  description: string;
  iconKey:
    | 'decay'
    | 'toothache'
    | 'wisdom'
    | 'gums'
    | 'sensitivity'
    | 'missing'
    | 'chipped'
    | 'discolored';
}

export const COMMON_DENTAL_PROBLEMS: DentalProblem[] = [
  {
    id: 'tooth-decay',
    title: 'Tooth Decay',
    description:
      'Surface enamel breakdown caused by plaque acids over time, which can progress deeper if not evaluated early.',
    iconKey: 'decay',
  },
  {
    id: 'toothache',
    title: 'Toothache',
    description:
      'Persistent or throbbing pain around a tooth or jaw that often signals an underlying cavity, infection, or pressure.',
    iconKey: 'toothache',
  },
  {
    id: 'wisdom-tooth-problems',
    title: 'Wisdom Tooth Problems',
    description:
      'Back-molar crowding, partial eruption, or gum tenderness when wisdom teeth lack sufficient space to emerge comfortably.',
    iconKey: 'wisdom',
  },
  {
    id: 'gum-problems',
    title: 'Gum Problems',
    description:
      'Redness, swelling, or bleeding during brushing that indicates the gums need professional evaluation and hygiene care.',
    iconKey: 'gums',
  },
  {
    id: 'tooth-sensitivity',
    title: 'Tooth Sensitivity',
    description:
      'Sharp discomfort triggered by hot, cold, or sweet foods when protective enamel wears thin or roots become exposed.',
    iconKey: 'sensitivity',
  },
  {
    id: 'missing-teeth',
    title: 'Missing Teeth',
    description:
      'Gaps from lost teeth that can gradually affect chewing balance, speech clarity, and neighbouring tooth alignment.',
    iconKey: 'missing',
  },
  {
    id: 'broken-chipped-teeth',
    title: 'Broken or Chipped Teeth',
    description:
      'Cracks or fractures from biting hard foods or accidental injury that benefit from timely assessment to protect tooth structure.',
    iconKey: 'chipped',
  },
  {
    id: 'discolored-teeth',
    title: 'Discolored Teeth',
    description:
      'Surface stains or deeper shade changes related to diet, aging, or enamel health that can be discussed during a check-up.',
    iconKey: 'discolored',
  },
];

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageFocus?: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 'STEP 01',
    title: 'Dental Consultation and Examination',
    description: 'Discuss your dental concerns and undergo an appropriate dental examination.',
    image: CLINIC_IMAGES.heroConsultation,
    imageAlt: 'Dentist listening to a patient during an initial dental consultation',
    imageFocus: 'object-center',
  },
  {
    stepNumber: 'STEP 02',
    title: 'Diagnosis and Treatment Planning',
    description:
      'Understand the examination findings and discuss suitable treatment options with the dental professional.',
    image: CLINIC_IMAGES.dentalExamination,
    imageAlt: 'Clinical dental examination and treatment discussion',
    imageFocus: 'object-center',
  },
  {
    stepNumber: 'STEP 03',
    title: 'Dental Treatment',
    description: 'Proceed with the agreed treatment plan based on your dental needs.',
    image: CLINIC_IMAGES.clinicInterior,
    imageAlt: 'Modern dental treatment suite prepared for patient procedure',
    imageFocus: 'object-center',
  },
  {
    stepNumber: 'STEP 04',
    title: 'Aftercare and Follow-Up',
    description:
      'Receive appropriate aftercare instructions and guidance for maintaining good oral health.',
    image: CLINIC_IMAGES.healthySmile,
    imageAlt: 'Happy patient smiling after receiving dental aftercare guidance',
    imageFocus: 'object-top',
  },
];

export const SMILE_BENEFITS = [
  {
    title: 'Improved Smile Appearance',
    description: 'Explore aesthetic and restorative options tailored to support a clean, natural-looking smile.',
  },
  {
    title: 'Dental Restoration Options',
    description: 'Discuss practical ways to address chipped, worn, or decayed teeth for everyday comfort.',
  },
  {
    title: 'Better Understanding of Treatment Choices',
    description: 'Receive clear, jargon-free explanations of every recommended option before making a decision.',
  },
  {
    title: 'Personalized Dental Care',
    description: 'Care plans shaped around your comfort level, oral health findings, and personal preferences.',
  },
];

export interface TreatmentCategory {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  visualKind:
    | 'root-canal'
    | 'wisdom'
    | 'extraction'
    | 'preventive'
    | 'cosmetic'
    | 'restoration'
    | 'consultation'
    | 'gum';
  verifiedByReviews: boolean;
}

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  {
    id: 'cat-root-canal',
    title: 'Root Canal Treatment',
    subtitle: 'Addressing inner tooth tissue concerns with calm care',
    image: CLINIC_IMAGES.dentalExamination,
    visualKind: 'root-canal',
    verifiedByReviews: true,
  },
  {
    id: 'cat-wisdom-tooth',
    title: 'Wisdom Tooth Removal',
    subtitle: 'Assessment and removal for problematic third molars',
    image: CLINIC_IMAGES.heroConsultation,
    visualKind: 'wisdom',
    verifiedByReviews: true,
  },
  {
    id: 'cat-tooth-extraction',
    title: 'Tooth Extraction',
    subtitle: 'Gentle removal when clinically advised following review',
    image: CLINIC_IMAGES.clinicInterior,
    visualKind: 'extraction',
    verifiedByReviews: true,
  },
  {
    id: 'cat-preventive',
    title: 'Preventive Dentistry',
    subtitle: 'Routine check-ups and everyday oral hygiene support',
    visualKind: 'preventive',
    verifiedByReviews: false,
  },
  {
    id: 'cat-cosmetic',
    title: 'Cosmetic Dentistry',
    subtitle: 'Smile appearance options subject to clinic confirmation',
    image: CLINIC_IMAGES.healthySmile,
    visualKind: 'cosmetic',
    verifiedByReviews: false,
  },
  {
    id: 'cat-restoration',
    title: 'Dental Restoration',
    subtitle: 'Restorative care options for damaged tooth structure',
    visualKind: 'restoration',
    verifiedByReviews: false,
  },
  {
    id: 'cat-consultation',
    title: 'General Dental Consultation',
    subtitle: 'One-on-one evaluation of symptoms and care pathways',
    visualKind: 'consultation',
    verifiedByReviews: false,
  },
  {
    id: 'cat-gum-care',
    title: 'Gum Care',
    subtitle: 'Supporting gum comfort and periodontal cleanliness',
    visualKind: 'gum',
    verifiedByReviews: false,
  },
];

export interface DoctorProfile {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  qualificationPlaceholder: string;
  focusPlaceholder: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-sohail',
    name: 'Dr. Sohail',
    description:
      'Known through patient feedback for a friendly, patient, and reassuring approach to dental consultations.',
    image: CLINIC_IMAGES.doctorSohail,
    imageAlt: 'Portrait of Dr. Sohail at SK Aura Dental',
    qualificationPlaceholder: 'Dental Practitioner · Qualifications editable upon clinic confirmation',
    focusPlaceholder: 'Patient feedback highlights: Gentle consultations, Tooth extraction & Wisdom tooth care',
  },
  {
    id: 'dr-karishma',
    name: 'Dr. Karishma',
    description:
      'Recognized in patient feedback for professional communication and helping patients feel comfortable during dental treatment.',
    image: CLINIC_IMAGES.doctorKarishma,
    imageAlt: 'Portrait of Dr. Karishma at SK Aura Dental',
    qualificationPlaceholder: 'Dental Practitioner · Qualifications editable upon clinic confirmation',
    focusPlaceholder: 'Patient feedback highlights: Clear procedure explanations & Root canal care',
  },
];

export interface Testimonial {
  id: string;
  author: string;
  context: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'review-rishita',
    author: 'Rishita Sinha',
    context: 'Google Review · First Dental Visit',
    quote:
      "My first-ever experience at a dental clinic, and I'm so glad a friend's recommendation brought me to Dr. Sohail! I was honestly very scared, having never been to a dentist before, but he was extremely patient, gentle and reassuring.",
    rating: 5,
  },
  {
    id: 'review-anthony',
    author: 'Anthony Dass',
    context: 'Google Review · Root Canal Experience',
    quote:
      'Had a root canal done at Aura Dental Clinic and the experience was smooth and painless. Dr. Karishma was professional, explained the procedure well, and made sure I was comfortable throughout. Really happy with the results — highly recommend!',
    rating: 5,
  },
  {
    id: 'review-gaurav',
    author: 'Gaurav Basu',
    context: 'Google Review · Wisdom Tooth Extraction',
    quote:
      'Visited SK Aura Dental clinic recently for my wisdom tooth extraction. I was in excessive pain. Thanks to Dr Sohail to perform a painless tooth extraction which was not easy.',
    rating: 5,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What dental treatments are available at SK Aura Dental?',
    answer:
      'Patient reviews specifically reflect care for root canal treatment, tooth extraction, and wisdom tooth removal at SK Aura Dental. For additional consultations, preventive check-ups, cosmetic options, or restorative services, please call 070021 49454 to confirm current service availability.',
  },
  {
    id: 'faq-2',
    question: 'What should I do if I experience a toothache?',
    answer:
      'Rinse your mouth gently with lukewarm water, avoid chewing directly on the sore side, and refrain from placing aspirin directly on the gum. Contact a dentist promptly so the underlying cause—such as decay, sensitivity, or gum irritation—can be properly examined.',
  },
  {
    id: 'faq-3',
    question: 'What is root canal treatment?',
    answer:
      'Root canal treatment is a dental procedure designed to address inflammation or infection inside the inner pulp tissue of a tooth. After examining the tooth, the dentist explains whether a root canal is suitable for relieving discomfort and preserving the natural tooth structure.',
  },
  {
    id: 'faq-4',
    question: 'When might wisdom tooth removal be necessary?',
    answer:
      'Wisdom tooth removal may be advised when a third molar causes persistent pain, grows at an angle, traps food, irritates surrounding gums, or presses against neighbouring teeth. A clinical examination helps determine the right approach for your situation.',
  },
  {
    id: 'faq-5',
    question: 'Is tooth extraction always necessary?',
    answer:
      'No. Dentists generally look at whether a tooth can be comfortably preserved through restorative or endodontic care first. Extraction is typically considered only when a tooth cannot be safely saved or poses a risk to surrounding oral health.',
  },
  {
    id: 'faq-6',
    question: 'How can I maintain good oral hygiene?',
    answer:
      'Brush twice daily using a soft-bristled toothbrush and fluoride toothpaste, clean between teeth daily with floss or interdental brushes, limit frequent sugary snacks, and stay hydrated. Routine dental examinations also help detect minor concerns early.',
  },
  {
    id: 'faq-7',
    question: 'How often should I visit a dentist?',
    answer:
      'Many people benefit from a dental check-up every six months, though your dentist may recommend a shorter or longer interval depending on your gum health, cavity risk, and any ongoing care.',
  },
  {
    id: 'faq-8',
    question: 'How can I book an appointment at SK Aura Dental?',
    answer:
      'You can submit an appointment enquiry using the form on this page, send your details via WhatsApp to 9197002149454, or call the clinic directly at 070021 49454. Please note that appointments are finalized once confirmed by the clinic.',
  },
  {
    id: 'faq-9',
    question: 'Where is SK Aura Dental located?',
    answer:
      'SK Aura Dental (এসকে অরা ডেন্টাল) is located at 443, Kalikapur Rd, Sukhpally, Haltu, Kolkata, West Bengal 700078, India (Google Plus Code: G92R+WC Kolkata, West Bengal).',
  },
  {
    id: 'faq-10',
    question: 'Is SK Aura Dental LGBTQ+ friendly?',
    answer:
      'Yes. SK Aura Dental is listed as an LGBTQ+ friendly dental clinic, dedicated to providing a respectful, welcoming, and comfortable care environment for all patients.',
  },
  {
    id: 'faq-11',
    question: 'What are the clinic opening hours?',
    answer:
      'The clinic’s Google listing provides limited schedule information—indicating Closed and opening at 10:00 AM on Wednesday. Because complete weekly hours are not listed there, we recommend calling 070021 49454 directly to confirm current consultation hours before visiting.',
  },
];
