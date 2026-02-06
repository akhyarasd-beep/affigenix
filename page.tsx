'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Sparkles, Lock, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { StepProgressBar, Step } from '@/components/ui/StepProgressBar';
import { Tooltip } from '@/components/ui/Tooltip';
import { FileUpload, ImagePreview } from '@/components/ImagePreview';
import { ScriptOutput } from '@/components/ScriptOutput';
import { Toast } from '@/components/ui/Toast';
import { generateScript, regenerateScript, reviseScript, ScriptData, GeneratedScript } from '@/lib/mockScript';
import { isValidImageFile, isValidFileSize } from '@/lib/utils';

type ScriptStyle = 'mirip-referensi' | 'storytelling' | 'skeptical' | 'benefit' | 'pas' | 'fitur';
type ScriptLength = 'standar' | 'panjang';

const STORAGE_KEY = 'affigenix-generator-state';

interface GeneratorState {
  currentStep: number;
  referenceUrl: string;
  productImage: string | null;
  productImageFile: File | null;
  selectedStyle: ScriptStyle;
  selectedLength: ScriptLength;
  generatedScript: GeneratedScript | null;
}

export default function GeneratorPage() {
  const [state, setState] = useState<GeneratorState>({
    currentStep: 1,
    referenceUrl: '',
    productImage: null,
    productImageFile: null,
    selectedStyle: 'mirip-referensi',
    selectedLength: 'standar',
    generatedScript: null,
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [fileError, setFileError] = useState<string>('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Load state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setState(prev => ({
          ...prev,
          ...parsed,
          productImageFile: null, // Don't restore File object
        }));
      } catch (e) {
        console.error('Failed to load saved state:', e);
      }
    }
  }, []);

  // Save state to localStorage on change
  useEffect(() => {
    const toSave = {
      currentStep: state.currentStep,
      referenceUrl: state.referenceUrl,
      productImage: state.productImage,
      selectedStyle: state.selectedStyle,
      selectedLength: state.selectedLength,
      generatedScript: state.generatedScript,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  }, [state]);

  const steps: Step[] = [
    {
      number: 1,
      label: 'Input Konten',
      status: state.currentStep === 1 ? 'current' : state.currentStep > 1 ? 'completed' : 'upcoming',
    },
    {
      number: 2,
      label: 'Gaya Skrip',
      status: state.currentStep === 2 ? 'current' : state.currentStep > 2 ? 'completed' : 'upcoming',
    },
    {
      number: 3,
      label: 'Panjang Skrip',
      status: state.currentStep === 3 ? 'current' : state.currentStep > 3 ? 'completed' : 'upcoming',
    },
    {
      number: 4,
      label: 'Generate',
      status: state.currentStep === 4 ? 'current' : state.currentStep > 4 ? 'completed' : 'upcoming',
    },
  ];

  const handleStepClick = (stepNumber: number) => {
    if (stepNumber < state.currentStep) {
      setState(prev => ({ ...prev, currentStep: stepNumber, generatedScript: null }));
    }
  };

  const handleFileSelect = (file: File) => {
    setFileError('');

    if (!isValidImageFile(file)) {
      setFileError('Format file tidak valid. Hanya JPG, PNG, atau WEBP yang diterima.');
      return;
    }

    if (!isValidFileSize(file, 5)) {
      setFileError('Ukuran file terlalu besar. Maksimal 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setState(prev => ({
        ...prev,
        productImage: reader.result as string,
        productImageFile: file,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setState(prev => ({
      ...prev,
      productImage: null,
      productImageFile: null,
    }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const scriptData: ScriptData = {
        referenceUrl: state.referenceUrl,
        productImage: state.productImage || undefined,
        style: state.selectedStyle,
        length: state.selectedLength,
      };

      const result = await generateScript(scriptData);
      setState(prev => ({ ...prev, generatedScript: result }));
      setToast({ message: 'Skrip berhasil di-generate!', type: 'success' });
    } catch (error) {
      setToast({ message: 'Gagal generate skrip. Coba lagi!', type: 'error' });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async () => {
    setIsGenerating(true);
    try {
      const scriptData: ScriptData = {
        referenceUrl: state.referenceUrl,
        productImage: state.productImage || undefined,
        style: state.selectedStyle,
        length: state.selectedLength,
      };

      const result = await regenerateScript(state.generatedScript!, scriptData);
      setState(prev => ({ ...prev, generatedScript: result }));
      setToast({ message: 'Skrip berhasil di-generate ulang!', type: 'success' });
    } catch (error) {
      setToast({ message: 'Gagal regenerate skrip. Coba lagi!', type: 'error' });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRevise = async (revisionNotes: string) => {
    setIsGenerating(true);
    try {
      const scriptData: ScriptData = {
        referenceUrl: state.referenceUrl,
        productImage: state.productImage || undefined,
        style: state.selectedStyle,
        length: state.selectedLength,
      };

      const result = await reviseScript(state.generatedScript!, revisionNotes, scriptData);
      setState(prev => ({ ...prev, generatedScript: result }));
      setToast({ message: 'Skrip berhasil direvisi!', type: 'success' });
    } catch (error) {
      setToast({ message: 'Gagal merevisi skrip. Coba lagi!', type: 'error' });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    setToast({ message: 'Skrip berhasil disalin ke clipboard!', type: 'success' });
  };

  const scriptStyles = [
    {
      id: 'mirip-referensi' as ScriptStyle,
      name: 'Mirip Referensi',
      description: 'Meniru gaya video yang kamu masukkan',
      isPremium: false,
    },
    {
      id: 'storytelling' as ScriptStyle,
      name: 'Storytelling',
      description: 'Cerita yang engaging dan relatable',
      isPremium: false,
    },
    {
      id: 'skeptical' as ScriptStyle,
      name: 'Skeptical Hook',
      description: 'Mulai dengan keraguan, akhiri dengan solusi',
      isPremium: false,
    },
    {
      id: 'benefit' as ScriptStyle,
      name: 'Fokus Benefit',
      description: 'Highlight manfaat produk secara jelas',
      isPremium: false,
    },
    {
      id: 'pas' as ScriptStyle,
      name: 'PAS Framework',
      description: 'Problem → Agitate → Solution',
      isPremium: false,
    },
    {
      id: 'fitur' as ScriptStyle,
      name: 'Fokus Fitur',
      description: 'Detail fitur produk yang menarik',
      isPremium: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background-secondary">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="w-5 h-5 text-text-gray" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-heading font-bold bg-gradient-primary bg-clip-text text-transparent">
                Affigenix
              </span>
            </div>
          </Link>
          <span className="text-sm text-text-gray hidden sm:block">
            Script Generator
          </span>
        </div>
      </header>

      {/* Step Progress Bar */}
      <StepProgressBar steps={steps} onStepClick={handleStepClick} />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Step 1: Input Konten */}
        {state.currentStep === 1 && (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-text-dark mb-2">
                Upload Konten Kamu
              </h1>
              <p className="text-text-gray">
                Upload foto produk yang mau dipromosikan (wajib). Video referensi opsional.
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  URL Video TikTok Referensi
                  <Tooltip content="Opsional: Link video TikTok dengan gaya yang ingin ditiru" />
                </CardTitle>
                <CardDescription>
                  Paste link TikTok yang style-nya mau kamu tiru (opsional)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <input
                  type="url"
                  value={state.referenceUrl}
                  onChange={(e) => setState(prev => ({ ...prev, referenceUrl: e.target.value }))}
                  placeholder="https://www.tiktok.com/@username/video/..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Foto Produk
                  <span className="text-red-500">*</span>
                </CardTitle>
                <CardDescription>
                  Upload foto produk yang jelas dan menarik
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {state.productImage ? (
                  <ImagePreview imageUrl={state.productImage} onRemove={handleRemoveImage} />
                ) : (
                  <FileUpload
                    onFileSelect={handleFileSelect}
                    error={fileError}
                  />
                )}
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button
                variant="primary"
                size="lg"
                onClick={() => setState(prev => ({ ...prev, currentStep: 2 }))}
                disabled={!state.productImage}
              >
                Lanjut ke Gaya Skrip
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Gaya Skrip */}
        {state.currentStep === 2 && (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-text-dark mb-2">
                Pilih Gaya Skrip
              </h1>
              <p className="text-text-gray">
                Tentukan style skrip yang sesuai dengan target audience kamu
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {scriptStyles.map((style) => (
                <Card
                  key={style.id}
                  variant={state.selectedStyle === style.id ? 'selected' : 'hover'}
                  onClick={() => {
                    if (!style.isPremium) {
                      setState(prev => ({ ...prev, selectedStyle: style.id }));
                    }
                  }}
                  className={style.isPremium ? 'cursor-not-allowed opacity-60' : ''}
                >
                  <CardContent className="relative">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-heading font-bold text-text-dark text-lg flex items-center gap-2">
                        {style.name}
                        {style.isPremium && <Lock className="w-4 h-4 text-gray-400" />}
                      </h3>
                      {state.selectedStyle === style.id && !style.isPremium && (
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-text-gray">{style.description}</p>
                    {style.isPremium && (
                      <button className="mt-3 text-xs text-primary hover:text-accent transition-colors font-medium">
                        Upgrade ke Premium →
                      </button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setState(prev => ({ ...prev, currentStep: 1 }))}
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Kembali
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={() => setState(prev => ({ ...prev, currentStep: 3 }))}
              >
                Lanjut ke Panjang Skrip
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Panjang Skrip */}
        {state.currentStep === 3 && (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-text-dark mb-2">
                Pilih Panjang Skrip
              </h1>
              <p className="text-text-gray">
                Sesuaikan dengan durasi video yang kamu rencanakan
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Card
                variant={state.selectedLength === 'standar' ? 'selected' : 'hover'}
                onClick={() => setState(prev => ({ ...prev, selectedLength: 'standar' }))}
              >
                <CardContent>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-heading font-bold text-text-dark text-xl">
                      Standar
                    </h3>
                    {state.selectedLength === 'standar' && (
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                  <p className="text-3xl font-heading font-bold text-primary mb-2">
                    ~25-40 detik
                  </p>
                  <p className="text-sm text-text-gray mb-4">
                    Cocok untuk konten yang singkat, padat, dan langsung to the point. Ideal untuk audience yang suka konten cepat.
                  </p>
                  <div className="space-y-1 text-xs text-text-gray">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>Hook singkat & catchy</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>Poin-poin utama only</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>CTA yang kuat</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card
                variant={state.selectedLength === 'panjang' ? 'selected' : 'hover'}
                onClick={() => setState(prev => ({ ...prev, selectedLength: 'panjang' }))}
              >
                <CardContent>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-heading font-bold text-text-dark text-xl">
                      Panjang
                    </h3>
                    {state.selectedLength === 'panjang' && (
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                  <p className="text-3xl font-heading font-bold text-primary mb-2">
                    ~50-70 detik
                  </p>
                  <p className="text-sm text-text-gray mb-4">
                    Lebih detail dan informatif. Cocok untuk produk yang butuh penjelasan lebih atau storytelling yang mendalam.
                  </p>
                  <div className="space-y-1 text-xs text-text-gray">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>Hook + context lengkap</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>Detail benefit & fitur</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>Social proof & CTA</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setState(prev => ({ ...prev, currentStep: 2 }))}
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Kembali
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={() => setState(prev => ({ ...prev, currentStep: 4 }))}
              >
                Lanjut ke Generate
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Generate */}
        {state.currentStep === 4 && !state.generatedScript && (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-text-dark mb-2">
                Siap Generate Skrip Kamu!
              </h1>
              <p className="text-text-gray">
                Review data kamu sebelum generate
              </p>
            </div>

            {/* Summary Card */}
            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-text-gray mb-1">Gaya Skrip</p>
                    <p className="font-medium text-text-dark">
                      {scriptStyles.find(s => s.id === state.selectedStyle)?.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-text-gray mb-1">Panjang</p>
                    <p className="font-medium text-text-dark capitalize">{state.selectedLength}</p>
                  </div>
                  <div>
                    <p className="text-sm text-text-gray mb-1">Foto Produk</p>
                    <p className="font-medium text-text-dark">
                      {state.productImage ? '✓ Tersedia' : '✗ Tidak ada'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-text-gray mb-1">Video Referensi</p>
                    <p className="font-medium text-text-dark">
                      {state.referenceUrl ? '✓ Tersedia' : '✗ Tidak ada'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {isGenerating ? (
              <Card>
                <CardContent className="py-12">
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-lg font-medium text-text-dark">
                      Sedang membuat skrip terbaik untuk kamu...
                    </p>
                    <p className="text-sm text-text-gray">
                      Tunggu sebentar ya, lagi diproses ✨
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleGenerate}
                  className="w-full md:w-auto shadow-glow-lg"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Skrip Saya
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setState(prev => ({ ...prev, currentStep: 3 }))}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali untuk edit
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Generated Script Output */}
        {state.generatedScript && (
          <ScriptOutput
            script={state.generatedScript}
            onCopy={handleCopy}
            onRegenerate={handleRegenerate}
            onRevise={handleRevise}
            isLoading={isGenerating}
          />
        )}
      </main>

      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
