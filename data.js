/* =========================================================
   جذل – محتوى الموقع كاملاً
   ---------------------------------------------------------
   كل نصوص الموقع هنا. لتعديل أي معلومة: غيّري النص بين
   علامتي التنصيص فقط. (ar = عربي ، en = إنجليزي)
   المساعد الذكي "جُذيّل" يقرأ من هذا الملف أيضاً.
   ========================================================= */

const JATHAL = {

  /* ---------- المناسبات ---------- */
  /* type: "hijri" = تاريخ هجري (شهر/يوم) ، "fixed" = تاريخ ميلادي ثابت */
  occasions: [
    {
      id: "eid-fitr", type: "hijri", month: 10, day: 1,
      img: "assets/images/occasion-eid-fitr.jpg",
      title: { ar: "عيد الفطر", en: "Eid al-Fitr" },
      dateLabel: { ar: "١ شوال", en: "1 Shawwal" },
      short: { ar: "فرحة الصائمين بعد شهر رمضان", en: "The joy that follows the month of Ramadan" },
      text: {
        ar: "يستقبل العمانيون عيد الفطر بعد رؤية هلال شوال، فتنطلق التكبيرات من المساجد، ويخرج الرجال والأطفال بالدشداشة البيضاء والكمّة أو المصر والخنجر إلى صلاة العيد. وقبل العيد تُقام «الهبطة»، وهي أسواق شعبية في الولايات يُشترى منها لوازم العيد. وبعد الصلاة يتبادل الأهل التهاني ويزورون الأرحام، ويحصل الأطفال على «العيدية»، وتُقدَّم القهوة العمانية مع الحلوى والتمر، ومن أطباقه العرسية والمشاكيك.",
        en: "Omanis welcome Eid al-Fitr once the Shawwal crescent is sighted. Takbeer rises from the mosques and families head to the Eid prayer in their finest clothes – the white dishdasha, kumma or massar, and the khanjar. Before Eid, traditional markets called “Habta” are held across the wilayats. After prayer, families visit relatives, children receive their “Eidiya”, and Omani coffee is served with halwa and dates, alongside dishes such as Arsiya and Mashakik."
      },
      tags: { ar: ["الهبطة", "العيدية", "العرسية", "الحلوى"], en: ["Habta", "Eidiya", "Arsiya", "Halwa"] }
    },
    {
      id: "eid-adha", type: "hijri", month: 12, day: 10,
      img: "assets/images/occasion-eid-adha.jpg",
      title: { ar: "عيد الأضحى", en: "Eid al-Adha" },
      dateLabel: { ar: "١٠ ذو الحجة", en: "10 Dhu al-Hijjah" },
      short: { ar: "عيد الأضاحي وأشهر أيام الشوا", en: "The feast of sacrifice – and of Shuwa" },
      text: {
        ar: "في عيد الأضحى تُذبح الأضاحي وتُوزَّع على الأهل والجيران والمحتاجين. ويرتبط هذا العيد في عُمان بطبق «الشوا» الشهير: يُتبَّل اللحم بالبهارات العمانية، ويُلفّ بسعف النخيل أو أوراق الموز، ثم يُدفن في «التنّور»، وهو حفرة في الأرض فيها جمر، ويبقى ساعات طويلة قد تصل إلى يوم أو أكثر حتى ينضج. وإخراج الشوا من التنور لحظة ينتظرها الجميع، يجتمع حولها أهل الحارة.",
        en: "On Eid al-Adha, sacrificial animals are slaughtered and the meat shared with family, neighbours and those in need. In Oman the feast is inseparable from Shuwa: meat marinated in Omani spices, wrapped in palm fronds or banana leaves, and buried in the “tannour” – an underground pit of embers – for many hours, sometimes a day or more. Lifting the Shuwa out of the tannour is a moment the whole neighbourhood gathers for."
      },
      tags: { ar: ["الأضحية", "الشوا", "التنّور", "المشاكيك"], en: ["Sacrifice", "Shuwa", "Tannour", "Mashakik"] }
    },
    {
      id: "national-day", type: "fixed", month: 11, day: 20,
      img: "assets/images/occasion-national-day.jpg",
      title: { ar: "اليوم الوطني", en: "National Day" },
      dateLabel: { ar: "٢٠ نوفمبر", en: "20 November" },
      short: { ar: "ذكرى تأسيس الدولة البوسعيدية عام ١٧٤٤م", en: "Marking the founding of the Al Busaidi state in 1744" },
      text: {
        ar: "تحتفل سلطنة عُمان في العشرين من نوفمبر من كل عام باليوم الوطني، ذكرى تأسيس الدولة البوسعيدية عام ١٧٤٤م، وتكون الإجازة الرسمية يومي ٢٠ و٢١ نوفمبر. تتزين الشوارع والبيوت والمباني بالأعلام والأضواء، ويرتدي الطلاب والأهالي ألوان العلم الأحمر والأبيض والأخضر، وتُقام الفعاليات والاحتفالات في مختلف المحافظات.",
        en: "Every 20 November, the Sultanate of Oman celebrates its National Day, marking the founding of the Al Busaidi state in 1744, with an official holiday on 20 and 21 November. Streets, homes and buildings are decorated with flags and lights, people wear the red, white and green of the flag, and celebrations are held across the governorates."
      },
      tags: { ar: ["الأعلام", "الأضواء", "الفخر"], en: ["Flags", "Lights", "Pride"] }
    },
    {
      id: "accession-day", type: "fixed", month: 1, day: 11,
      img: "assets/images/occasion-accession-day.jpg",
      title: { ar: "ذكرى تولّي جلالة السلطان مقاليد الحكم", en: "Accession Day" },
      dateLabel: { ar: "١١ يناير", en: "11 January" },
      short: { ar: "ذكرى تولّي جلالة السلطان هيثم بن طارق الحكم", en: "Anniversary of His Majesty Sultan Haitham bin Tarik's accession" },
      text: {
        ar: "يوافق الحادي عشر من يناير ذكرى تولّي حضرة صاحب الجلالة السلطان هيثم بن طارق المعظم مقاليد الحكم في سلطنة عُمان عام ٢٠٢٠م، وهو إجازة رسمية يعبّر فيها العمانيون عن ولائهم ومحبتهم لوطنهم وقائدهم.",
        en: "11 January marks the anniversary of His Majesty Sultan Haitham bin Tarik assuming power in the Sultanate of Oman in 2020. It is an official holiday on which Omanis express their loyalty and love for their nation and its leader."
      },
      tags: { ar: ["الوطن", "الولاء"], en: ["Nation", "Loyalty"] }
    },
    {
      id: "mawlid", type: "hijri", month: 3, day: 12,
      img: "assets/images/occasion-mawlid.jpg",
      title: { ar: "المولد النبوي الشريف", en: "The Prophet's Birthday" },
      dateLabel: { ar: "١٢ ربيع الأول", en: "12 Rabi' al-Awwal" },
      short: { ar: "ذكرى مولد النبي محمد ﷺ", en: "Remembering the birth of Prophet Muhammad ﷺ" },
      text: {
        ar: "يحيي العمانيون ذكرى المولد النبوي الشريف بمجالس الذكر وقراءة سيرة النبي ﷺ وإنشاد المدائح النبوية في المساجد والمجالس، وتُقدَّم فيها القهوة والحلوى. وهي مناسبة تجمع الأهل والجيران على المحبة والذكر.",
        en: "Omanis mark the Prophet's Birthday with gatherings of remembrance, readings of the Prophet's life ﷺ and recitals of praise poetry in mosques and majlises, where coffee and halwa are served. It is an occasion that brings families and neighbours together."
      },
      tags: { ar: ["المدائح", "السيرة", "المجالس"], en: ["Praise poetry", "Seerah", "Majlis"] }
    },
    {
      id: "hijri-new-year", type: "hijri", month: 1, day: 1,
      img: "assets/images/occasion-hijri-new-year.jpg",
      title: { ar: "رأس السنة الهجرية", en: "Islamic New Year" },
      dateLabel: { ar: "١ محرّم", en: "1 Muharram" },
      short: { ar: "بداية عام هجري جديد", en: "The start of a new Hijri year" },
      text: {
        ar: "في غرة شهر محرّم تبدأ السنة الهجرية الجديدة، ذكرى هجرة النبي محمد ﷺ من مكة إلى المدينة المنورة. وهي إجازة رسمية في سلطنة عُمان، يتبادل فيها الناس التهاني والدعاء بعام خير وبركة.",
        en: "The first of Muharram opens the new Hijri year, recalling the Prophet Muhammad's ﷺ migration from Makkah to Madinah. It is an official holiday in Oman, when people exchange greetings and prayers for a blessed year."
      },
      tags: { ar: ["الهجرة", "التهاني"], en: ["Hijra", "Greetings"] }
    },
    {
      id: "qaranqasho", type: "hijri", month: 9, day: 15,
      img: "assets/images/occasion-qarnqshoh.jpg",
      title: { ar: "القرنقشوه", en: "Qaranqasho" },
      dateLabel: { ar: "ليلة ١٥ رمضان", en: "Mid-Ramadan night" },
      short: { ar: "فرحة الأطفال في منتصف رمضان", en: "Children's celebration in mid-Ramadan" },
      text: {
        ar: "في ليلة النصف من رمضان يخرج الأطفال بملابسهم التقليدية الملونة، يحملون أكياساً من القماش، ويطوفون على بيوت الحارة وهم ينشدون أهازيج القرنقشوه، فيوزّع عليهم الأهالي الحلويات والمكسرات. عادة جميلة تُدخل الفرح على قلوب الصغار وتقوّي روابط الجيرة.",
        en: "On the night of mid-Ramadan, children put on colourful traditional clothes, carry little cloth bags, and go from house to house singing Qaranqasho chants, while neighbours hand out sweets and nuts. A joyful custom that delights the little ones and strengthens neighbourly bonds."
      },
      tags: { ar: ["الأطفال", "الأهازيج", "الحلويات"], en: ["Children", "Chants", "Sweets"] }
    }
  ],

  /* ---------- المحافظات (الخريطة) ---------- */
  governorates: {
    "muscat": {
      name: { ar: "مسقط", en: "Muscat" },
      place: { ar: "مطرح وكورنيش مسقط", en: "Muttrah & the Muscat Corniche" },
      art: { ar: "فن العازي", en: "Al-Azi" },
      artMedia: "assets/video/gov-muscat-art.mp4",
      food: { ar: "العرسية", en: "Arsiya" },
      info: {
        ar: "عاصمة السلطنة، تجمع بين أصالة مطرح وسوقها القديم وحداثة المدينة. في الأعياد تمتلئ الساحات بفنون العازي والرزحة، وتُفتتح صباحات العيد بطبق العرسية المصنوع من الأرز واللحم المهروس مع السمن.",
        en: "The capital, where old Muttrah and its souq meet the modern city. During Eid, squares fill with Al-Azi and Al-Razha performances, and Eid mornings begin with Arsiya – rice and meat pounded together and finished with ghee."
      }
    },
    "dhofar": {
      name: { ar: "ظفار", en: "Dhofar" },
      place: { ar: "صلالة وجبالها الخضراء", en: "Salalah & its green mountains" },
      art: { ar: "فن البرعة", en: "Al-Bar'ah" },
      artMedia: "assets/video/gov-dhofar-art.mp4",
      food: { ar: "الخبز الظفاري", en: "Dhofari bread" },
      info: {
        ar: "أرض اللبان والخريف. من فنونها «البرعة» المدرجة في قائمة اليونسكو للتراث الثقافي غير المادي، يؤديها الرجال بالخناجر على إيقاع الطبول. وفي العيد يُقدَّم الخبز الظفاري، ويفوح دخان اللبان في البيوت.",
        en: "Land of frankincense and the Khareef monsoon. Its arts include Al-Bar'ah, inscribed on UNESCO's Intangible Cultural Heritage list, performed by men with khanjars to the beat of drums. At Eid, Dhofari bread is served while frankincense smoke fills the homes."
      }
    },
    "musandam": {
      name: { ar: "مسندم", en: "Musandam" },
      place: { ar: "خصب وفيوردات مسندم", en: "Khasab & the fjords of Musandam" },
      art: { ar: "فن الرزفة", en: "Al-Razfa" },
      artMedia: "assets/video/gov-musandam-art.mp4",
      food: { ar: "الدوس", en: "Al-Doos" },
      info: {
        ar: "محافظة الجبال والبحر عند مضيق هرمز. يحتفل أهلها بالعيد بفن «الرزفة» المدرج في قائمة اليونسكو، ومن أطباقهم الشعبية في العيد «الدوس».",
        en: "Mountains meet the sea at the Strait of Hormuz. Its people celebrate Eid with Al-Razfa, a UNESCO-listed art, and one of their traditional Eid dishes is Al-Doos."
      }
    },
    "buraimi": {
      name: { ar: "البريمي", en: "Al Buraimi" },
      place: { ar: "قلعة الخندق", en: "Al Khandaq Fort" },
      art: { ar: "سباقات الهجن والعيالة", en: "Camel racing & Al-Ayyala" },
      artMedia: "assets/images/gov-buraimi-art.jpg",
      food: { ar: "السحناة", en: "Al-Sahna" },
      info: {
        ar: "بوابة عُمان الغربية، تشتهر بقلاعها وواحاتها. تُقام فيها سباقات الهجن، ويُؤدّى فن «العيالة» المدرج في قائمة اليونسكو. ومن أكلاتها الشعبية في العيد «السحناة».",
        en: "Oman's western gateway, known for its forts and oases. Camel races are held here and Al-Ayyala – a UNESCO-listed art – is performed. A popular traditional Eid dish here is Al-Sahna."
      }
    },
    "dakhiliyah": {
      name: { ar: "الداخلية", en: "Ad Dakhiliyah" },
      place: { ar: "نزوى", en: "Nizwa" },
      art: { ar: "العرضة بالخيل والهجن", en: "Horse & camel Ardhah" },
      artMedia: "assets/video/gov-dakhiliyah-art.mp4",
      food: { ar: "الهريس", en: "Harees" },
      info: {
        ar: "قلب عُمان النابض بالتاريخ. تشتهر «هبطة» نزوى قبل العيد، وهي سوق تُباع فيه المواشي ولوازم العيد. ومن فنونها العرضة بالخيل والهجن المدرجة في قائمة اليونسكو، ومن أطباقها الهريس، والشوا الذي تشتهر به المحافظة.",
        en: "The historic heart of Oman. Nizwa's “Habta” market before Eid, selling livestock and festive goods, is famous. Its arts include horse and camel Ardhah, inscribed by UNESCO, and its tables feature Harees and the Shuwa the region is renowned for."
      }
    },
    "dhahirah": {
      name: { ar: "الظاهرة", en: "Adh Dhahirah" },
      place: { ar: "عبري وجبالها", en: "Ibri & its mountains" },
      art: { ar: "فن الرزحة", en: "Al-Razha" },
      artMedia: "assets/video/gov-dhahirah-art.mp4",
      food: { ar: "العرسية", en: "Arsiya" },
      info: {
        ar: "محافظة الواحات والحصون. ليالي العيد فيها تحييها الرزحة، حيث يتبارز الرجال بالسيوف ويتبادلون الشعر. ومن أطباق صباح العيد فيها «العرسية» المصنوعة من الأرز واللحم المهروس مع السمن.",
        en: "A governorate of oases and forts. Eid nights come alive with Al-Razha, where men spar with swords and trade verses. Eid mornings bring Arsiya – rice and meat pounded together with ghee."
      }
    },
    "north-batinah": {
      name: { ar: "شمال الباطنة", en: "North Al Batinah" },
      place: { ar: "صحار", en: "Sohar" },
      art: { ar: "فن الرزحة", en: "Al-Razha" },
      artMedia: "assets/images/gov-north-batinah-art.jpg",
      food: { ar: "الشوا", en: "Shuwa" },
      info: {
        ar: "موطن صحار، الميناء التاريخي الذي ارتبط بحكايات البحّارة. في العيد تُقام الرزحة في الساحات، وتجتمع العائلات حول الشوا عند إخراجه من التنور.",
        en: "Home of Sohar, the historic port of sailors' tales. During Eid, Al-Razha is performed in open squares and families gather around the Shuwa as it is lifted from the tannour."
      }
    },
    "south-batinah": {
      name: { ar: "جنوب الباطنة", en: "South Al Batinah" },
      place: { ar: "الرستاق ونخل", en: "Rustaq & Nakhal" },
      art: { ar: "فن الرزحة", en: "Al-Razha" },
      artMedia: "assets/video/gov-south-batinah-art.mp4",
      food: { ar: "الخل", en: "Al-Khal" },
      info: {
        ar: "أرض القلاع والعيون الحارة. تحيي ولاياتها العيد بالرزحة والتجمعات العائلية، ومن أكلاتها الشعبية في العيد «الخل».",
        en: "A land of forts and hot springs. Its wilayats celebrate Eid with Al-Razha and family gatherings, and one of its traditional Eid dishes is Al-Khal."
      }
    },
    "north-sharqiyah": {
      name: { ar: "شمال الشرقية", en: "North Ash Sharqiyah" },
      place: { ar: "إبراء ووادي بني خالد", en: "Ibra & Wadi Bani Khalid" },
      art: { ar: "فن التغرودة", en: "Al-Taghrooda" },
      artMedia: "assets/video/gov-north-sharqiyah-art.mp4",
      food: { ar: "المشاكيك", en: "Mashakik" },
      info: {
        ar: "بين الرمال والأودية. من فنونها «التغرودة» شعر البدو الذي يُنشد على ظهور الإبل، وهو مدرج في قائمة اليونسكو. وفي العيد تُشوى «المشاكيك»، أسياخ اللحم المتبّل على الجمر.",
        en: "Between dunes and wadis. Its arts include Al-Taghrooda, Bedouin chanted poetry sung on camelback and inscribed by UNESCO. At Eid, Mashakik – skewers of marinated meat – are grilled over embers."
      }
    },
    "south-sharqiyah": {
      name: { ar: "جنوب الشرقية", en: "South Ash Sharqiyah" },
      place: { ar: "صور", en: "Sur" },
      art: { ar: "فنون البحر", en: "Sea arts" },
      artMedia: "assets/images/gov-south-sharqiyah-art.jpg",
      food: { ar: "المالح", en: "Al-Maleh (salted fish)" },
      info: {
        ar: "مدينة صور عاصمة صناعة السفن الشراعية «الداو». يحتفل أهلها بفنون البحر وإيقاعاتها التي ورثوها عن البحّارة، ومن أطباقهم «المالح»، وهو السمك المملّح المرتبط بحياة البحر.",
        en: "Sur is the capital of traditional dhow building. Its people celebrate with sea arts and rhythms inherited from sailors, and serve Al-Maleh – salted fish, a taste of life by the sea."
      }
    },
    "wusta": {
      name: { ar: "الوسطى", en: "Al Wusta" },
      place: { ar: "الدقم وهيماء", en: "Duqm & Haima" },
      art: { ar: "سباقات الهجن", en: "Camel racing" },
      artMedia: "assets/images/gov-wusta-art.jpg",
      food: { ar: "المضروبة", en: "Madhrooba" },
      info: {
        ar: "أكبر المحافظات مساحة، تمتد فيها الصحراء حتى البحر. للإبل مكانة عظيمة عند أهلها، فتُقام سباقات الهجن في المناسبات، ومن أطباقهم «المضروبة» المطبوخة باللحم والقمح.",
        en: "Oman's largest governorate, where desert meets sea. Camels hold a special place here, with camel races at festive times, and dishes such as Madhrooba, cooked with meat and wheat."
      }
    }
  },


  /* ---------- تفاصيل إضافية للمناسبات ---------- */
  occDetails: {
    "eid-fitr": {
      customs: { ar: ["تُقام «الهبطات» في الولايات قبل العيد لشراء الملابس واللحوم والبهارات والحلوى.", "يبدأ صباح العيد بالتكبيرات ثم صلاة العيد في المصليات والجوامع.", "تبدأ العائلات يومها بزيارة كبار السن وتهنئتهم، ثم الأقارب والجيران.", "يتبادل الجيران الأطعمة، ويلبس الأطفال الجديد ويجمعون «العيدية».", "تُقام «العيود» في الساحات: فنون شعبية وألعاب وباعة يفرح بها الصغار والكبار."],
                 en: ["“Habta” markets are held in the wilayats before Eid to buy clothes, meat, spices and halwa.", "Eid morning begins with the takbeer, then the Eid prayer.", "Families start by visiting and greeting the elderly, then relatives and neighbours.", "Neighbours exchange food; children wear new clothes and collect their “Eidiya”.", "“Al-Eyood” gatherings fill open squares with folk arts, games and vendors."] },
      food: { ar: "العرسية سيدة أطباق اليوم الأول: لحم يُطبخ حتى ينضج ثم يُضاف إليه الأرز والهيل وماء الورد، ويُعجن حتى يصبح عجينة بيضاء ناعمة. وتحضر الحلوى العمانية والقهوة في كل بيت.", en: "Arsiya rules the first day: meat cooked until tender, then rice, cardamom and rosewater are added and it is pounded into a smooth white paste. Omani halwa and coffee are in every home." },
      fact: { ar: "في ولاية بهلا تبدأ فعاليات «العيود» بعد صلاة العيد مباشرة، بفنّي الرزحة والعازي.", en: "In the wilayat of Bahla, the Eid gatherings start right after the Eid prayer with Al-Razha and Al-Azi." }
    },
    "eid-adha": {
      customs: { ar: ["يبدأ الاستعداد من أول ذي الحجة، وتنشط «الهبطات» في كل المحافظات.", "بعد صلاة العيد تُذبح الأضاحي وتُوزَّع على الأهل والجيران والمحتاجين.", "يُجهَّز الشوا ويُدفن في التنّور، ويُفتح التنور عادةً ظهر اليوم التالي.", "تُقام «قهوة العيد» بالتناوب بين حارات البلدة في اليومين الثاني والثالث.", "في بعض الولايات تُقام «التصبيحة» صباح ثالث أيام العيد، يجتمع فيها المشايخ والأهالي."],
                 en: ["Preparations begin on 1 Dhu al-Hijjah and Habta markets come alive in every governorate.", "After the Eid prayer, sacrificial animals are slaughtered and shared with family, neighbours and the needy.", "The Shuwa is prepared and buried in the tannour, usually opened at noon the next day.", "“Eid coffee” gatherings rotate between the town's neighbourhoods on the second and third days.", "In some wilayats, a “Tasbeeha” gathering of elders and residents is held on the morning of the third day."] },
      food: { ar: "لكل يوم من أيام العيد طبقه: العرسية في اليوم الأول، ثم المقلاي، ثم الشوا، ثم المشاكيك، ويختلف الترتيب من ولاية لأخرى. ويُتبَّل الشوا بخلطة البهارات العمانية والخل المصنوع من التمر.", en: "Each day has its dish: Arsiya on day one, then Maqlai, then Shuwa, then Mashakik – the order varies from one wilayat to another. Shuwa is marinated in Omani spices and date vinegar." },
      fact: { ar: "«تنّور خراسين» في ولاية نزوى من أشهر التنانير وأقدمها في عُمان، ويتسع لأكثر من ١٠٠ «خصفة» من الشوا في وقت واحد.", en: "The “Khurasin tannour” in Nizwa is one of Oman's oldest and most famous, holding over 100 bundles of Shuwa at once." }
    },
    "national-day": {
      customs: { ar: ["تتزين الشوارع والمباني والبيوت بالأعلام والإضاءات.", "يلبس الطلاب والأهالي ألوان العلم: الأحمر والأبيض والأخضر.", "تُقام الاحتفالات والفعاليات في المدارس والمحافظات.", "يعتز العمانيون بلبسهم التقليدي ويُظهرونه في هذه المناسبة."],
                 en: ["Streets, buildings and homes are decorated with flags and lights.", "Students and families wear the flag's colours: red, white and green.", "Celebrations are held in schools and across the governorates.", "Omanis proudly wear traditional dress for the occasion."] },
      food: { ar: "تجتمع العائلات على القهوة العمانية والتمر والحلوى، رمز الكرم العماني.", en: "Families gather over Omani coffee, dates and halwa – symbols of Omani generosity." },
      fact: { ar: "حدّد المرسوم السلطاني رقم ١٥/٢٠٢٥ إجازة اليوم الوطني يومي ٢٠ و٢١ نوفمبر.", en: "Royal Decree 15/2025 set the National Day holiday on 20 and 21 November." }
    },
    "accession-day": {
      customs: { ar: ["يتبادل العمانيون التهاني بهذه المناسبة الوطنية.", "تتزين بعض الشوارع والمباني بالأعلام وصور جلالة السلطان."],
                 en: ["Omanis exchange greetings on this national occasion.", "Some streets and buildings are decorated with flags and portraits of His Majesty."] },
      food: { ar: "", en: "" },
      fact: { ar: "تولّى جلالة السلطان هيثم بن طارق الحكم في ١١ يناير ٢٠٢٠م.", en: "His Majesty Sultan Haitham bin Tarik assumed power on 11 January 2020." }
    },
    "mawlid": {
      customs: { ar: ["تُعقد مجالس الذكر وقراءة سيرة النبي ﷺ في المساجد والمجالس.", "تُنشد المدائح النبوية ويجتمع الأهل والجيران.", "تُقدَّم القهوة العمانية والحلوى للحاضرين."],
                 en: ["Gatherings of remembrance and readings of the Prophet's life ﷺ are held in mosques and majlises.", "Praise poetry is recited as families and neighbours gather.", "Omani coffee and halwa are served to guests."] },
      food: { ar: "", en: "" },
      fact: { ar: "المولد النبوي الشريف إجازة رسمية في سلطنة عُمان.", en: "The Prophet's Birthday is an official holiday in Oman." }
    },
    "hijri-new-year": {
      customs: { ar: ["يتبادل الناس التهاني والدعاء بعام هجري مبارك.", "يتذكر المسلمون قصة هجرة النبي ﷺ ومعانيها."],
                 en: ["People exchange greetings and prayers for a blessed new Hijri year.", "Muslims recall the story and meaning of the Prophet's ﷺ migration."] },
      food: { ar: "", en: "" },
      fact: { ar: "يبدأ التقويم الهجري من هجرة النبي ﷺ من مكة إلى المدينة سنة ٦٢٢م.", en: "The Hijri calendar starts from the Prophet's ﷺ migration from Makkah to Madinah in 622 CE." }
    },
    "qaranqasho": {
      customs: { ar: ["يلبس الأطفال ملابسهم التقليدية الملونة بعد الإفطار.", "يحمل كل طفل كيساً من القماش يجمع فيه الحلويات والمكسرات.", "يطوف الأطفال على بيوت الحارة في مجموعات وهم ينشدون.", "يستقبلهم الأهالي بالحلويات والمكسرات وأحياناً بالنقود."],
                 en: ["Children put on colourful traditional clothes after iftar.", "Each child carries a cloth bag to collect sweets and nuts.", "Groups of children go from house to house singing.", "Neighbours welcome them with sweets, nuts and sometimes coins."] },
      food: { ar: "الحلويات والمكسرات هي نجمة الليلة، يجمعها الأطفال ويتقاسمونها.", en: "Sweets and nuts are the stars of the night, collected and shared by the children." },
      fact: { ar: "من أهازيجها المشهورة: «قرنقشوه يو ناس، عطونا شوية حلواه، دوس دوس في المندوس، حارة حارة في السحّارة». والمندوس والسحّارة صناديق خشبية كانت تُحفظ فيها الأغراض والحلويات.", en: "A famous chant goes: “Qaranqasho yo nas, give us a little halwa – dous dous fil mandous, hara hara fil sahhara.” The mandous and sahhara are wooden chests where belongings and sweets were kept." }
    }
  },

  /* ---------- تفاصيل إضافية للمحافظات ---------- */
  govDetails: {
    "muscat": { center: { ar: "مسقط", en: "Muscat" }, wilayats: { ar: ["مسقط", "مطرح", "العامرات", "بوشر", "السيب", "قريات"], en: ["Muscat", "Muttrah", "Al Amerat", "Bawshar", "As Seeb", "Qurayyat"] },
      artInfo: { ar: "فن العازي فن شعري يُلقي فيه الشاعر قصائد الفخر والمدح وهو يحمل سيفه، ويردد خلفه المشاركون، وهو مدرج في قائمة اليونسكو للتراث الثقافي غير المادي.", en: "Al-Azi is a poetic art in which a poet recites verses of pride and praise while holding his sword, echoed by the participants. It is UNESCO-listed." },
      foodInfo: { ar: "تُحضَّر العرسية من اللحم والأرز مع الهيل وماء الورد، وتُعجن حتى تصبح ناعمة، وتُقدَّم صباح أول أيام العيد.", en: "Arsiya is made from meat and rice with cardamom and rosewater, pounded until smooth and served on the first morning of Eid." },
      fact: { ar: "يزدحم سوق مطرح، من أقدم أسواق عُمان، قبل العيد بشراء الملابس والبخور والحلوى.", en: "Muttrah Souq, one of Oman's oldest markets, bustles before Eid with shoppers buying clothes, incense and halwa." } },
    "dhofar": { center: { ar: "صلالة", en: "Salalah" }, wilayats: { ar: ["صلالة", "طاقة", "مرباط", "رخيوت", "ثمريت", "ضلكوت", "المزيونة", "مقشن", "شليم وجزر الحلانيات", "سدح"], en: ["Salalah", "Taqah", "Mirbat", "Rakhyut", "Thumrait", "Dhalkut", "Al Mazyunah", "Muqshin", "Shalim & Al Hallaniyat Islands", "Sadah"] },
      artInfo: { ar: "البرعة من فنون أودية ظفار، يؤديها راقصان متقابلان يحملان الخناجر على إيقاع الطبول والغناء، وهي مدرجة في قائمة اليونسكو.", en: "Al-Bar'ah, from the valleys of Dhofar, is performed by two dancers facing each other with khanjars to drums and song. It is UNESCO-listed." },
      foodInfo: { ar: "الخبز الظفاري من المخبوزات الشعبية التي تحضر على موائد العيد مع القهوة والشاي.", en: "Dhofari bread is a traditional bake served on Eid tables with coffee and tea." },
      fact: { ar: "مواقع «أرض اللبان» في ظفار مسجّلة في قائمة التراث العالمي لليونسكو.", en: "The “Land of Frankincense” sites in Dhofar are on UNESCO's World Heritage List." } },
    "musandam": { center: { ar: "خصب", en: "Khasab" }, wilayats: { ar: ["خصب", "دبا", "بخاء", "مدحاء"], en: ["Khasab", "Dibba", "Bukha", "Madha"] },
      artInfo: { ar: "الرزفة فن حماسي يؤديه صفّان من الرجال يرددون الأشعار على إيقاع الطبول، وهو مدرج في قائمة اليونسكو.", en: "Al-Razfa is a spirited art in which two rows of men chant verses to drum beats. It is UNESCO-listed." },
      foodInfo: { ar: "الدوس من الأطباق الشعبية التي يحرص عليها أهل مسندم في العيد.", en: "Al-Doos is a traditional dish the people of Musandam enjoy at Eid." },
      fact: { ar: "تُلقَّب مسندم بـ«نرويج الشرق» لخلجانها الجبلية العميقة.", en: "Musandam is nicknamed the “Norway of the East” for its deep mountain fjords." } },
    "buraimi": { center: { ar: "البريمي", en: "Al Buraimi" }, wilayats: { ar: ["البريمي", "محضة", "السنينة"], en: ["Al Buraimi", "Mahdah", "As Sunaynah"] },
      artInfo: { ar: "العيالة فن يؤديه صفّان متقابلان من الرجال يحملون العصي ويتمايلون مع إيقاع الطبول، وهو مدرج في قائمة اليونسكو. وتُقام في المحافظة سباقات الهجن.", en: "Al-Ayyala is performed by two facing rows of men holding canes and swaying to drums; it is UNESCO-listed. Camel races are also held here." },
      foodInfo: { ar: "السحناة من الأكلات الشعبية المعروفة في البريمي وتحضر في العيد.", en: "Al-Sahna is a well-known traditional food in Al Buraimi, enjoyed at Eid." },
      fact: { ar: "تقع البريمي على الحدود مع دولة الإمارات، وتتميز بمواقعها الأثرية وقلاعها مثل قلعة الخندق.", en: "Al Buraimi lies on the border with the UAE and is known for its heritage sites and forts such as Al Khandaq." } },
    "dakhiliyah": { center: { ar: "نزوى", en: "Nizwa" }, wilayats: { ar: ["نزوى", "بهلاء", "منح", "الحمراء", "أدم", "إزكي", "سمائل", "بدبد", "الجبل الأخضر"], en: ["Nizwa", "Bahla", "Manah", "Al Hamra", "Adam", "Izki", "Samail", "Bidbid", "Al Jabal Al Akhdar"] },
      artInfo: { ar: "في العرضة يستعرض الفرسان مهاراتهم على ظهور الخيل والإبل وهم يرددون الأهازيج، وهي مدرجة في قائمة اليونسكو باسم «العرضة بالخيل والهجن».", en: "In the Ardhah, riders show their skills on horses and camels while chanting. It is UNESCO-listed as “Horse and camel Ardhah”." },
      foodInfo: { ar: "الهريس قمح يُطبخ مع اللحم ساعات طويلة ويُضرب حتى يصبح ناعماً، ويُزيَّن بالسمن العماني.", en: "Harees is wheat cooked with meat for hours and beaten until smooth, topped with Omani ghee." },
      fact: { ar: "«تنّور خراسين» في نزوى من أقدم تنانير الشوا في عُمان، و«هبطة نزوى» من أشهر أسواق العيد.", en: "Nizwa's Khurasin tannour is among Oman's oldest Shuwa pits, and the Nizwa Habta is one of the most famous Eid markets." } },
    "dhahirah": { center: { ar: "عبري", en: "Ibri" }, wilayats: { ar: ["عبري", "ينقل", "ضنك"], en: ["Ibri", "Yanqul", "Dank"] },
      artInfo: { ar: "الرزحة من أشهر الفنون العمانية، يتقابل فيها صفّان من الرجال يتبارون بالشعر، ويستعرض بعضهم مهارته بالسيف.", en: "Al-Razha is one of Oman's best-known arts: two rows of men compete in verse while some display their sword skills." },
      foodInfo: { ar: "العرسية طبق صباح العيد، من اللحم والأرز المعجونين مع السمن.", en: "Arsiya is the Eid-morning dish of meat and rice pounded with ghee." },
      fact: { ar: "مواقع بات والخطم والعين الأثرية في عبري مسجّلة في قائمة التراث العالمي لليونسكو.", en: "The archaeological sites of Bat, Al-Khutm and Al-Ayn near Ibri are UNESCO World Heritage sites." } },
    "north-batinah": { center: { ar: "صحار", en: "Sohar" }, wilayats: { ar: ["صحار", "شناص", "لوى", "صحم", "الخابورة", "السويق"], en: ["Sohar", "Shinas", "Liwa", "Saham", "Al Khaburah", "As Suwayq"] },
      artInfo: { ar: "تُقام الرزحة في ساحات الولايات أيام العيد، ويتبارى فيها الرجال بالشعر على إيقاع الطبول.", en: "Al-Razha is performed in the squares during Eid, with men competing in verse to the beat of drums." },
      foodInfo: { ar: "يُتبَّل الشوا بالبهارات العمانية ويُلفّ بالسعف ويُدفن في التنّور ساعات طويلة حتى ينضج.", en: "Shuwa is marinated in Omani spices, wrapped in palm fronds and buried in the tannour for many hours." },
      fact: { ar: "صحار من أقدم موانئ عُمان، وتُروى حولها حكايات البحّار السندباد.", en: "Sohar is one of Oman's oldest ports, linked in legend to Sinbad the Sailor." } },
    "south-batinah": { center: { ar: "الرستاق", en: "Ar Rustaq" }, wilayats: { ar: ["الرستاق", "العوابي", "نخل", "وادي المعاول", "بركاء", "المصنعة"], en: ["Ar Rustaq", "Al Awabi", "Nakhal", "Wadi Al Maawil", "Barka", "Al Musanaah"] },
      artInfo: { ar: "الرزحة حاضرة في احتفالات العيد بالرستاق ونخل وغيرها، ويتبادل فيها الرجال الشعر ويستعرضون بالسيوف.", en: "Al-Razha features in Eid celebrations in Rustaq, Nakhal and beyond, with men trading verses and displaying swords." },
      foodInfo: { ar: "الخل العماني يُصنع من التمر والفلفل الأحمر ومكونات أخرى، ويُجهَّز قبل العيد ليدخل في تتبيل الشوا والمشاكيك.", en: "Omani “khal” is made from dates, red chili and other ingredients, prepared before Eid to marinate Shuwa and Mashakik." },
      fact: { ar: "في الرستاق، مركز المحافظة، يرقد الإمام أحمد بن سعيد مؤسس الدولة البوسعيدية.", en: "Rustaq, the governorate's centre, is the resting place of Imam Ahmed bin Said, founder of the Al Busaidi dynasty." } },
    "north-sharqiyah": { center: { ar: "إبراء", en: "Ibra" }, wilayats: { ar: ["إبراء", "المضيبي", "بدية", "القابل", "وادي بني خالد", "دماء والطائيين", "سناو"], en: ["Ibra", "Al Mudhaibi", "Bidiyah", "Al Qabil", "Wadi Bani Khalid", "Dima Wa Al Taiyyin", "Sinaw"] },
      artInfo: { ar: "التغرودة شعر بدوي يُنشد على ظهور الإبل لحثّها على السير، وهو مدرج في قائمة اليونسكو.", en: "Al-Taghrooda is Bedouin chanted poetry sung on camelback to urge the camels on. It is UNESCO-listed." },
      foodInfo: { ar: "المشاكيك أسياخ من اللحم المتبّل تُشوى على الجمر، وتُقدَّم مع صلصة حارة.", en: "Mashakik are skewers of marinated meat grilled over embers and served with a spicy sauce." },
      fact: { ar: "في هبطة إبراء سباقات لعرضة الخيل والهجن، ومسابقة لأجمل لبس عماني تقليدي للأطفال.", en: "The Ibra Habta features horse and camel Ardhah races and a contest for the best traditional Omani outfit for children." } },
    "south-sharqiyah": { center: { ar: "صور", en: "Sur" }, wilayats: { ar: ["صور", "الكامل والوافي", "جعلان بني بو حسن", "جعلان بني بو علي", "مصيرة"], en: ["Sur", "Al Kamil Wal Wafi", "Jalan Bani Bu Hassan", "Jalan Bani Bu Ali", "Masirah"] },
      artInfo: { ar: "ورث أهل صور فنون البحر وأهازيجه من البحّارة، ويؤدونها في المناسبات والأعياد.", en: "The people of Sur inherited sea arts and chants from sailors, performed at festivals and Eid." },
      foodInfo: { ar: "المالح سمك يُملَّح ويُحفظ لفترات طويلة، ويُطبخ في المرق أو مع الأرز.", en: "Al-Maleh is salted, preserved fish, cooked in broth or with rice." },
      fact: { ar: "صور مدينة صناعة سفن «الداو» الشراعية، وفيها محمية رأس الجنز لتعشيش السلاحف.", en: "Sur is famed for building wooden dhows, and is home to the Ras Al Jinz turtle reserve." } },
    "wusta": { center: { ar: "هيماء", en: "Haima" }, wilayats: { ar: ["هيماء", "محوت", "الدقم", "الجازر"], en: ["Haima", "Mahout", "Duqm", "Al Jazir"] },
      artInfo: { ar: "للإبل مكانة كبيرة عند أهل الوسطى، فتُقام سباقات الهجن في المناسبات وتجمع الأهالي.", en: "Camels hold a special place in Al Wusta, and camel races bring people together at festive times." },
      foodInfo: { ar: "المضروبة طبق شعبي يُطبخ ويُضرب حتى يصبح ناعم القوام.", en: "Madhrooba is a traditional dish cooked and beaten until smooth." },
      fact: { ar: "تحتل الوسطى مساحة شاسعة تربط شمال عُمان بظفار، وهي موطن المها العربي.", en: "Al Wusta is a vast region linking northern Oman with Dhofar, and home to the Arabian oryx." } }
  },

  /* ---------- المعرض ---------- */
  /* cat: eid | art | food | place */
  gallery: [
    { src: "assets/video/gallery-razha.mp4", type: "video", cat: "art", cap: { ar: "فن الرزحة", en: "Al-Razha" } },
    { src: "assets/video/gallery-ayala.mp4", type: "video", cat: "art", cap: { ar: "فن العيالة", en: "Al-Ayyala" } },
    { src: "assets/video/gallery-halwa.mp4", type: "video", cat: "food", cap: { ar: "الحلوى العمانية", en: "Omani halwa" } },
    { src: "assets/images/gallery-eid-1.jpg", cat: "eid", cap: { ar: "تهاني العيد", en: "Eid greetings" } },
    { src: "assets/images/gallery-art-1.jpg", cat: "art", cap: { ar: "فنون شعبية", en: "Folk arts" } },
    { src: "assets/images/gallery-food-1.jpg", cat: "food", cap: { ar: "حفرة الشواء العماني", en: "The Omani Shuwa pit" } },
    { src: "assets/images/gallery-place-1.jpg", cat: "place", cap: { ar: "حصون عُمان", en: "Oman's forts" } },
    { src: "assets/images/gallery-art-3.jpg", cat: "art", cap: { ar: "الخنجر العماني", en: "The Omani khanjar" } },
    { src: "assets/images/gallery-eid-3.jpg", cat: "eid", cap: { ar: "زينة العيد الوطني العماني", en: "Omani National Day decorations" } },
    { src: "assets/images/gallery-food-2.jpg", cat: "food", cap: { ar: "الحلوى العمانية", en: "Omani halwa" } },
    { src: "assets/images/gallery-place-2.jpg", cat: "place", cap: { ar: "الأسواق القديمة", en: "Old souqs" } },
    { src: "assets/images/gallery-art-2.jpg", cat: "art", cap: { ar: "الرزحة", en: "Al-Razha" } },
    { src: "assets/images/gallery-eid-4.jpg", cat: "eid", cap: { ar: "الهبطة", en: "The Habta market" } },
    { src: "assets/images/gallery-food-3.jpg", cat: "food", cap: { ar: "المشاكيك", en: "Mashakik" } },
    { src: "assets/images/gallery-place-3.jpg", cat: "place", cap: { ar: "جبال عُمان", en: "Oman's mountains" } },
    { src: "assets/images/gallery-art-4.jpg", cat: "art", cap: { ar: "الحِرف التقليدية", en: "Traditional crafts" } },
    { src: "assets/images/gallery-eid-2.jpg", cat: "eid", cap: { ar: "أزياء العيد", en: "Eid attire" } },
    { src: "assets/images/gallery-food-4.jpg", cat: "food", cap: { ar: "تقديم القهوة العمانية", en: "Serving Omani coffee" } },
    { src: "assets/images/gallery-place-4.jpg", cat: "place", cap: { ar: "جسر العيجة – ولاية صور", en: "Al Ayjah Bridge – Sur" } },
    { src: "assets/images/extra-coffee-halwa.jpg", cat: "food", cap: { ar: "قهوة وتمر (سح)", en: "Coffee & dates (Sah)" } }
  ],

  /* ---------- الأصوات ---------- */
  sounds: [
    { id: "takbeer", src: "assets/audio/takbeer.mp3", title: { ar: "تكبيرات العيد", en: "Eid Takbeer" }, sub: { ar: "صباح العيد في المساجد", en: "Eid morning in the mosques" } },
    { id: "ayala", src: "assets/audio/ayala-rhythm.mp3", title: { ar: "إيقاع العيالة", en: "Al-Ayyala rhythm" }, sub: { ar: "طبول الفرح العمانية", en: "Omani drums of joy" } }
  ],

  /* ---------- أسئلة شائعة (يستخدمها جُذيّل) ---------- */
  faq: [
    {
      keys: ["رزحة", "رزحه", "عيالة", "عياله", "الفرق", "razha", "ayyala", "ayala"],
      q: { ar: "وش الفرق بين الرزحة والعيالة؟", en: "What's the difference between Al-Razha and Al-Ayyala?" },
      a: {
        ar: "سؤال حلو! 🥁 الرزحة فن عماني يتقابل فيه صفّان من الرجال، ويتبارزون بالسيوف ويتبادلون أبيات الشعر على إيقاع الطبول. أما العيالة فتؤدَّى بصفّين متقابلين يحملون العصي ويتمايلون مع إيقاع الطبول والأهازيج، وهي مدرجة في قائمة اليونسكو للتراث الثقافي غير المادي. تقدر تشوف وتسمع الاثنين في المعرض!",
        en: "Great question! 🥁 Al-Razha is an Omani art where two rows of men face each other, spar with swords and exchange verses to the beat of drums. Al-Ayyala is performed by two facing rows holding canes, swaying to drums and chants, and it is inscribed on UNESCO's Intangible Cultural Heritage list. You can watch and hear both in the gallery!"
      },
      link: "#gallery"
    },
    {
      keys: ["شوا", "شواء", "تنور", "تنّور", "shuwa", "tannour"],
      q: { ar: "كيف يسوون الشوا؟", en: "How is Shuwa made?" },
      a: {
        ar: "الشوا ملك موائد عيد الأضحى 🍖 يُتبَّل اللحم بخلطة البهارات العمانية، ثم يُلفّ بسعف النخيل أو أوراق الموز، ويوضع في كيس من الخيش، ويُدفن في «التنّور»، وهو حفرة في الأرض فيها جمر حار، ويبقى ساعات طويلة قد تصل إلى يوم أو أكثر حتى يصير طرياً. وإخراجه من التنور لحظة يجتمع لها الكل!",
        en: "Shuwa is the king of Eid al-Adha tables 🍖 The meat is marinated in Omani spices, wrapped in palm fronds or banana leaves, placed in a sack and buried in the “tannour” – an underground pit of hot embers – for many hours, sometimes a day or more, until it is meltingly tender. Lifting it out is a moment everyone gathers for!"
      },
      link: "occ:eid-adha"
    },
    {
      keys: ["قرنقشوه", "قرنقشو", "قرنقشوة", "qaranqasho", "garangasho"],
      q: { ar: "وش هي القرنقشوه؟", en: "What is Qaranqasho?" },
      a: {
        ar: "القرنقشوه فرحة الصغار في منتصف رمضان 🌙 في ليلة النصف من رمضان يلبس الأطفال ملابسهم التقليدية الملونة، ويحملون أكياس القماش، ويطوفون على بيوت الحارة وهم ينشدون أهازيجها، فيعطيهم الأهالي الحلويات والمكسرات.",
        en: "Qaranqasho is the little ones' joy in mid-Ramadan 🌙 On that night, children wear colourful traditional clothes, carry cloth bags and go from house to house singing its chants, while neighbours give them sweets and nuts."
      },
      link: "occ:qaranqasho"
    },
    {
      keys: ["اليوم الوطني", "العيد الوطني", "الوطني", "national day", "20 نوفمبر", "٢٠ نوفمبر"],
      q: { ar: "متى اليوم الوطني؟", en: "When is National Day?" },
      a: {
        ar: "اليوم الوطني لسلطنة عُمان يوم ٢٠ نوفمبر من كل عام 🇴🇲 ذكرى تأسيس الدولة البوسعيدية عام ١٧٤٤م، والإجازة الرسمية يومي ٢٠ و٢١ نوفمبر. تتزين فيه الشوارع بالأعلام والأضواء.",
        en: "Oman's National Day is on 20 November every year 🇴🇲 marking the founding of the Al Busaidi state in 1744, with an official holiday on 20 and 21 November. Streets are decorated with flags and lights."
      },
      link: "occ:national-day"
    },
    {
      keys: ["هبطة", "هبطه", "سوق", "habta"],
      q: { ar: "وش هي الهبطة؟", en: "What is the Habta?" },
      a: {
        ar: "الهبطة سوق شعبي يُقام في الأيام اللي قبل العيد في ولايات عُمان، مثل هبطة نزوى المشهورة 🐐 يشتري منه الناس المواشي والملابس والحلوى وكل لوازم العيد، وهو مناسبة اجتماعية بحد ذاته.",
        en: "The Habta is a traditional market held in the days before Eid across Oman's wilayats, like the famous Habta of Nizwa 🐐 People buy livestock, clothes, halwa and everything they need for Eid – it's a social occasion in itself."
      },
      link: "gov:dakhiliyah"
    },
    {
      keys: ["عيدية", "عيديه", "eidiya"],
      q: { ar: "وش هي العيدية؟", en: "What is Eidiya?" },
      a: {
        ar: "العيدية هدية مالية صغيرة يعطيها الكبار للأطفال في العيد 💰 وهي من أكثر الأشياء اللي ينتظرها الصغار، وتعبّر عن المحبة وصلة الرحم.",
        en: "Eidiya is a small gift of money that adults give children at Eid 💰 It's one of the things kids look forward to most, and a sign of love and family ties."
      },
      link: "occ:eid-fitr"
    },
    {
      keys: ["حلوى", "حلوي", "halwa"],
      q: { ar: "مما تُصنع الحلوى العمانية؟", en: "What is Omani halwa made of?" },
      a: {
        ar: "الحلوى العمانية رمز الضيافة 🍯 تُطبخ من السكر أو التمر والنشا والسمن، وتُعطَّر بماء الورد والزعفران والهيل، وتُضاف لها المكسرات، وتُحرَّك ساعات طويلة في قِدر كبير حتى تتماسك. تُقدَّم دائماً مع القهوة العمانية.",
        en: "Omani halwa is the symbol of hospitality 🍯 It's cooked from sugar or dates, starch and ghee, perfumed with rosewater, saffron and cardamom, studded with nuts, and stirred for hours in a large pot until it sets. It is always served with Omani coffee."
      },
      link: "#gallery"
    },
    {
      keys: ["لبس", "ملابس", "دشداشة", "خنجر", "كمة", "مصر", "clothes", "dishdasha", "khanjar"],
      q: { ar: "وش يلبس العمانيون في العيد؟", en: "What do Omanis wear at Eid?" },
      a: {
        ar: "في العيد يلبس الرجال الدشداشة العمانية ومعها الكمّة أو المصر، ويتقلّدون الخنجر العماني في المناسبات الرسمية 🗡️ أما النساء فيلبسن الأزياء التقليدية المطرّزة الزاهية الألوان، وتختلف تفاصيلها من محافظة لأخرى.",
        en: "At Eid, men wear the Omani dishdasha with a kumma or massar, and on formal occasions the Omani khanjar 🗡️ Women wear colourful embroidered traditional dress, with details that differ from one governorate to another."
      },
      link: "#gallery"
    }
  ],

  /* ---------- الفريق ---------- */
  /* quote = جملة «العيد بالنسبة لي…» لكل بنت. اكتبيها بين علامتي التنصيص، وإذا تركتيها فاضية ما تظهر */
  team: [
    { ar: "جنان جمال الحبسي", en: "Jenan Jamal Al Habsi", quote: { ar: "صباحٌ أستيقظ فيه باكراً، وأسرع إلى بيت جدتي حيث تنتظرنا عرسية اللحم اللذيذة، ثم أجمع العيديات بفرحة لا توصف.", en: "A morning I wake up early for, rushing to my grandmother's house where delicious meat Arsiya awaits – then collecting my Eidiya with joy beyond words." } },
    { ar: "شروق منصور السيابي", en: "Shurooq Mansoor Al Siyabi", quote: { ar: "صباح العيد يأتي كنسمة فرح، تملأ القلوب سكينة، والبيوت نوراً، والوجوه ابتسامة لا تنطفئ.", en: "Eid morning arrives like a breeze of joy, filling hearts with peace, homes with light, and faces with a smile that never fades." } },
    { ar: "جنى سعيد الحجري", en: "Jana Saeed Al Hajri", quote: { ar: "مناسبة مميزة تحمل معاني الفرح والمحبة والتواصل، وفرصة للاجتماع مع العائلة وتبادل التهاني ونشر السعادة بين الجميع.", en: "A special occasion full of joy, love and connection – a chance to gather with family, exchange greetings and spread happiness to everyone." } },
    { ar: "جوان هلال العامري", en: "Jowan Hilal Al Amri", quote: { ar: "أن أشعر بأني عُمانية بكل تفاصيلي: في لبسنا، وأكلنا، وفنوننا، ولمّة أهلنا حول القهوة والحلوى.", en: "Feeling Omani in every detail – in our clothes, our food, our arts, and our families gathered over coffee and halwa." } }
  ],
  supervisor: { ar: "الأستاذة مثلى المعمري", en: "Ms. Muthla Al Maamari" },
  supervisorNote: {
    ar: "شكراً لأستاذتنا الغالية على توجيهها ودعمها طوال رحلة المشروع، وعلى ثقتها بنا وتشجيعها لنا لنقدّم أفضل ما عندنا. «جذل» ثمرة إيمانك بنا 🤍",
    en: "Thank you to our dear teacher for her guidance and support throughout this project, and for believing in us and encouraging us to give our best. Jathal is the fruit of your faith in us 🤍"
  },
  school: { ar: "مدرسة دوحة الأدب للبنات", en: "Dohat Al Adab School for Girls" },

  /* ---------- المصادر ---------- */
  /* أضيفي مصدر كل صورة/فيديو/صوت هنا بنفس الشكل */
  sources: [
    { group: "info", title: { ar: "وكالة الأنباء العمانية – مرسوم سلطاني رقم ١٥/٢٠٢٥ بشأن اليوم الوطني", en: "Oman News Agency – Royal Decree 15/2025 on National Day" }, url: "https://omannews.gov.om" },
    { group: "info", title: { ar: "منظمة اليونسكو – قائمة التراث الثقافي غير المادي (سلطنة عُمان)", en: "UNESCO – Intangible Cultural Heritage lists (Oman)" }, url: "https://ich.unesco.org/en/state/oman-OM" },
    { group: "info", title: { ar: "وزارة التراث والسياحة – سلطنة عُمان", en: "Ministry of Heritage and Tourism – Oman" }, url: "https://www.mht.gov.om" },
    { group: "info", title: { ar: "مرسوم سلطاني رقم ٣٦/٢٠٢٢ بإصدار نظام المحافظات (الولايات ومراكز المحافظات)", en: "Royal Decree 36/2022 – System of Governorates (wilayats and centres)" }, url: "https://qanoon.om/?p=26295" },
    { group: "info", title: { ar: "وزارة الخارجية العمانية – مناطق سلطنة عُمان", en: "Oman Ministry of Foreign Affairs – Oman by region" }, url: "https://www.fm.gov.om/ar/about-oman/state/oman-by-region/" },
    { group: "info", title: { ar: "جريدة عُمان – مظاهر العيد في الثمانينيات (ترتيب أطباق أيام العيد)", en: "Oman Daily – Eid in the 1980s (order of Eid dishes)" }, url: "https://www.omandaily.om/article/1180136" },
    { group: "info", title: { ar: "جريدة عُمان – مظاهر العيد: عادات عمانية راسخة", en: "Oman Daily – Eid customs in Oman" }, url: "https://www.omandaily.om/article/1175864" },
    { group: "info", title: { ar: "جريدة عُمان – «العيود» مظاهر احتفالية تجسد التراث", en: "Oman Daily – Al-Eyood Eid gatherings" }, url: "https://www.omandaily.om/ampArticle/1175946" },
    { group: "info", title: { ar: "جريدة عُمان – هبطة العيد في إبراء", en: "Oman Daily – The Eid Habta in Ibra" }, url: "https://www.omandaily.om/article/1179784" },
    { group: "info", title: { ar: "جريدة عُمان – مظاهر عيد الأضحى في الولايات (قهوة العيد)", en: "Oman Daily – Eid al-Adha across the wilayats" }, url: "https://www.omandaily.om/article/1203637" },
    { group: "info", title: { ar: "جريدة عُمان – العرسية والشواء وعيدية الأطفال (الخل العماني)", en: "Oman Daily – Arsiya, Shuwa and Eidiya (Omani khal)" }, url: "https://www.omandaily.om/article/1118618" },
    { group: "info", title: { ar: "الجزيرة نت – «شواء التنور» في عُمان عادة متوارثة", en: "Al Jazeera – Tannour Shuwa in Oman" }, url: "https://www.aljazeera.net/news/2026/5/28/%D8%B4%D9%88%D8%A7%D8%A1-%D8%A7%D9%84%D8%AA%D9%86%D9%88%D8%B1-%D9%81%D9%8A-%D8%B9%D9%85%D8%A7%D9%86-%D8%B9%D8%A7%D8%AF%D8%A9-%D9%85%D8%AA%D9%88%D8%A7%D8%B1%D8%AB%D8%A9" },
    { group: "info", title: { ar: "التقويم الهجري (أم القرى) – حساب تقريبي للمواعيد", en: "Hijri calendar (Umm al-Qura) – approximate dates" }, url: "" },
    { group: "media", title: { ar: "صورة القهوة والتمر – المصوّر سعيد ناصر (Pexels)", en: "Coffee & dates photo – Saeed Nasser (Pexels)" }, url: "https://www.pexels.com" },
    { group: "media", title: { ar: "خريطة عُمان – بيانات Natural Earth (ملكية عامة)", en: "Map of Oman – Natural Earth data (public domain)" }, url: "https://www.naturalearthdata.com" },
    { group: "media", title: { ar: "الخطوط – Google Fonts", en: "Typefaces – Google Fonts" }, url: "https://fonts.google.com" }
  ]
};

/* لا تعدّلي ما تحت هذا السطر */
if (typeof module !== "undefined") module.exports = JATHAL;
