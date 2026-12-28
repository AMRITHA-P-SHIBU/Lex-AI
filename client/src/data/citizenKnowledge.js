import {
  Briefcase,
  Cpu,
  HelpCircle,
  Shield,
  ShoppingBag,
  Users,
} from 'lucide-react';

export const RIGHTS_CATEGORIES = [
  {
    id: 'consumer',
    icon: ShoppingBag,
    label: {
      English: 'Consumer Rights',
      Malayalam: 'ഉപഭോക്തൃ അവകാശങ്ങൾ',
    },
    title: {
      English: 'Consumer Rights',
      Malayalam: 'ഉപഭോക്തൃ അവകാശങ്ങൾ',
    },
    intro: {
      English: 'As a consumer, you have the right to:',
      Malayalam: 'ഒരു ഉപഭോക്താവ് എന്ന നിലയിൽ നിങ്ങൾക്ക് ഉള്ള അവകാശങ്ങൾ:',
    },
    points: {
      English: [
        'Receive good quality products and services',
        'Get a refund or replacement for defective products',
        'Be protected from unfair trade practices & misleading ads',
        'File a complaint online via the e-Daakhil consumer portal',
      ],
      Malayalam: [
        'നല്ല നിലവാരമുള്ള ഉൽപ്പന്നങ്ങളും സേവനങ്ങളും ലഭിക്കാനുള്ള അവകാശം',
        'കേടായ ഉൽപ്പന്നങ്ങൾക്ക് റീഫണ്ട് അല്ലെങ്കിൽ മാറ്റിവാങ്ങാനുള്ള അവകാശം',
        'വഞ്ചനാപരമായ വ്യാപാര രീതികളിൽ നിന്ന് സംരക്ഷണം',
        'ഇ-ദാഖിൽ പോർട്ടൽ വഴി ഓൺലൈനായി പരാതി നൽകാനുള്ള അവകാശം',
      ],
    },
    sources: ['Consumer Protection Act, 2019', 'e-Daakhil Consumer Portal'],
    keywords: [
      'refund',
      'defective',
      'product',
      'shop',
      'seller',
      'warranty',
      'consumer',
      'amazon',
      'flipkart',
      'overcharge',
      'service',
      'ഉപഭോക്തൃ',
      'റീഫണ്ട്',
      'കേടായ',
      'കട',
    ],
    samplePrompt: {
      English: 'My newly bought product is defective and the seller refuses a refund. What are my rights?',
      Malayalam: 'ഞാൻ വാങ്ങിയ ഉൽപ്പന്നം കേടാണ്, കടയുടമ റീഫണ്ട് നൽകുന്നില്ല. എന്റെ അവകാശങ്ങൾ എന്താണ്?',
    },
  },
  {
    id: 'family',
    icon: Users,
    label: {
      English: 'Family Law',
      Malayalam: 'കുടുംബ നിയമം',
    },
    title: {
      English: 'Family Law',
      Malayalam: 'കുടുംബ നിയമം',
    },
    intro: {
      English: 'Under Indian family law, citizens are protected in:',
      Malayalam: 'ഇന്ത്യൻ കുടുംബ നിയമപ്രകാരം പൗരന്മാർക്ക് സംരക്ഷണം ലഭിക്കുന്ന മേഖലകൾ:',
    },
    points: {
      English: [
        'Mutual-consent or contested divorce proceedings',
        'Child custody prioritizing the welfare of the child',
        'Fair maintenance and alimony rights for dependents',
        'Equal inheritance rights to ancestral and family property',
      ],
      Malayalam: [
        'പരസ്പര സമ്മതത്തോടെയുള്ള അല്ലെങ്കിൽ നിയമപരമായ വിവാഹമോചനം',
        'കുട്ടിയുടെ ക്ഷേമത്തിന് മുൻഗണന നൽകിയുള്ള സംരക്ഷണാവകാശം',
        'ആശ്രിതർക്ക് ന്യായമായ ജീവനാംശത്തിനുള്ള അവകാശം',
        'കുടുംബ സ്വത്തിൽ തുല്യ അവകാശം',
      ],
    },
    sources: ['Hindu Succession Act (Amended 2005)', 'Section 144 BNSS (Maintenance)', 'Special Marriage Act, 1954'],
    keywords: [
      'divorce',
      'marriage',
      'custody',
      'alimony',
      'maintenance',
      'family',
      'husband',
      'wife',
      'inheritance',
      'will',
      'property',
      'വിവാഹം',
      'വിവാഹമോചനം',
      'കുടുംബം',
      'ജീവനാംശം',
    ],
    samplePrompt: {
      English: 'What are the legal steps to claim maintenance and child custody?',
      Malayalam: 'ജീവനാംശവും കുട്ടിയുടെ സംരക്ഷണാവകാശവും ലഭിക്കാൻ എന്തൊക്കെ നിയമനടപടികളാണ് വേണ്ടത്?',
    },
  },
  {
    id: 'employment',
    icon: Briefcase,
    label: {
      English: 'Employment Rights',
      Malayalam: 'തൊഴിൽ അവകാശങ്ങൾ',
    },
    title: {
      English: 'Employment Rights',
      Malayalam: 'തൊഴിൽ അവകാശങ്ങൾ',
    },
    intro: {
      English: 'As an employee in India, you are entitled to:',
      Malayalam: 'ഒരു ജീവനക്കാരൻ എന്ന നിലയിൽ നിങ്ങൾക്ക് ഉള്ള അവകാശങ്ങൾ:',
    },
    points: {
      English: [
        'Timely salary payment without arbitrary deductions',
        'Written notice or pay before lawful termination',
        'Safe workplace protected against harassment (POSH Act)',
        'Provident Fund (EPF), gratuity, and statutory leave benefits',
      ],
      Malayalam: [
        'അനാവശ്യ കുറവുകളില്ലാതെ സമയബന്ധിതമായി ശമ്പളം ലഭിക്കാനുള്ള അവകാശം',
        'പിരിച്ചുവിടുന്നതിന് മുമ്പ് നോട്ടീസ് അല്ലെങ്കിൽ വേതനം',
        'തൊഴിലിടങ്ങളിലെ പീഡനങ്ങളിൽ നിന്ന് സംരക്ഷണം (POSH നിയമം)',
        'പി.എഫ്, ഗ്രാറ്റുവിറ്റി, നിയമാനുസൃത അവധികൾ എന്നിവയ്ക്കുള്ള അവകാശം',
      ],
    },
    sources: ['Payment of Wages Act, 1936', 'POSH Act, 2013', 'Code on Wages, 2019'],
    keywords: [
      'salary',
      'wage',
      'job',
      'fired',
      'terminated',
      'employer',
      'company',
      'notice',
      'workplace',
      'epf',
      'gratuity',
      'harassment',
      'ശമ്പളം',
      'ജോലി',
      'കമ്പനി',
      'പിരിച്ചുവിട്ടു',
    ],
    samplePrompt: {
      English: 'My employer withheld two months of salary and terminated me without notice. What can I do?',
      Malayalam: 'രണ്ട് മാസത്തെ ശമ്പളം നൽകാതെ നോട്ടീസ് പോലും ഇല്ലാതെ എന്നെ ജോലിയിൽ നിന്ന് പിരിച്ചുവിട്ടു. ഞാൻ എന്ത് ചെയ്യണം?',
    },
  },
  {
    id: 'women_child',
    icon: Shield,
    label: {
      English: 'Women & Child Rights',
      Malayalam: 'സ്ത്രീ-ശിശു അവകാശങ്ങൾ',
    },
    title: {
      English: 'Women & Child Rights',
      Malayalam: 'സ്ത്രീ-ശിശു അവകാശങ്ങൾ',
    },
    intro: {
      English: 'Dedicated statutory protections include:',
      Malayalam: 'പ്രത്യേക നിയമ സംരക്ഷണങ്ങൾ:',
    },
    points: {
      English: [
        'Protection against domestic violence & right to residence',
        'Zero-FIR registration at any police station regardless of jurisdiction',
        'Free legal aid through State Legal Services Authority (KELSA / NALSA)',
        'Immediate helpline support: Women 181, Childline 1098, Emergency 112',
      ],
      Malayalam: [
        'ഗാർഹിക പീഡനത്തിനെതിരെയുള്ള സംരക്ഷണവും താമസിക്കാനുള്ള അവകാശവും',
        'ഏത് പോലീസ് സ്റ്റേഷനിലും സീറോ-എഫ്.ഐ.ആർ രജിസ്റ്റർ ചെയ്യാനുള്ള അവകാശം',
        'സൗജന്യ നിയമസഹായം (KELSA / NALSA)',
        'അടിയന്തര ഹെൽപ്‌ലൈൻ: വനിത 181, ചൈൽഡ്‌ലൈൻ 1098, പോലീസ് 112',
      ],
    },
    sources: ['Protection of Women from Domestic Violence Act, 2005', 'POCSO Act, 2012', 'Legal Services Authorities Act, 1987'],
    keywords: [
      'woman',
      'women',
      'child',
      'domestic',
      'violence',
      'dowry',
      'abuse',
      'safety',
      'maternity',
      'stalking',
      'സ്ത്രീ',
      'കുട്ടി',
      'ഗാർഹിക',
      'പീഡനം',
    ],
    samplePrompt: {
      English: 'How can someone get immediate protection orders against domestic violence and free legal aid?',
      Malayalam: 'ഗാർഹിക പീഡനത്തിനെതിരെ ഉടൻ സംരക്ഷണ ഉത്തരവും സൗജന്യ നിയമസഹായവും എങ്ങനെ ലഭിക്കും?',
    },
  },
  {
    id: 'digital',
    icon: Cpu,
    label: {
      English: 'Digital Rights',
      Malayalam: 'ഡിജിറ്റൽ അവകാശങ്ങൾ',
    },
    title: {
      English: 'Digital Rights',
      Malayalam: 'ഡിജിറ്റൽ അവകാശങ്ങൾ',
    },
    intro: {
      English: 'Online safety and digital privacy rights cover:',
      Malayalam: 'ഓൺലൈൻ സുരക്ഷയും ഡിജിറ്റൽ സ്വകാര്യതയും:',
    },
    points: {
      English: [
        'Report UPI, OTP, and online banking fraud within minutes on 1930',
        'File cybercrime reports directly at cybercrime.gov.in',
        'Protection against identity theft, impersonation, and data misuse',
        'Right to request correction or erasure of personal data under DPDP Act',
      ],
      Malayalam: [
        'യു.പി.ഐ, ഒ.ടി.പി, ഓൺലൈൻ ബാങ്കിംഗ് തട്ടിപ്പുകൾ 1930 എന്ന നമ്പറിൽ ഉടൻ റിപ്പോർട്ട് ചെയ്യാം',
        'cybercrime.gov.in പോർട്ടലിൽ സൈബർ പരാതി നൽകാം',
        'വ്യക്തിവിവര ദുരുപയോഗത്തിനും വ്യാജ അക്കൗണ്ടുകൾക്കും എതിരെ സംരക്ഷണം',
        'DPDP നിയമപ്രകാരം വ്യക്തിഗത ഡാറ്റ തിരുത്താനും നീക്കം ചെയ്യാനുമുള്ള അവകാശം',
      ],
    },
    sources: ['Information Technology Act, 2000', 'DPDP Act, 2023', 'National Cyber Crime Helpline 1930'],
    keywords: [
      'upi',
      'scam',
      'fraud',
      'cyber',
      'hack',
      'otp',
      'bank',
      'online',
      'phishing',
      'data',
      'privacy',
      'instagram',
      'whatsapp',
      'തട്ടിപ്പ്',
      'സൈബർ',
      'ഓൺലൈൻ',
    ],
    samplePrompt: {
      English: 'Money was stolen from my bank account via a UPI scam. How do I report it and freeze the transfer?',
      Malayalam: 'യു.പി.ഐ തട്ടിപ്പിലൂടെ എന്റെ അക്കൗണ്ടിൽ നിന്ന് പണം നഷ്ടപ്പെട്ടു. അത് എങ്ങനെ റിപ്പോർട്ട് ചെയ്യാം?',
    },
  },
  {
    id: 'other',
    icon: HelpCircle,
    label: {
      English: 'Other Rights',
      Malayalam: 'മറ്റ് അവകാശങ്ങൾ',
    },
    title: {
      English: 'Other Citizen Rights',
      Malayalam: 'മറ്റ് പൗരാവകാശങ്ങൾ',
    },
    intro: {
      English: 'Additional everyday rights protecting citizens:',
      Malayalam: 'പൗരന്മാരെ സംരക്ഷിക്കുന്ന മറ്റ് പ്രധാന അവകാശങ്ങൾ:',
    },
    points: {
      English: [
        'Tenant rights: written lease terms & lawful return of security deposit',
        'Right to Information (RTI) from public authorities within 30 days',
        'Senior citizen maintenance & dignity protections',
        'Fundamental constitutional rights including equality and legal remedy',
      ],
      Malayalam: [
        'വാടകക്കാരുടെ അവകാശങ്ങൾ: കരാർ വ്യവസ്ഥകളും സെക്യൂരിറ്റി ഡെപ്പോസിറ്റ് തിരികെ ലഭിക്കാനുള്ള അവകാശവും',
        'വിവരാവകാശ നിയമം (RTI): 30 ദിവസത്തിനകം പൊതു അധികാരികളിൽ നിന്ന് വിവരം ലഭിക്കാം',
        'മുതിർന്ന പൗരന്മാർക്കുള്ള സംരക്ഷണവും പരിചരണ അവകാശങ്ങളും',
        'ഭരണഘടന നൽകുന്ന അടിസ്ഥാന പൗരാവകാശങ്ങൾ',
      ],
    },
    sources: ['Right to Information Act, 2005', 'Model Tenancy Principles', 'Maintenance of Senior Citizens Act, 2007'],
    keywords: [
      'landlord',
      'tenant',
      'rent',
      'deposit',
      'rti',
      'senior',
      'noise',
      'neighbour',
      'police',
      'property',
      'വാടക',
      'ഡെപ്പോസിറ്റ്',
      'വിവരാവകാശം',
    ],
    samplePrompt: {
      English: 'My landlord is refusing to return my security deposit even after I vacated in good condition.',
      Malayalam: 'വീട് നല്ല നിലയിൽ ഒഴിഞ്ഞിട്ടും വീട്ടുടമ എന്റെ സെക്യൂരിറ്റി ഡെപ്പോസിറ്റ് തിരികെ നൽകുന്നില്ല.',
    },
  },
];

