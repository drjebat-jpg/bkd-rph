import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  FileText, 
  Download, 
  Trash2, 
  ChevronRight, 
  ChevronLeft, 
  Save, 
  CheckCircle2,
  Bot,
  Calendar,
  Layout,
  User,
  School,
  Printer,
  Share2,
  Sparkles,
  Loader2,
  SearchCheck,
  Wand2,
  AlertCircle,
  Settings,
  Upload,
  Database,
  RefreshCcw,
  X
} from 'lucide-react';
import { DSKP_DATA, RPT_DATA, THEMES, StandardKandungan, StandardPembelajaran } from './data';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType } from 'docx';
import { saveAs } from 'file-saver';
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

// --- Types ---
interface TPMastery {
  tp1: number;
  tp2: number;
  tp3: number;
  tp4: number;
  tp5: number;
  tp6: number;
}

interface RPHData {
  id: string;
  date: string;
  week: string;
  class: string;
  time: string;
  theme: string;
  unit: string;
  sk: string[];
  sp: string[];
  objectives: string;
  successCriteria: string;
  activities: string;
  assessment: string;
  reflection: string;
  tpMastery: TPMastery;
  teacherName: string;
  schoolName: string;
  year: number;
}

const INITIAL_RPH: RPHData = {
  id: '',
  date: new Date().toISOString().split('T')[0],
  week: '2',
  class: '6 Marikh',
  time: '08:00 - 09:00',
  theme: 'Winoun Sondii',
  unit: 'Tambalut',
  sk: [],
  sp: [],
  objectives: '',
  successCriteria: '',
  activities: '',
  assessment: '',
  reflection: '_ /_ tangaanak nakaanu momodimpot objektif pongiaan.\n\n_ / __ tangaanak nakaanu momodimpot objektif pongiaan miampai tapanai mongingia\'.\n\n_ / _ au nokodimpot objektif pongiaan. Huliton kawagu pongiaan ontok timpu dumontol.',
  tpMastery: { tp1: 0, tp2: 0, tp3: 0, tp4: 0, tp5: 0, tp6: 0 },
  teacherName: 'FLORINA USIN',
  schoolName: 'SK KAULUAN TUARAN',
  year: 6
};

const OBJECTIVE_OPTIONS = [
  "Mokitoo om monuat boros di kitoonuan.",
  "Mokitoo om monuat ayat di kitoonuan.",
  "Mokitoo om monuat parajraf di kitoonuan.",
  "Mokitoo om monuat sinding di kitoonuan.",
  "Mokitoo om monuat susuyan di kitoonuan.",
  "Mambasa' om mamarati gama' om waya' id teks linear.",
  "Poposunud gama' om waya' mantad teks.",
  "Momonsoi mogikaakawo boros noolos."
];

const ACTIVITY_OPTIONS = [
  "Set Induksi: Monononggo om mokinongou.",
  "Aktiviti 1: Mimboros om monuat.",
  "Aktiviti 2: Mambasa' om mamarati.",
  "Aktiviti 3: Monuat om momonsoi ayat.",
  "Aktiviti 4: Momonsoi buuk tonini.",
  "Aktiviti 5: Papapanau pibarasan.",
  "Penutup: Monimpuun om monuat refleksi."
];

const ASSESSMENT_OPTIONS = [
  "Pemerhatian",
  "Latihan Bertulis",
  "Lisan",
  "Kuiz",
  "Pembentangan",
  "Projek",
  "Senarai Semak"
];

