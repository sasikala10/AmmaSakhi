'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMaternalStore } from '@/lib/store/maternalStore';
import { useLanguage } from '@/lib/i18n';
import { calculateGestationalInfo } from '@/lib/utils/gestational';
import { 
  BookOpen, 
  Apple, 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Stethoscope, 
  ShieldAlert, 
  ChevronDown, 
  ChevronUp,
  Info,
  Droplets,
  Activity,
  Award
} from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';

interface EducationTopic {
  id: string;
  category: 'nutrition' | 'breastfeeding' | 'postpartum' | 'exercise';
  title: string;
  shortDesc: string;
  keyPoints: string[];
  fullDetails: string;
  suggestedPrompt: string;
  badge?: string;
}

export default function EducationPage() {
  const { t } = useLanguage();
  const { profile, pregnancy, isDemoMode } = useMaternalStore();

  const gestCalc = calculateGestationalInfo(pregnancy.expectedDeliveryDate, pregnancy.manualWeek);

  const [activeTab, setActiveTab] = useState<'all' | 'nutrition' | 'breastfeeding' | 'postpartum' | 'exercise'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedTopicId(expandedTopicId === id ? null : id);
  };

  // Educational Topics Database
  const topics: EducationTopic[] = [
    // NUTRITION TOPICS
    {
      id: 'nut_1',
      category: 'nutrition',
      title: 'Iron-Rich Foods & Anemia Prevention',
      badge: 'Pregnancy & Postpartum',
      shortDesc: 'Elemental iron sources commonly available in Indian diets to support blood volume.',
      keyPoints: [
        'Dal (Lentils), Spinach (Palak), Amaranth (Thotakura), and Mustard greens.',
        'Jaggery (Gud), Dates, Pomegranates, and Beetroot.',
        'Pair iron foods with Vitamin C (Lemon juice, Amla) for maximum absorption.',
        'Avoid consuming tea or coffee immediately after meals as tannins reduce iron uptake.'
      ],
      fullDetails: 'During pregnancy, maternal blood volume increases by ~45%. Adequate dietary iron is essential for red blood cell synthesis. Always consult your obstetrician regarding iron supplements.',
      suggestedPrompt: 'What are general iron-rich foods in Indian diets?'
    },
    {
      id: 'nut_2',
      category: 'nutrition',
      title: 'Protein, Calcium & Essential Minerals',
      badge: 'Fetal Growth',
      shortDesc: 'Building blocks for baby skeletal development and maternal tissue repair.',
      keyPoints: [
        'Protein: Paneer, Milk, Curd/Yogurt, Eggs, Sprouted Legumes, Chana, and Fish.',
        'Calcium: Milk, Cheese, Sesame seeds (Til), Ragi (Finger millet), and Tofu.',
        'Target ~70-80g protein and 1200mg calcium daily as general guidance.'
      ],
      fullDetails: 'Protein supports uterine growth and fetal tissue development. Calcium protects maternal bone density during pregnancy and lactation.',
      suggestedPrompt: 'What are general protein and calcium rich foods?'
    },
    {
      id: 'nut_3',
      category: 'nutrition',
      title: 'Hydration & Balanced Trimester Meals',
      badge: 'Daily Baseline',
      shortDesc: 'Maintaining fluid balance and wholesome energy across trimesters.',
      keyPoints: [
        'Drink 2.5 to 3 Liters of fluids daily (Tender coconut water, Buttermilk/Majjiga, soups).',
        'Folate-rich foods: Green leafy vegetables, chickpeas, whole wheat, and oranges.',
        'Fiber-rich foods: Whole grains, oats, apples, and cucumbers to ease digestion.'
      ],
      fullDetails: 'Hydration maintains amniotic fluid volume and prevents constipation. Small, frequent balanced meals help manage morning nausea.',
      suggestedPrompt: 'What are general pregnancy nutrition tips?'
    },

    // BREASTFEEDING TOPICS
    {
      id: 'bf_1',
      category: 'breastfeeding',
      title: 'Getting Started & Latch Basics',
      badge: 'Lactation Care',
      shortDesc: 'Comfortable positioning, asymmetric latch technique, and colostrum benefits.',
      keyPoints: [
        'First Hour Colostrum: "Liquid gold" rich in protective IgA antibodies.',
        'Asymmetric Latch: Baby mouth covers more of the lower areola than top.',
        'Signs of Good Latch: Wide open mouth, flanged lips, chin touching breast, no sharp pain.',
        'Every mother\'s situation is different. Speak with a certified lactation consultant for individualized support.'
      ],
      fullDetails: 'Early skin-to-skin contact stimulates prolactin and oxytocin hormones, supporting milk production. Soreness that persists requires latch adjustment.',
      suggestedPrompt: 'What should I know about breastfeeding latch basics?'
    },
    {
      id: 'bf_2',
      category: 'breastfeeding',
      title: 'Feeding Cues & Milk Expressing/Storage',
      badge: 'Newborn Care',
      shortDesc: 'Recognizing hunger signals and safe breast milk storage guidelines.',
      keyPoints: [
        'Hunger Cues: Rooting, sucking on hands, lip smacking (Crying is a late cue).',
        'Feeding Frequency: 8 to 12 feedings per 24 hours in early weeks.',
        'Milk Storage: Expressed milk lasts 4 hours at room temp, 4 days in refrigerator.'
      ],
      fullDetails: 'Feed on demand rather than strict rigid clocks. Ensure baby shows 6+ wet diapers daily as an indicator of adequate hydration.',
      suggestedPrompt: 'How often should a newborn breastfeed?'
    },

    // POSTPARTUM CARE TOPICS
    {
      id: 'pp_1',
      category: 'postpartum',
      title: 'Physical Postpartum Recovery & Healing',
      badge: '4th Trimester',
      shortDesc: 'Rest, perineal/surgical care, hygiene, and gradual stamina recovery.',
      keyPoints: [
        'Rest & Sleep: Prioritize resting whenever newborn sleeps during early weeks.',
        'Warm Sitz Baths: Helps soothe perineal tissue and promotes blood flow.',
        'Surgical Recovery: Keep C-section incision clean and dry; avoid heavy lifting.',
        'Follow-up Visits: Attend routine 2-week and 6-week obstetrician checkups.'
      ],
      fullDetails: 'Postpartum recovery takes time. Allow your body 6 full weeks of healing before resuming heavy household work or exercise.',
      suggestedPrompt: 'What is postpartum recovery?'
    },
    {
      id: 'pp_2',
      category: 'postpartum',
      title: 'Postpartum Emotional Wellbeing & Blues',
      badge: 'Mental Wellness',
      shortDesc: 'Understanding hormonal mood dips, family support, and seeking help.',
      keyPoints: [
        'Baby Blues: Mild emotional swings in first 1-2 weeks due to hormone shifts.',
        'Family Support: Share baby care duties and accept help with household chores.',
        'Persistent Sadness: Emotional distress lasting beyond 2 weeks deserves professional care.'
      ],
      fullDetails: 'Feeling overwhelmed can happen. Emotional changes after birth are common. If experiencing overwhelming anxiety, speak with your doctor or family counselor.',
      suggestedPrompt: 'How to manage postpartum emotional changes?'
    },

    // EXERCISE TOPICS
    {
      id: 'ex_1',
      category: 'exercise',
      title: 'Pregnancy-Safe Gentle Movement',
      badge: 'Pregnancy Activity',
      shortDesc: 'Low-impact walking, mobility exercises, diaphragmatic breathing, and stretches.',
      keyPoints: [
        'Gentle Walking: 20-30 minutes daily low-impact cardiovascular movement.',
        'Pelvic Mobility: Cat-cow stretches and gentle hip circles easing lower back pressure.',
        'Breathing Exercises: Diaphragmatic deep breathing to reduce stress.',
        'Discuss exercise with your obstetrician before starting or modifying routines.'
      ],
      fullDetails: 'Avoid lying flat on back for prolonged periods in 2nd/3rd trimesters. Stop exercise immediately if feeling dizzy or short of breath.',
      suggestedPrompt: 'What are safe pregnancy exercises?'
    },
    {
      id: 'ex_2',
      category: 'exercise',
      title: 'Postpartum Pelvic Floor & Core Rehab',
      badge: 'Postpartum Rehab',
      shortDesc: 'Gradual core stabilization and pelvic floor Kegel exercises when cleared.',
      keyPoints: [
        'Pelvic Floor Kegels: Gentle contraction of pelvic floor muscles to restore bladder control.',
        'Transverse Abdominis: Gentle deep core activation avoiding traditional sit-ups early on.',
        'Physician Clearance: Obtain obstetrician clearance at 6-week checkup before high-impact workouts.'
      ],
      fullDetails: 'Diastasis recti (abdominal separation) requires gentle core rehab. Avoid intense jumping or heavy weightlifting until cleared by a doctor.',
      suggestedPrompt: 'What are gentle postpartum recovery activities?'
    }
  ];

  // Stage-based topic filtering & recommendation logic
  const isPostpartumStage = pregnancy.status === 'DELIVERED' || pregnancy.status === 'POSTPARTUM';
  
  const filteredTopics = topics.filter((t) => {
    const matchesTab = activeTab === 'all' || t.category === activeTab;
    const matchesSearch = searchQuery === '' || 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.keyPoints.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="border-b border-rose-100 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold mb-2">
          <BookOpen className="w-4 h-4 text-rose-600" />
          <span>Maternal Care Education Hub</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">{t.education.title}</h1>
        <p className="text-slate-600 text-sm mt-1">{t.education.subtitle}</p>
      </div>

      <MedicalDisclaimer />

      {/* Stage-Based Recommendation Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 text-rose-950 text-xs sm:text-sm font-semibold flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-rose-600 shrink-0" />
          <span>
            {t.education.stageRecommendation.replace('{{stage}}', `${isPostpartumStage ? 'Postpartum Care' : `Pregnancy Week ${gestCalc.estimatedWeek}`}`)}
          </span>
        </div>
        {isDemoMode && <Badge variant="amber">Demo Mode — Anitha</Badge>}
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs font-bold">
          {[
            { key: 'all', label: t.education.tabs.all },
            { key: 'nutrition', label: t.education.tabs.nutrition },
            { key: 'breastfeeding', label: t.education.tabs.breastfeeding },
            { key: 'postpartum', label: t.education.tabs.postpartum },
            { key: 'exercise', label: t.education.tabs.recovery },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeTab === tab.key
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input Box */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.education.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-white text-xs text-slate-900 focus:ring-2 focus:ring-rose-500 focus:outline-none"
          />
        </div>

      </div>

      {/* Food Safety Banner (Visible when viewing All or Nutrition) */}
      {(activeTab === 'all' || activeTab === 'nutrition') && (
        <Card className="bg-emerald-50/70 border-emerald-200 space-y-3">
          <div className="flex items-center gap-2">
            <Apple className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-emerald-950 text-base">Food Safety During Pregnancy & Lactation</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-emerald-900">
            <div className="p-3 bg-white/80 rounded-xl border border-emerald-100">
              <strong className="block mb-0.5">Food Hygiene:</strong> Wash all vegetables, fruits, and lentils thoroughly before cooking.
            </div>
            <div className="p-3 bg-white/80 rounded-xl border border-emerald-100">
              <strong className="block mb-0.5">Thorough Cooking:</strong> Ensure meats, eggs, and seafood are completely cooked.
            </div>
            <div className="p-3 bg-white/80 rounded-xl border border-emerald-100">
              <strong className="block mb-0.5">Safe Water:</strong> Drink boiled or purified water to prevent waterborne GI infections.
            </div>
            <div className="p-3 bg-white/80 rounded-xl border border-emerald-100">
              <strong className="block mb-0.5">Avoid Raw Dairy:</strong> Use pasteurized milk and curd. Avoid unpasteurized soft cheeses.
            </div>
          </div>
          <div className="text-[11px] text-emerald-800 italic">
            {t.education.disclaimer}
          </div>
        </Card>
      )}

      {/* When to Seek Urgent Care Banner (Visible when viewing All or Postpartum) */}
      {(activeTab === 'all' || activeTab === 'postpartum') && (
        <Card className="bg-rose-50/80 border-rose-200 space-y-3">
          <div className="flex items-center gap-2 text-rose-950">
            <ShieldAlert className="w-5 h-5 text-rose-600" />
            <h3 className="font-bold text-base">When to Seek Urgent Medical Care</h3>
          </div>
          <p className="text-xs text-slate-700">
            Seek urgent medical attention if you experience concerning or severe symptoms:
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-rose-900">
            <span className="px-3 py-1 rounded-lg bg-rose-100 border border-rose-200">Heavy Vaginal Bleeding</span>
            <span className="px-3 py-1 rounded-lg bg-rose-100 border border-rose-200">Difficulty Breathing / Chest Pain</span>
            <span className="px-3 py-1 rounded-lg bg-rose-100 border border-rose-200">Fainting or Loss of Consciousness</span>
            <span className="px-3 py-1 rounded-lg bg-rose-100 border border-rose-200">Seizure / Convulsions</span>
            <span className="px-3 py-1 rounded-lg bg-rose-100 border border-rose-200">Severe Headache with Blurry Vision</span>
          </div>
        </Card>
      )}

      {/* Main Educational Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTopics.map((topic) => {
          const isExpanded = expandedTopicId === topic.id;
          return (
            <Card key={topic.id} hoverable className="space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                
                <div className="flex items-center justify-between">
                  {topic.badge && <Badge variant="purple">{topic.badge}</Badge>}
                  <span className="text-[10px] uppercase font-bold text-slate-400">{topic.category}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 tracking-tight">{topic.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{topic.shortDesc}</p>

                {/* Key Points */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Key Educational Points:</span>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {topic.keyPoints.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-rose-500 font-bold">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Expandable Details */}
                {isExpanded && (
                  <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-100 text-xs text-slate-700 leading-relaxed animate-fade-in">
                    {topic.fullDetails}
                  </div>
                )}

              </div>

              {/* Card Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => toggleExpand(topic.id)}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                >
                  <span>{isExpanded ? 'Show Less' : 'Learn More'}</span>
                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {/* Ask AmmaSakhi AI Button (Navigates to /assistant?q=...) */}
                <Link href={`/assistant?q=${encodeURIComponent(topic.suggestedPrompt)}`}>
                  <Button variant="ghost" size="sm" icon={<Sparkles className="w-3.5 h-3.5 text-purple-600" />}>
                    <span>Ask AmmaSakhi AI</span>
                  </Button>
                </Link>
              </div>

            </Card>
          );
        })}
      </div>

    </div>
  );
}
