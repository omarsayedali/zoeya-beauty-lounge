/* ============================================================
   ZOEYA Beauty Lounge — Bilingual copy (EN / AR)
   Every visible string is keyed. main.js binds these to
   [data-i18n] / [data-i18n-attr] nodes and swaps on toggle.
   ============================================================ */

const I18N = {
  en: {
    /* meta */
    "meta.title": "ZOEYA Beauty Lounge — Where beauty becomes an art",
    "meta.desc":
      "A women-owned luxury beauty destination in New Cairo & Maadi. Hair, color, nails, extensions and bridal — the ZOEYA Color Bar powered by L'Oréal Professionnel & Olaplex.",

    /* nav */
    "nav.skip": "Skip to content",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.gallery": "Gallery",
    "nav.space": "The Space",
    "nav.branches": "Branches",
    "nav.book": "Book Now",
    "nav.lang": "ع",
    "nav.langLabel": "Switch to Arabic",
    "nav.menu": "Open menu",
    "nav.close": "Close menu",

    /* hero */
    "hero.eyebrow": "New Cairo · Maadi",
    "hero.title": "ZOEYA Beauty Lounge",
    "hero.tagline": "Where beauty becomes an art.",
    "hero.book": "Book Appointment",
    "hero.explore": "Explore Services",
    "hero.scroll": "Scroll",
    "hero.alt":
      "ZOEYA Beauty Lounge reception — black stone wall with the gold ZOEYA logo, marble desk and emerald velvet sofa",

    /* about */
    "about.eyebrow": "Our Story",
    "about.title": "A house of quiet luxury",
    "about.lead":
      "ZOEYA is a women-owned beauty destination crafted for those who treat self-care as an art. Across our New Cairo and Maadi lounges, every finish — from the first consultation to the final mirror — is composed with intention.",
    "about.body":
      "Hair, color, nails, extensions and bridal artistry live under one refined roof, delivered by a team that treats your time as something rare. It is a sanctuary of marble, gold and emerald velvet — designed to feel less like a salon and more like a private atelier.",
    "about.colorbar":
      "At the heart of the house sits the <strong>ZOEYA Color Bar</strong>, powered by <strong>L'Oréal Professionnel</strong> &amp; <strong>Olaplex</strong> — a craft station for colour that protects as it transforms.",
    "about.stat1Num": "130K+",
    "about.stat1Label": "Community",
    "about.stat2Num": "4.5★",
    "about.stat2Label": "Average rating",
    "about.stat3Num": "770+",
    "about.stat3Label": "Reviews",
    "about.imgAlt":
      "ZOEYA gold-mirror styling floor with sculpted illuminated mirrors and marble flooring",

    /* services */
    "services.eyebrow": "What We Do",
    "services.title": "Signature Services",
    "services.intro":
      "A curated menu of craft — each service performed by specialists, never rushed.",
    "services.enquire": "Enquire to book",

    "services.nails.title": "Nails",
    "services.nails.desc":
      "Meticulous manicures and nail artistry, finished to last.",
    "services.nails.chips": "Gel · Hard gel · Acrylic · Nail art · French",
    "services.nails.alt": "Glossy sculpted gel nails in a soft nude tone",

    "services.styling.title": "Hair Styling",
    "services.styling.desc":
      "Blowouts, soft curls and occasion styling with lasting body.",
    "services.styling.chips": "Blowouts · Curls · Occasion styling",
    "services.styling.alt": "Voluminous glossy blowout styled at ZOEYA",

    "services.color.title": "Hair Color",
    "services.color.desc":
      "Dimensional colour at the L'Oréal Color Bar, bonded with Olaplex.",
    "services.color.chips": "Balayage · Highlights · Ombré · Gray coverage",
    "services.color.alt": "Hand-painted balayage with warm dimensional tones",

    "services.extensions.title": "Hair Extensions",
    "services.extensions.desc":
      "Seamless length and volume, matched to your natural hair.",
    "services.extensions.chips": "Length · Volume · Seamless blend",
    "services.extensions.alt": "Long layered hair extensions with natural movement",

    "services.bridal.title": "Bridal",
    "services.bridal.desc":
      "Bridal hair and makeup, composed for your day. By appointment.",
    "services.bridal.chips": "Bridal hair · Makeup · By appointment",
    "services.bridal.alt": "Elegant bridal hair styling with soft waves",

    /* gallery */
    "gallery.eyebrow": "Portfolio",
    "gallery.title": "Our Signature Work",
    "gallery.intro": "A glimpse of recent work from the chairs and the Color Bar.",
    "gallery.close": "Close",
    "gallery.prev": "Previous",
    "gallery.next": "Next",
    "gallery.alt.nails1": "Delicate French nail art with fine gold detail",
    "gallery.alt.nails2": "Glossy nude sculpted gel manicure",
    "gallery.alt.nails3": "Bold statement nail art set",
    "gallery.alt.nails4": "Soft pastel gel manicure",
    "gallery.alt.nails5": "Chrome and crystal accent nails",
    "gallery.alt.hair1": "Rich dimensional hair colour result",
    "gallery.alt.hair3": "Bridal-soft waves with volume",
    "gallery.alt.hair4": "Long layered extensions with movement",
    "gallery.alt.hair5": "Cool-toned balayage blend",
    "gallery.alt.hair6": "Glossy styled blowout",
    "gallery.alt.hairbest": "Signature ZOEYA blowout, full-bodied and glossy",

    /* the space */
    "space.eyebrow": "The Space",
    "space.title": "Designed to be felt",
    "space.intro":
      "Marble underfoot, gold in the light, emerald velvet to rest in. The lounge was built as proof that the experience matters as much as the result.",
    "space.colorbar.title": "The Color Bar",
    "space.colorbar.caption":
      "Our L'Oréal Professionnel Color Bar — a dedicated atelier for bespoke colour, bonded and protected with Olaplex.",
    "space.colorbar.alt": "The ZOEYA L'Oréal Professionnel Color Bar with lit shelving",
    "space.styling.title": "The Styling Floor",
    "space.styling.caption":
      "Sculpted, illuminated mirrors and warm stone floors — a styling floor designed around the light.",
    "space.styling.alt": "Gold-mirror styling floor with sculpted illuminated mirrors",
    "space.nails.title": "The Nail Wall",
    "space.nails.caption":
      "Hundreds of shades, sculpted into a signature wall — colour as architecture.",
    "space.nails.alt": "The sculpted ZOEYA nail-polish wall holding hundreds of shades",

    /* branches */
    "branches.eyebrow": "Find Us",
    "branches.title": "Two Lounges",
    "branches.intro": "Open daily — by appointment, walk-ins subject to availability.",
    "branches.hoursLabel": "Hours",
    "branches.hours": "Daily · 11:00 AM – 9:00 PM",
    "branches.call": "Call",
    "branches.directions": "Get Directions",

    "branches.newcairo.name": "New Cairo",
    "branches.newcairo.address":
      "Building 348, North 90 St (Front of Waterway 2), Third Floor, Fifth Settlement",
    "branches.newcairo.phoneLabel": "0115 052 0558",

    "branches.maadi.name": "Maadi",
    "branches.maadi.address": "Hub50 Mall, Maadi, Cairo",
    "branches.maadi.phoneLabel": "0115 501 8818",

    /* booking band */
    "booking.eyebrow": "Reservations",
    "booking.title": "Reserve your moment.",
    "booking.sub":
      "By appointment — walk-ins subject to availability. Message us on WhatsApp and we'll find your time.",
    "booking.whatsapp": "Book on WhatsApp",
    "booking.call": "Call New Cairo",

    /* footer */
    "footer.tagline": "Where beauty becomes an art.",
    "footer.branchesTitle": "Our Lounges",
    "footer.hoursTitle": "Hours",
    "footer.followTitle": "Follow",
    "footer.payments": "Cards & mobile payments accepted.",
    "footer.rights": "ZOEYA Beauty Lounge. All rights reserved.",
    "footer.instagram": "Instagram",
    "footer.facebook": "Facebook",
    "footer.tiktok": "TikTok",
  },

  ar: {
    /* meta */
    "meta.title": "زويا بيوتي لاونج — حيث يتحوّل الجمال إلى فن",
    "meta.desc":
      "وجهة جمال فاخرة مملوكة لسيدات في التجمع الخامس والمعادي. شعر، صبغة، أظافر، إكستنشن وعرائس — مع ركن الألوان من لوريال بروفيشنال وأولابلكس.",

    /* nav */
    "nav.skip": "تخطّي إلى المحتوى",
    "nav.about": "عن زويا",
    "nav.services": "خدماتنا",
    "nav.gallery": "أعمالنا",
    "nav.space": "المكان",
    "nav.branches": "فروعنا",
    "nav.book": "احجزي الآن",
    "nav.lang": "EN",
    "nav.langLabel": "التبديل إلى الإنجليزية",
    "nav.menu": "فتح القائمة",
    "nav.close": "إغلاق القائمة",

    /* hero */
    "hero.eyebrow": "التجمع الخامس · المعادي",
    "hero.title": "زويا بيوتي لاونج",
    "hero.tagline": "حيث يتحوّل الجمال إلى فن.",
    "hero.book": "احجزي موعدكِ",
    "hero.explore": "استكشفي الخدمات",
    "hero.scroll": "مرّري لأسفل",
    "hero.alt":
      "ريسبشن زويا بيوتي لاونج — جدار حجري أسود يحمل شعار زويا الذهبي ومكتب رخامي وأريكة مخمل زمردية",

    /* about */
    "about.eyebrow": "قصتنا",
    "about.title": "بيتٌ من الفخامة الهادئة",
    "about.lead":
      "زويا وجهة جمال مملوكة لسيدات، صُمّمت لمن يرَين في العناية بالذات فنًّا. في لاونجَي التجمع الخامس والمعادي، تُصاغ كل لمسة — من أول استشارة حتى المرآة الأخيرة — بعناية ووعي.",
    "about.body":
      "الشعر والصبغة والأظافر والإكستنشن وفنون العرائس تجتمع تحت سقفٍ واحد راقٍ، على يد فريق يَعتبر وقتكِ شيئًا ثمينًا. إنه ملاذٌ من الرخام والذهب والمخمل الزمردي — صُمّم ليكون أقرب إلى أتيليه خاص منه إلى صالون.",
    "about.colorbar":
      "في قلب البيت يقع <strong>ركن الألوان من زويا</strong>، مدعومًا بـ<strong>لوريال بروفيشنال</strong> و<strong>أولابلكس</strong> — محطة حِرفية للصبغة تحمي الشعر بينما تُحوّله.",
    "about.stat1Num": "+130 ألف",
    "about.stat1Label": "مجتمعنا",
    "about.stat2Num": "4.5★",
    "about.stat2Label": "متوسط التقييم",
    "about.stat3Num": "+770",
    "about.stat3Label": "تقييم",
    "about.imgAlt":
      "صالة التصفيف في زويا بمرايا ذهبية منحوتة مضيئة وأرضيات رخامية",

    /* services */
    "services.eyebrow": "ماذا نقدّم",
    "services.title": "خدماتنا المميزة",
    "services.intro":
      "قائمة منتقاة من الحِرفة — كل خدمة يؤدّيها متخصصون، دون استعجال.",
    "services.enquire": "احجزي موعدكِ",

    "services.nails.title": "الأظافر",
    "services.nails.desc": "مانيكير دقيق وفنون أظافر بلمسة تدوم.",
    "services.nails.chips": "جل · هارد جل · أكريليك · رسم أظافر · فرنش",
    "services.nails.alt": "أظافر جل لامعة بلون نود ناعم",

    "services.styling.title": "تصفيف الشعر",
    "services.styling.desc": "سيشوار وتموجات وتصفيف المناسبات بقوام يدوم.",
    "services.styling.chips": "سيشوار · تموجات · تصفيف المناسبات",
    "services.styling.alt": "سيشوار لامع بحجم وافر في زويا",

    "services.color.title": "صبغة الشعر",
    "services.color.desc":
      "ألوان متعددة الأبعاد في ركن الألوان من لوريال، محميّة بأولابلكس.",
    "services.color.chips": "بالياج · هايلايت · أومبريه · تغطية الشيب",
    "services.color.alt": "بالياج مرسوم باليد بدرجات دافئة متعددة الأبعاد",

    "services.extensions.title": "إكستنشن الشعر",
    "services.extensions.desc": "طول وكثافة بلا حدود، متناسقة مع شعركِ الطبيعي.",
    "services.extensions.chips": "طول · كثافة · دمج سلس",
    "services.extensions.alt": "إكستنشن شعر طويل متعدد الطبقات بحركة طبيعية",

    "services.bridal.title": "العرائس",
    "services.bridal.desc": "شعر ومكياج العروس، يُصاغ ليومكِ. بالحجز المسبق.",
    "services.bridal.chips": "شعر العروس · مكياج · بالحجز المسبق",
    "services.bridal.alt": "تصفيف شعر عروس أنيق بتموجات ناعمة",

    /* gallery */
    "gallery.eyebrow": "معرض الأعمال",
    "gallery.title": "أعمالنا",
    "gallery.intro": "لمحة من أحدث أعمالنا من الكراسي وركن الألوان.",
    "gallery.close": "إغلاق",
    "gallery.prev": "السابق",
    "gallery.next": "التالي",
    "gallery.alt.nails1": "فن أظافر فرنش رقيق بلمسة ذهبية دقيقة",
    "gallery.alt.nails2": "مانيكير جل نود لامع منحوت",
    "gallery.alt.nails3": "طقم أظافر بفن جريء لافت",
    "gallery.alt.nails4": "مانيكير جل بألوان باستيل ناعمة",
    "gallery.alt.nails5": "أظافر بلمسات كروم وكريستال",
    "gallery.alt.hair1": "نتيجة صبغة شعر غنية متعددة الأبعاد",
    "gallery.alt.hair3": "تموجات ناعمة بحجم وافر",
    "gallery.alt.hair4": "إكستنشن طويل متعدد الطبقات بحركة",
    "gallery.alt.hair5": "بالياج بدرجات باردة متناسقة",
    "gallery.alt.hair6": "سيشوار لامع مصفّف",
    "gallery.alt.hairbest": "سيشوار زويا المميز، ممتلئ ولامع",

    /* the space */
    "space.eyebrow": "المكان",
    "space.title": "مكانٌ يُحَسّ",
    "space.intro":
      "رخامٌ تحت القدمين، ذهبٌ في الضوء، ومخملٌ زمردي للراحة. صُمّم اللاونج ليكون دليلًا على أن التجربة لا تقل أهمية عن النتيجة.",
    "space.colorbar.title": "ركن الألوان",
    "space.colorbar.caption":
      "ركن الألوان من لوريال بروفيشنال — أتيليه مخصّص للصبغة المُفصّلة، محميّة بأولابلكس.",
    "space.colorbar.alt": "ركن الألوان من لوريال بروفيشنال في زويا برفوف مضيئة",
    "space.styling.title": "صالة التصفيف",
    "space.styling.caption":
      "مرايا منحوتة مضيئة وأرضيات حجرية دافئة — صالة تصفيف صُمّمت حول الضوء.",
    "space.styling.alt": "صالة تصفيف بمرايا ذهبية منحوتة مضيئة",
    "space.nails.title": "جدار الأظافر",
    "space.nails.caption":
      "مئات الدرجات، منحوتة في جدارٍ مميز — اللون كعمارة.",
    "space.nails.alt": "جدار طلاء الأظافر المنحوت في زويا يحمل مئات الدرجات",

    /* branches */
    "branches.eyebrow": "أين تجديننا",
    "branches.title": "فرعان",
    "branches.intro": "مفتوح يوميًا — بالحجز المسبق، والزيارات المباشرة حسب التوفّر.",
    "branches.hoursLabel": "المواعيد",
    "branches.hours": "يوميًا · 11:00 صباحًا – 9:00 مساءً",
    "branches.call": "اتصلي",
    "branches.directions": "الاتجاهات",

    "branches.newcairo.name": "التجمع الخامس",
    "branches.newcairo.address":
      "مبنى 348، شارع التسعين الشمالي (أمام ووتر واي 2)، الدور الثالث، التجمع الخامس",
    "branches.newcairo.phoneLabel": "0115 052 0558",

    "branches.maadi.name": "المعادي",
    "branches.maadi.address": "مول هاب 50، المعادي، القاهرة",
    "branches.maadi.phoneLabel": "0115 501 8818",

    /* booking band */
    "booking.eyebrow": "الحجوزات",
    "booking.title": "احجزي لحظتكِ.",
    "booking.sub":
      "بالحجز المسبق — والزيارات المباشرة حسب التوفّر. راسلينا على واتساب ونجد لكِ موعدكِ.",
    "booking.whatsapp": "احجزي عبر واتساب",
    "booking.call": "اتصلي بالتجمع",

    /* footer */
    "footer.tagline": "حيث يتحوّل الجمال إلى فن.",
    "footer.branchesTitle": "فروعنا",
    "footer.hoursTitle": "المواعيد",
    "footer.followTitle": "تابعينا",
    "footer.payments": "نقبل البطاقات والمدفوعات الإلكترونية.",
    "footer.rights": "زويا بيوتي لاونج. جميع الحقوق محفوظة.",
    "footer.instagram": "إنستجرام",
    "footer.facebook": "فيسبوك",
    "footer.tiktok": "تيك توك",
  },
};

// expose globally (no build step / modules)
window.I18N = I18N;