export const COMPLAINT_TEMPLATES = [
  { id: 'consumer', label: { English: 'Consumer / Defective Product', Malayalam: 'ഉപഭോക്തൃ / കേടായ ഉൽപ്പന്നം' } },
  { id: 'digital', label: { English: 'Cyber / UPI Fraud', Malayalam: 'സൈബർ / യു.പി.ഐ തട്ടിപ്പ്' } },
  { id: 'employment', label: { English: 'Unpaid Salary / Workplace Issue', Malayalam: 'ശമ്പള കുടിശ്ശിക / തൊഴിൽ പ്രശ്നം' } },
  { id: 'other', label: { English: 'Landlord / Tenant Deposit Dispute', Malayalam: 'വാടക / ഡെപ്പോസിറ്റ് തർക്കം' } },
  { id: 'women_child', label: { English: 'Safety / Harassment Complaint', Malayalam: 'സുരക്ഷ / പീഡന പരാതി' } },
];

export const SERVICE_LABELS = {
  dashboard: { English: 'Dashboard', Malayalam: 'ഡാഷ്‌ബോർഡ്' },
  assistant: { English: 'AI Legal Assistant', Malayalam: 'AI നിയമ സഹായി' },
  rights: { English: 'Rights & Information', Malayalam: 'അവകാശങ്ങളും വിവരങ്ങളും' },
  complaints: { English: 'Complaint Generator', Malayalam: 'പരാതി തയ്യാറാക്കൽ' },
  documents: { English: 'My Documents', Malayalam: 'എന്റെ രേഖകൾ' },
  history: { English: 'My Chat History', Malayalam: 'ചാറ്റ് ചരിത്രം' },
  profile: { English: 'Profile', Malayalam: 'പ്രൊഫൈൽ' },
  settings: { English: 'Settings', Malayalam: 'ക്രമീകരണങ്ങൾ' },
};

