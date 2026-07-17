import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Stethoscope, ShieldPlus, Dna, Syringe, Landmark, Search, Bird, Info } from "lucide-react";

const animalData = {
  diseases: [
    { id: '1', name: 'Foot and Mouth Disease (FMD)', nameHi: 'खुरपका और मुंहपका रोग', animal: 'Cattle, Buffalo, Sheep', symptoms: 'Fever, blisters in mouth/feet, drop in milk', symptomsHi: 'बुखार, मुंह और पैरों में छाले, दूध में कमी', cure: 'No direct cure. Supportive care and isolation.', cureHi: 'कोई सीधा इलाज नहीं। बीमार पशु को अलग रखें और देखभाल करें।' },
    { id: '2', name: 'Mastitis', nameHi: 'थनैला रोग', animal: 'Cows, Buffaloes', symptoms: 'Swelling of udder, abnormal milk, fever', symptomsHi: 'थनों में सूजन, दूध गाढ़ा होना, बुखार', cure: 'Antibiotics, hygiene, frequent milking', cureHi: 'एंटीबायोटिक्स, साफ-सफाई और बार-बार दूध निकालना' },
    { id: '3', name: 'Ranikhet Disease (ND)', nameHi: 'रानीखेत रोग', animal: 'Poultry', symptoms: 'Respiratory distress, twisting of neck, drop in egg production', symptomsHi: 'सांस लेने में दिक्कत, गर्दन मुड़ना, अंडे कम होना', cure: 'No cure. Prevention through vaccination is key.', cureHi: 'कोई इलाज नहीं। टीकाकरण से ही बचाव संभव है।' },
    { id: '4', name: 'Haemorrhagic Septicaemia (HS)', nameHi: 'गलघोंटू', animal: 'Cattle, Buffaloes', symptoms: 'High fever, swelling in neck, difficulty breathing, death within 24hrs', symptomsHi: 'तेज बुखार, गले में सूजन, सांस लेने में तकलीफ, 24 घंटे में मौत', cure: 'Immediate antibiotics like Penicillin. High mortality rate if delayed.', cureHi: 'पेनिसिलिन जैसे एंटीबायोटिक। देरी होने पर मौत की संभावना अधिक।' },
    { id: '5', name: 'Black Quarter (BQ)', nameHi: 'लंगड़ा बुखार', animal: 'Cattle, Sheep', symptoms: 'Lameness, swelling in hindquarters, fever', symptomsHi: 'लंगड़ापन, पिछले हिस्से में सूजन, बुखार', cure: 'Penicillin in early stages. Preventive vaccination is best.', cureHi: 'शुरूआती दौर में पेनिसिलिन। बचाव के लिए टीका लगाएं।' },
    { id: '6', name: 'Brucellosis', nameHi: 'ब्रूसेलोसिस', animal: 'Cattle, Buffalo, Pigs', symptoms: 'Abortion in late pregnancy, retained placenta, infertility', symptomsHi: 'गर्भावस्था के अंत में गर्भपात, बांझपन', cure: 'Difficult to cure. Slaughter of infected animals and hygiene.', cureHi: 'इलाज मुश्किल। संक्रमित पशुओं को अलग करना और साफ-सफाई।' },
    { id: '7', name: 'Lumpy Skin Disease (LSD)', nameHi: 'लंपी स्किन रोग', animal: 'Cattle', symptoms: 'Nodules on skin, fever, swollen lymph nodes', symptomsHi: 'त्वचा पर गांठें, बुखार, सूजी हुई लिम्फ नोड्स', cure: 'Symptomatic treatment for lesions, anti-inflammatory drugs.', cureHi: 'लक्षणों का इलाज, सूजन कम करने वाली दवाइयां।' }
  ],
  breeds: [
    { id: 'b1', name: 'Gir', nameHi: 'गिर', type: 'Cattle', description: 'High milk yielding, disease resistant, adapted to hot climates.', orig: 'Gujarat' },
    { id: 'b2', name: 'Sahiwal', nameHi: 'साहीवाल', type: 'Cattle', description: 'Known for high milk production with high fat content, tick resistant.', orig: 'Punjab/Rajasthan' },
    { id: 'b3', name: 'Tharparkar', nameHi: 'थारपारकर', type: 'Cattle', description: 'Dual-purpose breed (milk and drought), thrives in arid regions.', orig: 'Rajasthan' },
    { id: 'b4', name: 'Murrah', nameHi: 'मुर्रा', type: 'Buffalo', description: 'Best dairy buffalo breed globally, very high fat content in milk.', orig: 'Haryana' },
    { id: 'b5', name: 'Nili-Ravi', nameHi: 'नीली-रावी', type: 'Buffalo', description: 'Excellent milkers with distinct white markings on face and legs.', orig: 'Punjab' },
    { id: 'b6', name: 'Kadaknath', nameHi: 'कड़कनाथ', type: 'Poultry', description: 'Renowned for black meat, high protein, low fat, and medicinal properties.', orig: 'Madhya Pradesh' },
    { id: 'b7', name: 'Aseel', nameHi: 'असील', type: 'Poultry', description: 'Known for hardiness, fighting abilities, and good quality meat.', orig: 'Andhra/UP' },
    { id: 'b8', name: 'Jamunapari', nameHi: 'जमुनापारी', type: 'Goat', description: 'Tallest breed, excellent for both milk and meat production.', orig: 'Uttar Pradesh' },
    { id: 'b9', name: 'Beetal', nameHi: 'बीटल', type: 'Goat', description: 'Highly prolific, good milk yielder, thrives in stall-fed conditions.', orig: 'Punjab' }
  ],
  vaccinations: [
    { id: 'v1', disease: 'FMD', age: '4 months & above', booster: 'Every 6 months', notes: 'Crucial for dairy cattle' },
    { id: 'v2', disease: 'HS (Haemorrhagic Septicaemia)', age: '6 months & above', booster: 'Annually before monsoon', notes: 'Highly fatal if unvaccinated' },
    { id: 'v3', disease: 'BQ (Black Quarter)', age: '6 months', booster: 'Annually before monsoon', notes: 'Affects young healthy cattle' },
    { id: 'v4', disease: 'Brucellosis', age: '4-8 months', booster: 'Once in a lifetime', notes: 'Given strictly to female calves to prevent abortion syndrome' },
    { id: 'v5', disease: 'PPR (Goat Plague)', age: '3 months & above', booster: 'Every 3 years', notes: 'Essential for sheep and goat farming' },
    { id: 'v6', disease: 'Ranikhet Disease', age: '1-7 days (chicks)', booster: 'Every 8 weeks', notes: 'Vital for poultry farms' }
  ],
  schemes: [
    { id: 's1', name: 'National Animal Disease Control Programme', nameHi: 'राष्ट्रीय पशु रोग नियंत्रण कार्यक्रम', desc: 'Aims to control FMD and Brucellosis through 100% vaccination of cattle, buffalo, sheep, goat and pig population.', link: 'https://vikaspedia.in/agriculture/agri-insurance/national-animal-disease-control-programme' },
    { id: 's2', name: 'Pashu Kisan Credit Card', nameHi: 'पशु किसान क्रेडिट कार्ड', desc: 'Provides working capital loan for rearing animals, helping farmers meet short-term credit requirements.', link: 'https://www.pmindia.gov.in/' },
    { id: 's3', name: 'Rashtriya Gokul Mission (RGM)', nameHi: 'राष्ट्रीय गोकुल मिशन', desc: 'Focuses on the development and conservation of indigenous bovine breeds, enhancing milk production and productivity.', link: 'https://vikaspedia.in/agriculture/policies-and-schemes/livestock-policies-and-schemes/rashtriya-gokul-mission' },
    { id: 's4', name: 'National Livestock Mission (NLM)', nameHi: 'राष्ट्रीय पशुधन मिशन', desc: 'Promotes entrepreneurship in sheep, goat, pig, and poultry farming through subsidies and skill development.', link: 'https://nlm.udyamimitra.in/' },
    { id: 's5', name: 'Animal Husbandry Infrastructure Dev Fund', nameHi: 'पशुपालन अवसंरचना विकास कोष', desc: 'Incentivizes private investment in dairy and meat processing, and animal feed plants.', link: 'https://ahidf.udyamimitra.in/' }
  ]
};

