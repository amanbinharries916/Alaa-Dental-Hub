export type Lang = "en" | "ar";

const translations = {
  en: {
    dir: "ltr" as const,
    lang: "en",

    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      reviews: "Reviews",
      gallery: "Gallery",
      contact: "Contact",
      book: "Book Appointment",
    },

    hero: {
      badge: "El Shorouk, Cairo — Now Accepting Patients",
      h1a: "Premium Dental Care",
      h1b: "Designed Around",
      h1c: "Your Comfort.",
      sub: "Experience gentle, advanced dentistry in a calm and welcoming environment. Trusted by 87+ patients — locally and internationally.",
      cta1: "Book Appointment",
      cta2: "Call Now",
      scroll: "Scroll",
      badges: ["5.0 Rating", "Sterilized Environment", "Gentle Care", "Modern Equipment"],
    },

    trust: {
      stats: [
        { value: 87, suffix: "+", label: "Happy Patients", sub: "Verified Reviews" },
        { value: 5.0, suffix: "★", label: "Patient Rating", sub: "Average Score" },
        { value: 100, suffix: "%", label: "Sterilization", sub: "Zero Compromise" },
        { value: 10, suffix: "+", label: "Years Experience", sub: "Professional Care" },
      ],
    },

    about: {
      badge: "About the Clinic",
      h2a: "A Practice Built on",
      h2b: "Trust, Comfort",
      h2c: "& Precision.",
      p1: "At Dr. Karim Alaa Dental Hub, we believe that exceptional dental care begins before the treatment room. From the moment you step in, our calm and welcoming atmosphere is designed to ease any apprehension and make you feel completely at home.",
      p2: "Dr. Karim Alaa combines years of professional expertise with a genuinely gentle touch — using only the most advanced dental technology to deliver precise, comfortable results. Whether you're here for a routine check-up or a full smile makeover, you'll receive the same level of care, attention, and respect.",
      p3: "Located in El Shorouk, Cairo, our clinic serves families, professionals, and international patients who refuse to compromise on quality or comfort.",
      highlights: [
        "Patient-first philosophy — every treatment is tailored to your comfort",
        "Advanced sterilization protocols that exceed international standards",
        "Gentle techniques that make even complex procedures anxiety-free",
        "Trusted by local and international patients across Cairo",
      ],
      floatingRating: "87 verified reviews",
      floatingHours: "Daily from",
      floatingTime: "10 AM",
    },

    services: {
      badge: "Our Services",
      h2: "Everything Your Smile Needs",
      sub: "Comprehensive dental care delivered with precision, warmth, and an unwavering commitment to your comfort.",
      items: [
        { title: "General Dentistry", desc: "Comprehensive check-ups and preventive care to keep your smile healthy for life." },
        { title: "Teeth Cleaning & Scaling", desc: "Professional cleaning that removes plaque and tartar with precision and comfort." },
        { title: "Cosmetic Dentistry", desc: "Tailored cosmetic treatments designed to give you a confident, natural-looking smile." },
        { title: "Teeth Whitening", desc: "Safe, effective whitening that brightens your smile several shades in a single visit." },
        { title: "Dental Fillings", desc: "Tooth-colored fillings that restore function and blend seamlessly with your smile." },
        { title: "Root Canal Treatment", desc: "Gentle, anxiety-free root canal therapy to save your natural tooth without discomfort." },
        { title: "Wisdom Tooth Extraction", desc: "Smooth, careful extractions with minimal recovery time and maximum comfort." },
        { title: "Crowns & Bridges", desc: "Custom-crafted restorations that look, feel, and function like natural teeth." },
        { title: "Smile Makeovers", desc: "Complete smile transformations using a personalized combination of cosmetic treatments." },
        { title: "Dental Consultation", desc: "Thorough, relaxed consultations where your questions are always answered fully." },
        { title: "Preventive Care", desc: "Education and treatments designed to prevent problems before they begin." },
        { title: "Emergency Dental Care", desc: "Fast, compassionate care for dental emergencies — we're here when you need us most." },
      ],
    },

    why: {
      badge: "Why Choose Us",
      h2a: "Why Patients Choose",
      h2b: "Dr. Karim Alaa",
      items: [
        { title: "Gentle Treatment Approach", desc: "Every procedure is performed with a calm, careful touch — making even complex treatments feel comfortable and stress-free." },
        { title: "Advanced Sterilization Standards", desc: "Our sterilization protocols exceed international guidelines. Your safety is never negotiated — it's the foundation of everything we do." },
        { title: "Modern Technology & Equipment", desc: "We invest in the latest dental technology so that your treatment is faster, more precise, and more comfortable than ever before." },
        { title: "Experienced Professional Care", desc: "Dr. Karim Alaa brings deep expertise and a genuine passion for dentistry — the kind of skill that only comes from years of dedicated practice." },
        { title: "Calm, Comfortable Atmosphere", desc: "From the reception to the treatment room, every detail of the clinic is designed to help you feel at ease and well cared for." },
        { title: "Trusted by International Patients", desc: "Patients from across Egypt and abroad choose us for our reputation for quality, cleanliness, and genuine human-centered care." },
      ],
    },

    reviews: {
      badge: "Patient Reviews",
      h2: "What Our Patients Say",
      ratingLine: "5.0 average · 87 reviews",
      items: [
        { name: "Ahmed M.", location: "Cairo, Egypt", review: "I've always been anxious about dental visits, but Dr. Karim made me feel completely at ease. The clinic is immaculate, the care is exceptional, and I left with a smile I'm genuinely proud of." },
        { name: "Sarah K.", location: "Dubai, UAE", review: "As an international patient visiting Cairo, I was deeply impressed by the professionalism here. The treatment was painless, the results were perfect, and the staff made me feel genuinely welcomed." },
        { name: "Michael T.", location: "London, UK", review: "The sterilization standards here are on another level. I felt completely safe and comfortable throughout my visit. Truly a world-class dental experience right here in El Shorouk." },
        { name: "Nour A.", location: "Alexandria, Egypt", review: "Dr. Karim is incredibly gentle and skilled. My smile makeover transformed not just my teeth but my confidence. I recommend this clinic to absolutely everyone I know." },
        { name: "Layla R.", location: "New Cairo, Egypt", review: "The staff is warm and professional, and the clinic feels like a luxury experience. Beautiful, spotlessly clean, and calming. I actually look forward to my check-ups now." },
      ],
    },

    gallery: {
      badge: "Our Clinic",
      h2a: "A Space Designed",
      h2b: "for Your Comfort",
      sub: "Every corner of our clinic is thoughtfully designed to feel calm, clean, and welcoming.",
      tiles: ["Modern Reception", "Treatment Suite", "Advanced Equipment", "Sterilization Room", "Consultation Room", "Patient Comfort Area"],
    },

    appointment: {
      badge: "Book Appointment",
      h2a: "Your Comfortable Smile",
      h2b: "Journey Starts Here.",
      sub: "Book your consultation today. No anxiety — just gentle, expert care.",
      form: {
        name: "Full Name",
        namePlaceholder: "Your name",
        phone: "Phone Number",
        phonePlaceholder: "+20 12 2518 8853",
        service: "Service Required",
        servicePlaceholder: "Select a service",
        date: "Preferred Date (optional)",
        message: "Message (optional)",
        messagePlaceholder: "Tell us anything that would help us prepare for your visit...",
        submit: "Request Appointment",
        submitting: "Sending...",
        successTitle: "Request Received",
        successMsg: "Thank you! We'll contact you shortly to confirm your appointment.",
        whatsappMsg: "Opening WhatsApp to send your request directly to the clinic.",
        errors: {
          name: "Please enter your full name",
          phone: "Please enter a valid phone number",
          service: "Please select a service",
        },
      },
      sidebar: {
        callLabel: "Call us directly",
        waLabel: "WhatsApp",
        waAction: "Message Us",
        waNote: "Quick replies during working hours",
        hoursLabel: "Working Hours",
        hoursValue: "Daily from 10 AM",
        hoursNote: "Including weekends",
        quote: '"The most comfortable dental experience I\'ve ever had. I\'ll never go anywhere else."',
        quoteAuthor: "— Verified Patient",
      },
      services: [
        "General Dentistry", "Teeth Cleaning & Scaling", "Cosmetic Dentistry",
        "Teeth Whitening", "Dental Fillings", "Root Canal Treatment",
        "Wisdom Tooth Extraction", "Dental Crowns & Bridges", "Smile Makeovers",
        "Dental Consultation", "Preventive Care", "Emergency Dental Care",
      ],
    },

    contact: {
      badge: "Contact & Location",
      h2: "Find Us in El Shorouk",
      sub: "Conveniently located in El Shorouk, Cairo — serving the local community and patients from across Egypt and beyond.",
      cards: [
        { title: "Our Location", lines: ["El Shorouk, Cairo Governorate", "Egypt"], linkLabel: "Get Directions" },
        { title: "Contact Number", lines: ["+20 12 2518 8853"], linkLabel: "Call Now" },
        { title: "Working Hours", lines: ["Daily from 10:00 AM", "Including weekends"], linkLabel: null },
        { title: "WhatsApp", lines: ["Quick, friendly replies", "during working hours"], linkLabel: "Message Us" },
      ],
    },

    footer: {
      tagline: "Premium dental care in El Shorouk, Cairo. Where comfort, precision, and exceptional patient care come together.",
      quickLinks: "Quick Links",
      ourServices: "Our Services",
      contactInfo: "Contact Info",
      address: "El Shorouk, Cairo Governorate, Egypt",
      hours: "Daily from 10:00 AM",
      copyright: `© ${new Date().getFullYear()} Dr. Karim Alaa Dental Hub. All rights reserved.`,
      slogan: "Premium Dental Care With Comfort & Precision",
      serviceLinks: ["General Dentistry", "Cosmetic Dentistry", "Teeth Whitening", "Root Canal Treatment", "Smile Makeovers", "Emergency Dental Care"],
    },

    mobileBookBtn: "Book Appointment",
  },

  ar: {
    dir: "rtl" as const,
    lang: "ar",

    nav: {
      home: "الرئيسية",
      about: "عن العيادة",
      services: "الخدمات",
      reviews: "آراء المرضى",
      gallery: "معرض الصور",
      contact: "تواصل معنا",
      book: "احجز موعداً",
    },

    hero: {
      badge: "الشروق، القاهرة — نستقبل المرضى الآن",
      h1a: "رعاية أسنان متميزة",
      h1b: "مصممة حول",
      h1c: "راحتك.",
      sub: "اختبر طب أسنان لطيفاً ومتقدماً في بيئة هادئة وترحيبية. موثوق به من قِبل أكثر من 87 مريضاً محلياً ودولياً.",
      cta1: "احجز موعداً",
      cta2: "اتصل الآن",
      scroll: "تمرير",
      badges: ["تقييم 5.0", "بيئة معقمة", "رعاية لطيفة", "معدات حديثة"],
    },

    trust: {
      stats: [
        { value: 87, suffix: "+", label: "مريض سعيد", sub: "تقييمات موثقة" },
        { value: 5.0, suffix: "★", label: "تقييم المرضى", sub: "متوسط التقييم" },
        { value: 100, suffix: "%", label: "معايير التعقيم", sub: "بلا تنازل" },
        { value: 10, suffix: "+", label: "سنوات الخبرة", sub: "رعاية احترافية" },
      ],
    },

    about: {
      badge: "عن العيادة",
      h2a: "عيادة مبنية على",
      h2b: "الثقة والراحة",
      h2c: "والدقة.",
      p1: "في عيادة د. كريم علاء للأسنان، نؤمن بأن الرعاية الاستثنائية تبدأ قبل غرفة العلاج. منذ اللحظة التي تدخل فيها، تم تصميم أجوانا الهادئة والترحيبية لإزالة أي قلق وجعلك تشعر بالراحة التامة.",
      p2: "يجمع د. كريم علاء بين سنوات من الخبرة المهنية ولمسة لطيفة حقيقية، مستخدماً أحدث التقنيات لتقديم نتائج دقيقة ومريحة. سواء كنت هنا لفحص روتيني أو تجميل كامل للابتسامة، ستحصل على نفس مستوى الاهتمام والرعاية والاحترام.",
      p3: "تقع عيادتنا في الشروق، القاهرة، وتخدم العائلات والمهنيين والمرضى الدوليين الذين يرفضون التنازل عن الجودة أو الراحة.",
      highlights: [
        "فلسفة المريض أولاً — كل علاج مخصص لراحتك",
        "بروتوكولات تعقيم متقدمة تتجاوز المعايير الدولية",
        "تقنيات لطيفة تجعل حتى الإجراءات المعقدة خالية من القلق",
        "موثوق به من المرضى المحليين والدوليين في جميع أنحاء القاهرة",
      ],
      floatingRating: "87 مراجعة موثقة",
      floatingHours: "يومياً من",
      floatingTime: "10 ص",
    },

    services: {
      badge: "خدماتنا",
      h2: "كل ما تحتاجه ابتسامتك",
      sub: "رعاية أسنان شاملة تُقدَّم بدقة ودفء والتزام راسخ براحتك.",
      items: [
        { title: "طب الأسنان العام", desc: "فحوصات شاملة ورعاية وقائية للحفاظ على ابتسامتك صحية مدى الحياة." },
        { title: "تنظيف وتقليح الأسنان", desc: "تنظيف احترافي يزيل الجير والترسبات بدقة وراحة." },
        { title: "طب الأسنان التجميلي", desc: "علاجات تجميلية مخصصة لمنحك ابتسامة واثقة وطبيعية المظهر." },
        { title: "تبييض الأسنان", desc: "تبييض آمن وفعال يضيء ابتسامتك عدة درجات في زيارة واحدة." },
        { title: "حشو الأسنان", desc: "حشوات بلون الأسنان تعيد الوظيفة وتمتزج بسلاسة مع ابتسامتك." },
        { title: "علاج قناة الجذر", desc: "علاج قناة الجذر اللطيف والخالي من القلق للحفاظ على أسنانك الطبيعية." },
        { title: "خلع ضرس العقل", desc: "عمليات خلع سلسة ودقيقة مع أقل وقت للتعافي وأقصى راحة." },
        { title: "التيجان والجسور", desc: "ترميمات مصممة خصيصاً تبدو وتشعر وتعمل كالأسنان الطبيعية." },
        { title: "تجميل الابتسامة", desc: "تحولات كاملة للابتسامة باستخدام مجموعة شخصية من العلاجات التجميلية." },
        { title: "استشارة الأسنان", desc: "استشارات شاملة ومريحة حيث يتم الإجابة على جميع أسئلتك بالكامل." },
        { title: "الرعاية الوقائية", desc: "تعليم وعلاجات مصممة للوقاية من المشاكل قبل أن تبدأ." },
        { title: "طوارئ الأسنان", desc: "رعاية سريعة وراحمة لحالات طوارئ الأسنان — نحن هنا عندما تحتاجنا." },
      ],
    },

    why: {
      badge: "لماذا تختارنا",
      h2a: "لماذا يختار المرضى",
      h2b: "د. كريم علاء",
      items: [
        { title: "أسلوب علاج لطيف", desc: "يتم إجراء كل إجراء بلمسة هادئة ودقيقة — مما يجعل حتى العلاجات المعقدة مريحة وخالية من التوتر." },
        { title: "معايير تعقيم متقدمة", desc: "تتجاوز بروتوكولات التعقيم لدينا الإرشادات الدولية. سلامتك لا تقبل التفاوض — إنها أساس كل ما نقوم به." },
        { title: "تقنية ومعدات حديثة", desc: "نستثمر في أحدث تقنيات طب الأسنان حتى يكون علاجك أسرع وأكثر دقة وراحة من أي وقت مضى." },
        { title: "رعاية مهنية متخصصة", desc: "يجلب د. كريم علاء خبرة عميقة وشغفاً حقيقياً بطب الأسنان — النوع من المهارة التي تأتي فقط من سنوات من الممارسة المتفانية." },
        { title: "جو هادئ ومريح", desc: "من الاستقبال إلى غرفة العلاج، كل تفصيل في العيادة مصمم لمساعدتك على الشعور بالراحة والرعاية." },
        { title: "موثوق به من المرضى الدوليين", desc: "يختارنا المرضى من جميع أنحاء مصر والخارج لسمعتنا في الجودة والنظافة والرعاية الإنسانية الحقيقية." },
      ],
    },

    reviews: {
      badge: "آراء المرضى",
      h2: "ماذا يقول مرضانا",
      ratingLine: "متوسط 5.0 · 87 تقييم",
      items: [
        { name: "أحمد م.", location: "القاهرة، مصر", review: "كنت دائماً قلقاً من زيارات طبيب الأسنان، لكن د. كريم جعلني أشعر بالراحة التامة. العيادة نظيفة للغاية، والرعاية استثنائية، وغادرت بابتسامة أفتخر بها حقاً." },
        { name: "سارة ك.", location: "دبي، الإمارات", review: "بصفتي مريضة دولية تزور القاهرة، أُبهرت بمستوى الاحترافية هنا. كان العلاج غير مؤلم، والنتائج مثالية، والموظفون جعلوني أشعر بالترحيب الحقيقي." },
        { name: "مايكل ت.", location: "لندن، المملكة المتحدة", review: "معايير التعقيم هنا على مستوى آخر. شعرت بالأمان والراحة التامة طوال زيارتي. تجربة أسنان عالمية المستوى في الشروق." },
        { name: "نور أ.", location: "الإسكندرية، مصر", review: "د. كريم لطيف ومهاري بشكل لا يصدق. تجميل ابتسامتي لم يغير أسناني فحسب بل ثقتي بنفسي. أنصح به بشدة لكل من أعرفه." },
        { name: "ليلى ر.", location: "القاهرة الجديدة، مصر", review: "الموظفون دافئون ومحترفون، والعيادة تشعر كتجربة فاخرة. جميلة ونظيفة تماماً وهادئة. أتطلع الآن إلى فحوصاتي الدورية." },
      ],
    },

    gallery: {
      badge: "عيادتنا",
      h2a: "مساحة مصممة",
      h2b: "لراحتك",
      sub: "كل زاوية في عيادتنا مصممة بعناية لتشعر بالهدوء والنظافة والترحيب.",
      tiles: ["الاستقبال الحديث", "غرفة العلاج", "معدات متقدمة", "غرفة التعقيم", "غرفة الاستشارة", "منطقة راحة المريض"],
    },

    appointment: {
      badge: "احجز موعداً",
      h2a: "رحلة ابتسامتك المريحة",
      h2b: "تبدأ هنا.",
      sub: "احجز استشارتك اليوم. بلا قلق — فقط رعاية لطيفة ومتخصصة.",
      form: {
        name: "الاسم الكامل",
        namePlaceholder: "اسمك",
        phone: "رقم الهاتف",
        phonePlaceholder: "+20 12 2518 8853",
        service: "الخدمة المطلوبة",
        servicePlaceholder: "اختر خدمة",
        date: "التاريخ المفضل (اختياري)",
        message: "رسالة (اختياري)",
        messagePlaceholder: "أخبرنا بأي شيء يساعدنا في الاستعداد لزيارتك...",
        submit: "طلب موعد",
        submitting: "جارٍ الإرسال...",
        successTitle: "تم استلام طلبك",
        successMsg: "شكراً لك! سنتواصل معك قريباً لتأكيد موعدك.",
        whatsappMsg: "فتح واتساب لإرسال طلبك مباشرة إلى العيادة.",
        errors: {
          name: "الرجاء إدخال اسمك الكامل",
          phone: "الرجاء إدخال رقم هاتف صحيح",
          service: "الرجاء اختيار خدمة",
        },
      },
      sidebar: {
        callLabel: "اتصل بنا مباشرة",
        waLabel: "واتساب",
        waAction: "راسلنا",
        waNote: "ردود سريعة خلال ساعات العمل",
        hoursLabel: "ساعات العمل",
        hoursValue: "يومياً من 10 صباحاً",
        hoursNote: "بما في ذلك عطلات نهاية الأسبوع",
        quote: '"أكثر تجربة أسنان مريحة مررت بها في حياتي. لن أذهب إلى أي مكان آخر."',
        quoteAuthor: "— مريض موثق",
      },
      services: [
        "طب الأسنان العام", "تنظيف وتقليح الأسنان", "طب الأسنان التجميلي",
        "تبييض الأسنان", "حشو الأسنان", "علاج قناة الجذر",
        "خلع ضرس العقل", "تيجان وجسور الأسنان", "تجميل الابتسامة",
        "استشارة الأسنان", "الرعاية الوقائية", "طوارئ الأسنان",
      ],
    },

    contact: {
      badge: "التواصل والموقع",
      h2: "زرنا في الشروق",
      sub: "تقع عيادتنا بشكل مناسب في الشروق، القاهرة — تخدم المجتمع المحلي والمرضى من جميع أنحاء مصر والخارج.",
      cards: [
        { title: "موقعنا", lines: ["الشروق، محافظة القاهرة", "مصر"], linkLabel: "احصل على الاتجاهات" },
        { title: "رقم التواصل", lines: ["+20 12 2518 8853"], linkLabel: "اتصل الآن" },
        { title: "ساعات العمل", lines: ["يومياً من 10:00 صباحاً", "بما في ذلك عطلات نهاية الأسبوع"], linkLabel: null },
        { title: "واتساب", lines: ["ردود سريعة وودية", "خلال ساعات العمل"], linkLabel: "راسلنا" },
      ],
    },

    footer: {
      tagline: "رعاية أسنان متميزة في الشروق، القاهرة. حيث تجتمع الراحة والدقة والرعاية الاستثنائية للمرضى.",
      quickLinks: "روابط سريعة",
      ourServices: "خدماتنا",
      contactInfo: "بيانات التواصل",
      address: "الشروق، محافظة القاهرة، مصر",
      hours: "يومياً من 10:00 صباحاً",
      copyright: `© ${new Date().getFullYear()} د. كريم علاء للأسنان. جميع الحقوق محفوظة.`,
      slogan: "رعاية أسنان متميزة براحة ودقة",
      serviceLinks: ["طب الأسنان العام", "طب الأسنان التجميلي", "تبييض الأسنان", "علاج قناة الجذر", "تجميل الابتسامة", "طوارئ الأسنان"],
    },

    mobileBookBtn: "احجز موعداً",
  },
};

export type Translations = typeof translations.en;
export default translations;
