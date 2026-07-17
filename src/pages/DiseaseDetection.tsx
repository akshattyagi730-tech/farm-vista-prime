import { useI18n } from "@/lib/i18n";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Camera, Image, Loader2, AlertTriangle, Shield, Leaf } from "lucide-react";
import { api } from "@/lib/api";
import { Badge } from "@/components/ui/badge";

export default function DiseaseDetection() {
  const { t } = useI18n();
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (file: File) => {
    setImage(URL.createObjectURL(file));
    setLoading(true);
    setResult(null);
    try {
      const res = await api.detectDisease(file);
      setResult(res);
    } catch (error) {
      console.error(error);
      alert("Failed to connect to the backend or API key missing. Check your backend terminal for errors and ensure GEMINI_API_KEY is placed in .env");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground">{t('diseaseDetection')}</h1>

      <input type="file" ref={fileRef} accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && handleUpload(e.target.files[0])} />

      {!image && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="agrimitrr-card border-2 border-dashed border-primary/30 p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            <p className="text-muted-foreground">{t('uploadPhoto')}</p>
            <div className="flex gap-3">
              <button onClick={() => fileRef.current?.click()} className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity">
                <Upload className="w-4 h-4" /> {t('uploadPhoto')}
              </button>
              <button onClick={() => fileRef.current?.click()} className="px-4 py-2 rounded-lg bg-muted text-foreground font-medium text-sm flex items-center gap-2 hover:bg-muted/80 transition-colors">
                <Camera className="w-4 h-4" /> {t('useCamera')}
              </button>
              <button onClick={() => fileRef.current?.click()} className="px-4 py-2 rounded-lg bg-muted text-foreground font-medium text-sm flex items-center gap-2 hover:bg-muted/80 transition-colors">
                <Image className="w-4 h-4" /> {t('selectGallery')}
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {image && (
        <div className="agrimitrr-card">
          <img src={image} alt="Uploaded crop" className="w-full h-64 object-cover rounded-lg" />
          <button onClick={() => { setImage(null); setResult(null); }} className="mt-3 text-sm text-primary underline">Upload different image</button>
        </div>
      )}

      <AnimatePresence>
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="agrimitrr-card flex items-center justify-center gap-3 py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <p className="text-foreground font-medium">{t('analyzing')}</p>
          </motion.div>
        )}

        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="agrimitrr-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{t('cropName')}</p>
                  <p className="text-xl font-bold text-foreground">{result.cropName}</p>
                </div>
                <Badge variant={result.severity === 'High' ? 'destructive' : 'secondary'} className="text-sm">
                  {result.severity}
                </Badge>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{t('diseaseName')}</p>
              <p className="text-lg font-semibold text-foreground">{result.diseaseName}</p>
            </div>

            <div className="agrimitrr-card">
              <h3 className="font-semibold text-foreground flex items-center gap-2 mb-3"><AlertTriangle className="w-4 h-4 text-accent" /> {t('symptoms')}</h3>
              <ul className="space-y-1">
                {result.symptoms.map((s: string) => <li key={s} className="text-sm text-muted-foreground flex items-center gap-2">• {s}</li>)}
              </ul>
            </div>

            <div className="agrimitrr-card">
              <h3 className="font-semibold text-foreground flex items-center gap-2 mb-2"><Shield className="w-4 h-4 text-primary" /> {t('treatment')}</h3>
              <p className="text-sm text-muted-foreground">{result.treatment}</p>
            </div>

            <div className="agrimitrr-card">
              <h3 className="font-semibold text-foreground flex items-center gap-2 mb-2"><Leaf className="w-4 h-4 text-primary" /> {t('organicSolution')}</h3>
              <p className="text-sm text-muted-foreground">{result.organicSolution}</p>
            </div>

            <div className="agrimitrr-card">
              <h3 className="font-semibold text-foreground mb-2">{t('preventionTips')}</h3>
              <ul className="space-y-1">
                {result.preventionTips.map((tip: string) => <li key={tip} className="text-sm text-muted-foreground">✅ {tip}</li>)}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