export default function AnimalHusbandry() {
  const { t, language } = useI18n();
  const isHi = language === 'hi';
  const [activeTab, setActiveTab] = useState('diseases');
  const [search, setSearch] = useState('');

  const tabs = [
    { id: 'diseases', label: isHi ? 'बीमारियां व इलाज' : 'Diseases & Cures', icon: Stethoscope },
    { id: 'breeds', label: isHi ? 'प्रमुख नस्लें' : 'Major Breeds', icon: Dna },
    { id: 'vaccinations', label: isHi ? 'टीकाकरण' : 'Vaccinations', icon: Syringe },
    { id: 'schemes', label: isHi ? 'सरकारी योजनाएं' : 'Govt Schemes', icon: Landmark }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pt-2 pb-24 relative z-0">
      
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-800 to-indigo-600 dark:from-blue-200 dark:to-indigo-300 font-serif flex items-center gap-3">
          <ShieldPlus className="w-10 h-10 text-indigo-600 dark:text-indigo-400 drop-shadow-sm" /> 
          {isHi ? 'पशुपालन गाइड' : 'Animal Husbandry'}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium max-w-2xl">
          {isHi ? 'पशुओं की बीमारियों, नस्लों, और टीकाकरण से जुड़ी संपूर्ण जानकारी।' : 'Comprehensive guide for livestock diseases, breeds, vaccination charts, and government support.'}
        </p>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 pt-1 border-b border-slate-200 dark:border-slate-800">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-3 rounded-t-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 border-b-2 ${
              activeTab === tab.id 
                ? 'bg-indigo-50/50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 border-indigo-600' 
                : 'text-slate-600 dark:text-slate-400 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      {(activeTab === 'diseases' || activeTab === 'breeds') && (
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            placeholder={isHi ? 'खोजें...' : 'Search...'} 
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-black/20 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm text-sm" 
          />
        </div>
      )}

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
           key={activeTab}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
           transition={{ duration: 0.2 }}
        >
          {/* Diseases Tab */}
          {activeTab === 'diseases' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {animalData.diseases.filter(d => (d.name + d.nameHi).toLowerCase().includes(search.toLowerCase())).map((d, i) => (
                <div key={d.id} className="glass-card p-6 border border-slate-200/60 hover:border-indigo-400/50 transition-all shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                     <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                        <Stethoscope className="w-5 h-5 text-red-500" />
                        {isHi ? d.nameHi : d.name}
                     </h3>
                     <span className="text-[10px] uppercase font-bold px-2 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-md">
                        {d.animal}
                     </span>
                  </div>
                  <div className="space-y-3">
                     <div className="bg-red-50/50 dark:bg-red-900/10 p-3 rounded-lg border border-red-100 dark:border-red-900/30">
                        <p className="text-xs font-bold text-red-800 dark:text-red-400 uppercase tracking-widest mb-1">{isHi ? 'लक्षण (Symptoms)' : 'Symptoms'}</p>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{isHi ? d.symptomsHi : d.symptoms}</p>
                     </div>
                     <div className="bg-green-50/50 dark:bg-green-900/10 p-3 rounded-lg border border-green-100 dark:border-green-900/30">
                        <p className="text-xs font-bold text-green-800 dark:text-green-400 uppercase tracking-widest mb-1">{isHi ? 'इलाज (Cure/Care)' : 'Cure & Care'}</p>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{isHi ? d.cureHi : d.cure}</p>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Breeds Tab */}
          {activeTab === 'breeds' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {animalData.breeds.filter(b => (b.name + b.nameHi + b.type).toLowerCase().includes(search.toLowerCase())).map((b) => (
                <div key={b.id} className="glass-card p-5 group hover:bg-white/80 dark:hover:bg-slate-800">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center mb-4 text-indigo-600">
                    <Bird className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{isHi ? b.nameHi : b.name}</h3>
                  <div className="flex gap-2 mt-2 mb-3">
                     <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded uppercase">{b.type}</span>
                     <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 text-amber-800 rounded uppercase">Origin: {b.orig}</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">{b.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Vaccinations Tab */}
          {activeTab === 'vaccinations' && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/50 text-left text-xs uppercase tracking-wider text-slate-500">
                    <th className="p-4 font-bold rounded-tl-xl border-b border-slate-200 dark:border-slate-700">Disease Indicator</th>
                    <th className="p-4 font-bold border-b border-slate-200 dark:border-slate-700">Age of 1st Dose</th>
                    <th className="p-4 font-bold border-b border-slate-200 dark:border-slate-700">Booster/Frequency</th>
                    <th className="p-4 font-bold rounded-tr-xl border-b border-slate-200 dark:border-slate-700">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {animalData.vaccinations.map((v, i) => (
                    <tr key={v.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="p-4 font-bold text-slate-800 dark:text-slate-200">{v.disease}</td>
                      <td className="p-4 text-sm font-medium text-slate-600 dark:text-slate-400">{v.age}</td>
                      <td className="p-4 text-sm font-medium text-slate-600 dark:text-slate-400">{v.booster}</td>
                      <td className="p-4 text-sm text-slate-500">{v.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-4 bg-blue-50/50 border border-blue-200 dark:border-blue-900/30 p-4 rounded-xl flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  {isHi ? 'ध्यान दें: स्थानीय प्रकोप और पशु चिकित्सा डॉक्टर की सलाह के अनुसार टीकाकरण कार्यक्रम भिन्न हो सकता है।' : 'Note: Vaccination schedule may vary based on local outbreaks and veterinary doctor\'s advice.'}
                </p>
              </div>
            </div>
          )}

          {/* Schemes Tab */}
          {activeTab === 'schemes' && (
            <div className="space-y-4">
              {animalData.schemes.map(s => (
                <div key={s.id} className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-indigo-700 dark:text-indigo-400 mb-2">{isHi ? s.nameHi : s.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">{s.desc}</p>
                  </div>
                  <a href={s.link} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md whitespace-nowrap self-start md:self-center">
                    {isHi ? 'विवरण देखें' : 'View Details'}
                  </a>
                </div>
              ))}
            </div>
          )}

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