const COMPLAINT_TRIGGERS = [
  'complaint',
  'draft',
  'notice',
  'file',
  'letter',
  'report',
  'പരാതി',
  'കത്ത്',
  'ഡ്രാഫ്റ്റ്',
  'നോട്ടീസ്',
];

export function getWelcomeMessage(language = 'English', firstName = '') {
  const greet = firstName ? `${firstName}` : language === 'Malayalam' ? 'സുഹൃത്തേ' : 'there';
  if (language === 'Malayalam') {
    return {
      sender: 'ai',
      content: `നമസ്കാരം ${greet}! ഞാൻ നിങ്ങളുടെ **LexAI പൗര നിയമ സഹായി**യാണ്.\n\nനിങ്ങളുടെ പ്രശ്നം ലളിതമായി ഇവിടെ ടൈപ്പ് ചെയ്യൂ — ഞാൻ അത് ഉചിതമായ LexAI സേവനത്തിലേക്ക് (ഉപഭോക്തൃ അവകാശങ്ങൾ, കുടുംബ നിയമം, തൊഴിൽ, സൈബർ സുരക്ഷ, അല്ലെങ്കിൽ പരാതി തയ്യാറാക്കൽ) ഉടൻ മാപ്പ് ചെയ്ത് വ്യക്തമായ നിയമമാർഗ്ഗം നിർദ്ദേശിക്കും.`,
      mappedService: 'assistant',
      mappedCategory: null,
      sources: ['LexAI Bilingual Guidance'],
      actions: [
        { label: 'ഉപഭോക്തൃ അവകാശങ്ങൾ', type: 'open_rights', payload: 'consumer' },
        { label: 'പരാതി തയ്യാറാക്കുക', type: 'open_complaint', payload: 'consumer' },
        { label: 'സൈബർ തട്ടിപ്പ് സഹായം', type: 'ask', payload: 'യു.പി.ഐ തട്ടിപ്പിലൂടെ പണം നഷ്ടപ്പെട്ടു, എന്ത് ചെയ്യണം?' },
      ],
    };
  }

  return {
    sender: 'ai',
    content: `Hello ${greet}! I'm your **LexAI Citizen Legal Assistant**.\n\nDescribe your issue in plain language and I will automatically map you to the right LexAI service — whether it's **Rights & Information**, **Guided Complaint Drafting**, or **Statutory Guidance** in English or Malayalam.`,
    mappedService: 'assistant',
    mappedCategory: null,
    sources: ['LexAI Bilingual Guidance'],
    actions: [
      { label: 'Explore Consumer Rights', type: 'open_rights', payload: 'consumer' },
      { label: 'Draft a Complaint', type: 'open_complaint', payload: 'consumer' },
      { label: 'UPI / Cyber Fraud Help', type: 'ask', payload: 'Money was taken via a UPI scam. How do I report it?' },
    ],
  };
}

