'use client';
import { collection, addDoc, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/lib/auth-context';
import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import { Upload, FileText, CheckCircle, AlertCircle, X, Zap } from 'lucide-react';
import VitalScoreRing from '@/components/VitalScoreRing';
import HealthBar from '@/components/HealthBar';
import RetroLoader from '@/components/RetroLoader';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const { user } = useAuth();
  async function fileToBase64(
  file: File
): Promise<string> {

  return new Promise(
    (resolve, reject) => {

      const reader =
        new FileReader();

      reader.onload = () => {

        const result =
          reader.result as string;

        resolve(
          result.split(',')[1]
        );
      };

      reader.onerror = reject;

      reader.readAsDataURL(file);
    }
  );
}
  const [mode, setMode] = useState<'upload' | 'text'>('upload');

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) {
      setFile(accepted[0]);
      toast.success(`FILE LOADED: ${accepted[0].name}`);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg'] },
    maxFiles: 1,
  });

  const handleAnalyze = async () => {

  try {

    setLoading(true);

    let payload: Record<string, unknown>;

    if (mode === 'text') {

      if (!text.trim()) {
        toast.error(
          'Please enter report text'
        );
        return;
      }

      payload = {
        reportText: text,
      };

    } else {

      if (!file) {
        toast.error(
          'Please upload a report'
        );
        return;
      }

      const fileData =
        await fileToBase64(file);

      payload = {
        fileData,
        mimeType: file.type,
        fileName: file.name,
      };
    }

    const response =
      await fetch(
        '/api/analyze',
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify(
            payload
          ),
        }
      );

    const data =
      await response.json();

    if (!response.ok) {

      throw new Error(
        data.error ||
        'Analysis failed'
      );
    }

    setResult(data);

if (user) {

try {


await addDoc(
  collection(db, 'reports'),
  {
    uid: user.uid,

    uploadedAt:
      new Date().toISOString(),

    fileName:
      file?.name || 'text-input',

    metrics:
      (data as Record<string, unknown>).metrics,

    markers:
      (data as Record<string, unknown>).markers,

    healthProfile:
      (data as Record<string, unknown>).healthProfile,

    risks:
      (data as Record<string, unknown>).risks,

    recommendations:
      (data as Record<string, unknown>).recommendations,

    urgentFlags:
      (data as Record<string, unknown>).urgentFlags,

    vitalScore:
      (data as Record<string, unknown>).vitalScore,
  }
);


} catch (firebaseError) {


console.error(
  'Firestore save failed:',
  firebaseError
);
}
}
toast.success(
'ANALYSIS COMPLETE ✓'
);


  } catch (error) {

    console.error(error);

    toast.error(
      'Analysis failed'
    );

  } finally {

    setLoading(false);
  }
};
  return (
    <div className="page-enter space-y-6">
      {loading && <RetroLoader message="ANALYZING REPORT..." subMessage="Gemini AI is reading your medical data" />}

      {/* Header */}
      <div>
        <div className="font-pixel text-[8px] text-[#6868AA] mb-1">MEDICAL SCAN</div>
        <h1 className="font-pixel text-sm text-[#00FF88] neon-text-green">UPLOAD REPORT</h1>
        <p className="font-mono text-xs text-[#6868AA] mt-1">PDF, JPG, PNG supported · AI-powered analysis</p>
      </div>

      {!result ? (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upload section */}
          <div className="border border-[#2A2A4A] bg-[#1A1A2E] p-6 relative">
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00FF88]" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00FF88]" />

            {/* Mode tabs */}
            <div className="flex gap-1 mb-6">
              {['upload', 'text'].map(m => (
                <button key={m} onClick={() => setMode(m as 'upload' | 'text')}
                  className={`font-pixel text-[8px] px-3 py-2 transition-all uppercase ${mode === m ? 'bg-[#00FF88] text-[#0A0A0F]' : 'border border-[#2A2A4A] text-[#6868AA] hover:text-[#00FF88]'}`}>
                  {m === 'upload' ? '📄 FILE' : '✏️ TEXT'}
                </button>
              ))}
            </div>

            {mode === 'upload' ? (
              <>
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed p-12 text-center cursor-pointer transition-all ${
                    isDragActive ? 'border-[#00FF88] bg-[#00FF88]/5' : 'border-[#2A2A4A] hover:border-[#00FF88]/50'
                  }`}
                >
                  <input {...getInputProps()} />
                  {file ? (
                    <div>
                      <FileText className="w-12 h-12 text-[#00FF88] mx-auto mb-3" />
                      <div className="font-pixel text-[9px] text-[#00FF88] mb-1">{file.name}</div>
                      <div className="font-mono text-xs text-[#6868AA]">{(file.size / 1024).toFixed(1)} KB</div>
                      <button onClick={(e) => { e.stopPropagation(); setFile(null); }}
                        className="mt-3 flex items-center gap-1 mx-auto text-[#FF0044] hover:text-[#FF0044]/80 font-mono text-xs">
                        <X className="w-3 h-3" /> Remove
                      </button>
                    </div>
                  ) : (
                    <div>
                      <Upload className={`w-12 h-12 mx-auto mb-4 ${isDragActive ? 'text-[#00FF88]' : 'text-[#2A2A4A]'}`} />
                      <div className="font-pixel text-[9px] text-[#6868AA] mb-2">
                        {isDragActive ? 'DROP TO SCAN' : 'DRAG & DROP REPORT'}
                      </div>
                      <div className="font-mono text-xs text-[#2A2A4A]">PDF · JPG · PNG</div>
                      <div className="mt-4 font-pixel text-[8px] text-[#00FF88] border border-[#00FF88]/30 px-3 py-2 inline-block">
                        BROWSE FILES
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div>
                <label className="font-pixel text-[8px] text-[#6868AA] mb-2 block">PASTE REPORT TEXT</label>
                <textarea
                  value={text}
                  onChange={e => setText(e.target.value)}
                  placeholder="Paste your medical report text here...&#10;&#10;Example:&#10;Haemoglobin: 11.2 g/dL&#10;Vitamin D: 18 ng/mL&#10;Blood Sugar (Fasting): 92 mg/dL"
                  rows={12}
                  className="retro-input resize-none"
                />
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={loading || (mode === 'upload' ? !file : !text.trim())}
              className="w-full btn-retro-filled font-pixel text-[10px] py-3 mt-4 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Zap className="w-4 h-4" />
              ANALYZE WITH AI
            </button>
          </div>

          {/* Info panel */}
          <div className="space-y-4">
            <div className="border border-[#00FFFF]/30 bg-[#1A1A2E] p-5">
              <div className="font-pixel text-[8px] text-[#00FFFF] mb-3">SUPPORTED REPORTS</div>
              {['Blood Count (CBC)', 'Lipid Profile', 'Thyroid Function (TSH, T3, T4)', 'Liver Function Test', 'Kidney Function', 'Vitamin Panel (D, B12)', 'Blood Sugar (HbA1c, FBS)', 'ECG Report', 'Urine Analysis'].map(r => (
                <div key={r} className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-3 h-3 text-[#00FF88] flex-shrink-0" />
                  <span className="font-mono text-xs text-[#C8C8FF]">{r}</span>
                </div>
              ))}
            </div>

            <div className="border border-[#FF00FF]/30 bg-[#1A1A2E] p-5">
              <div className="font-pixel text-[8px] text-[#FF00FF] mb-3">AI ANALYSIS INCLUDES</div>
              {['Vital Score (0-100)', 'Marker-by-marker explanation', 'Risk flag detection', 'Nutrition recommendations', 'Exercise restrictions', 'Goal compatibility check'].map(r => (
                <div key={r} className="flex items-center gap-2 mb-2">
                  <Zap className="w-3 h-3 text-[#FF00FF] flex-shrink-0" />
                  <span className="font-mono text-xs text-[#C8C8FF]">{r}</span>
                </div>
              ))}
            </div>

            <div className="border border-[#FFFF00]/30 bg-[#1A1A2E] p-4">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#FFFF00] flex-shrink-0 mt-0.5" />
                <p className="font-mono text-xs text-[#6868AA]">
                  VitalPath AI is for informational purposes only. Always consult a licensed doctor for medical decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="font-pixel text-[9px] text-[#00FF88]">✓ ANALYSIS COMPLETE</div>
            <button onClick={() => setResult(null)} className="btn-retro font-pixel text-[8px] py-2 px-3">
              SCAN ANOTHER
            </button>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            <div className="border border-[#00FF88]/30 bg-[#1A1A2E] p-6 flex flex-col items-center">

<VitalScoreRing
score={
(
result.vitalScore as {
overall: number;
}
)?.overall || 0
}
size={130}
/>

  <div className="mt-3 text-center">


<div className="font-pixel text-[8px] text-[#00FF88]">
  {
    (
      result.vitalScore as {
        category: string;
      }
    )?.category
  }
</div>

<div className="font-mono text-[10px] text-[#6868AA] mt-1">
  Metabolic:
  {
    (
      result.vitalScore as {
        metabolic: number;
      }
    )?.metabolic
  }
</div>

<div className="font-mono text-[10px] text-[#6868AA]">
  Cardiovascular:
  {
    (
      result.vitalScore as {
        cardiovascular: number;
      }
    )?.cardiovascular
  }
</div>


  </div>

  <p className="font-mono text-xs text-[#6868AA] text-center mt-4">
    {
      (
        result.healthProfile as {
          summary?: string;
        }
      )?.summary ||
      (result.summary as string)
    }
  </p>

</div>


            <div className="lg:col-span-3 border border-[#2A2A4A] bg-[#1A1A2E] p-6">
              <div className="font-pixel text-[8px] text-[#00FF88] mb-4">HEALTH MARKERS</div>
              <div className="space-y-4">
                {((result.markers as Array<{
  name: string;
  value: string;
  status: string;
  insight: string;
}>) || []).map((m, i) => (

  <HealthBar
  key={i}
  label={m.name}
  value={m.value}
  status={m.status}
  insight={m.insight}
  percentage={75}
  color={'#00FF88'}
/>

))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="border border-[#FF0044]/30 bg-[#1A1A2E] p-5">
              <div className="font-pixel text-[8px] text-[#FF0044] mb-3">RISKS</div>
              {((result.risks as string[]) || []).map((r: string, i: number) => (
                <p key={i} className="font-mono text-xs text-[#C8C8FF] mb-1">▸ {r}</p>
              ))}
            </div>
            <div className="border border-[#00FF88]/30 bg-[#1A1A2E] p-5">
              <div className="font-pixel text-[8px] text-[#00FF88] mb-3">RECOMMENDATIONS</div>
              {((result.recommendations as string[]) || []).map((r: string, i: number) => (
                <p key={i} className="font-mono text-xs text-[#C8C8FF] mb-1">✓ {r}</p>
              ))}
            </div>
            <div className="border border-[#FFFF00]/30 bg-[#1A1A2E] p-5">
              <div className="font-pixel text-[8px] text-[#FFFF00] mb-3">DEFICIENCIES</div>
              <div className="flex flex-wrap gap-2">
                {((result.nutritionDeficiencies as string[]) || []).map((d: string) => (
                  <span key={d} className="font-pixel text-[7px] px-2 py-1 border border-[#FFFF00]/30 text-[#FFFF00]">{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
