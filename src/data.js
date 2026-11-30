/**
 * Centralized Content File for Naqsh Multi-Speciality Hospital, Anisabad, Patna.
 * Replace placeholder doctors, timings, photos, and sample reviews here.
 */

import {
  PHONE,
  PHONE_RAW,
  EMERGENCY_PHONE,
  EMERGENCY_PHONE_RAW,
  WHATSAPP_NUMBER,
  MAPS_URL,
  MAPS_EMBED_URL,
} from './config.js';

export const hospitalData = {
  contact: {
    phoneDisplay: PHONE,
    phoneRaw: PHONE_RAW,
    emergencyDisplay: EMERGENCY_PHONE,
    emergencyRaw: EMERGENCY_PHONE_RAW,
    whatsappNumber: WHATSAPP_NUMBER,
    email: 'info@naqshhospitalpatna.com',
    googleReviewsUrl: MAPS_URL,
    googleMapsDirectionsUrl: MAPS_URL,
    googleMapsEmbedUrl: MAPS_EMBED_URL,
    address: {
      en: 'Ali Nagar Colony, Main Road, Anisabad, Patna, Bihar 800002',
      hi: 'अली नगर कॉलोनी, मेन रोड, अनीसाबाद, पटना, बिहार 800002',
    },
    opdTiming: {
      en: 'OPD: Mon – Sat, 9:00 AM – 8:00 PM',
      hi: 'ओपीडी: सोम – शनि, सुबह 9:00 – रात 8:00',
    },
    emergencyTiming: {
      en: '24×7 Emergency & Ambulance Open',
      hi: '24×7 आपातकालीन एवं एम्बुलेंस सेवा उपलब्ध',
    },
  },

  brand: {
    logoUrl: '/assets/aistudio/naqsh-logo-white.png',
    name: {
      en: 'Naqsh Multi-Speciality Hospital',
      hi: 'नक़्श मल्टी-स्पेशलिटी हॉस्पिटल',
    },
    shortName: {
      en: 'Naqsh Hospital',
      hi: 'नक़्श हॉस्पिटल',
    },
    locationTag: {
      en: 'Ali Nagar Colony, Anisabad, Patna 800002',
      hi: 'अली नगर कॉलोनी, अनीसाबाद, पटना 800002',
    },
  },

  nav: {
    home: { en: 'Home', hi: 'होम' },
    about: { en: 'About', hi: 'हमारे बारे में' },
    departments: { en: 'Departments', hi: 'विभाग' },
    doctors: { en: 'Doctors', hi: 'डॉक्टर्स' },
    appointment: { en: 'Book Appointment', hi: 'अपॉइंटमेंट बुक करें' },
    gallery: { en: 'Gallery', hi: 'गैलरी' },
    contact: { en: 'Contact', hi: 'संपर्क' },
    toggleEn: 'EN',
    toggleHi: 'हिं',
  },

  ui: {
    addPhotoHere: {
      en: 'Add photo here',
      hi: 'यहाँ फोटो जोड़ें',
    },
    emergencyLabel: {
      en: '24×7 Emergency',
      hi: '24×7 आपातकालीन',
    },
    bookAppointmentBtn: {
      en: 'Book Appointment',
      hi: 'अपॉइंटमेंट बुक करें',
    },
    callEmergencyBtn: {
      en: 'Emergency Call',
      hi: 'आपातकालीन कॉल',
    },
    learnMore: {
      en: 'Learn more',
      hi: 'और जानें',
    },
    viewAllDepartments: {
      en: 'All 11 Departments',
      hi: 'सभी 11 विभाग',
    },
    viewAllDoctors: {
      en: 'All Doctors',
      hi: 'सभी डॉक्टर्स',
    },
    backToDepartments: {
      en: 'All Departments',
      hi: 'सभी विभाग',
    },
    viewOnGoogle: {
      en: 'View on Google',
      hi: 'गूगल पर देखें',
    },
    sampleNotice: {
      en: 'SAMPLE — Placeholder patient reviews',
      hi: 'नमूना — प्लेसहोल्डर मरीज समीक्षाएं',
    },
    getDirections: {
      en: 'Directions on Google Maps',
      hi: 'गूगल मैप्स पर रास्ता देखें',
    },
    callBarLabel: {
      en: 'Call',
      hi: 'कॉल',
    },
    bookBarLabel: {
      en: 'Book',
      hi: 'बुक करें',
    },
    whatsappBarLabel: {
      en: 'WhatsApp',
      hi: 'व्हाट्सएप',
    },
  },

  hero: {
    line1: {
      en: 'Complete & Compassionate',
      hi: 'संपूर्ण एवं संवेदनशील',
    },
    line2: {
      en: 'Healthcare',
      hi: 'स्वास्थ्य सेवा',
    },
    line3: {
      en: 'Under One Roof',
      hi: 'एक ही छत के नीचे',
    },
    subtext: {
      en: 'Experienced specialists across 11 departments, with 24×7 emergency care in Anisabad, Patna.',
      hi: 'अनीसाबाद, पटना में 24×7 आपातकालीन देखभाल के साथ 11 विभागों में अनुभवी विशेषज्ञ।',
    },
    bookCta: {
      en: 'Book Appointment',
      hi: 'अपॉइंटमेंट बुक करें',
    },
    emergencyCta: {
      en: 'Emergency Call',
      hi: 'आपातकालीन कॉल',
    },
    photoAlt: {
      en: 'Naqsh Multi-Speciality Hospital building in Ali Nagar Colony, Anisabad, Patna',
      hi: 'अली नगर कॉलोनी, अनीसाबाद, पटना में नक़्श मल्टी-स्पेशलिटी हॉस्पिटल भवन',
    },
    buildingPhotoWebp: '/assets/aistudio/naqsh-building-hero.webp',
    buildingPhotoJpg: '/assets/aistudio/naqsh-building-hero.jpg',
    features: [
      {
        id: 'experienced-doctors',
        icon: 'stethoscope',
        title: {
          en: 'Experienced Doctors',
          hi: 'अनुभवी डॉक्टर',
        },
      },
      {
        id: 'modern-facilities',
        icon: 'building-2',
        title: {
          en: 'Modern Facilities',
          hi: 'आधुनिक सुविधाएँ',
        },
      },
      {
        id: 'patient-centric-care',
        icon: 'heart-handshake',
        title: {
          en: 'Patient-Centric Care',
          hi: 'मरीज़ केंद्रित देखभाल',
        },
      },
      {
        id: 'emergency-support',
        icon: 'siren',
        title: {
          en: '24×7 Emergency Support',
          hi: '24×7 आपातकालीन सेवा',
        },
      },
    ],
  },

  about: {
    homeTeaserHeading: {
      en: 'Trusted Multi-Speciality Care in Anisabad, Patna',
      hi: 'अनीसाबाद, पटना में विश्वसनीय मल्टी-स्पेशलिटी देखभाल',
    },
    homeTeaserText: {
      en: 'Naqsh Multi-Speciality Hospital brings together 11 specialized clinical departments, modular operation theatres, a 24×7 ICU & trauma unit, and in-house diagnostics under one roof in Ali Nagar Colony, Anisabad.',
      hi: 'नक़्श मल्टी-स्पेशलिटी हॉस्पिटल अनीसाबाद के अली नगर कॉलोनी में एक ही छत के नीचे 11 विशेषज्ञ विभाग, मॉड्यूलर ओटी, 24×7 आईसीयू एवं ट्रॉमा और जांच सुविधाएं प्रदान करता है।',
    },
    pageTitle: {
      en: 'About Naqsh Multi-Speciality Hospital',
      hi: 'नक़्श मल्टी-स्पेशलिटी हॉस्पिटल के बारे में',
    },
    pageSubtitle: {
      en: 'Ethical, modern, and compassionate healthcare in Ali Nagar Colony, Anisabad, Patna.',
      hi: 'अली नगर कॉलोनी, अनीसाबाद, पटना में आधुनिक, पारदर्शी और संवेदनशील स्वास्थ्य सेवा।',
    },
    imagePlaceholderTitle: {
      en: 'Hospital Building / Reception / ICU Photo Placeholder',
      hi: 'अस्पताल भवन / रिसेप्शन / आईसीयू फोटो प्लेसहोल्डर',
    },
    tabs: {
      story: { en: 'Our Story', hi: 'हमारी कहानी' },
      missionVision: { en: 'Mission & Vision', hi: 'मिशन और विज़न' },
      facilities: { en: 'Facilities', hi: 'सुविधाएँ' },
    },
    storyText1: {
      en: 'Located on Main Road, Ali Nagar Colony in Anisabad, Patna, Naqsh Multi-Speciality Hospital was established to make super-speciality surgical and medical care accessible to families across Patna and Bihar.',
      hi: 'अनीसाबाद, पटना के अली नगर कॉलोनी में स्थित नक़्श मल्टी-स्पेशलिटी हॉस्पिटल की स्थापना पटना और बिहार के परिवारों को एक ही छत के नीचे उच्च स्तरीय सर्जरी और चिकित्सा सुविधा उपलब्ध कराने के लिए की गई है।',
    },
    storyText2: {
      en: 'From routine outpatient consultations and painless maternity care to keyhole laparoscopic surgeries and 24×7 polytrauma resuscitation, every department is led by senior consultants.',
      hi: 'सामान्य ओपीडी परामर्श और सुरक्षित प्रसव से लेकर दूरबीन सर्जरी और 24×7 ट्रॉमा केयर तक, प्रत्येक विभाग का संचालन अनुभवी विशेषज्ञ डॉक्टरों द्वारा किया जाता है।',
    },
    mission: {
      en: 'To deliver safe, evidence-based, and affordable multi-speciality healthcare with complete billing transparency and dignity for every patient.',
      hi: 'प्रत्येक मरीज को पूर्ण पारदर्शिता, सुरक्षा और सम्मान के साथ किफायती एवं आधुनिक मल्टी-स्पेशलिटी उपचार प्रदान करना।',
    },
    vision: {
      en: 'To be the most trusted multi-speciality hospital in Patna, recognized for clinical excellence, 24×7 emergency readiness, and compassionate care.',
      hi: 'बेहतरीन इलाज, 24×7 आपातकालीन तत्परता और सेवा भाव के माध्यम से पटना का सबसे भरोसेमंद अस्पताल बनना।',
    },
    facilitiesList: {
      en: [
        '24×7 Emergency, Trauma & Ventilator-Equipped ICU',
        'Modular Operation Theatres with Laminar Airflow & C-Arm',
        '24×7 Labour Room, Maternity Ward & Neonatal Support',
        'Dedicated Hemodialysis & Kidney Stone Laser Unit',
        '24×7 In-House Pharmacy, Digital X-Ray, ECG, Ultrasound & Pathology Lab',
        'Clean General Wards, Semi-Private & Deluxe AC Private Rooms',
      ],
      hi: [
        '24×7 इमरजेंसी, ट्रॉमा और वेंटिलेटर युक्त आईसीयू (ICU)',
        'लैमिनार एयरफ्लो और सी-आर्म युक्त मॉड्यूलर ऑपरेशन थिएटर',
        '24×7 लेबर रूम, मैटरनिटी वार्ड और नवजात शिशु देखभाल',
        'हेमोडायलिसिस और किडनी स्टोन लेजर यूनिट',
        '24×7 फार्मेसी, डिजिटल एक्स-रे, ईसीजी, अल्ट्रासाउंड और पैथोलॉजी लैब',
        'स्वच्छ जनरल वार्ड, सेमी-प्राइवेट और डीलक्स एसी प्राइवेट कमरे',
      ],
    },
  },

  departments: [
    {
      id: 'general-surgery',
      number: '01',
      icon: 'Scissors',
      name: {
        en: 'General Surgery',
        hi: 'जनरल सर्जरी',
      },
      shortDesc: {
        en: 'Safe open and minimally invasive surgeries for hernia, appendix, gallbladder, thyroid, and abdominal conditions.',
        hi: 'हर्निया, अपेंडिक्स, पित्त की थैली, थायरॉइड, पाइल्स और पेट की बीमारियों की सुरक्षित सर्जरी।',
      },
      overview: {
        en: 'Our General Surgery unit performs routine and emergency procedures in infection-controlled modular operation theatres, backed by 24×7 surgical ICU monitoring and dedicated post-operative nursing care.',
        hi: 'जनरल सर्जरी विभाग में संक्रमण-मुक्त मॉड्यूलर ऑपरेशन थिएटर और 24×7 सर्जिकल आईसीयू की मदद से सभी सामान्य और आपातकालीन ऑपरेशन सुरक्षित रूप से किए जाते हैं।',
      },
      treatments: [
        {
          title: {
            en: 'Hernia Repair (Inguinal, Umbilical & Incisional)',
            hi: 'हर्निया की सर्जरी (ओपन एवं मेश रिपेयर)',
          },
          detail: {
            en: 'Tension-free mesh hernia repair with minimal discomfort and rapid recovery.',
            hi: 'आधुनिक मेश तकनीक द्वारा हर्निया का सुरक्षित ऑपरेशन और तेज रिकवरी।',
          },
        },
        {
          title: {
            en: 'Appendix, Gallbladder & Abdominal Surgery',
            hi: 'अपेंडिक्स, पित्त की थैली एवं पेट की सर्जरी',
          },
          detail: {
            en: 'Planned and 24×7 emergency surgical care for acute appendicitis and abdominal conditions.',
            hi: 'अपेंडिक्स की सूजन और पेट की आपातकालीन समस्याओं का तुरंत ऑपरेशन।',
          },
        },
        {
          title: {
            en: 'Piles, Fissure & Fistula Treatment',
            hi: 'पाइल्स (बवासीर), फिशर और फिस्टुला का इलाज',
          },
          detail: {
            en: 'Modern surgical and stapled procedures for painless anorectal recovery.',
            hi: 'कम दर्द और शीघ्र स्वास्थ्य लाभ के साथ बवासीर एवं फिस्टुला का उपचार।',
          },
        },
        {
          title: {
            en: 'Thyroid, Breast & Diabetic Foot Surgery',
            hi: 'थायरॉइड, गांठ और डायबिटिक फुट केयर',
          },
          detail: {
            en: 'Safe excision of cysts, lumps, thyroid swellings, and specialized wound management.',
            hi: 'शरीर की गांठ, थायरॉइड और डायबिटिक घाव का विशेषज्ञ सर्जिकल उपचार।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'How many days of hospital stay are required after hernia or appendix surgery?',
            hi: 'हर्निया या अपेंडिक्स ऑपरेशन के बाद कितने दिन अस्पताल में रहना पड़ता है?',
          },
          a: {
            en: 'Most patients are discharged within 2 to 3 days depending on clinical recovery.',
            hi: 'अधिकांश मरीजों को स्वास्थ्य लाभ के अनुसार 2 से 3 दिनों में छुट्टी दे दी जाती है।',
          },
        },
        {
          q: {
            en: 'Is 24×7 emergency surgery available?',
            hi: 'क्या 24×7 आपातकालीन सर्जरी उपलब्ध है?',
          },
          a: {
            en: 'Yes, our surgical team and modular OT are ready 24×7 for acute surgical emergencies.',
            hi: 'हाँ, हमारी सर्जिकल टीम और मॉड्यूलर ओटी 24×7 आपातकालीन ऑपरेशन के लिए तैयार रहते हैं।',
          },
        },
      ],
      opdSchedule: {
        en: 'Mon – Sat: 9:30 AM – 6:00 PM',
        hi: 'सोम – शनि: सुबह 9:30 – शाम 6:00',
      },
      imageLabel: {
        en: 'General Surgery & Modular OT Photo Placeholder',
        hi: 'जनरल सर्जरी एवं मॉड्यूलर ओटी फोटो प्लेसहोल्डर',
      },
    },
    {
      id: 'obs-gynae',
      number: '02',
      icon: 'Baby',
      name: {
        en: 'Obs & Gynae',
        hi: 'प्रसूति एवं स्त्री रोग',
      },
      shortDesc: {
        en: 'Complete maternity care, normal & C-section delivery, high-risk pregnancy care, and gynaecological treatments.',
        hi: 'गर्भावस्था देखभाल, नॉर्मल व सिजेरियन डिलीवरी, हाई-रिस्क प्रेग्नेंसी और स्त्री रोगों का संपूर्ण इलाज।',
      },
      overview: {
        en: 'Dedicated to women’s health at every stage of life. We provide antenatal checkups, 24×7 labour room support for normal and Caesarean deliveries, high-risk pregnancy monitoring, and minimally invasive gynaecological surgeries.',
        hi: 'महिलाओं के स्वास्थ्य के लिए समर्पित विभाग। यहाँ गर्भावस्था जांच, 24×7 लेबर रूम में सुरक्षित नॉर्मल और सिजेरियन डिलीवरी, हाई-रिस्क प्रेग्नेंसी और स्त्री रोगों की सर्जरी उपलब्ध है।',
      },
      treatments: [
        {
          title: {
            en: 'Normal & Caesarean (C-Section) Delivery',
            hi: 'सुरक्षित नॉर्मल और सिजेरियन डिलीवरी',
          },
          detail: {
            en: '24×7 labour room with fetal monitoring and neonatal resuscitation support.',
            hi: '24×7 लेबर रूम, फीटल मॉनिटरिंग और नवजात शिशु देखभाल की सुविधा।',
          },
        },
        {
          title: {
            en: 'High-Risk Pregnancy & Antenatal Care',
            hi: 'हाई-रिस्क प्रेग्नेंसी एवं गर्भावस्था देखभाल',
          },
          detail: {
            en: 'Close monitoring for gestational diabetes, hypertension, twin pregnancy, and placenta previa.',
            hi: 'गर्भावस्था में बीपी, शुगर या अन्य जटिलताओं की नियमित निगरानी और सुरक्षित प्रसव।',
          },
        },
        {
          title: {
            en: 'PCOD, Menstrual & Infertility Counseling',
            hi: 'पीसीओडी, मासिक धर्म एवं निःसंतानता परामर्श',
          },
          detail: {
            en: 'Hormonal evaluation, ovulation induction, and personalized fertility guidance.',
            hi: 'हार्मोन जांच, पीसीओडी नियंत्रण और संतान प्राप्ति हेतु विशेषज्ञ परामर्श।',
          },
        },
        {
          title: {
            en: 'Fibroid, Ovarian Cyst & Hysterectomy Surgery',
            hi: 'बच्चेदानी की गांठ एवं ओवेरियन सिस्ट सर्जरी',
          },
          detail: {
            en: 'Laparoscopic and open surgical management of uterine fibroids and ovarian cysts.',
            hi: 'दूरबीन एवं ओपन विधि द्वारा बच्चेदानी की गांठ और सिस्ट का सुरक्षित ऑपरेशन।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'Is a lady doctor available for maternity emergencies at night?',
            hi: 'क्या रात में प्रसूति इमरजेंसी के लिए महिला डॉक्टर उपलब्ध रहती हैं?',
          },
          a: {
            en: 'Yes, our labour room and maternity emergency unit operate 24×7 with on-call specialist support.',
            hi: 'हाँ, हमारा लेबर रूम और मैटरनिटी इमरजेंसी विभाग 24×7 विशेषज्ञ देखरेख में खुला रहता है।',
          },
        },
      ],
      opdSchedule: {
        en: 'Mon – Sat: 10:00 AM – 7:00 PM (24×7 Labour Room)',
        hi: 'सोम – शनि: सुबह 10:00 – शाम 7:00 (24×7 लेबर रूम)',
      },
      imageLabel: {
        en: 'Maternity & Labour Room Photo Placeholder',
        hi: 'मैटरनिटी एवं लेबर रूम फोटो प्लेसहोल्डर',
      },
    },
    {
      id: 'gi-laparoscopic',
      number: '03',
      icon: 'Activity',
      name: {
        en: 'GI & Laparoscopic Surgery',
        hi: 'जीआई एवं लेप्रोस्कोपिक सर्जरी',
      },
      shortDesc: {
        en: 'Keyhole laparoscopic surgery for gallbladder stones, appendix, hernia, and gastrointestinal conditions.',
        hi: 'दूरबीन विधि द्वारा पित्त की थैली की पथरी, अपेंडिक्स, हर्निया और पेट की सर्जरी।',
      },
      overview: {
        en: 'Equipped with HD laparoscopic towers for minimally invasive keyhole surgeries. Patients experience tiny incisions, minimal pain, and rapid discharge within 24 to 48 hours.',
        hi: 'आधुनिक एचडी लेप्रोस्कोपिक मशीनों द्वारा दूरबीन विधि से ऑपरेशन। इसमें चीरा बहुत छोटा लगता है, दर्द कम होता है और मरीज 24–48 घंटे में घर जा सकता है।',
      },
      treatments: [
        {
          title: {
            en: 'Laparoscopic Gallbladder Stone Surgery (Cholecystectomy)',
            hi: 'दूरबीन से पित्त की थैली की पथरी का ऑपरेशन',
          },
          detail: {
            en: 'Gold-standard keyhole removal of stone-filled gallbladder with fast recovery.',
            hi: 'बिना बड़े चीरे के दूरबीन द्वारा पित्त की पथरी का सुरक्षित ऑपरेशन।',
          },
        },
        {
          title: {
            en: 'Laparoscopic Appendectomy & Hernia Repair',
            hi: 'दूरबीन से अपेंडिक्स और हर्निया की सर्जरी',
          },
          detail: {
            en: 'Minimally invasive repair with minimal scarring and early return to work.',
            hi: 'सूक्ष्म छिद्र द्वारा अपेंडिक्स और हर्निया का ऑपरेशन।',
          },
        },
        {
          title: {
            en: 'Gastrointestinal Perforation & Obstruction Surgery',
            hi: 'आंत में रुकावट या छेद की सर्जरी',
          },
          detail: {
            en: 'Comprehensive surgical care for complex bowel and digestive tract emergencies.',
            hi: 'आंत और पाचन तंत्र की जटिल एवं आपातकालीन समस्याओं की सर्जरी।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'How soon can I walk after laparoscopic gallbladder surgery?',
            hi: 'दूरबीन से पित्त की पथरी के ऑपरेशन के कितने समय बाद चल-फिर सकते हैं?',
          },
          a: {
            en: 'Most patients can walk within 6 to 8 hours after surgery and go home in 1–2 days.',
            hi: 'अधिकांश मरीज ऑपरेशन के 6–8 घंटे बाद चल सकते हैं और 1–2 दिन में घर लौट सकते हैं।',
          },
        },
      ],
      opdSchedule: {
        en: 'Mon – Sat: 10:00 AM – 5:00 PM',
        hi: 'सोम – शनि: सुबह 10:00 – शाम 5:00',
      },
      imageLabel: {
        en: 'Laparoscopic Surgery Unit Photo Placeholder',
        hi: 'लेप्रोस्कोपिक सर्जरी यूनिट फोटो प्लेसहोल्डर',
      },
    },
    {
      id: 'trauma-emergency',
      number: '04',
      icon: 'Ambulance',
      name: {
        en: 'Accidental & Trauma Emergencies',
        hi: 'आकस्मिक एवं ट्रॉमा इमरजेंसी',
      },
      shortDesc: {
        en: '24×7 rapid-response emergency care for road accidents, fractures, head injuries, and medical crises.',
        hi: 'सड़क दुर्घटना, फ्रैक्चर, सिर की चोट और गंभीर आपातकालीन स्थितियों के लिए 24×7 तुरंत इलाज।',
      },
      overview: {
        en: 'Our 24×7 Accidental & Trauma Emergency unit in Anisabad is staffed round-the-clock by emergency physicians, trauma surgeons, and critical care nurses with ventilator ICU backup and ambulance support.',
        hi: 'अनीसाबाद में हमारा 24×7 आकस्मिक एवं ट्रॉमा इमरजेंसी विभाग सड़क दुर्घटना, गंभीर चोट, हार्ट अटैक और सांस की तकलीफ में बिना देरी किए जीवनरक्षक उपचार प्रदान करता है।',
      },
      treatments: [
        {
          title: {
            en: '24×7 Road Accident & Polytrauma Resuscitation',
            hi: '24×7 सड़क दुर्घटना एवं पॉलीट्रॉमा उपचार',
          },
          detail: {
            en: 'Immediate triage, bleeding control, fracture stabilization, and emergency surgery.',
            hi: 'दुर्घटना के तुरंत बाद रक्तस्राव नियंत्रण, फ्रैक्चर स्थिरीकरण और आपातकालीन सर्जरी।',
          },
        },
        {
          title: {
            en: 'Ventilator & Multi-Parameter ICU Care',
            hi: 'वेंटिलेटर एवं आधुनिक आईसीयू (ICU) देखभाल',
          },
          detail: {
            en: 'Continuous critical care monitoring for severe trauma, sepsis, and respiratory failure.',
            hi: 'गंभीर मरीजों के लिए चौबीसों घंटे वेंटिलेटर और मल्टी-पैरामीटर मॉनिटरिंग।',
          },
        },
        {
          title: {
            en: 'Poisoning, Burn & Acute Medical Emergencies',
            hi: 'जहर, जलने एवं गंभीर मेडिकल इमरजेंसी',
          },
          detail: {
            en: 'Rapid stabilization for stroke, severe breathlessness, chest pain, and poisoning.',
            hi: 'अचानक बेहोशी, सीने में दर्द, सांस फूलना और जहर के मामलों में तुरंत इलाज।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'Do I need a prior appointment for an emergency visit?',
            hi: 'क्या आपातकालीन स्थिति में आने के लिए पहले से अपॉइंटमेंट लेना जरूरी है?',
          },
          a: {
            en: 'No. Walk into our ground-floor Emergency Bay 24×7 or call our emergency helpline immediately.',
            hi: 'नहीं। आप 24×7 सीधे ग्राउंड फ्लोर इमरजेंसी वार्ड में आ सकते हैं या इमरजेंसी नंबर पर कॉल कर सकते हैं।',
          },
        },
      ],
      opdSchedule: {
        en: 'Open 24 Hours / 7 Days a Week',
        hi: '24 घंटे / सातों दिन खुला',
      },
      imageLabel: {
        en: '24×7 Trauma & Emergency Bay Photo Placeholder',
        hi: '24×7 ट्रॉमा एवं इमरजेंसी फोटो प्लेसहोल्डर',
      },
    },
    {
      id: 'urology-stone',
      number: '05',
      icon: 'Droplets',
      name: {
        en: 'Urology & Stone Clinic',
        hi: 'यूरोलॉजी एवं स्टोन क्लिनिक',
      },
      shortDesc: {
        en: 'Laser & endoscopic treatment for kidney stones, ureteric stones, prostate enlargement (TURP), and urinary disorders.',
        hi: 'किडनी की पथरी, प्रोस्टेट (TURP) और मूत्र रोगों का लेजर एवं दूरबीन से बिना चीरे के इलाज।',
      },
      overview: {
        en: 'Our specialized Urology & Stone Clinic offers scarless endoscopic and laser procedures (PCNL, URS, RIRS, TURP) for kidney stones, prostate gland enlargement, and urinary tract conditions.',
        hi: 'यूरोलॉजी एवं स्टोन क्लिनिक में किडनी और पेशाब की नली की पथरी, बढ़े हुए प्रोस्टेट (TURP) और पेशाब की रुकावट का लेजर व दूरबीन विधि से सफल इलाज किया जाता है।',
      },
      treatments: [
        {
          title: {
            en: 'PCNL, URS & Laser Kidney Stone Removal',
            hi: 'किडनी एवं यूरेटर की पथरी का लेजर/दूरबीन ऑपरेशन',
          },
          detail: {
            en: 'Endoscopic fragmentation and removal of kidney and ureteric stones without open cuts.',
            hi: 'बिना बड़े चीरे के लेजर और दूरबीन से पथरी निकालना।',
          },
        },
        {
          title: {
            en: 'Endoscopic Prostate Surgery (TURP)',
            hi: 'प्रोस्टेट ग्रंथि का दूरबीन से ऑपरेशन (TURP)',
          },
          detail: {
            en: 'Safe scarless relief for elderly patients with enlarged prostate and urinary retention.',
            hi: 'बढ़े हुए प्रोस्टेट और पेशाब रुकने की समस्या का दूरबीन द्वारा स्थायी समाधान।',
          },
        },
        {
          title: {
            en: 'UTI, Urethral Stricture & Bladder Care',
            hi: 'पेशाब में जलन, रुकावट एवं ब्लैडर केयर',
          },
          detail: {
            en: 'Complete evaluation and treatment for recurrent urinary infections and strictures.',
            hi: 'पेशाब के बार-बार इन्फेक्शन और नली की सिकुड़न का इलाज।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'Is kidney stone laser surgery stitchless?',
            hi: 'क्या किडनी स्टोन लेजर सर्जरी में टांके नहीं लगते?',
          },
          a: {
            en: 'Yes, endoscopic URS/RIRS laser procedures are performed through the natural urinary passage with no external stitches.',
            hi: 'हाँ, URS/RIRS लेजर प्रक्रिया प्राकृतिक मार्ग से की जाती है जिसमें बाहर कोई चीरा या टांका नहीं लगता।',
          },
        },
      ],
      opdSchedule: {
        en: 'Mon – Sat: 11:00 AM – 5:00 PM',
        hi: 'सोम – शनि: सुबह 11:00 – शाम 5:00',
      },
      imageLabel: {
        en: 'Urology & Stone Clinic Photo Placeholder',
        hi: 'यूरोलॉजी एवं स्टोन क्लिनिक फोटो प्लेसहोल्डर',
      },
    },
    {
      id: 'cardiology',
      number: '06',
      icon: 'HeartPulse',
      name: {
        en: 'Cardiology',
        hi: 'कार्डियोलॉजी',
      },
      shortDesc: {
        en: 'Heart checkups, ECG, 2D Echo, hypertension, chest pain management, and cardiac ICU care.',
        hi: 'हृदय जांच, ईसीजी, 2D इको, हाई ब्लड प्रेशर, सीने में दर्द और कार्डियक आईसीयू देखभाल।',
      },
      overview: {
        en: 'Our Cardiology department provides non-invasive cardiac diagnostics, 24×7 cardiac ICU monitoring, and evidence-based medical management for hypertension, chest pain, heart failure, and arrhythmias.',
        hi: 'कार्डियोलॉजी विभाग में ईसीजी, 2D इको, 24×7 कार्डियक आईसीयू मॉनिटरिंग और हाई बीपी, सीने में दर्द, हार्ट फेल्योर व धड़कन की अनियमितता का सटीक उपचार उपलब्ध है।',
      },
      treatments: [
        {
          title: {
            en: 'ECG & 2D Echocardiography Diagnostics',
            hi: 'ईसीजी (ECG) एवं 2D इकोकार्डियोग्राफी जांच',
          },
          detail: {
            en: 'Accurate bedside and outpatient heart rhythm and valve function assessment.',
            hi: 'हृदय की धड़कन, पंपिंग क्षमता और वाल्व की सटीक जांच।',
          },
        },
        {
          title: {
            en: 'Hypertension, Lipid & Chest Pain Clinic',
            hi: 'हाई बीपी, कोलेस्ट्रॉल और सीने में दर्द का इलाज',
          },
          detail: {
            en: 'Long-term blood pressure control and angina stabilization.',
            hi: 'उच्च रक्तचाप, कोलेस्ट्रॉल और एंजाइना (सीने के दर्द) का विशेषज्ञ प्रबंधन।',
          },
        },
        {
          title: {
            en: 'Heart Failure & Post-Cardiac ICU Care',
            hi: 'हार्ट फेल्योर एवं कार्डियक आईसीयू देखभाल',
          },
          detail: {
            en: 'Dedicated ICU monitoring for acute cardiac events and breathlessness.',
            hi: 'हार्ट अटैक या सांस फूलने की गंभीर स्थिति में कार्डियक आईसीयू देखरेख।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'Are ECG and 2D Echo tests done inside the hospital?',
            hi: 'क्या अस्पताल के अंदर ही ईसीजी और 2D इको जांच होती है?',
          },
          a: {
            en: 'Yes, ECG is available 24×7 and 2D Echo is performed during scheduled cardiology hours.',
            hi: 'हाँ, ईसीजी 24×7 उपलब्ध है और निर्धारित समय पर 2D इको जांच अस्पताल में ही की जाती है।',
          },
        },
      ],
      opdSchedule: {
        en: 'Mon – Sat: 10:00 AM – 4:00 PM',
        hi: 'सोम – शनि: सुबह 10:00 – शाम 4:00',
      },
      imageLabel: {
        en: 'Cardiology & Echo Diagnostics Photo Placeholder',
        hi: 'कार्डियोलॉजी विभाग फोटो प्लेसहोल्डर',
      },
    },
    {
      id: 'neurosurgery-neurology',
      number: '07',
      icon: 'Brain',
      name: {
        en: 'Neurosurgery & Neurology',
        hi: 'न्यूरोसर्जरी एवं न्यूरोलॉजी',
      },
      shortDesc: {
        en: 'Head injury & brain hemorrhage surgery, stroke paralysis care, epilepsy, migraine, and spine nerve care.',
        hi: 'सिर की चोट, ब्रेन हेमरेज सर्जरी, लकवा (स्ट्रोक), मिर्गी, माइग्रेन और नसों के रोगों का इलाज।',
      },
      overview: {
        en: 'Equipped to manage traumatic head injuries, brain hemorrhage, acute stroke paralysis, seizures, chronic migraine, and spinal nerve compression with dedicated Neuro-ICU support.',
        hi: 'न्यूरोसर्जरी एवं न्यूरोलॉजी विभाग में सिर की गंभीर चोट, ब्रेन हेमरेज, लकवा (पैरालिसिस), मिर्गी के दौरे, माइग्रेन और रीढ़ की नस दबने का आधुनिक इलाज व न्यूरो-आईसीयू सुविधा उपलब्ध है।',
      },
      treatments: [
        {
          title: {
            en: 'Head Injury & Brain Hemorrhage Surgery',
            hi: 'सिर की चोट और ब्रेन हेमरेज की सर्जरी',
          },
          detail: {
            en: '24×7 emergency craniotomy and clot evacuation for traumatic brain injuries.',
            hi: 'दुर्घटना या हाई बीपी से दिमाग में जमे खून (क्लॉट) की जीवनरक्षक सर्जरी।',
          },
        },
        {
          title: {
            en: 'Stroke, Paralysis & Epilepsy Management',
            hi: 'लकवा (स्ट्रोक) और मिर्गी का इलाज',
          },
          detail: {
            en: 'Early stroke care, seizure control, and neuro-rehabilitation.',
            hi: 'लकवा और मिर्गी के दौरों का समय पर सटीक उपचार एवं रिहैबिलिटेशन।',
          },
        },
        {
          title: {
            en: 'Migraine, Vertigo & Spine Nerve Care',
            hi: 'माइग्रेन, चक्कर आना और नसों की कमजोरी',
          },
          detail: {
            en: 'Outpatient treatment for chronic headache, cervical/lumbar radiculopathy, and neuropathy.',
            hi: 'पुराना सिरदर्द, गर्दन/कमर की नस दबना और हाथ-पैर में झुनझुनी का इलाज।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'What should we do first if someone shows sudden signs of stroke or paralysis?',
            hi: 'यदि किसी को अचानक लकवा (स्ट्रोक) के लक्षण दिखें तो सबसे पहले क्या करें?',
          },
          a: {
            en: 'Bring the patient to our 24×7 Emergency unit immediately—early treatment in the golden hour prevents permanent disability.',
            hi: 'मरीज को बिना देरी किए तुरंत हमारे 24×7 इमरजेंसी विभाग में लाएं—शुरुआती घंटों में इलाज से स्थायी विकलांगता से बचा जा सकता है।',
          },
        },
      ],
      opdSchedule: {
        en: 'Mon – Sat: 11:00 AM – 6:00 PM',
        hi: 'सोम – शनि: सुबह 11:00 – शाम 6:00',
      },
      imageLabel: {
        en: 'Neurosurgery & Neuro ICU Photo Placeholder',
        hi: 'न्यूरोसर्जरी एवं न्यूरो आईसीयू फोटो प्लेसहोल्डर',
      },
    },
    {
      id: 'endocrinology',
      number: '08',
      icon: 'ShieldPlus',
      name: {
        en: 'Endocrinology',
        hi: 'एंडोक्राइनोलॉजी',
      },
      shortDesc: {
        en: 'Specialized management of diabetes, thyroid disorders, obesity, PCOD, and hormonal imbalances.',
        hi: 'डायबिटीज (शुगर), थायरॉइड, मोटापा, पीसीओडी और हार्मोनल असंतुलन का विशेषज्ञ इलाज।',
      },
      overview: {
        en: 'Comprehensive outpatient and inpatient care for Type 1 & Type 2 diabetes, gestational diabetes, thyroid disorders, metabolic syndrome, osteoporosis, and complex endocrine conditions.',
        hi: 'एंडोक्राइनोलॉजी विभाग में अनियंत्रित डायबिटीज (शुगर), गर्भावस्था की शुगर, थायरॉइड, मोटापा, हड्डियों की कमजोरी और हार्मोन से जुड़ी बीमारियों का विशेषज्ञ उपचार किया जाता है।',
      },
      treatments: [
        {
          title: {
            en: 'Diabetes & Insulin Optimization Clinic',
            hi: 'डायबिटीज (शुगर) एवं इंसुलिन प्रबंधन',
          },
          detail: {
            en: 'Blood sugar control, HbA1c monitoring, diet counseling, and diabetic complication prevention.',
            hi: 'शुगर नियंत्रण, इंसुलिन डोज़ सेटिंग और डायबिटीज से किडनी/आंखों की सुरक्षा।',
          },
        },
        {
          title: {
            en: 'Thyroid Disorder Clinic (Hypo & Hyperthyroidism)',
            hi: 'थायरॉइड रोग क्लिनिक',
          },
          detail: {
            en: 'Accurate hormone titration for thyroid swelling, weight changes, and pregnancy thyroid care.',
            hi: 'थायरॉइड की कमी या अधिकता और गर्भावस्था में थायरॉइड का सटीक इलाज।',
          },
        },
        {
          title: {
            en: 'Obesity, Calcium & Hormonal Disorders',
            hi: 'मोटापा, कैल्शियम एवं हार्मोन विकार',
          },
          detail: {
            en: 'Evaluation of metabolic weight gain, osteoporosis, and growth or adrenal hormone issues.',
            hi: 'मोटापा, हड्डियों की कमजोरी (ऑस्टियोपोरोसिस) और हार्मोन असंतुलन की जांच व इलाज।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'Should I come fasting for a diabetes or thyroid consultation?',
            hi: 'क्या शुगर या थायरॉइड जांच के लिए खाली पेट आना चाहिए?',
          },
          a: {
            en: 'Fasting (8–10 hours water only) is helpful if fasting blood sugar or lipid profile tests are needed.',
            hi: 'यदि फास्टिंग शुगर या लिपिड प्रोफाइल जांच करानी हो तो 8–10 घंटे खाली पेट आना बेहतर होता है।',
          },
        },
      ],
      opdSchedule: {
        en: 'Mon – Sat: 10:30 AM – 4:30 PM',
        hi: 'सोम – शनि: सुबह 10:30 – शाम 4:30',
      },
      imageLabel: {
        en: 'Diabetes & Endocrinology Clinic Photo Placeholder',
        hi: 'डायबिटीज एवं एंडोक्राइनोलॉजी फोटो प्लेसहोल्डर',
      },
    },
    {
      id: 'gastroenterology',
      number: '09',
      icon: 'Stethoscope',
      name: {
        en: 'Gastroenterology',
        hi: 'गैस्ट्रोएंटेरोलॉजी',
      },
      shortDesc: {
        en: 'Treatment and endoscopy for acidity, ulcers, fatty liver, jaundice, hepatitis, pancreatitis, and GI disorders.',
        hi: 'गैस, एसिडिटी, अल्सर, फैटी लिवर, पीलिया, हेपेटाइटिस और पेट के रोगों का इलाज एवं एंडोस्कोपी।',
      },
      overview: {
        en: 'Dedicated to digestive, liver, and biliary health. We diagnose and treat chronic gastritis, peptic ulcers, fatty liver, jaundice, viral hepatitis, cirrhosis, IBS, and pancreatitis.',
        hi: 'पेट, आंत और लिवर के रोगों का विशेषज्ञ केंद्र। यहाँ पुरानी गैस/एसिडिटी, अल्सर, फैटी लिवर, पीलिया (जॉन्डिस), हेपेटाइटिस, लिवर सिरोसिस और पैंक्रियाटाइटिस का इलाज होता है।',
      },
      treatments: [
        {
          title: {
            en: 'Upper GI Endoscopy & Ulcer Care',
            hi: 'अपर जीआई एंडोस्कोपी एवं अल्सर उपचार',
          },
          detail: {
            en: 'Diagnostic and therapeutic endoscopy for reflux, ulcers, difficulty swallowing, and GI bleeding.',
            hi: 'पेट के अल्सर, सीने में जलन और खून की उल्टी की जांच व एंडोस्कोपी।',
          },
        },
        {
          title: {
            en: 'Fatty Liver, Jaundice & Hepatitis Clinic',
            hi: 'फैटी लिवर, पीलिया और हेपेटाइटिस क्लिनिक',
          },
          detail: {
            en: 'Comprehensive medical care for Hepatitis B/C, alcoholic liver disease, and cirrhosis.',
            hi: 'हेपेटाइटिस बी/सी, फैटी लिवर और लिवर की सूजन का विशेषज्ञ उपचार।',
          },
        },
        {
          title: {
            en: 'IBS, Colitis & Pancreatitis Management',
            hi: 'आंत की सूजन (IBS) और पैंक्रियाटाइटिस इलाज',
          },
          detail: {
            en: 'Targeted treatment for chronic abdominal pain, indigestion, constipation, and pancreatitis.',
            hi: 'पुराना पेट दर्द, कब्ज, लूज मोशन और अग्न्याशय की सूजन का इलाज।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'How long does an Upper GI Endoscopy procedure take?',
            hi: 'एंडोस्कोपी जांच में कितना समय लगता है?',
          },
          a: {
            en: 'The procedure itself takes 10–15 minutes on an empty stomach, and patients go home the same day.',
            hi: 'खाली पेट यह जांच मात्र 10–15 मिनट में हो जाती है और मरीज उसी दिन घर जा सकता है।',
          },
        },
      ],
      opdSchedule: {
        en: 'Mon – Sat: 10:00 AM – 5:00 PM',
        hi: 'सोम – शनि: सुबह 10:00 – शाम 5:00',
      },
      imageLabel: {
        en: 'Gastroenterology & Endoscopy Suite Photo Placeholder',
        hi: 'गैस्ट्रोएंटेरोलॉजी एवं एंडोस्कोपी फोटो प्लेसहोल्डर',
      },
    },
    {
      id: 'orthopedic-spine',
      number: '10',
      icon: 'Bone',
      name: {
        en: 'Orthopedic & Spine Surgery',
        hi: 'हड्डी एवं स्पाइन सर्जरी',
      },
      shortDesc: {
        en: 'Fracture fixation, knee & hip joint replacement, slip disc, sciatica, arthritis, and spine surgery.',
        hi: 'हड्डी टूटने (फ्रैक्चर), घुटना व कूल्हा प्रत्यारोपण, स्लिप डिस्क, साइटिका और गठिया का इलाज।',
      },
      overview: {
        en: 'Our Orthopedic & Spine Surgery department handles C-arm guided complex fracture fixation, total knee and hip replacement, spine disc decompression, arthritis management, and physiotherapy rehabilitation.',
        hi: 'हड्डी एवं स्पाइन सर्जरी विभाग में सी-आर्म (C-Arm) मशीन की मदद से फ्रैक्चर का ऑपरेशन, घुटना एवं कूल्हा रिप्लेसमेंट, स्लिप डिस्क, कमर दर्द और गठिया का आधुनिक इलाज किया जाता है।',
      },
      treatments: [
        {
          title: {
            en: 'C-Arm Guided Trauma & Fracture Surgery',
            hi: 'सी-आर्म द्वारा टूटी हड्डियों (फ्रैक्चर) का ऑपरेशन',
          },
          detail: {
            en: 'Internal fixation with plates, nails, and screws for rapid bone healing and mobility.',
            hi: 'प्लेट, रॉड और स्क्रू द्वारा जटिल फ्रैक्चर का सटीक ऑपरेशन।',
          },
        },
        {
          title: {
            en: 'Knee & Hip Joint Replacement',
            hi: 'घुटना और कूल्हा प्रत्यारोपण (Joint Replacement)',
          },
          detail: {
            en: 'Pain-free mobility restoration for severe osteoarthritis and joint damage.',
            hi: 'गंभीर गठिया और घुटने/कूल्हे के घिसने पर सफल जॉइंट रिप्लेसमेंट सर्जरी।',
          },
        },
        {
          title: {
            en: 'Slip Disc, Sciatica & Spine Surgery',
            hi: 'स्लिप डिस्क, साइटिका और रीढ़ की हड्डी का इलाज',
          },
          detail: {
            en: 'Non-surgical and micro-surgical relief for chronic back pain and spinal nerve compression.',
            hi: 'कमर दर्द, स्लिप डिस्क और साइटिका का गैर-सर्जिकल एवं माइक्रो-सर्जिकल उपचार।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'Are digital X-ray and plaster services available 24×7 for fractures?',
            hi: 'क्या फ्रैक्चर के लिए 24×7 डिजिटल एक्स-रे और प्लास्टर की सुविधा उपलब्ध है?',
          },
          a: {
            en: 'Yes, emergency fracture splinting, plaster, digital X-ray, and trauma ortho care are available 24×7.',
            hi: 'हाँ, हड्डी टूटने पर 24×7 डिजिटल एक्स-रे, प्लास्टर और आपातकालीन हड्डी रोग उपचार उपलब्ध है।',
          },
        },
      ],
      opdSchedule: {
        en: 'Mon – Sat: 9:30 AM – 7:00 PM',
        hi: 'सोम – शनि: सुबह 9:30 – शाम 7:00',
      },
      imageLabel: {
        en: 'Orthopedic & Spine Surgery OT Photo Placeholder',
        hi: 'हड्डी एवं स्पाइन सर्जरी फोटो प्लेसहोल्डर',
      },
    },
    {
      id: 'nephrology',
      number: '11',
      icon: 'HeartHandshake',
      name: {
        en: 'Nephrology',
        hi: 'नेफ्रोलॉजी',
      },
      shortDesc: {
        en: 'Hemodialysis support, acute & chronic kidney disease (CKD) management, and diabetic kidney care.',
        hi: 'हेमोडायलिसिस सुविधा, किडनी रोग (CKD), क्रिएटिनिन नियंत्रण और डायबिटिक किडनी केयर।',
      },
      overview: {
        en: 'Dedicated kidney care center offering safe hemodialysis, management of Acute Kidney Injury (AKI) and Chronic Kidney Disease (CKD), creatinine control, and hypertension-related renal care.',
        hi: 'नेफ्रोलॉजी विभाग में किडनी की कार्यक्षमता कम होने (CKD), क्रिएटिनिन और यूरिया बढ़ने, शरीर में सूजन और सुरक्षित हेमोडायलिसिस की संपूर्ण सुविधा उपलब्ध है।',
      },
      treatments: [
        {
          title: {
            en: 'Safe & Hygienic Hemodialysis Unit',
            hi: 'आधुनिक एवं सुरक्षित हेमोडायलिसिस यूनिट',
          },
          detail: {
            en: 'RO-purified hemodialysis beds with trained dialysis technicians and cardiac monitoring.',
            hi: 'प्रशिक्षित तकनीशियन और मॉनिटरिंग के साथ स्वच्छ डायलिसिस सुविधा।',
          },
        },
        {
          title: {
            en: 'Chronic Kidney Disease (CKD) & Creatinine Control',
            hi: 'क्रोनिक किडनी डिजीज (CKD) और क्रिएटिनिन नियंत्रण',
          },
          detail: {
            en: 'Medical management and renal diet plans to slow kidney disease progression.',
            hi: 'दवाओं और किडनी डाइट चार्ट द्वारा क्रिएटिनिन नियंत्रण और किडनी की सुरक्षा।',
          },
        },
        {
          title: {
            en: 'Diabetic & Hypertensive Kidney Care',
            hi: 'शुगर और हाई बीपी से होने वाले किडनी रोग का इलाज',
          },
          detail: {
            en: 'Early detection of proteinuria, swelling, and electrolyte imbalances.',
            hi: 'पेशाब में प्रोटीन आना, पैरों/चेहरे पर सूजन और इलेक्ट्रोलाइट असंतुलन का इलाज।',
          },
        },
      ],
      faqs: [
        {
          q: {
            en: 'Is emergency dialysis available for critical ICU patients?',
            hi: 'क्या गंभीर आईसीयू मरीजों के लिए आपातकालीन डायलिसिस उपलब्ध है?',
          },
          a: {
            en: 'Yes, both routine outpatient hemodialysis and inpatient/ICU dialysis support are available.',
            hi: 'हाँ, सामान्य ओपीडी डायलिसिस और भर्ती/आईसीयू मरीजों के लिए डायलिसिस सुविधा उपलब्ध है।',
          },
        },
      ],
      opdSchedule: {
        en: 'Mon – Sat: 10:00 AM – 5:00 PM (Dialysis Daily)',
        hi: 'सोम – शनि: सुबह 10:00 – शाम 5:00 (डायलिसिस प्रतिदिन)',
      },
      imageLabel: {
        en: 'Nephrology & Dialysis Unit Photo Placeholder',
        hi: 'नेफ्रोलॉजी एवं डायलिसिस यूनिट फोटो प्लेसहोल्डर',
      },
    },
  ],

  doctors: [
    {
      id: 'doc-1',
      name: {
        en: 'Dr. Name 1, MBBS, MS',
        hi: 'डॉ. नाम 1, एमबीबीएस, एमएस',
      },
      qualification: {
        en: 'MBBS, MS (General Surgery)',
        hi: 'MBBS, MS (जनरल सर्जरी)',
      },
      designation: {
        en: 'Senior Consultant – General Surgery',
        hi: 'सीनियर कंसल्टेंट – जनरल सर्जरी',
      },
      departmentId: 'general-surgery',
      experience: {
        en: '12+ Years Experience',
        hi: '12+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Senior General Surgeon specializing in hernia repair, appendectomy, gallbladder surgery, thyroid procedures, and abdominal emergencies.',
        hi: 'हर्निया, अपेंडिक्स, पित्त की थैली, थायरॉइड और पेट की आपातकालीन सर्जरी के अनुभवी सीनियर जनरल सर्जन (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 10:00 AM – 2:00 PM & 5:00 PM – 7:00 PM',
        hi: 'सोम – शनि | सुबह 10:00 – 2:00 एवं शाम 5:00 – 7:00',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
    {
      id: 'doc-2',
      name: {
        en: 'Dr. Name 2, MBBS, MD',
        hi: 'डॉ. नाम 2, एमबीबीएस, एमडी',
      },
      qualification: {
        en: 'MBBS, MD (Obs & Gynae)',
        hi: 'MBBS, MD (प्रसूति एवं स्त्री रोग)',
      },
      designation: {
        en: 'Senior Consultant – Obs & Gynae',
        hi: 'सीनियर कंसल्टेंट – प्रसूति एवं स्त्री रोग',
      },
      departmentId: 'obs-gynae',
      experience: {
        en: '10+ Years Experience',
        hi: '10+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Senior Obstetrician & Gynaecologist experienced in painless normal delivery, C-section, high-risk pregnancy, PCOD, and fibroid surgery.',
        hi: 'नॉर्मल एवं सिजेरियन डिलीवरी, हाई-रिस्क प्रेग्नेंसी, पीसीओडी और स्त्री रोग सर्जरी की अनुभवी विशेषज्ञ (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 10:30 AM – 3:00 PM & 5:00 PM – 8:00 PM',
        hi: 'सोम – शनि | सुबह 10:30 – 3:00 एवं शाम 5:00 – 8:00',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
    {
      id: 'doc-3',
      name: {
        en: 'Dr. Name 3, MBBS, MS, FMAS',
        hi: 'डॉ. नाम 3, एमबीबीएस, एमएस, एफएमएएस',
      },
      qualification: {
        en: 'MBBS, MS, FMAS (GI & Laparoscopic Surgery)',
        hi: 'MBBS, MS, FMAS (लेप्रोस्कोपिक सर्जरी)',
      },
      designation: {
        en: 'Consultant – GI & Laparoscopic Surgery',
        hi: 'कंसल्टेंट – जीआई एवं दूरबीन सर्जरी',
      },
      departmentId: 'gi-laparoscopic',
      experience: {
        en: '11+ Years Experience',
        hi: '11+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Minimal Access & GI Surgeon performing keyhole laparoscopic gallbladder, appendix, and hernia surgeries with rapid recovery.',
        hi: 'दूरबीन विधि द्वारा पित्त की पथरी, अपेंडिक्स और हर्निया की सर्जरी के विशेषज्ञ सर्जन (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 11:00 AM – 4:00 PM',
        hi: 'सोम – शनि | सुबह 11:00 – शाम 4:00',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
    {
      id: 'doc-4',
      name: {
        en: 'Dr. Name 4, MBBS, MD',
        hi: 'डॉ. नाम 4, एमबीबीएस, एमडी',
      },
      qualification: {
        en: 'MBBS, MD (Emergency & Critical Care)',
        hi: 'MBBS, MD (इमरजेंसी एवं क्रिटिकल केयर)',
      },
      designation: {
        en: 'Head – Accidental & Trauma Emergencies',
        hi: 'प्रमुख – आकस्मिक एवं ट्रॉमा इमरजेंसी',
      },
      departmentId: 'trauma-emergency',
      experience: {
        en: '9+ Years Experience',
        hi: '9+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Critical Care & Trauma Specialist leading 24×7 accident resuscitation, ventilator management, and acute emergency care.',
        hi: '24×7 सड़क दुर्घटना, वेंटिलेटर आईसीयू और आकस्मिक चिकित्सा के विशेषज्ञ डॉक्टर (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 9:00 AM – 5:00 PM (24×7 Emergency Unit)',
        hi: 'सोम – शनि | सुबह 9:00 – शाम 5:00 (24×7 इमरजेंसी)',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
    {
      id: 'doc-5',
      name: {
        en: 'Dr. Name 5, MBBS, MS, MCh',
        hi: 'डॉ. नाम 5, एमबीबीएस, एमएस, एमसीएच',
      },
      qualification: {
        en: 'MBBS, MS, MCh (Urology)',
        hi: 'MBBS, MS, MCh (यूरोलॉजी)',
      },
      designation: {
        en: 'Consultant – Urology & Stone Clinic',
        hi: 'कंसल्टेंट – यूरोलॉजी एवं स्टोन क्लिनिक',
      },
      departmentId: 'urology-stone',
      experience: {
        en: '8+ Years Experience',
        hi: '8+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Consultant Urologist specializing in laser kidney stone treatment (URS, RIRS, PCNL) and endoscopic prostate surgery (TURP).',
        hi: 'किडनी स्टोन लेजर सर्जरी (URS, PCNL) और प्रोस्टेट के दूरबीन ऑपरेशन (TURP) के विशेषज्ञ (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 12:00 PM – 4:00 PM',
        hi: 'सोम – शनि | दोपहर 12:00 – शाम 4:00',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
    {
      id: 'doc-6',
      name: {
        en: 'Dr. Name 6, MBBS, MD, DM',
        hi: 'डॉ. नाम 6, एमबीबीएस, एमडी, डीएम',
      },
      qualification: {
        en: 'MBBS, MD, DM (Cardiology)',
        hi: 'MBBS, MD, DM (कार्डियोलॉजी)',
      },
      designation: {
        en: 'Consultant Cardiologist',
        hi: 'कंसल्टेंट हृदय रोग विशेषज्ञ',
      },
      departmentId: 'cardiology',
      experience: {
        en: '10+ Years Experience',
        hi: '10+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Consultant Cardiologist providing 2D Echo diagnostics, hypertension care, chest pain evaluation, and heart failure management.',
        hi: '2D इको जांच, हाई बीपी, सीने में दर्द और हृदय रोगों के अनुभवी विशेषज्ञ (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 10:00 AM – 2:00 PM',
        hi: 'सोम – शनि | सुबह 10:00 – दोपहर 2:00',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
    {
      id: 'doc-7',
      name: {
        en: 'Dr. Name 7, MBBS, MS, MCh',
        hi: 'डॉ. नाम 7, एमबीबीएस, एमएस, एमसीएच',
      },
      qualification: {
        en: 'MBBS, MS, MCh (Neurosurgery)',
        hi: 'MBBS, MS, MCh (न्यूरोसर्जरी)',
      },
      designation: {
        en: 'Consultant – Neurosurgery & Neurology',
        hi: 'कंसल्टेंट – न्यूरोसर्जरी एवं न्यूरोलॉजी',
      },
      departmentId: 'neurosurgery-neurology',
      experience: {
        en: '9+ Years Experience',
        hi: '9+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Neurosurgeon & Neuro Specialist managing head injuries, brain hemorrhage, stroke paralysis, epilepsy, and spine nerve disorders.',
        hi: 'सिर की चोट, ब्रेन हेमरेज, लकवा (स्ट्रोक), मिर्गी और रीढ़ की नसों के विशेषज्ञ डॉक्टर (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 11:30 AM – 4:30 PM',
        hi: 'सोम – शनि | सुबह 11:30 – शाम 4:30',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
    {
      id: 'doc-8',
      name: {
        en: 'Dr. Name 8, MBBS, MD, DM',
        hi: 'डॉ. नाम 8, एमबीबीएस, एमडी, डीएम',
      },
      qualification: {
        en: 'MBBS, MD, DM (Endocrinology)',
        hi: 'MBBS, MD, DM (एंडोक्राइनोलॉजी)',
      },
      designation: {
        en: 'Consultant Endocrinologist & Diabetologist',
        hi: 'कंसल्टेंट डायबिटीज एवं हार्मोन विशेषज्ञ',
      },
      departmentId: 'endocrinology',
      experience: {
        en: '8+ Years Experience',
        hi: '8+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Endocrinologist specializing in Type 1 & Type 2 diabetes, gestational diabetes, thyroid disorders, obesity, and hormone care.',
        hi: 'डायबिटीज (शुगर), थायरॉइड, मोटापा और हार्मोनल रोगों के विशेषज्ञ डॉक्टर (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 11:00 AM – 3:30 PM',
        hi: 'सोम – शनि | सुबह 11:00 – दोपहर 3:30',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
    {
      id: 'doc-9',
      name: {
        en: 'Dr. Name 9, MBBS, MD, DM',
        hi: 'डॉ. नाम 9, एमबीबीएस, एमडी, डीएम',
      },
      qualification: {
        en: 'MBBS, MD, DM (Gastroenterology)',
        hi: 'MBBS, MD, DM (गैस्ट्रोएंटेरोलॉजी)',
      },
      designation: {
        en: 'Consultant Gastroenterologist',
        hi: 'कंसल्टेंट पेट एवं लिवर रोग विशेषज्ञ',
      },
      departmentId: 'gastroenterology',
      experience: {
        en: '10+ Years Experience',
        hi: '10+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Consultant Gastroenterologist experienced in Upper GI endoscopy, fatty liver, jaundice, hepatitis, ulcers, and digestive care.',
        hi: 'एंडोस्कोपी, फैटी लिवर, पीलिया, अल्सर और पाचन तंत्र के रोगों के विशेषज्ञ डॉक्टर (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 10:30 AM – 3:30 PM',
        hi: 'सोम – शनि | सुबह 10:30 – दोपहर 3:30',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
    {
      id: 'doc-10',
      name: {
        en: 'Dr. Name 10, MBBS, MS',
        hi: 'डॉ. नाम 10, एमबीबीएस, एमएस',
      },
      qualification: {
        en: 'MBBS, MS (Orthopedics)',
        hi: 'MBBS, MS (हड्डी एवं स्पाइन सर्जरी)',
      },
      designation: {
        en: 'Senior Consultant – Orthopedic & Spine Surgery',
        hi: 'सीनियर कंसल्टेंट – हड्डी एवं स्पाइन सर्जरी',
      },
      departmentId: 'orthopedic-spine',
      experience: {
        en: '14+ Years Experience',
        hi: '14+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Senior Orthopedic & Spine Surgeon specializing in complex trauma fractures, knee & hip replacement, slip disc, and arthritis.',
        hi: 'जटिल फ्रैक्चर, घुटना एवं कूल्हा प्रत्यारोपण, स्लिप डिस्क और कमर दर्द के सीनियर सर्जन (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 9:30 AM – 2:30 PM & 5:00 PM – 7:00 PM',
        hi: 'सोम – शनि | सुबह 9:30 – 2:30 एवं शाम 5:00 – 7:00',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
    {
      id: 'doc-11',
      name: {
        en: 'Dr. Name 11, MBBS, MD, DM',
        hi: 'डॉ. नाम 11, एमबीबीएस, एमडी, डीएम',
      },
      qualification: {
        en: 'MBBS, MD, DM (Nephrology)',
        hi: 'MBBS, MD, DM (नेफ्रोलॉजी / किडनी रोग)',
      },
      designation: {
        en: 'Consultant Nephrologist',
        hi: 'कंसल्टेंट किडनी एवं डायलिसिस विशेषज्ञ',
      },
      departmentId: 'nephrology',
      experience: {
        en: '9+ Years Experience',
        hi: '9+ वर्षों का अनुभव',
      },
      about: {
        en: 'Placeholder profile for Consultant Nephrologist managing hemodialysis, chronic kidney disease (CKD), elevated creatinine, and diabetic kidney care.',
        hi: 'हेमोडायलिसिस, क्रोनिक किडनी डिजीज (CKD) और क्रिएटिनिन नियंत्रण के विशेषज्ञ डॉक्टर (प्लेसहोल्डर प्रोफाइल)।',
      },
      opdTiming: {
        en: 'Mon – Sat | 11:00 AM – 4:00 PM',
        hi: 'सोम – शनि | सुबह 11:00 – शाम 4:00',
      },
      imageLabel: {
        en: 'Doctor Photo Placeholder',
        hi: 'डॉक्टर की फोटो यहाँ जोड़ें',
      },
    },
  ],

  // SAMPLE REVIEWS — Replace with real Google Reviews for Naqsh Multi-Speciality Hospital
  reviews: [
    {
      id: 'sample-rev-1',
      isSample: true,
      patientName: {
        en: 'Sample Patient 1 (Rajesh K.)',
        hi: 'नमूना मरीज 1 (राजेश के.)',
      },
      location: {
        en: 'Anisabad, Patna · SAMPLE',
        hi: 'अनीसाबाद, पटना · नमूना',
      },
      department: {
        en: 'GI & Laparoscopic Surgery',
        hi: 'जीआई एवं लेप्रोस्कोपिक सर्जरी',
      },
      rating: 5,
      date: {
        en: 'Sample Review',
        hi: 'नमूना समीक्षा',
      },
      comment: {
        en: '[SAMPLE REVIEW] Smooth laparoscopic gallbladder surgery experience, clean private room, and supportive nursing team at Naqsh Multi-Speciality Hospital.',
        hi: '[नमूना समीक्षा] नक़्श मल्टी-स्पेशलिटी हॉस्पिटल में दूरबीन से पित्त की थैली का सफल ऑपरेशन हुआ। साफ-सुथरे कमरे और सहयोगी नर्सिंग स्टाफ।',
      },
    },
    {
      id: 'sample-rev-2',
      isSample: true,
      patientName: {
        en: 'Sample Patient 2 (Farhana P.)',
        hi: 'नमूना मरीज 2 (फ़रहाना पी.)',
      },
      location: {
        en: 'Phulwari Sharif, Patna · SAMPLE',
        hi: 'फुलवारी शरीफ, पटना · नमूना',
      },
      department: {
        en: 'Obs & Gynae',
        hi: 'प्रसूति एवं स्त्री रोग',
      },
      rating: 5,
      date: {
        en: 'Sample Review',
        hi: 'नमूना समीक्षा',
      },
      comment: {
        en: '[SAMPLE REVIEW] Very attentive maternity and antenatal care. The doctor and 24×7 labour room staff guided our family at every step.',
        hi: '[नमूना समीक्षा] प्रसूति एवं गर्भावस्था देखभाल के लिए बहुत ही भरोसेमंद अस्पताल। डॉक्टर और स्टाफ ने हर कदम पर सही मार्गदर्शन दिया।',
      },
    },
    {
      id: 'sample-rev-3',
      isSample: true,
      patientName: {
        en: 'Sample Patient 3 (Santosh Y.)',
        hi: 'नमूना मरीज 3 (संतोष वाई.)',
      },
      location: {
        en: 'Beur, Patna · SAMPLE',
        hi: 'बेऊर, पटना · नमूना',
      },
      department: {
        en: 'Accidental & Trauma Emergencies',
        hi: 'आकस्मिक एवं ट्रॉमा इमरजेंसी',
      },
      rating: 5,
      date: {
        en: 'Sample Review',
        hi: 'नमूना समीक्षा',
      },
      comment: {
        en: '[SAMPLE REVIEW] Immediate midnight emergency response after a road accident near Anisabad. Fast X-ray, clear billing, and dedicated orthopedic care.',
        hi: '[नमूना समीक्षा] रात में सड़क दुर्घटना के बाद तुरंत इमरजेंसी उपचार मिला। त्वरित एक्स-रे, पारदर्शी बिलिंग और बेहतर हड्डी रोग देखभाल।',
      },
    },
  ],

  // 5 Home FAQ items: OPD timings, Ayushman card, emergency, reports, visiting hours
  faqs: [
    {
      id: 'faq-opd-timings',
      q: {
        en: 'What are the OPD consultation timings?',
        hi: 'ओपीडी (OPD) परामर्श का समय क्या है?',
      },
      a: {
        en: 'Outpatient (OPD) consultations run Monday to Saturday from 9:00 AM to 8:00 PM across departments. You can book your preferred slot online on the /book page.',
        hi: 'ओपीडी परामर्श सोमवार से शनिवार सुबह 9:00 बजे से रात 8:00 बजे तक उपलब्ध है। आप /book पेज से ऑनलाइन स्लॉट बुक कर सकते हैं।',
      },
    },
    {
      id: 'faq-ayushman',
      q: {
        en: 'Do you accept Ayushman Bharat or cashless health insurance cards?',
        hi: 'क्या यहाँ आयुष्मान भारत कार्ड या कैशलेस हेल्थ इंश्योरेंस की सुविधा है?',
      },
      a: {
        en: 'Please contact our reception helpdesk with your card details to verify current scheme empanelment and cashless / reimbursement eligibility for your procedure.',
        hi: 'कृपया अपने कार्ड विवरण के साथ हमारे रिसेप्शन हेल्पडेस्क से संपर्क करें ताकि आपकी सर्जरी या इलाज के लिए वर्तमान योजना/बीमा पात्रता की पुष्टि की जा सके।',
      },
    },
    {
      id: 'faq-emergency',
      q: {
        en: 'Are 24×7 emergency, trauma, and ambulance services available?',
        hi: 'क्या 24×7 आपातकालीन, ट्रॉमा और एम्बुलेंस सेवा उपलब्ध है?',
      },
      a: {
        en: 'Yes. Our ground-floor Trauma & Emergency unit, ventilator ICU, pharmacy, and ambulance desk operate 24 hours a day, 7 days a week without prior appointment.',
        hi: 'हाँ। हमारा ट्रॉमा एवं इमरजेंसी वार्ड, वेंटिलेटर आईसीयू, फार्मेसी और एम्बुलेंस सेवा सप्ताह के सातों दिन, 24 घंटे बिना किसी पूर्व अपॉइंटमेंट के उपलब्ध है।',
      },
    },
    {
      id: 'faq-reports',
      q: {
        en: 'How and when can I collect my blood test or X-ray/USG reports?',
        hi: 'खून की जांच या एक्स-रे/अल्ट्रासाउंड की रिपोर्ट कब और कैसे मिलती है?',
      },
      a: {
        en: 'Routine blood tests and digital X-ray reports are delivered the same day at the ground-floor diagnostic counter, and urgent reports are shared directly with your consulting doctor.',
        hi: 'सामान्य रक्त जांच और डिजिटल एक्स-रे की रिपोर्ट उसी दिन ग्राउंड-फ्लोर डायग्नोस्टिक काउंटर से प्राप्त की जा सकती है।',
      },
    },
    {
      id: 'faq-visiting-hours',
      q: {
        en: 'What are the inpatient visiting hours for admitted patients?',
        hi: 'भर्ती मरीजों से मिलने (Visiting Hours) का समय क्या है?',
      },
      a: {
        en: 'General ward and private room visiting hours are 11:00 AM – 1:00 PM and 5:00 PM – 7:00 PM. Only one attendant pass is permitted in the ICU during designated briefing slots.',
        hi: 'भर्ती मरीजों से मिलने का समय सुबह 11:00 से दोपहर 1:00 बजे और शाम 5:00 से 7:00 बजे तक है। संक्रमण से बचाव के लिए आईसीयू में केवल निर्धारित समय पर प्रवेश अनुमत है।',
      },
    },
  ],

  gallery: [
    {
      id: 'gal-1',
      category: 'building',
      categoryLabel: { en: 'Hospital Building', hi: 'अस्पताल भवन' },
      title: {
        en: 'Hospital Front Exterior View',
        hi: 'अस्पताल का बाहरी मुख्य दृश्य',
      },
      desc: {
        en: 'Main building facade at Ali Nagar Colony, Anisabad, Patna',
        hi: 'अली नगर कॉलोनी, अनीसाबाद, पटना स्थित अस्पताल का मुख्य भवन',
      },
    },
    {
      id: 'gal-2',
      category: 'reception',
      categoryLabel: { en: 'OPD & Reception', hi: 'ओपीडी एवं रिसेप्शन' },
      title: {
        en: 'Main Reception & Waiting Lounge',
        hi: 'मुख्य रिसेप्शन एवं प्रतीक्षालय',
      },
      desc: {
        en: 'Patient registration desk and spacious ground-floor waiting area',
        hi: 'मरीज पंजीकरण काउंटर और स्वच्छ बैठने की व्यवस्था',
      },
    },
    {
      id: 'gal-3',
      category: 'ot-icu',
      categoryLabel: { en: 'ICU & Modular OT', hi: 'आईसीयू एवं ओटी' },
      title: {
        en: 'Modular Operation Theatre',
        hi: 'मॉड्यूलर ऑपरेशन थिएटर',
      },
      desc: {
        en: 'Equipped with HD laparoscopic tower, C-arm, and laminar airflow',
        hi: 'एचडी लेप्रोस्कोपिक मशीन, सी-आर्म और लैमिनार एयरफ्लो से सुसज्जित',
      },
    },
    {
      id: 'gal-4',
      category: 'ot-icu',
      categoryLabel: { en: 'ICU & Modular OT', hi: 'आईसीयू एवं ओटी' },
      title: {
        en: '24×7 Intensive Care Unit (ICU)',
        hi: '24×7 गहन चिकित्सा कक्ष (ICU)',
      },
      desc: {
        en: 'Ventilator-equipped critical care beds with multi-para monitors',
        hi: 'वेंटिलेटर और मल्टी-पैरामीटर मॉनिटर युक्त आईसीयू बेड',
      },
    },
    {
      id: 'gal-5',
      category: 'rooms',
      categoryLabel: { en: 'Rooms & Wards', hi: 'कमरे एवं वार्ड' },
      title: {
        en: 'Deluxe AC Private Room',
        hi: 'डीलक्स एसी प्राइवेट रूम',
      },
      desc: {
        en: 'Hygienic private recovery room with attendant couch',
        hi: 'अटेंडेंट बेड और अटैच बाथरूम के साथ स्वच्छ प्राइवेट कमरा',
      },
    },
    {
      id: 'gal-6',
      category: 'diagnostics',
      categoryLabel: { en: 'Emergency & Lab', hi: 'इमरजेंसी एवं लैब' },
      title: {
        en: '24×7 Emergency & Trauma Bay',
        hi: '24×7 इमरजेंसी एवं ट्रॉमा वार्ड',
      },
      desc: {
        en: 'Ground-floor rapid triage and trauma resuscitation bay',
        hi: 'ग्राउंड फ्लोर पर आकस्मिक उपचार एवं ट्रॉमा बेड',
      },
    },
  ],
};