/**
 * Maps any free-text citizen message to the most relevant LexAI service
 * and legal rights category, returning a structured bilingual response.
 */
export function mapMessageToService(rawText, currentService = 'assistant', language = 'English') {
  const lower = rawText.toLowerCase();
  const isComplaintIntent =
    currentService === 'complaints' ||
    COMPLAINT_TRIGGERS.some((kw) => lower.includes(kw));

  let matchedCategory = null;
  let bestScore = 0;

  for (const cat of RIGHTS_CATEGORIES) {
    let score = 0;
    for (const kw of cat.keywords) {
      if (lower.includes(kw.toLowerCase())) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      matchedCategory = cat;
    }
  }

  if (matchedCategory) {
    const langKey = language === 'Malayalam' ? 'Malayalam' : 'English';
    const serviceKey = isComplaintIntent ? 'complaints' : 'rights';
    const pointsText = matchedCategory.points[langKey]
      .map((p) => `• ${p}`)
      .join('\n');

    const content =
      langKey === 'Malayalam'
        ? `നിങ്ങളുടെ ചോദ്യം ഞാൻ **${SERVICE_LABELS[serviceKey].Malayalam} · ${matchedCategory.title.Malayalam}** സേവനത്തിലേക്ക് മാപ്പ് ചെയ്തിട്ടുണ്ട്.\n\n**നിങ്ങളുടെ പ്രധാന അവകാശങ്ങൾ:**\n${pointsText}\n\n${
            isComplaintIntent
              ? 'നിങ്ങളുടെ വിശദാംശങ്ങൾ നൽകിയാൽ ഉടൻ ഒരു ഔദ്യോഗിക പരാതി കത്ത് തയ്യാറാക്കി "എന്റെ രേഖകൾ" വിഭാഗത്തിൽ സേവ് ചെയ്യാം.'
              : 'നിങ്ങൾക്ക് ഇതിനെക്കുറിച്ച് ഒരു ഔദ്യോഗിക പരാതി തയ്യാറാക്കണമെങ്കിൽ താഴെയുള്ള ബട്ടണിൽ ക്ലിക്ക് ചെയ്യൂ.'
          }`
        : `I've mapped your query to **${SERVICE_LABELS[serviceKey].English} · ${matchedCategory.title.English}**.\n\n**Key Rights & Next Steps:**\n${pointsText}\n\n${
            isComplaintIntent
              ? 'You can open the guided complaint drafter below to generate a ready-to-file formal letter and save it to My Documents.'
              : 'Would you like to view the full rights summary or draft a formal complaint for this issue?'
          }`;

    const actions =
      langKey === 'Malayalam'
        ? [
            { label: `${matchedCategory.title.Malayalam} വിവരങ്ങൾ`, type: 'open_rights', payload: matchedCategory.id },
            { label: 'പരാതി തയ്യാറാക്കുക →', type: 'open_complaint', payload: matchedCategory.id },
          ]
        : [
            { label: `Open ${matchedCategory.title.English}`, type: 'open_rights', payload: matchedCategory.id },
            { label: 'Draft Formal Complaint →', type: 'open_complaint', payload: matchedCategory.id },
          ];

    return {
      sender: 'ai',
      content,
      mappedService: serviceKey,
      mappedCategory: matchedCategory.id,
      sources: matchedCategory.sources,
      actions,
    };
  }

  // Fallback general guidance mapped to Assistant or Complaints
  if (isComplaintIntent) {
    return {
      sender: 'ai',
      content:
        language === 'Malayalam'
          ? 'നിങ്ങളുടെ അഭ്യർത്ഥന ഞാൻ **പരാതി തയ്യാറാക്കൽ (Complaint Generator)** സേവനത്തിലേക്ക് മാപ്പ് ചെയ്തിട്ടുണ്ട്.\n\nതയ്യാറാക്കാൻ താഴെയുള്ള ബട്ടൺ ഉപയോഗിച്ച് പരാതിയുടെ വിഭാഗം, എതിർകക്ഷിയുടെ പേര്, തീയതി, സംഭവവിവരണം എന്നിവ നൽകുക.'
          : "I've mapped your request to the **Complaint Generator**.\n\nSelect a complaint type (Consumer, Cyber/UPI Fraud, Employment, Landlord/Tenant, or Safety) and share the date, opposite party, and key facts — I'll generate a formal draft ready to copy, download, or save to **My Documents**.",
      mappedService: 'complaints',
      mappedCategory: 'other',
      sources: ['LexAI Guided Complaint Workflow'],
      actions:
        language === 'Malayalam'
          ? [{ label: 'പരാതി ഫോം തുറക്കുക →', type: 'open_complaint', payload: 'consumer' }]
          : [{ label: 'Open Complaint Drafter →', type: 'open_complaint', payload: 'consumer' }],
    };
  }

  return {
    sender: 'ai',
    content:
      language === 'Malayalam'
        ? 'നന്ദി! നിങ്ങളുടെ ചോദ്യം ഞാൻ **AI നിയമ സഹായി** വിഭാഗത്തിലേക്ക് മാപ്പ് ചെയ്തിട്ടുണ്ട്.\n\nകൂടുതൽ കൃത്യമായ മാർഗ്ഗനിർദ്ദേശം നൽകാൻ പ്രശ്നത്തെക്കുറിച്ച് കുറച്ച് കൂടി വ്യക്തമാക്കാമോ? (ഉദാഹരണത്തിന്: ഉപഭോക്തൃ തർക്കം, ശമ്പള പ്രശ്നം, വാടക ഡെപ്പോസിറ്റ്, സൈബർ തട്ടിപ്പ്, അല്ലെങ്കിൽ കുടുംബ നിയമം).'
        : "Thanks for sharing! I've routed this to the **AI Legal Assistant**.\n\nTo give you more specific guidance and citations, could you mention which area this relates to — for example **consumer refunds**, **unpaid salary**, **UPI/online fraud**, **landlord deposits**, **family matters**, or **safety/domestic protection**?",
    mappedService: 'assistant',
    mappedCategory: null,
    sources: ['LexAI Citizen Guidance'],
    actions:
      language === 'Malayalam'
        ? [
            { label: 'അവകാശങ്ങൾ കാണുക', type: 'open_rights', payload: 'consumer' },
            { label: 'പരാതി തയ്യാറാക്കുക', type: 'open_complaint', payload: 'consumer' },
          ]
        : [
            { label: 'Browse Rights Categories', type: 'open_rights', payload: 'consumer' },
            { label: 'Start Complaint Draft', type: 'open_complaint', payload: 'consumer' },
          ],
  };
}