export default function App() {
  const [rphs, setRphs] = useState<RPHData[]>([]);
  const [currentRph, setCurrentRph] = useState<RPHData | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState<string | null>(null);
  const [useThinkingMode, setUseThinkingMode] = useState(false);
  const [aiReview, setAiReview] = useState<string | null>(null);
  const [isReviewing, setIsReviewing] = useState(false);
  const [showDskpManager, setShowDskpManager] = useState(false);
  const [dskp, setDskp] = useState<Record<number, Record<string, StandardKandungan>>>(DSKP_DATA);
  const [dskpInput, setDskpInput] = useState('');
  const [isProcessingDskp, setIsProcessingDskp] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedRphs = localStorage.getItem('kadazandusun_rphs');
    if (savedRphs) {
      setRphs(JSON.parse(savedRphs));
    }

    const savedDskp = localStorage.getItem('kadazandusun_dskp_custom');
    if (savedDskp) {
      try {
        setDskp(JSON.parse(savedDskp));
      } catch (e) {
        console.error("Failed to parse saved DSKP", e);
      }
    }
  }, []);

  // Save to local storage
  const saveToLocal = (data: RPHData[]) => {
    localStorage.setItem('kadazandusun_rphs', JSON.stringify(data));
  };

  const handleCreateNew = () => {
    const savedTeacher = localStorage.getItem('rph_teacher_name') || INITIAL_RPH.teacherName;
    const savedSchool = localStorage.getItem('rph_school_name') || INITIAL_RPH.schoolName;
    
    const newRph = { 
      ...INITIAL_RPH, 
      id: Date.now().toString(),
      teacherName: savedTeacher,
      schoolName: savedSchool
    };
    setCurrentRph(newRph);
  };

  const handleSave = () => {
    if (!currentRph) return;
    
    // Persist teacher/school defaults
    localStorage.setItem('rph_teacher_name', currentRph.teacherName);
    localStorage.setItem('rph_school_name', currentRph.schoolName);

    setIsSaving(true);
    setTimeout(() => {
      const exists = rphs.find(r => r.id === currentRph.id);
      let updated;
      if (exists) {
        updated = rphs.map(r => r.id === currentRph.id ? currentRph : r);
      } else {
        updated = [currentRph, ...rphs];
      }
      setRphs(updated);
      saveToLocal(updated);
      setIsSaving(false);
      setCurrentRph(null);
    }, 600);
  };

  const handleAiGenerate = async (type: 'objectives' | 'successCriteria' | 'activities' | 'reflection') => {
    if (!currentRph) return;
    setIsAiLoading(type);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      let prompt = "";
      const spInfo = currentRph.sp.map(code => {
        const skCode = code.split('.').slice(0, 2).join('.');
        const sp = dskp[currentRph.year]?.[skCode]?.pembelajaran.find(p => p.code === code);
        return `${code}: ${sp?.description || ''}`;
      }).join(', ');

      if (type === 'objectives') {
        prompt = `Sebagai pakar pendidikan Bahasa Kadazandusun (BKD), bina Objektif Pembelajaran yang lengkap dan pedagogikal berdasarkan Standard Pembelajaran berikut: ${spInfo}. Gunakan format: "Id kolimpupuson diti balajaran, kitoonuan nopo nga kawasa:". Berikan dalam Bahasa Kadazandusun yang betul. JANGAN gunakan simbol Markdown seperti ** atau ##.`;
      } else if (type === 'successCriteria') {
        prompt = `Sebagai pakar pendidikan Bahasa Kadazandusun (BKD), bina 2-3 Kriteria Kejayaan (Success Criteria) yang boleh diukur berdasarkan Objektif Pembelajaran berikut: ${currentRph.objectives}. Berikan dalam Bahasa Kadazandusun yang betul. Gunakan format senarai bernombor atau bullet. JANGAN gunakan simbol Markdown seperti ** atau ##.`;
      } else if (type === 'activities') {
        prompt = `Bina 3-5 langkah Aktiviti Pembelajaran (Set Induksi, Aktiviti Utama, Penutup) yang menarik untuk murid Tahun ${currentRph.year} berdasarkan Objektif berikut: ${currentRph.objectives}. Standard Pembelajaran terlibat: ${spInfo}. Berikan dalam Bahasa Kadazandusun. Gunakan format senarai bernombor. JANGAN gunakan simbol Markdown seperti ** atau ##.`;
      } else if (type === 'reflection') {
        prompt = `Bina satu Refleksi pengajaran yang realistik dalam Bahasa Kadazandusun berdasarkan Aktiviti: ${currentRph.activities}. 
        Sila gunakan format berikut dalam jawapan anda:
        
        [Bilangan] / [Jumlah] tangaanak nakaanu momodimpot objektif pongiaan.
        
        [Bilangan] / [Jumlah] tangaanak nakaanu momodimpot objektif pongiaan miampai tapanai mongingia'.
        
        [Bilangan] / [Jumlah] au nokodimpot objektif pongiaan. Huliton kawagu pongiaan ontok timpu dumontol.
        
        Gantikan [Bilangan] dan [Jumlah] dengan angka yang logik (contoh: 25/30).`;
      }

      const modelName = useThinkingMode ? "gemini-3.1-pro-preview" : "gemini-3.1-flash-lite-preview";
      const config: any = {};
      if (useThinkingMode) {
        config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
      }

      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: config
      });

      const result = response.text || "";
      const cleanedResult = result.replace(/\*\*|##/g, '').trim();
      setCurrentRph({ ...currentRph, [type]: cleanedResult });
    } catch (error) {
      console.error("AI Generation Error:", error);
      alert("Gagal menjana kandungan AI. Sila cuba lagi.");
    } finally {
      setIsAiLoading(null);
    }
  };

  const handleAiReview = async () => {
    if (!currentRph) return;
    setIsReviewing(true);
    setAiReview(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Sebagai pakar pendidikan, semak Rancangan Pengajaran Harian (RPH) Bahasa Kadazandusun ini:
      Tema: ${currentRph.theme}
      Unit: ${currentRph.unit}
      Objektif: ${currentRph.objectives}
      Kriteria Kejayaan: ${currentRph.successCriteria}
      Aktiviti: ${currentRph.activities}
      Pentaksiran: ${currentRph.assessment}
      
      Berikan maklum balas dalam Bahasa Melayu tentang:
      1. Keselarasan antara Objektif, Kriteria Kejayaan dan Aktiviti.
      2. Kesesuaian aktiviti untuk murid Tahun ${currentRph.year}.
      3. Cadangan penambahbaikan untuk menjadikannya lebih menarik dan berkesan.
      
      Gunakan format Markdown yang kemas.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: prompt,
        config: { thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH } }
      });

      setAiReview(response.text || "Tiada maklum balas diterima.");
    } catch (error) {
      console.error("AI Review Error:", error);
      alert("Gagal melakukan semakan AI.");
    } finally {
      setIsReviewing(false);
    }
  };

  const handleAiRefine = async (field: keyof RPHData) => {
    if (!currentRph || typeof currentRph[field] !== 'string') return;
    const originalText = currentRph[field] as string;
    if (!originalText) return;

    setIsAiLoading(`refine-${field}`);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Tingkatkan kualiti teks berikut untuk RPH Bahasa Kadazandusun. Jadikan ia lebih profesional, jelas, dan berpusatkan murid. Kekalkan dalam Bahasa Kadazandusun:
      
      Teks asal: ${originalText}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-preview",
        contents: prompt,
      });

      setCurrentRph({ ...currentRph, [field]: response.text?.trim() || originalText });
    } catch (error) {
      console.error("AI Refine Error:", error);
    } finally {
      setIsAiLoading(null);
    }
  };

  const handleSaveDskp = (newData: Record<number, Record<string, StandardKandungan>>) => {
    setDskp(newData);
    localStorage.setItem('kadazandusun_dskp_custom', JSON.stringify(newData));
    setShowDskpManager(false);
    alert("DSKP berjaya dikemas kini!");
  };

  const handleResetDskp = () => {
    if (window.confirm("Adakah anda pasti mahu set semula DSKP ke asal?")) {
      setDskp(DSKP_DATA);
      localStorage.removeItem('kadazandusun_dskp_custom');
      alert("DSKP telah diset semula.");
    }
  };

  const handleAiProcessDskp = async () => {
    if (!dskpInput.trim()) return;
    setIsProcessingDskp(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Tukarkan teks DSKP berikut kepada format JSON yang sah mengikut struktur ini:
      Record<string, { code: string, description: string, pembelajaran: { code: string, description: string }[] }>
      
      Teks DSKP:
      ${dskpInput}
      
      Hanya berikan JSON sahaja tanpa sebarang teks lain.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-preview",
        contents: prompt,
      });

      const jsonStr = response.text?.replace(/```json|```/g, '').trim();
      if (jsonStr) {
        const parsed = JSON.parse(jsonStr);
        setDskpInput(JSON.stringify(parsed, null, 2));
      }
    } catch (error) {
      console.error("AI DSKP Processing Error:", error);
      alert("Gagal memproses teks DSKP. Sila pastikan format teks adalah betul.");
    } finally {
      setIsProcessingDskp(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        setDskpInput(JSON.stringify(json, null, 2));
      } catch (err) {
        alert("Fail JSON tidak sah.");
      }
    };
    reader.readAsText(file);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const updated = rphs.filter(r => r.id !== id);
    setRphs(updated);
    saveToLocal(updated);
    if (currentRph?.id === id) setCurrentRph(null);
  };

  const handleEdit = (rph: RPHData) => {
    setCurrentRph(rph);
  };

  // --- PDF & Word Generation (same as before) ---
  const generatePDF = (e: React.MouseEvent, data: RPHData) => {
    e.stopPropagation();
    const doc = new jsPDF() as any;
    const margin = 15;
    doc.setFontSize(16);
    doc.text('RANCANGAN PENGAJARAN HARIAN (RPH)', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`BAHASA KADAZANDUSUN TAHUN ${data.year}`, 105, 28, { align: 'center' });
    doc.setLineWidth(0.5);
    doc.line(margin, 32, 195, 32);
    const basicInfo = [
      ['Tarikh', data.date, 'Minggu', data.week],
      ['Kelas', data.class, 'Masa', data.time],
      ['Tema', data.theme, 'Unit', data.unit]
    ];
    doc.autoTable({
      startY: 35,
      body: basicInfo,
      theme: 'plain',
      styles: { fontSize: 10, cellPadding: 2 },
      columnStyles: { 0: { fontStyle: 'bold', width: 30 }, 2: { fontStyle: 'bold', width: 30 } }
    });
    const currentY = (doc as any).lastAutoTable.finalY + 5;
    const skTexts = data.sk.map(code => `${code}: ${dskp[data.year]?.[code]?.description || ''}`).join('\n');
    const spTexts = data.sp.map(code => {
      const skCode = code.split('.').slice(0, 2).join('.');
      const sk = dskp[data.year]?.[skCode];
      const sp = sk?.pembelajaran.find(p => p.code === code);
      return `${code}: ${sp?.description || ''}`;
    }).join('\n');
    doc.autoTable({
      startY: currentY,
      head: [['Standard Kandungan', 'Standard Pembelajaran']],
      body: [[skTexts, spTexts]],
      theme: 'grid',
      headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: 'bold' },
      styles: { fontSize: 9, cellPadding: 3, overflow: 'linebreak' }
    });
    const nextY = (doc as any).lastAutoTable.finalY + 5;
    doc.autoTable({
      startY: nextY,
      body: [
        ['Objektif Pembelajaran', data.objectives],
        ['Kriteria Kejayaan', data.successCriteria],
        ['Aktiviti Pembelajaran', data.activities],
        ['Pentaksiran', data.assessment],
        ['TP Penguasaan', `TP1: ${data.tpMastery.tp1}, TP2: ${data.tpMastery.tp2}, TP3: ${data.tpMastery.tp3}, TP4: ${data.tpMastery.tp4}, TP5: ${data.tpMastery.tp5}, TP6: ${data.tpMastery.tp6}`],
        ['Refleksi', data.reflection]
      ],
      theme: 'grid',
      styles: { fontSize: 9, cellPadding: 3, overflow: 'linebreak' },
      columnStyles: { 0: { fontStyle: 'bold', width: 40, fillColor: [250, 250, 250] } }
    });
    doc.save(`RPH_Kadazandusun_${data.date}_M${data.week}.pdf`);
  };

  const generateWord = async (e: React.MouseEvent, data: RPHData) => {
    e.stopPropagation();
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({ children: [new TextRun({ text: "RANCANGAN PENGAJARAN HARIAN (RPH)", bold: true, size: 32 })], alignment: AlignmentType.CENTER }),
          new Paragraph({ children: [new TextRun({ text: `BAHASA KADAZANDUSUN TAHUN ${data.year}`, bold: true, size: 24 })], alignment: AlignmentType.CENTER, spacing: { after: 400 } }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({ children: [new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Tarikh:", bold: true }), new TextRun(` ${data.date}`)] })] }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Minggu:", bold: true }), new TextRun(` ${data.week}`)] })] })] }),
              new TableRow({ children: [new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Kelas:", bold: true }), new TextRun(` ${data.class}`)] })] }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Masa:", bold: true }), new TextRun(` ${data.time}`)] })] })] }),
              new TableRow({ children: [new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Tema:", bold: true }), new TextRun(` ${data.theme}`)] })] }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Unit:", bold: true }), new TextRun(` ${data.unit}`)] })] })] }),
            ],
          }),
          new Paragraph({ text: "", spacing: { before: 200 } }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({ children: [new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Standard Kandungan", bold: true })] })], shading: { fill: "F2F2F2" } }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Standard Pembelajaran", bold: true })] })], shading: { fill: "F2F2F2" } })] }),
              new TableRow({
                children: [
                  new TableCell({ children: data.sk.map(code => new Paragraph({ text: `${code}: ${dskp[data.year]?.[code]?.description || ''}`, spacing: { after: 100 } })) }),
                  new TableCell({ children: data.sp.map(code => {
                    const skCode = code.split('.').slice(0, 2).join('.');
                    const sk = dskp[data.year]?.[skCode];
                    const sp = sk?.pembelajaran.find(p => p.code === code);
                    return new Paragraph({ text: `${code}: ${sp?.description || ''}`, spacing: { after: 100 } });
                  }) }),
                ],
              }),
            ],
          }),
          new Paragraph({ text: "", spacing: { before: 200 } }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              ['Objektif Pembelajaran', data.objectives],
              ['Kriteria Kejayaan', data.successCriteria],
              ['Aktiviti Pembelajaran', data.activities],
              ['Pentaksiran', data.assessment],
              ['TP Penguasaan', `TP1: ${data.tpMastery.tp1}, TP2: ${data.tpMastery.tp2}, TP3: ${data.tpMastery.tp3}, TP4: ${data.tpMastery.tp4}, TP5: ${data.tpMastery.tp5}, TP6: ${data.tpMastery.tp6}`],
              ['Refleksi', data.reflection]
            ].map(([label, content]) => new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: label, bold: true })] })], width: { size: 30, type: WidthType.PERCENTAGE }, shading: { fill: "F9F9F9" } }),
                new TableCell({ children: [new Paragraph({ text: content })], width: { size: 70, type: WidthType.PERCENTAGE } }),
              ],
            })),
          }),
        ],
      }],
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, `RPH_Kadazandusun_${data.date}_M${data.week}.docx`);
  };

  return (
    <div className="min-h-screen bg-mesh text-slate-900 font-sans flex flex-col">
      {/* Header */}
      <header className="glass px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-200/50 overflow-hidden">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" 
              alt="Logo" 
              className="w-8 h-8 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 leading-none">
              <span className="font-digital text-indigo-600">KauByte</span> <span className="font-display bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">RPH Assistant</span>
            </h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Assistant RPH Bahasa Kadazan Dusun Kauluan</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 bg-slate-100/50 px-4 py-2 rounded-2xl border border-slate-200/50">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Thinking Mode</span>
              <span className="text-[9px] text-slate-400 font-bold">{useThinkingMode ? 'Pro Intelligence' : 'Fast Mode'}</span>
            </div>
            <button 
              onClick={() => setUseThinkingMode(!useThinkingMode)}
              className={`w-12 h-6 rounded-full p-1 transition-all duration-300 relative ${useThinkingMode ? 'bg-indigo-600' : 'bg-slate-300'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${useThinkingMode ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>
          <button 
            onClick={() => {
              setDskpInput(JSON.stringify(dskp, null, 2));
              setShowDskpManager(true);
            }}
            className="p-3 rounded-2xl bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all shadow-sm"
            title="Urus DSKP"
          >
            <Database size={20} />
          </button>
          <button 
            onClick={handleCreateNew}
            className="bg-indigo-600 text-white px-7 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95 group"
          >
            <Plus size={18} className="group-hover:rotate-90 transition-transform" /> Bina RPH Baru
          </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar: List of RPHs */}
        <aside className="w-96 bg-slate-50/50 border-r border-slate-200 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-200 bg-white/40 backdrop-blur-sm">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Koleksi RPH Anda</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {rphs.length === 0 ? (
              <div className="py-24 text-center px-8">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-5 shadow-premium">
                  <FileText className="text-slate-200" size={36} />
                </div>
                <p className="text-sm text-slate-400 font-medium leading-relaxed">Mula merancang pengajaran anda hari ini dengan menekan butang Bina RPH Baru.</p>
              </div>
            ) : (
              rphs.map(rph => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={rph.id}
                  onClick={() => handleEdit(rph)}
                  className={`p-6 rounded-3xl border transition-all cursor-pointer group relative ${currentRph?.id === rph.id ? 'bg-white border-indigo-600 ring-8 ring-indigo-50 shadow-2xl z-10' : 'bg-white border-slate-100 hover:border-indigo-200 shadow-premium hover:shadow-xl hover:-translate-y-1'}`}
                >
                  <button 
                    onClick={(e) => handleDelete(e, rph.id)} 
                    className={`absolute top-4 right-4 p-2.5 rounded-full transition-all ${currentRph?.id === rph.id ? 'text-slate-300 hover:text-red-500 hover:bg-red-50' : 'text-slate-300 hover:bg-red-50 hover:text-red-500 opacity-0 group-hover:opacity-100'}`}
                  >
                    <Trash2 size={14} />
                  </button>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${currentRph?.id === rph.id ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                        Minggu {rph.week}
                      </span>
                      <div className="h-1 w-1 rounded-full bg-slate-300"></div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{rph.date}</span>
                    </div>
                    <div className="font-bold text-slate-800 text-base leading-tight line-clamp-1 font-display">{rph.unit}</div>
                    <div className="text-xs text-slate-500 line-clamp-1 font-medium">{rph.theme}</div>
                  </div>
                  <div className="mt-5 pt-5 border-t border-slate-50 flex gap-3">
                    <button 
                      onClick={(e) => generatePDF(e, rph)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-slate-50 text-slate-600 text-[11px] font-black uppercase tracking-wider hover:bg-indigo-50 hover:text-indigo-600 transition-all active:scale-95"
                    >
                      <Download size={14} /> PDF
                    </button>
                    <button 
                      onClick={(e) => generateWord(e, rph)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-slate-50 text-slate-600 text-[11px] font-black uppercase tracking-wider hover:bg-blue-50 hover:text-blue-600 transition-all active:scale-95"
                    >
                      <FileText size={14} /> Word
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </aside>

        {/* Main Content: Editor */}
        <section className="flex-1 bg-white/20 overflow-y-auto">
          <AnimatePresence mode="wait">
            {!currentRph ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12"
              >
                <div className="w-32 h-32 bg-white rounded-[40px] flex items-center justify-center mb-6 shadow-premium border border-slate-100 overflow-hidden p-4">
                  <img 
                    src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" 
                    alt="Robot" 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-3xl font-bold text-slate-800 tracking-tight leading-none">
                  <span className="font-digital text-indigo-600">KauByte</span> <span className="font-display">RPH Assistant</span>
                </h3>
                <p className="text-slate-500 max-w-sm mx-auto mt-2 text-lg leading-relaxed font-medium">
                  Assistant RPH Bahasa Kadazan Dusun Kauluan
                </p>
              </motion.div>
            ) : (
              <motion.div 
                key="editor"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-5xl mx-auto px-10 py-16 space-y-16 pb-48"
              >
                {/* Section 1: Basic Info */}
                <div className="bg-white rounded-[32px] p-10 shadow-premium border border-slate-100 space-y-10">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold shadow-xl shadow-indigo-100/50 text-xl">1</div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 font-display tracking-tight">Maklumat Asas</h3>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em] mt-0.5">Latar Belakang Pengajaran</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2"><User size={14} className="text-indigo-500"/> Nama Guru</label>
                      <input type="text" className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all bg-slate-50/50" value={currentRph.teacherName} onChange={e => setCurrentRph({...currentRph, teacherName: e.target.value})} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2"><School size={14} className="text-indigo-500"/> Nama Sekolah</label>
                      <input type="text" className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all bg-slate-50/50" value={currentRph.schoolName} onChange={e => setCurrentRph({...currentRph, schoolName: e.target.value})} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
                    <div className="space-y-3">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2"><Layout size={14} className="text-indigo-500"/> Tahun</label>
                      <select className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none bg-slate-50/50 appearance-none" value={currentRph.year} onChange={e => {
                        const newYear = parseInt(e.target.value);
                        setCurrentRph({...currentRph, year: newYear, sk: [], sp: []});
                      }}>
                        <option value={1}>Tahun 1</option>
                        <option value={2}>Tahun 2</option>
                        <option value={3}>Tahun 3</option>
                        <option value={4}>Tahun 4</option>
                        <option value={5}>Tahun 5</option>
                        <option value={6}>Tahun 6</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2"><Calendar size={14} className="text-indigo-500"/> Tarikh</label>
                      <input type="date" className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none bg-slate-50/50" value={currentRph.date} onChange={e => setCurrentRph({...currentRph, date: e.target.value})} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2"><Layout size={14} className="text-indigo-500"/> Minggu</label>
                      <select className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none bg-slate-50/50 appearance-none" value={currentRph.week} onChange={e => {
                        const weekNum = parseInt(e.target.value);
                        const rpt = RPT_DATA[currentRph.year]?.find(r => r.week === weekNum);
                        if (rpt) setCurrentRph({...currentRph, week: e.target.value, theme: rpt.theme, unit: rpt.unit, sk: rpt.sk, sp: rpt.sp});
                        else setCurrentRph({...currentRph, week: e.target.value});
                      }}>
                        {[...Array(42)].map((_, i) => <option key={i+1} value={i+1}>Minggu {i+1}</option>)}
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2"><School size={14} className="text-indigo-500"/> Kelas</label>
                      <input type="text" placeholder="6 Marikh" className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none bg-slate-50/50" value={currentRph.class} onChange={e => setCurrentRph({...currentRph, class: e.target.value})} />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2"><Printer size={14} className="text-indigo-500"/> Masa</label>
                      <input type="text" placeholder="08:00 - 09:00" className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none bg-slate-50/50" value={currentRph.time} onChange={e => setCurrentRph({...currentRph, time: e.target.value})} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Tema</label>
                      <select className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none bg-slate-50/50" value={currentRph.theme} onChange={e => setCurrentRph({...currentRph, theme: e.target.value})}>
                        {THEMES[currentRph.year]?.map(t => <option key={t.name} value={t.name}>{t.name}</option>)}
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Unit</label>
                      <select className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none bg-slate-50/50" value={currentRph.unit} onChange={e => setCurrentRph({...currentRph, unit: e.target.value})}>
                        {THEMES[currentRph.year]?.find(t => t.name === currentRph.theme)?.units.map(u => <option key={u} value={u}>{u}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 2: Standards */}
                <div className="bg-white rounded-[32px] p-10 shadow-premium border border-slate-100 space-y-10">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold shadow-xl shadow-indigo-100/50 text-xl">2</div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 font-display tracking-tight">Standard Kurikulum</h3>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em] mt-0.5">SK & SP DSKP BKD Tahun {currentRph.year}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-5">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Standard Kandungan (SK)</label>
                      <div className="h-80 overflow-y-auto border border-slate-100 rounded-3xl p-4 space-y-3 bg-slate-50/50">
                        {(Object.values(dskp[currentRph.year] || {}) as StandardKandungan[]).map(sk => (
                          <label key={sk.code} className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer text-xs ${currentRph.sk.includes(sk.code) ? 'bg-white border-indigo-600 shadow-xl ring-4 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200'}`}>
                            <div className="flex items-center h-5">
                              <input type="checkbox" className="w-5 h-5 rounded-lg border-slate-300 text-indigo-600 focus:ring-indigo-500" checked={currentRph.sk.includes(sk.code)} onChange={() => {
                                const newSk = currentRph.sk.includes(sk.code) ? currentRph.sk.filter(c => c !== sk.code) : [...currentRph.sk, sk.code];
                                setCurrentRph({...currentRph, sk: newSk});
                              }} />
                            </div>
                            <div className="flex-1">
                              <div className="font-black text-slate-900 mb-1 tracking-tight">{sk.code}</div>
                              <div className="text-slate-500 leading-relaxed font-medium">{sk.description}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-5">
                      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Standard Pembelajaran (SP)</label>
                      <div className="h-80 overflow-y-auto border border-slate-100 rounded-3xl p-4 space-y-4 bg-slate-50/50">
                        {currentRph.sk.length === 0 ? (
                          <div className="h-full flex flex-col items-center justify-center text-center p-8">
                            <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mb-4 shadow-sm">
                              <ChevronRight className="text-slate-200" size={24} />
                            </div>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Sila pilih SK terlebih dahulu.</p>
                          </div>
                        ) : (
                          currentRph.sk.map(skCode => (
                            <div key={skCode} className="space-y-3">
                              <div className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] px-3 flex items-center gap-3">
                                <div className="h-px flex-1 bg-indigo-100"></div>
                                SK {skCode}
                                <div className="h-px flex-1 bg-indigo-100"></div>
                              </div>
                              {(dskp[currentRph.year]?.[skCode]?.pembelajaran as StandardPembelajaran[] || []).map(sp => (
                                <label key={sp.code} className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer text-xs ${currentRph.sp.includes(sp.code) ? 'bg-white border-indigo-600 shadow-xl ring-4 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200'}`}>
                                  <div className="flex items-center h-5">
                                    <input type="checkbox" className="w-5 h-5 rounded-lg border-slate-300 text-indigo-600 focus:ring-indigo-500" checked={currentRph.sp.includes(sp.code)} onChange={() => {
                                      const newSp = currentRph.sp.includes(sp.code) ? currentRph.sp.filter(c => c !== sp.code) : [...currentRph.sp, sp.code];
                                      setCurrentRph({...currentRph, sp: newSp});
                                    }} />
                                  </div>
                                  <div className="flex-1">
                                    <div className="font-black text-slate-900 mb-1 tracking-tight">{sp.code}</div>
                                    <div className="text-slate-500 leading-relaxed font-medium">{sp.description}</div>
                                  </div>
                                </label>
                              ))}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 3: Content */}
                <div className="bg-white rounded-[32px] p-10 shadow-premium border border-slate-100 space-y-12">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold shadow-xl shadow-indigo-100/50 text-xl">3</div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 font-display tracking-tight">Objektif & Aktiviti</h3>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em] mt-0.5">Perincian Sesi Pengajaran</p>
                    </div>
                  </div>

                  <div className="space-y-12">
                    {/* Objectives */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Objektif Pembelajaran</label>
                        <div className="flex gap-4">
                          <button 
                            onClick={() => handleAiRefine('objectives')}
                            disabled={isAiLoading === 'refine-objectives' || !currentRph.objectives}
                            className="flex items-center gap-2 text-[10px] text-indigo-400 hover:text-indigo-600 font-black uppercase tracking-widest transition-all disabled:opacity-30"
                            title="Tingkatkan kualiti teks"
                          >
                            {isAiLoading === 'refine-objectives' ? <Loader2 size={12} className="animate-spin" /> : <Wand2 size={12} />}
                            Refine
                          </button>
                          <button 
                            onClick={() => handleAiGenerate('objectives')}
                            disabled={isAiLoading === 'objectives'}
                            className="flex items-center gap-2 text-[10px] bg-indigo-600 text-white px-4 py-1.5 rounded-full font-black uppercase tracking-widest hover:bg-indigo-700 transition-all disabled:opacity-50 active:scale-95 shadow-lg shadow-indigo-100"
                          >
                            {isAiLoading === 'objectives' ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                            AI Bina
                          </button>
                          <button 
                            onClick={() => {
                              const spDescriptions = currentRph.sp.map(code => {
                                const skCode = code.split('.').slice(0, 2).join('.');
                                const sp = dskp[skCode]?.pembelajaran.find(p => p.code === code);
                                return sp?.description || '';
                              }).filter(d => d !== '');
                              if (spDescriptions.length > 0) {
                                const autoObj = `Id kolimpupuson diti balajaran, kitoonuan nopo nga kawasa:\n${spDescriptions.map(d => `- ${d}`).join('\n')}`;
                                setCurrentRph({...currentRph, objectives: autoObj});
                              }
                            }}
                            className="text-[10px] text-slate-400 font-black uppercase tracking-widest hover:text-indigo-600 transition-colors"
                          >
                            Auto-Bina
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {OBJECTIVE_OPTIONS.slice(0, 4).map(opt => (
                          <button 
                            key={opt} 
                            onClick={() => setCurrentRph({...currentRph, objectives: currentRph.objectives ? `${currentRph.objectives}\n${opt}` : opt})}
                            className="text-[10px] bg-slate-50 hover:bg-white hover:border-indigo-200 border border-slate-100 px-4 py-2 rounded-xl transition-all text-slate-500 hover:text-indigo-600 font-bold"
                          >
                            + {opt.length > 25 ? opt.substring(0, 25) + '...' : opt}
                          </button>
                        ))}
                      </div>
                      <textarea className="w-full p-6 rounded-[24px] border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none h-44 resize-none leading-relaxed bg-slate-50/30" placeholder="Nyatakan objektif pengajaran anda..." value={currentRph.objectives} onChange={e => setCurrentRph({...currentRph, objectives: e.target.value})} />
                    </div>

                    {/* Success Criteria */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Kriteria Kejayaan</label>
                        <div className="flex gap-4">
                          <button 
                            onClick={() => handleAiRefine('successCriteria')}
                            disabled={isAiLoading === 'refine-successCriteria' || !currentRph.successCriteria}
                            className="flex items-center gap-2 text-[10px] text-indigo-400 hover:text-indigo-600 font-black uppercase tracking-widest transition-all disabled:opacity-30"
                            title="Tingkatkan kualiti teks"
                          >
                            {isAiLoading === 'refine-successCriteria' ? <Loader2 size={12} className="animate-spin" /> : <Wand2 size={12} />}
                            Refine
                          </button>
                          <button 
                            onClick={() => handleAiGenerate('successCriteria')}
                            disabled={isAiLoading === 'successCriteria'}
                            className="flex items-center gap-2 text-[10px] bg-indigo-600 text-white px-4 py-1.5 rounded-full font-black uppercase tracking-widest hover:bg-indigo-700 transition-all disabled:opacity-50 active:scale-95 shadow-lg shadow-indigo-100"
                          >
                            {isAiLoading === 'successCriteria' ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                            AI Bina
                          </button>
                        </div>
                      </div>
                      <textarea className="w-full p-6 rounded-[24px] border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none h-32 resize-none leading-relaxed bg-slate-50/30" placeholder="Nyatakan kriteria kejayaan..." value={currentRph.successCriteria} onChange={e => setCurrentRph({...currentRph, successCriteria: e.target.value})} />
                    </div>

                    {/* Activities */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Aktiviti Pembelajaran</label>
                        <div className="flex gap-4">
                          <button 
                            onClick={() => handleAiRefine('activities')}
                            disabled={isAiLoading === 'refine-activities' || !currentRph.activities}
                            className="flex items-center gap-2 text-[10px] text-indigo-400 hover:text-indigo-600 font-black uppercase tracking-widest transition-all disabled:opacity-30"
                            title="Tingkatkan kualiti teks"
                          >
                            {isAiLoading === 'refine-activities' ? <Loader2 size={12} className="animate-spin" /> : <Wand2 size={12} />}
                            Refine
                          </button>
                          <button 
                            onClick={() => handleAiGenerate('activities')}
                            disabled={isAiLoading === 'activities'}
                            className="flex items-center gap-2 text-[10px] bg-indigo-600 text-white px-4 py-1.5 rounded-full font-black uppercase tracking-widest hover:bg-indigo-700 transition-all disabled:opacity-50 active:scale-95 shadow-lg shadow-indigo-100"
                          >
                            {isAiLoading === 'activities' ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                            AI Rancang
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {ACTIVITY_OPTIONS.map(opt => (
                          <button 
                            key={opt} 
                            onClick={() => setCurrentRph({...currentRph, activities: currentRph.activities ? `${currentRph.activities}\n${opt}` : opt})}
                            className="text-[10px] bg-slate-50 hover:bg-white hover:border-indigo-200 border border-slate-100 px-4 py-2 rounded-xl transition-all text-slate-500 hover:text-indigo-600 font-bold"
                          >
                            + {opt.split(':')[0]}
                          </button>
                        ))}
                      </div>
                      <textarea className="w-full p-6 rounded-[24px] border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none h-56 resize-none leading-relaxed bg-slate-50/30" placeholder="Senaraikan langkah-langkah aktiviti..." value={currentRph.activities} onChange={e => setCurrentRph({...currentRph, activities: e.target.value})} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      {/* Assessment */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Pentaksiran (TP)</label>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {ASSESSMENT_OPTIONS.map(opt => (
                            <button 
                              key={opt} 
                              onClick={() => setCurrentRph({...currentRph, assessment: currentRph.assessment ? `${currentRph.assessment}, ${opt}` : opt})}
                              className="text-[10px] bg-slate-50 hover:bg-white hover:border-indigo-200 border border-slate-100 px-4 py-2 rounded-xl transition-all text-slate-500 hover:text-indigo-600 font-bold"
                            >
                              + {opt}
                            </button>
                          ))}
                        </div>
                        <textarea className="w-full p-6 rounded-[24px] border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none h-36 resize-none leading-relaxed bg-slate-50/30" placeholder="Kaedah pentaksiran..." value={currentRph.assessment} onChange={e => setCurrentRph({...currentRph, assessment: e.target.value})} />
                      </div>

                      {/* TP Mastery */}
                      <div className="space-y-4 col-span-1 md:col-span-2 bg-slate-50/50 p-8 rounded-[24px] border border-slate-100">
                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">TP Penguasaan Murid</label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mt-2">
                          {[1, 2, 3, 4, 5, 6].map(level => (
                            <div key={level} className="space-y-2">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center block">TP {level}</label>
                              <input 
                                type="number" 
                                min="0"
                                className="w-full px-3 py-3 rounded-xl border border-slate-200 text-center text-sm font-bold focus:ring-4 focus:ring-indigo-50 outline-none bg-white"
                                value={currentRph.tpMastery[`tp${level}` as keyof TPMastery]}
                                onChange={e => setCurrentRph({
                                  ...currentRph, 
                                  tpMastery: {
                                    ...currentRph.tpMastery,
                                    [`tp${level}`]: parseInt(e.target.value) || 0
                                  }
                                })}
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Reflection */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Refleksi</label>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => setCurrentRph({
                                ...currentRph, 
                                reflection: '_ /_ tangaanak nakaanu momodimpot objektif pongiaan.\n\n_ / __ tangaanak nakaanu momodimpot objektif pongiaan miampai tapanai mongingia\'.\n\n_ / _ au nokodimpot objektif pongiaan. Huliton kawagu pongiaan ontok timpu dumontol.'
                              })}
                              className="text-[9px] bg-slate-100 text-slate-500 px-3 py-1.5 rounded-full font-black uppercase tracking-widest hover:bg-slate-200 transition-all active:scale-95"
                              title="Guna Templat Asal"
                            >
                              Templat
                            </button>
                            <button 
                              onClick={() => handleAiGenerate('reflection')}
                              disabled={isAiLoading === 'reflection'}
                              className="flex items-center gap-2 text-[10px] bg-indigo-600 text-white px-4 py-1.5 rounded-full font-black uppercase tracking-widest hover:bg-indigo-700 transition-all disabled:opacity-50 active:scale-95 shadow-lg shadow-indigo-100"
                            >
                              {isAiLoading === 'reflection' ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                              AI Cadang
                            </button>
                          </div>
                        </div>
                        <textarea className="w-full p-6 rounded-[24px] border border-slate-200 text-sm font-medium focus:ring-4 focus:ring-indigo-50 outline-none h-36 resize-none leading-relaxed bg-slate-50/30" placeholder="Refleksi selepas pengajaran..." value={currentRph.reflection} onChange={e => setCurrentRph({...currentRph, reflection: e.target.value})} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Review Panel */}
                <AnimatePresence>
                  {aiReview && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-indigo-50/50 border border-indigo-100 rounded-[32px] p-8 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <SearchCheck className="text-indigo-600" size={24} />
                          <h4 className="text-lg font-bold text-slate-800 font-display">Semakan Pakar AI</h4>
                        </div>
                        <button onClick={() => setAiReview(null)} className="text-slate-400 hover:text-slate-600 text-xs font-bold uppercase tracking-widest">Tutup</button>
                      </div>
                      <div className="prose prose-indigo prose-sm max-w-none text-slate-600 leading-relaxed">
                        {aiReview.split('\n').map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Footer Actions */}
                <div className="fixed bottom-0 left-0 right-0 glass border-t border-slate-200 p-8 z-40">
                  <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <button 
                      onClick={handleAiReview}
                      disabled={isReviewing}
                      className="flex items-center gap-2 px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-indigo-600 hover:bg-indigo-50 transition-all active:scale-95 disabled:opacity-50"
                    >
                      {isReviewing ? <Loader2 size={18} className="animate-spin" /> : <SearchCheck size={18} />}
                      Semak RPH dengan AI
                    </button>
                    <div className="flex items-center gap-6">
                      <button onClick={() => setCurrentRph(null)} className="px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors text-xs">Batal</button>
                      <button onClick={handleSave} disabled={isSaving} className="bg-indigo-600 text-white px-16 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 disabled:opacity-50 active:scale-95">
                        {isSaving ? (
                          <><Loader2 size={20} className="animate-spin" /> Menyimpan...</>
                        ) : (
                          <><Save size={20} /> Simpan RPH</>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* DSKP Manager Modal */}
      <AnimatePresence>
        {showDskpManager && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDskpManager(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-full"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                    <Database size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 font-display">Pengurus DSKP</h3>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Kemas kini kandungan kurikulum</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowDskpManager(false)}
                  className="p-3 rounded-full hover:bg-slate-100 text-slate-400 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Input DSKP (Format JSON)</label>
                        <div className="flex gap-3">
                          <label className="cursor-pointer flex items-center gap-2 text-[10px] font-black uppercase text-indigo-600 hover:underline">
                            <Upload size={12} /> Muat Naik Fail
                            <input type="file" accept=".json" className="hidden" onChange={handleFileUpload} />
                          </label>
                          <button 
                            onClick={handleAiProcessDskp}
                            disabled={isProcessingDskp || !dskpInput}
                            className="flex items-center gap-2 text-[10px] font-black uppercase text-indigo-600 hover:underline disabled:opacity-30"
                          >
                            {isProcessingDskp ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                            AI Format Teks
                          </button>
                        </div>
                      </div>
                      <textarea 
                        className="w-full h-[400px] p-6 rounded-3xl border border-slate-200 font-mono text-xs focus:ring-4 focus:ring-indigo-50 outline-none bg-slate-50/50 resize-none"
                        placeholder='{ "1.1": { "code": "1.1", "description": "...", "pembelajaran": [...] } }'
                        value={dskpInput}
                        onChange={e => setDskpInput(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-indigo-50 rounded-3xl p-6 border border-indigo-100 space-y-4">
                      <div className="flex items-center gap-3 text-indigo-600">
                        <AlertCircle size={20} />
                        <h4 className="font-bold text-sm">Panduan Penggunaan</h4>
                      </div>
                      <ul className="text-xs text-slate-600 space-y-3 leading-relaxed list-disc pl-4">
                        <li>Anda boleh memasukkan data DSKP baru dalam format JSON.</li>
                        <li>Gunakan butang <strong>AI Format Teks</strong> jika anda mempunyai teks mentah DSKP untuk ditukarkan kepada JSON.</li>
                        <li>Pastikan struktur JSON mematuhi format yang ditetapkan untuk mengelakkan ralat.</li>
                        <li>Klik <strong>Simpan Perubahan</strong> untuk mula menggunakan DSKP baru dalam RPH anda.</li>
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Tindakan Pantas</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <button 
                          onClick={handleResetDskp}
                          className="flex items-center justify-center gap-2 p-4 rounded-2xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all font-bold text-xs"
                        >
                          <RefreshCcw size={16} /> Set Semula Asal
                        </button>
                        <button 
                          onClick={() => {
                            const blob = new Blob([JSON.stringify(dskp, null, 2)], { type: 'application/json' });
                            saveAs(blob, 'DSKP_BKD_Custom.json');
                          }}
                          className="flex items-center justify-center gap-2 p-4 rounded-2xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all font-bold text-xs"
                        >
                          <Download size={16} /> Eksport JSON
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-4">
                <button 
                  onClick={() => setShowDskpManager(false)}
                  className="px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors text-xs"
                >
                  Batal
                </button>
                <button 
                  onClick={() => {
                    try {
                      const parsed = JSON.parse(dskpInput);
                      handleSaveDskp(parsed);
                    } catch (e) {
                      alert("Format JSON tidak sah. Sila semak semula.");
                    }
                  }}
                  className="bg-indigo-600 text-white px-12 py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                >
                  Simpan Perubahan
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

