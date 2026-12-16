export interface FamilyRow {
  label: string;
  honor?: string;
  value: string;
  nick?: string;
}

export interface LocalizedInvite {
  couple: {
    groom: string;
    groomShort: string;
    bride: string;
    brideShort: string;
  };
  opening: {
    blessing: string;
    titleTop: string;
    titleBottom: string;
    names: string;
    date: string;
    hint: string;
    tapHint: string;
    guestLine: string;
  };
  groom: {
    kicker: string;
    title: string;
    line: string;
    cue: string;
    hatLabel: string;
  };
  bride: {
    kicker: string;
    title: string;
    line: string;
    lineDoor: string;
    knockPrompt: string;
    knockerLabel: string;
    mukutLabel: string;
  };
  story: {
    title: string;
    line: string;
    beats: {
      label: string;
      text: string;
    }[];
  };
  frames: {
    title: string;
    line: string;
    items: {
      /** public/img/<image>.webp */
      image: string;
      title: string;
      line: string;
    }[];
  };
  families: {
    title: string;
    line: string;
    captions: {
      groom: string;
      bride: string;
    };
    ghatLabel: string;
    groom: FamilyRow[];
    bride: FamilyRow[];
  };
  events: {
    title: string;
    hint: string;
    items: {
      id: string;
      image: string;
      name: string;
      day: string;
      time: string;
    }[];
  };
  letter: {
    blessing: string;
    heading: string;
    salutation: string;
    guestSalutation: string;
    paragraphs: string[];
    closing: string;
    signers: string[];
  };
  schedule: {
    title: string;
    events: {
      title: string;
      date: string;
      time: string;
      venueLabel: string;
      venue: string;
      /** shown as a tap-to-call line when the card gives a number */
      phone?: { label: string; text: string; tel: string };
    }[];
    mapButton: string;
    countdownLabels: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    countdownToday: string;
    countdownDone: string;
    calendarButton: string;
  };
  footer: {
    line: string;
    shower: string;
    share: string;
    shareText: string;
    copied: string;
    names: string;
  };
  music: {
    play: string;
    pause: string;
  };
}