/**
 * Generates a structured formal complaint draft from guided form/chat details.
 */
export function generateComplaintDraft({
  category = 'consumer',
  respondent,
  incidentDate,
  details,
  relief,
  userName,
  userPhone,
  cityState,
  language = 'English',
}) {
  const catObj = RIGHTS_CATEGORIES.find((c) => c.id === category) || RIGHTS_CATEGORIES[0];
  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const dateText = incidentDate || 'Date not specified';
  const partyText = respondent || '[Authority / Seller / Organization Name]';
  const placeText = cityState || '[City, State]';
  const complainantText = userName || '[Your Full Name]';
  const phoneText = userPhone || '[Phone Number]';

  if (language === 'Malayalam') {
    return `തീയതി: ${today}
സ്ഥലം: ${placeText}

സ്വീകർത്താവ്,
ബന്ധപ്പെട്ട അധികാരി / പരാതി പരിഹാര ഫോറം
(${catObj.title.Malayalam})

വിഷയം: ${partyText} എന്നവർക്കെതിരെയുള്ള ഔദ്യോഗിക പരാതി

ബഹുമാനപ്പെട്ട സർ/മാഡം,

ഞാൻ, ${complainantText} (${phoneText}), ${dateText} തീയതി നടന്ന സംഭവത്തെക്കുറിച്ച് ഈ പരാതി സമർപ്പിക്കുന്നു.

പരാതിയുടെ വിവരങ്ങൾ:
${details || '[സംഭവത്തിന്റെ പ്രധാന വിവരങ്ങൾ ഇവിടെ ചേർക്കുക]'}

ആവശ്യപ്പെടുന്ന പരിഹാരം:
${relief || '[റീഫണ്ട് / നഷ്ടപരിഹാരം / നിയമപരമായ നടപടി]'}

ബന്ധപ്പെട്ട നിയമപരമായ അവലംബങ്ങൾ: ${catObj.sources.join(', ')}.

മുകളിൽ പറഞ്ഞ വിവരങ്ങൾ എന്റെ അറിവിൽ സത്യമാണ്. ആവശ്യമായ രേഖകൾ ഹാജരാക്കാൻ ഞാൻ തയ്യാറാണ്.

വിശ്വസ്തതയോടെ,
${complainantText}
ഫോൺ: ${phoneText}`;
  }

  return `Date: ${today}
Place: ${placeText}

To,
The Concerned Authority / Grievance Redressal Officer
(${catObj.title.English})

Subject: Formal Complaint Against ${partyText}

Respected Sir/Madam,

I, ${complainantText} (Contact: ${phoneText}), residing at ${placeText}, respectfully submit this formal complaint regarding an incident dated ${dateText}.

Facts of the Complaint:
${details || '[Describe the sequence of events, invoice/reference numbers, and prior attempts to resolve the issue]'}

Relief / Action Requested:
${relief || '[Specify refund, replacement, pending payment release, or formal investigation]'}

Relevant Legal References:
${catObj.sources.join(', ')}

I declare that the facts stated above are true to the best of my knowledge and I am ready to provide supporting records upon request.

Sincerely,
${complainantText}
Phone: ${phoneText}`;
}
