import { BystanderFlow } from '../types';

export const BYSTANDER_FLOWS: BystanderFlow[] = [
  {
    id: 'flow_friend_discloses',
    title: {
      en: 'Flow 1: A Friend Discloses Online Coercion or Harassment',
      bn: 'প্রবাহ ১: কোনো বন্ধু যখন অনলাইনে হয়রানি বা ব্ল্যাকমেইলের কথা জানান',
    },
    badge: {
      en: 'Direct Disclosure',
      bn: 'সরাসরি শেয়ার',
    },
    situation: {
      en: 'A close friend or classmate privately texts you in panic, disclosing that an ex or someone online is threatening them with screenshots or demands.',
      bn: 'একজন ঘনিষ্ঠ বন্ধু বা সহপাঠী অত্যন্ত আতঙ্কিত হয়ে ইনবক্সে জানালেন যে কেউ একজন তাকে ছবি বা চ্যাটের স্ক্রিনশট দিয়ে ভয় দেখাচ্ছে বা টাকা/পাসওয়ার্ড দাবি করছে।',
    },
    targetGoal: {
      en: 'Listen without victim-blaming, avoid forwarding screenshots, validate their autonomy, and locate safe confidential support.',
      bn: 'দোষারোপ না করে মনোযোগ দিয়ে শোনা, স্ক্রিনশট কাউকে ফরোয়ার্ড না করা, বন্ধুর সিদ্ধান্তকে সম্মান জানানো এবং নিরাপদ সহায়তা খোঁজা।',
    },
    goldenRule: {
      en: 'Never share their screenshots without explicit consent. Support their choices rather than taking over control.',
      bn: 'বন্ধুর অনুমতি ছাড়া তার স্ক্রিনশট কারো সাথে শেয়ার করবেন না। নিয়ন্ত্রণ নিজের হাতে না নিয়ে তার পাশে থাকুন।',
    },
    steps: [
      {
        id: 'step_1_reaction',
        question: {
          en: 'What is the safest initial response when they share this with you?',
          bn: 'বন্ধু যখন আতঙ্কিত হয়ে বিষয়টি জানান, আপনার প্রথম নিরাপদ প্রতিক্রিয়া কী হওয়া উচিত?',
        },
        contextHint: {
          en: 'Initial reactions dictate whether the person feels safe opening up or withdraws into isolation.',
          bn: 'প্রথম কয়েকটি বাক্য নির্ধারণ করে বন্ধু কি নিরাপদ বোধ করবেন নাকি ভয়ে গুটিয়ে যাবেন।',
        },
        options: [
          {
            text: {
              en: 'Validate and listen: "I believe you, you are not at fault, and I am here with you. What do you need right now?"',
              bn: 'আশ্বাস দেওয়া ও শোনা: "আমি তোমার কথা বিশ্বাস করি, এতে তোমার কোনো দোষ নেই। আমি তোমার পাশে আছি।"',
            },
            guidance: {
              en: 'Best practice. Validating their feelings removes self-blame and builds a safe foundation.',
              bn: 'সর্বোত্তম পন্থা। সহমর্মিতা অপরাধবোধ দূর করে এবং মানসিক শক্তি জোগায়।',
            },
            isRecommended: true,
          },
          {
            text: {
              en: 'Interrogate: "Why did you send that picture or talk to them in the first place?"',
              bn: 'জেরা করা: "তুমি প্রথমে ছবি পাঠাতে গেলে কেন বা ওর সাথে কথাই বা কেন বলতে?"',
            },
            guidance: {
              en: 'Harmful. Questioning their past choices causes intense guilt and drives them further into secrecy.',
              bn: 'ক্ষতিকর। অতীত নিয়ে প্রশ্ন বা জেরা করলে বন্ধু প্রচণ্ড অপরাধবোধে ভুগবে এবং আর সাহায্য চাইবে না।',
            },
            isRecommended: false,
            riskNotice: {
              en: 'Increases risk of severe isolation and depression.',
              bn: 'মানসিক বিপর্যয় ও আত্মহত্যার ঝুঁকি বৃদ্ধি করে।',
            },
          },
          {
            text: {
              en: 'Demand: "Forward me the entire chat right now so I can see what’s going on!"',
              bn: 'দাবি করা: "চ্যাটটা আমাকে এখুনি ফরোয়ার্ড করো, দেখি কী হয়েছে!"',
            },
            guidance: {
              en: 'Risky. Intimate or threatening material should not be widely circulated even between friends.',
              bn: 'ঝুঁকিপূর্ণ। সংবেদনশীল উপাদান নিজের ফোনে ছড়ানো উচিত নয়।',
            },
            isRecommended: false,
          },
        ],
      },
      {
        id: 'step_2_evidence',
        question: {
          en: 'How should you advise them regarding messages and screenshots?',
          bn: 'মেসেজ ও স্ক্রিনশট ডিলিট করা নিয়ে বন্ধুকে কী পরামর্শ দেওয়া নিরাপদ?',
        },
        contextHint: {
          en: 'Panic often causes survivors to delete entire threads, destroying proof needed for legal redress.',
          bn: 'ভয়ে অনেকে দ্রুত সব ডিলিট করে দেয়, ফলে ভবিষ্যতে আইনি ব্যবস্থা নেওয়ার প্রমাণ নষ্ট হয়ে যায়।',
        },
        options: [
          {
            text: {
              en: 'Preserve secretly: "Don’t delete the chat yet. Take a quiet screenshot showing their username and date, then mute them."',
              bn: 'গোপনে সংরক্ষণ: "চ্যাট এখনই ডিলিট কোরো না। তারিখ ও ইউজারনেমসহ স্ক্রিনশট নিয়ে আপাতত চ্যাট মিউট করে রাখো।"',
            },
            guidance: {
              en: 'Preserves evidence for police cyber desks (PCSW) while stopping continuous notification anxiety.',
              bn: 'আইনি প্রমাণের সুযোগ থাকে এবং বারবার নোটিফিকেশন আসার আতঙ্কও কমে।',
            },
            isRecommended: true,
          },
          {
            text: {
              en: 'Wipe everything: "Delete everything immediately and block them so there is zero trace."',
              bn: 'সব মুছে ফেলা: "একদম সবকিছু ডিলিট করে ব্লক মেরে দাও যাতে কোনো চিহ্ন না থাকে।"',
            },
            guidance: {
              en: 'Deleting threads erases sender account URLs and timestamps required if blackmail continues from burner profiles.',
              bn: 'প্রমাণ মুছে ফেললে অপরাধী নতুন অ্যাকাউন্ট দিয়ে আবার হয়রানি শুরু করলে প্রমাণ করা কঠিন হয়।',
            },
            isRecommended: false,
          },
        ],
      },
      {
        id: 'step_3_action',
        question: {
          en: 'What should you do about contacting the harasser?',
          bn: 'হয়রানিকারীর সাথে নিজে যোগাযোগ করার ব্যাপারে কী সিদ্ধান্ত নেওয়া উচিত?',
        },
        contextHint: {
          en: 'Friends often feel angry and want to confront the harasser directly.',
          bn: 'বন্ধুরা রাগের মাথায় অপরাধীকে শাসাতে বা ফোন দিয়ে মারমুখী হতে চায়।',
        },
        options: [
          {
            text: {
              en: 'Do NOT confront: "Do not message or threaten them. Retaliation often triggers immediate leaking or escalation."',
              bn: 'পাল্টা আক্রমণ না করা: "অপরাধীকে গিয়ে শাসাবেন না বা গালি দেবেন না। এতে রাগের মাথায় সে ছবি ছড়িয়ে দিতে পারে।"',
            },
            guidance: {
              en: 'Vigilante confrontation usually backfires on the survivor. Let official channels handle it.',
              bn: 'নিজে শাসাতে গেলে অপরাধী প্রতিশোধপরায়ণ হয়ে দ্রুত অপকর্ম করে বসতে পারে।',
            },
            isRecommended: true,
          },
          {
            text: {
              en: 'Call them up with friends to threaten or beat them up.',
              bn: 'দলবল নিয়ে অপরাধীকে ফোন দিয়ে হুমকি দেওয়া বা মারধরের হুমকি দেওয়া।',
            },
            guidance: {
              en: 'Extremely dangerous. It creates counter-allegations and directly escalates the survivor’s danger.',
              bn: 'মারাত্মক ঝুঁকিপূর্ণ। এটি সহিংসতা বাড়ায় এবং মূল ভুক্তভোগীর জীবন বিপন্ন করে।',
            },
            isRecommended: false,
            riskNotice: {
              en: 'Can trigger immediate retaliation or irreversible image dissemination.',
              bn: 'ছবি তাৎক্ষণিক ছড়িয়ে পড়ার প্রধান কারণ হতে পারে।',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'flow_class_group_leak',
    title: {
      en: 'Flow 2: Intimate Content or Mockery Circulates in a Group Chat',
      bn: 'প্রবাহ ২: ক্লাস বা ব্যাচ মেসেঞ্জার গ্রুপে কারো ব্যক্তিগত ছবি বা ট্রল ছড়ানো',
    },
    badge: {
      en: 'Group Chat Moderation',
      bn: 'গ্রুপ চ্যাট হস্তক্ষেপ',
    },
    situation: {
      en: 'In your university or college WhatsApp/Messenger section group, a member posts a leaked photo or mocking screenshot of a fellow student.',
      bn: 'আপনার কলেজ বা বিশ্ববিদ্যালয়ের মেসেঞ্জার গ্রুপে কেউ একজন এক সহপাঠীর ব্যক্তিগত ছবি বা অপমানের স্ক্রিনশট দিয়ে ব্যঙ্গ করছে।',
    },
    targetGoal: {
      en: 'Stop the circulation immediately without amplifying it, report to group moderators, and offer private support.',
      bn: 'ছবি ফরোয়ার্ড বা হাসাহাসি বন্ধ করা, গ্রুপ অ্যাডমিনের সহায়তায় কনটেন্ট অপসারণ এবং ভুক্তভোগীর পাশে দাঁড়ানো।',
    },
    goldenRule: {
      en: 'Never save, forward, or laugh along with unauthorized personal media. Silence is complicity, but public spectacle escalates harm.',
      bn: 'অনুমতিহীন ছবি কখনো সেভ বা অন্য কাউকে ফরোয়ার্ড করবেন না। নীরব না থেকে নিয়ম মেনে প্রতিবাদ করুন।',
    },
    steps: [
      {
        id: 'step_group_1',
        question: {
          en: 'How do you intervene in the group chat effectively?',
          bn: 'গ্রুপে তাৎক্ষণিক কার্যকর ও দায়িত্বশীল হস্তক্ষেপ কীভাবে করবেন?',
        },
        contextHint: {
          en: 'Humor or passive observation enables cyberbullying culture.',
          bn: 'হাসির রিঅ্যাক্ট বা নীরব থাকা বুলিংকে উৎসাহিত করে।',
        },
        options: [
          {
            text: {
              en: 'Firm group boundary: "Posting someone’s private photo or mocking them is harassment and illegal. Delete this immediately, and do not forward."',
              bn: 'স্পষ্ট সীমা নির্ধারণ: "কারো অনুমতি ছাড়া ব্যক্তিগত ছবি বা ট্রল দেওয়া নীতিবিরুদ্ধ ও সাইবার অপরাধ। পোস্টটি এখনই রিমুভ করুন এবং কেউ এটি ছড়াবেন না।"',
            },
            guidance: {
              en: 'Direct, calm social boundary. It signals that this group will not tolerate TGBV.',
              bn: 'শান্ত ও বলিষ্ঠ সামাজিক প্রতিরোধ। এটি বোঝায় যে এই গ্রুপে এমন আচরণ গ্রহণযোগ্য নয়।',
            },
            isRecommended: true,
          },
          {
            text: {
              en: 'React with laughing emojis or reply "bro link please / context ki?"',
              bn: 'হাসির রিঅ্যাক্ট দেওয়া বা "কাহিনী কী ভাই, ইনবক্সে দে তো" লেখা।',
            },
            guidance: {
              en: 'Deplorable. You become an active participant in digital sexual harassment.',
              bn: 'অত্যন্ত নিন্দনীয়। এটি ডিজিটাল যৌন নিপীড়নে প্রত্যক্ষ সহযোগিতা।',
            },
            isRecommended: false,
            riskNotice: {
              en: 'Direct contribution to severe cyber trauma.',
              bn: 'ভুক্তভোগীকে চরম মানসিক বিপর্যয়ের দিকে ঠেলে দেয়।',
            },
          },
        ],
      },
      {
        id: 'step_group_2',
        question: {
          en: 'What behind-the-scenes actions should you take?',
          bn: 'গ্রুপের পাশাপাশি আড়ালে আপনার কী পদক্ষেপ নেওয়া উচিত?',
        },
        contextHint: {
          en: 'Group moderators and institutional bodies have formal tools to enforce discipline.',
          bn: 'গ্রুপের অ্যাডমিন ও শিক্ষকদের অফিশিয়াল ব্যবস্থা নেওয়ার ক্ষমতা থাকে।',
        },
        options: [
          {
            text: {
              en: 'Privately contact group admin to remove content and message the targeted person to offer solidarity.',
              bn: 'অ্যাডমিনকে মেসেজ দিয়ে পোস্ট ডিলিট ও মেম্বারকে সতর্ক করতে বলা এবং ভুক্তভোগী বন্ধুকে গোপনে সান্ত্বনা ও সহায়তার হাত বাড়ানো।',
            },
            guidance: {
              en: 'Removes the harm quickly while ensuring the targeted student knows they are supported.',
              bn: 'দ্রুত কনটেন্ট সরাতে সাহায্য করে এবং ভুক্তভোগী নিজেকে একা ভাবেন না।',
            },
            isRecommended: true,
          },
          {
            text: {
              en: 'Download the photo to your own phone and show it to your other friend groups.',
              bn: 'ছবিটি নিজের ফোনে ডাউনলোড করে অন্য বন্ধুদের দেখিয়ে আলোচনা করা।',
            },
            guidance: {
              en: 'Unethical and illegal under Bangladesh Pornography Control Act and Cyber Security laws.',
              bn: 'আইনত ও নীতিগতভাবে গুরুতর অপরাধ।',
            },
            isRecommended: false,
          },
        ],
      },
    ],
  },
  {
    id: 'flow_witness_harassment',
    title: {
      en: 'Flow 3: Witnessing Targetted Smear Campaign or Slurs Online',
      bn: 'প্রবাহ ৩: সোশ্যাল মিডিয়ায় কারো চরিত্রহনন বা অপপ্রচার প্রত্যক্ষ করা',
    },
    badge: {
      en: 'Public Allyship',
      bn: 'সচেতন মিত্র',
    },
    situation: {
      en: 'You see someone publicly leaving vile, misogynistic slurs or defamatory comments under a student’s public post or forum.',
      bn: 'সোশ্যাল মিডিয়া বা পাবলিক ফোরামে কারো পোস্টের নিচে একদল লোক কুরুচিপূর্ণ মন্তব্য ও চরিত্রহননের উদ্দেশ্যে আক্রমণ করছে।',
    },
    targetGoal: {
      en: 'Disrupt the harassment safely, report violating accounts, and support the targeted person privately.',
      bn: 'নিরাপদ উপায়ে বুলিং বন্ধ করা, নিয়ম লঙ্ঘনকারী অ্যাকাউন্ট রিপোর্ট করা এবং ব্যক্তির পাশে থাকা।',
    },
    goldenRule: {
      en: 'Do not wrestle with trolls in multi-day comment battles. Use reporting tools, document the URLs, and direct support to the person.',
      bn: 'ট্রোলের সাথে কমেন্টে দিনের পর দিন কাদা ছোড়াছুড়ি না করে রিপোর্ট করুন এবং আক্রান্ত মানুষের পাশে থাকুন।',
    },
    steps: [
      {
        id: 'step_witness_1',
        question: {
          en: 'How should you react to the troll comment thread?',
          bn: 'কমেন্ট থ্রেডে ট্রোলের আক্রমণের বিপরীতে আপনার কী করা উচিত?',
        },
        contextHint: {
          en: 'Social media algorithms reward high-engagement flamewars by showing the post to even more people.',
          bn: 'তর্ক করলে অ্যালগরিদম পোস্টটিকে আরও বেশি মানুষের কাছে ছড়িয়ে দেয়।',
        },
        options: [
          {
            text: {
              en: 'Report comments to platform, take timestamped screenshots with URLs, and advise the person to turn off comments.',
              bn: 'প্ল্যাটফর্মে কমেন্ট রিপোর্ট করা, তারিখ ও ইউজার আইডি সহ স্ক্রিনশট রাখা এবং আক্রান্ত ব্যক্তিকে কমেন্ট লিমিট বা বন্ধ করতে সহায়তা করা।',
            },
            guidance: {
              en: 'Stops the algorithm from feeding the trolls and creates documentation for official cyber complaints.',
              bn: 'অ্যালগরিদমের অযাচিত বিস্তার থামায় এবং সাইবার অভিযোগের প্রমাণ নিশ্চিত করে।',
            },
            isRecommended: true,
          },
          {
            text: {
              en: 'Trade mother/sister slurs with the troll to show them who is tougher.',
              bn: 'ট্রোলের সাথে গালাগালির লড়াইয়ে নেমে পড়া।',
            },
            guidance: {
              en: 'Toxic and counterproductive. It makes the entire thread dirtier and causes the target even more humiliation.',
              bn: 'পরিস্থিতি আরও বিষাক্ত করে তোলে এবং মূল আক্রান্ত ব্যক্তি আরও লজ্জিত হন।',
            },
            isRecommended: false,
          },
        ],
      },
    ],
  },
];