export const invite = {
  receptionMapUrl: 'https://www.google.com/maps/search/?api=1&query=Regal%20Guest%20House%2C%20Mecheda%2C%20Purba%20Medinipur',
  countdownTarget: '2027-01-29T18:24:00+05:30',
  meta: {
    bn: {
      title: 'শুভ বিবাহ | স্যমন্তক ও রিম্পা',
      description: 'শুভ বিবাহ — স্যমন্তক ও রিম্পা। শুক্রবার, ১৪ই মাঘ ১৪৩৩ (২৯শে জানুয়ারি ২০২৭)। বধূবরণ ও প্রীতিভোজ শনিবার, ১৫ই মাঘ, রিগ্যাল গেষ্ট হাউস, মেছেদা।',
    },
    en: {
      title: 'Wedding Invitation | Syamantak & Rimpa',
      description: 'Wedding of Syamantak & Rimpa — Friday, 29 January 2027. Reception on Saturday, 30 January 2027 at Regal Guest House, Mecheda.',
    },
  },
  ics: [
    {
      uid: 'wedding-20270129-syamantak-rimpa@gaatchhora',
      summary: 'Wedding — Syamantak & Rimpa (স্যমন্তক ও রিম্পার শুভ বিবাহ)',
      description: 'Wedding of Syamantak & Rimpa. Lagna 6:24 PM to 8:34 PM.',
      location: "Bride's residence\\, Chitra\\, Ramtarak Hat\\, Kolaghat\\, Purba Medinipur",
      url: '',
      start: '2027-01-29T12:54:00Z',
      end: '2027-01-29T15:04:00Z',
    },
    {
      // the card says only "evening", so this one is an all-day entry
      uid: 'reception-20270130-syamantak-rimpa@gaatchhora',
      summary: 'Wedding Reception — Syamantak & Rimpa (বধূবরণ ও প্রীতিভোজ)',
      description: 'Reception of Syamantak & Rimpa\\, Saturday evening.',
      location: 'Regal Guest House\\, Mecheda\\, Purba Medinipur',
      url: 'https://www.google.com/maps/search/?api=1&query=Regal%20Guest%20House%2C%20Mecheda%2C%20Purba%20Medinipur',
      start: '2027-01-30',
      end: '2027-01-31',
    },
  ],
  bn: {
    couple: {
      groom: 'স্যমন্তক ভূঞ্যা',
      groomShort: 'স্যমন্তক',
      bride: 'রিম্পা সামন্ত',
      brideShort: 'রিম্পা',
    },
    opening: {
      blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
      titleTop: 'শুভ',
      titleBottom: 'বিবাহ',
      names: 'স্যমন্তক ও রিম্পা',
      date: 'শুক্রবার, ১৪ই মাঘ ১৪৩৩',
      hint: 'নিচে নামুন',
      tapHint: 'ছুঁয়ে দেখুন',
      guestLine: '{name}, আপনার সাদর নিমন্ত্রণ রইল',
    },
    groom: {
      kicker: 'বর',
      title: 'আমাদের স্যমন্তক',
      line: 'টোপরটা এখনও সোজা করে পরতে শেখেনি।',
      cue: 'পর্দা সরান',
      hatLabel: 'টোপর সোজা করুন',
    },
    bride: {
      kicker: 'কনে',
      title: 'আমাদের রিম্পা',
      line: 'লজ্জা পাচ্ছে, তাই জানলার আড়ালে।',
      lineDoor: 'লজ্জা পাচ্ছে, তবু হাসিটা লুকোতে পারছে না।',
      knockPrompt: 'কড়া নাড়ুন',
      knockerLabel: 'দরজায় কড়া নাড়ুন',
      mukutLabel: 'মুকুট',
    },
    story: {
      title: 'গাঁটছড়া',
      line: 'দুটি মন, একটি নতুন পথচলা',
      beats: [
        {
          label: 'শুভ সূচনা',
          text: 'দুটি পরিবারের আশীর্বাদ ও ভালোবাসায় দুটি পথের প্রথম মিলন।',
        },
        {
          label: 'একসাথে',
          text: 'হাসি, গল্প আর একসাথে কাটানো হাজারো সুন্দর মুহূর্তের শুরু।',
        },
        {
          label: 'চিরবন্ধন',
          text: 'গাঁটছড়ার এই বাঁধনে বাকি জীবনটা হাতে হাত রেখে এগিয়ে চলা।',
        },
      ],
    },
    frames: {
      title: 'আমাদের গল্প',
      line: 'সম্বন্ধ থেকে ভালোবাসা',
      items: [
        { image: 'golpo-01-pakadekha', title: 'পাকা দেখা', line: 'দুই বাড়ির সামনে প্রথম আলাপ।' },
        { image: 'golpo-02-kothopokothon', title: 'কথোপকথন', line: 'ফোন রাখতে আর ইচ্ছে করে না।' },
        { image: 'golpo-03-cinema', title: 'চলচ্চিত্র ও গল্প', line: 'সিনেমার চেয়েও ভালো লেগেছিল পাশে থাকাটা।' },
        { image: 'golpo-04-ashirbad', title: 'আশীর্বাদ', line: 'আংটি বদলের দিন।' },
        { image: 'golpo-05-pujo', title: 'পুজোর আনন্দ', line: 'এরপর কোন প্যান্ডেল? যেদিকে রাস্তা নিয়ে যায়।' },
        { image: 'golpo-06-registry', title: 'আইনি বন্ধন', line: 'সই হয়ে গেল, এবার পাকাপাকি।' },
        { image: 'golpo-07-kenakata', title: 'বিয়ের কেনাকাটা', line: 'বউভাতের শাড়িটা দুজনে মিলে বাছা।' },
        { image: 'golpo-08-tajpur', title: 'প্রি-ওয়েডিং শ্যুট', line: 'তাজপুরের সমুদ্র, বিয়ের আগে একটু ছুটি।' },
        { image: 'golpo-09-opekkha', title: 'অপেক্ষা', line: 'একসাথে থাকার দিন গুনতে গুনতে মাস কেটে যায়।' },
        { image: 'golpo-10-dingona', title: 'দিন গোনা', line: '২৯শে জানুয়ারি, আর বেশি দেরি নেই।' },
      ],
    },
    families: {
      title: 'দুই বাড়ি',
      line: 'যাঁদের আশীর্বাদে এই শুভ পরিণয়',
      captions: {
        groom: 'বরপক্ষ',
        bride: 'কনেপক্ষ',
      },
      ghatLabel: 'মঙ্গলঘট',
      groom: [
        { label: 'পাত্র', honor: 'কল্যাণীয়', value: 'স্যমন্তক' },
        { label: 'পিতা', value: 'শ্রী শ্যামাপ্রসাদ ভূঞ্যা' },
        { label: 'মাতা', value: 'শ্রীমতী শঙ্করী ভূঞ্যা' },
        { label: 'বড় দাদা', value: 'শ্রী সব্যসাচী ভূঞ্যা' },
        { label: 'বৌদি', value: 'শ্রীমতী অনুশ্রী নায়েক ভূঞ্যা' },
        { label: 'মেজ দাদা', value: 'শ্রী সংশপ্তক ভূঞ্যা' },
        { label: 'বৌদি', value: 'শ্রীমতী সিলিকা মণ্ডল ভূঞ্যা' },
        { label: 'ভগিনী', value: 'শুচিস্মিতা, নিবেদিতা' },
        { label: 'ভাইঝি', value: 'অস্মিতা, অসৃজা' },
        { label: 'নিবাস', value: 'আকন্দি, বুড়ারী হাট, কোলাঘাট, পূর্ব মেদিনীপুর' },
      ],
      bride: [
        { label: 'পাত্রী', honor: 'কল্যাণীয়া', value: 'রিম্পা' },
        { label: 'পিতা', value: 'শ্রী দিলীপ কুমার সামন্ত' },
        { label: 'মাতা', value: 'শ্রীমতী সুলতা সামন্ত' },
        { label: 'ভাই', value: 'শ্রী সুদীপ সামন্ত' },
        { label: 'ঠাকুমা', value: 'শ্রীমত্যা বিষ্ণুপ্রিয়া সামন্ত' },
        { label: 'নিবাস', value: 'চিত্রা, রামতারক হাট, কোলাঘাট, পূর্ব মেদিনীপুর' },
      ],
    },
    events: {
      title: 'অনুষ্ঠান',
      hint: 'পট খুলছে, নিচে নামুন',
      items: [
        {
          id: 'aiburobhat',
          image: 'event-aiburobhat',
          name: 'অব্যুঢ়ান্ন',
          day: 'বৃহস্পতিবার, ১৩ই মাঘ ১৪৩৩',
          time: '২৮শে জানুয়ারি ২০২৭',
        },
        {
          id: 'gayeholud',
          image: 'event-gayeholud',
          name: 'গাত্রহরিদ্রা',
          day: 'শুক্রবার, ১৪ই মাঘ ১৪৩৩',
          time: 'সকাল ১০টা ৩০ মিনিট',
        },
        {
          id: 'biye',
          image: 'event-biye',
          name: 'শুভ বিবাহ',
          day: 'শুক্রবার, ১৪ই মাঘ ১৪৩৩',
          time: 'লগ্ন: সন্ধ্যা ৬টা ২৪ মিঃ গতে ৮টা ৩৪ মিঃ মধ্যে',
        },
        {
          id: 'bouvat',
          image: 'event-bouvat',
          name: 'বধূবরণ ও প্রীতিভোজ',
          day: 'শনিবার, ১৫ই মাঘ ১৪৩৩',
          time: 'সন্ধ্যায়',
        },
      ],
    },
    letter: {
      blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
      heading: 'সবিনয় নিবেদন',
      salutation: 'মহাশয় / মহাশয়া,',
      guestSalutation: 'প্রিয় {name},',
      paragraphs: [
        'প্রজাপতির আশীর্বাদে আমাদের পুত্র কল্যাণীয় স্যমন্তকের শুভ বিবাহ স্থির হয়েছে চিত্রা, রামতারক হাট, কোলাঘাট নিবাসী শ্রী দিলীপ কুমার সামন্ত ও শ্রীমতী সুলতা সামন্তের কন্যা কল্যাণীয়া রিম্পার সঙ্গে।',
        'আগামী ১৪ই মাঘ ১৪৩৩, শুক্রবার (ইং ২৯শে জানুয়ারি ২০২৭) কন্যার বাসভবনে শুভ বিবাহ। পরদিন ১৫ই মাঘ, শনিবার (ইং ৩০শে জানুয়ারি ২০২৭) সন্ধ্যায় ‘রিগ্যাল গেষ্ট হাউস’, মেছেদা, পূর্ব মেদিনীপুরে বধূবরণ ও প্রীতিভোজের আয়োজন করা হয়েছে।',
        'এই শুভ অনুষ্ঠানে আপনি সপরিবারে উপস্থিত থেকে নবদম্পতিকে আশীর্বাদ করলে আমরা বিশেষভাবে আনন্দিত ও বাধিত হব।',
        'পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।',
      ],
      closing: 'বিনীত',
      signers: ['শ্রী শ্যামাপ্রসাদ ভূঞ্যা', 'শ্রীমতী শঙ্করী ভূঞ্যা'],
    },
    schedule: {
      title: 'দিনক্ষণ',
      events: [
        {
          title: 'শুভ বিবাহ ও প্রীতিভোজ',
          date: 'শুক্রবার, ১৪ই মাঘ ১৪৩৩ (২৯শে জানুয়ারি ২০২৭)',
          time: 'লগ্ন: সন্ধ্যা ৬টা ২৪ মিঃ গতে ৮টা ৩৪ মিঃ মধ্যে',
          venueLabel: 'কন্যার বাসভবন',
          venue: 'চিত্রা, রামতারক হাট, পূর্ব মেদিনীপুর',
          phone: { label: 'যোগাযোগ', text: '৯৪৭৫১১৪৬১১', tel: '+919475114611' },
        },
        {
          title: 'বধূবরণ ও প্রীতিভোজ',
          date: 'শনিবার, ১৫ই মাঘ ১৪৩৩ (৩০শে জানুয়ারি ২০২৭)',
          time: 'সন্ধ্যায়',
          venueLabel: 'স্থান',
          venue: '‘রিগ্যাল গেষ্ট হাউস’, মেছেদা, পূর্ব মেদিনীপুর',
        },
      ],
      mapButton: 'রিগ্যাল গেষ্ট হাউসের ম্যাপ',
      countdownLabels: {
        days: 'দিন',
        hours: 'ঘণ্টা',
        minutes: 'মিনিট',
        seconds: 'সেকেন্ড',
      },
      countdownToday: 'আজ শুভ বিবাহ!',
      countdownDone: 'শুভ বিবাহ সম্পন্ন',
      calendarButton: 'ক্যালেন্ডারে রাখুন',
    },
    footer: {
      line: 'আসবেন কিন্তু।',
      shower: 'ফুল ছড়ান',
      share: 'নিমন্ত্রণ পাঠান',
      shareText: 'স্যমন্তক ও রিম্পার শুভ বিবাহের সাদর নিমন্ত্রণ',
      copied: 'লিংক কপি হয়েছে',
      names: 'স্যমন্তক ও রিম্পা',
    },
    music: {
      play: 'সঙ্গীত বাজান',
      pause: 'সঙ্গীত থামান',
    },
  } satisfies LocalizedInvite,
  en: {
    couple: {
      groom: 'Syamantak Bhunia',
      groomShort: 'Syamantak',
      bride: 'Rimpa Samanta',
      brideShort: 'Rimpa',
    },
    opening: {
      blessing: '|| Sri Sri Prajapataye Namah ||',
      titleTop: 'Wedding',
      titleBottom: 'Invitation',
      names: 'Syamantak & Rimpa',
      date: 'Friday, 29 January 2027',
      hint: 'Scroll down',
      tapHint: 'Tap to open',
      guestLine: 'Dear {name}, you are warmly invited',
    },
    groom: {
      kicker: 'Groom',
      title: 'Our Groom Syamantak',
      line: "Still hasn't quite mastered wearing the topor straight.",
      cue: 'Part the curtain',
      hatLabel: 'Straighten the topor',
    },
    bride: {
      kicker: 'Bride',
      title: 'Our Bride Rimpa',
      line: 'Shy behind the window, glowing with grace.',
      lineDoor: 'Shy behind the door, yet unable to hide her smile.',
      knockPrompt: 'Knock on the door',
      knockerLabel: 'Knock on the door',
      mukutLabel: 'Mukut',
    },
    story: {
      title: 'Gaatchhora',
      line: 'Two hearts, one timeless journey',
      beats: [
        {
          label: 'The Beginning',
          text: 'Two families coming together with blessings, warmth, and shared joy.',
        },
        {
          label: 'Together',
          text: 'The start of endless conversations, laughter, and cherished memories.',
        },
        {
          label: 'Forever',
          text: 'Tied in the sacred gaatchhora knot, stepping forward hand in hand.',
        },
      ],
    },
    frames: {
      title: 'Our Story',
      line: 'From arranged to love',
      items: [
        { image: 'golpo-01-pakadekha', title: 'The First Meeting', line: 'Two families, one shy hello.' },
        { image: 'golpo-02-kothopokothon', title: 'Deepening the Bond', line: 'Counting the hours to the next call.' },
        { image: 'golpo-03-cinema', title: 'Movie Dates', line: 'The film was good. The company was better.' },
        { image: 'golpo-04-ashirbad', title: 'Our Engagement', line: 'The day we exchanged rings.' },
        { image: 'golpo-05-pujo', title: 'Pandal Hopping', line: 'Which pandal next? Wherever the road goes.' },
        { image: 'golpo-06-registry', title: 'Court Marriage', line: 'Signed, and now it is official.' },
        { image: 'golpo-07-kenakata', title: 'Wedding Shopping', line: 'Choosing the bou bhat saree together.' },
        { image: 'golpo-08-tajpur', title: 'Pre-Wedding at Tajpur', line: 'A small escape before the big day.' },
        { image: 'golpo-09-opekkha', title: 'The Waiting Begins', line: 'Counting the months to our life together.' },
        { image: 'golpo-10-dingona', title: 'Counting the Days', line: '29 January is almost here.' },
      ],
    },
    families: {
      title: 'Two Families',
      line: 'With whose blessings this celebration shines',
      captions: {
        groom: "Groom's Family",
        bride: "Bride's Family",
      },
      ghatLabel: 'Mangal Ghat',
      groom: [
        { label: 'Groom', value: 'Syamantak' },
        { label: 'Father', value: 'Sri Shyamaprasad Bhunia' },
        { label: 'Mother', value: 'Smt. Shankari Bhunia' },
        { label: 'Eldest brother', value: 'Sri Sabyasachi Bhunia' },
        { label: 'Sister-in-law', value: 'Smt. Anushree Nayek Bhunia' },
        { label: 'Elder brother', value: 'Sri Sangsaptak Bhunia' },
        { label: 'Sister-in-law', value: 'Smt. Silika Mondal Bhunia' },
        { label: 'Sisters', value: 'Suchismita, Nibedita' },
        { label: 'Nieces', value: 'Asmita, Asrija' },
        { label: 'Residence', value: 'Akandi, Burari Hat, Kolaghat, Purba Medinipur' },
      ],
      bride: [
        { label: 'Bride', value: 'Rimpa' },
        { label: 'Father', value: 'Sri Dilip Kumar Samanta' },
        { label: 'Mother', value: 'Smt. Sulata Samanta' },
        { label: 'Brother', value: 'Sri Sudip Samanta' },
        { label: 'Grandmother', value: 'Smt. Bishnupriya Samanta' },
        { label: 'Residence', value: 'Chitra, Ramtarak Hat, Kolaghat, Purba Medinipur' },
      ],
    },
    events: {
      title: 'Celebration',
      hint: 'Scroll down as the scroll opens',
      items: [
        {
          id: 'aiburobhat',
          image: 'event-aiburobhat',
          name: 'Aiburobhat',
          day: 'Thursday, 28 January 2027',
          time: '13th Magh 1433',
        },
        {
          id: 'gayeholud',
          image: 'event-gayeholud',
          name: 'Gaye Holud',
          day: 'Friday, 29 January 2027',
          time: '10:30 AM',
        },
        {
          id: 'biye',
          image: 'event-biye',
          name: 'Wedding',
          day: 'Friday, 29 January 2027',
          time: 'Lagna: 6:24 PM to 8:34 PM',
        },
        {
          id: 'bouvat',
          image: 'event-bouvat',
          name: 'Wedding Reception',
          day: 'Saturday, 30 January 2027',
          time: 'In the evening',
        },
      ],
    },
    letter: {
      blessing: '|| Sri Sri Prajapataye Namah ||',
      heading: 'Cordial Invitation',
      salutation: 'Dear Guest,',
      guestSalutation: 'Dear {name},',
      paragraphs: [
        'With the blessings of the Almighty, we joyfully invite you to the wedding of our son Syamantak with Rimpa, daughter of Sri Dilip Kumar Samanta and Smt. Sulata Samanta of Chitra, Ramtarak Hat, Kolaghat.',
        'The wedding is on Friday, 29th January 2027 (14th Magh 1433) at the bride’s residence. Please join us for the reception the next day, Saturday, 30th January 2027, in the evening at ‘Regal Guest House’, Mecheda, Purba Medinipur.',
        'Your gracious presence with family will make this occasion truly memorable for us.',
        'Kindly treat this invitation as our personal call.',
      ],
      closing: 'Warm regards,',
      signers: ['Sri Shyamaprasad Bhunia', 'Smt. Shankari Bhunia'],
    },
    schedule: {
      title: 'Programme',
      events: [
        {
          title: 'Wedding & Feast',
          date: 'Friday, 29 January 2027 (14th Magh 1433)',
          time: 'Lagna: 6:24 PM to 8:34 PM',
          venueLabel: "Bride's residence",
          venue: 'Chitra, Ramtarak Hat, Purba Medinipur',
          phone: { label: 'Contact', text: '94751 14611', tel: '+919475114611' },
        },
        {
          title: 'Wedding Reception',
          date: 'Saturday, 30 January 2027 (15th Magh 1433)',
          time: 'In the evening',
          venueLabel: 'Venue',
          venue: '‘Regal Guest House’, Mecheda, Purba Medinipur',
        },
      ],
      mapButton: 'Regal Guest House on Maps',
      countdownLabels: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      countdownToday: 'Today is the wedding!',
      countdownDone: 'The wedding has been celebrated',
      calendarButton: 'Add to calendar',
    },
    footer: {
      line: 'See You There',
      shower: 'Shower Petals',
      share: 'Share Invite',
      shareText: 'Wedding Invitation — Syamantak & Rimpa',
      copied: 'Link copied to clipboard',
      names: 'Syamantak & Rimpa',
    },
    music: {
      play: 'Play music',
      pause: 'Pause music',
    },
  } satisfies LocalizedInvite,
} as const;
