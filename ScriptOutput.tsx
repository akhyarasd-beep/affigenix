import React, { useState } from 'react';
import { Copy, Edit3, RotateCw, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { GeneratedScript } from '@/lib/mockScript';
import { copyToClipboard, formatDuration } from '@/lib/utils';

export interface ScriptOutputProps {
  script: GeneratedScript;
  onCopy: () => void;
  onRegenerate: () => void;
  onRevise: (notes: string) => void;
  isLoading?: boolean;
}

export const ScriptOutput: React.FC<ScriptOutputProps> = ({
  script,
  onCopy,
  onRegenerate,
  onRevise,
  isLoading = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedScript, setEditedScript] = useState({
    hook: script.hook,
    body: script.body,
    cta: script.cta,
  });
  const [showRevisionInput, setShowRevisionInput] = useState(false);
  const [revisionNotes, setRevisionNotes] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  const fullScript = `${editedScript.hook}\n\n${editedScript.body}\n\n${editedScript.cta}`;

  const handleCopy = async () => {
    const success = await copyToClipboard(fullScript);
    if (success) {
      setCopySuccess(true);
      onCopy();
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const handleRevise = () => {
    if (revisionNotes.trim()) {
      onRevise(revisionNotes);
      setRevisionNotes('');
      setShowRevisionInput(false);
    }
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Main Script Card */}
      <Card variant="default">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              Hasil Skrip Kamu
            </CardTitle>
            <span className="text-sm text-gray-500">
              ~{formatDuration(script.estimatedDuration)}
            </span>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Hook Section */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">
                Hook (Pembuka)
              </span>
            </div>
            {isEditing ? (
              <textarea
                value={editedScript.hook}
                onChange={(e) =>
                  setEditedScript({ ...editedScript, hook: e.target.value })
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                rows={2}
              />
            ) : (
              <p className="text-text-dark leading-relaxed bg-background-secondary p-4 rounded-xl">
                {editedScript.hook}
              </p>
            )}
          </div>

          {/* Body Section */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">
                Body (Isi)
              </span>
            </div>
            {isEditing ? (
              <textarea
                value={editedScript.body}
                onChange={(e) =>
                  setEditedScript({ ...editedScript, body: e.target.value })
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                rows={6}
              />
            ) : (
              <p className="text-text-dark leading-relaxed bg-background-secondary p-4 rounded-xl whitespace-pre-line">
                {editedScript.body}
              </p>
            )}
          </div>

          {/* CTA Section */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-purple-500" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">
                CTA (Penutup)
              </span>
            </div>
            {isEditing ? (
              <textarea
                value={editedScript.cta}
                onChange={(e) =>
                  setEditedScript({ ...editedScript, cta: e.target.value })
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                rows={2}
              />
            ) : (
              <p className="text-text-dark leading-relaxed bg-background-secondary p-4 rounded-xl">
                {editedScript.cta}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-4">
            <Button
              variant="primary"
              onClick={handleCopy}
              className="flex-1 sm:flex-none"
            >
              <Copy className="w-4 h-4 mr-2" />
              {copySuccess ? 'Tersalin! ✓' : 'Copy Skrip'}
            </Button>

            <Button
              variant="secondary"
              onClick={() => setIsEditing(!isEditing)}
              className="flex-1 sm:flex-none"
            >
              <Edit3 className="w-4 h-4 mr-2" />
              {isEditing ? 'Simpan Edit' : 'Edit Manual'}
            </Button>

            <Button
              variant="outline"
              onClick={onRegenerate}
              isLoading={isLoading}
              className="flex-1 sm:flex-none"
            >
              <RotateCw className="w-4 h-4 mr-2" />
              Generate Ulang
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Revision Section */}
      <Card variant="default">
        <CardContent className="space-y-3">
          {!showRevisionInput ? (
            <button
              onClick={() => setShowRevisionInput(true)}
              className="w-full text-left text-sm text-primary hover:text-accent transition-colors font-medium"
            >
              💡 Butuh revisi? Klik di sini untuk kasih catatan
            </button>
          ) : (
            <div className="space-y-3">
              <label className="block text-sm font-medium text-text-dark">
                Catatan Revisi
              </label>
              <textarea
                value={revisionNotes}
                onChange={(e) => setRevisionNotes(e.target.value)}
                placeholder="Contoh: Buat hook-nya lebih catchy, tambahkan urgency di CTA..."
                className="w-full p-4 border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                rows={3}
              />
              <div className="flex gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleRevise}
                  isLoading={isLoading}
                  disabled={!revisionNotes.trim()}
                >
                  Revisi Skrip
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowRevisionInput(false);
                    setRevisionNotes('');
                  }}
                >
                  Batal
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tips Section */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-6">
        <h4 className="font-heading font-bold text-text-dark mb-2 flex items-center gap-2">
          💡 Tips Membaca Skrip
        </h4>
        <ul className="space-y-2 text-sm text-text-gray">
          <li>• Latihan baca 2-3x sebelum rekaman biar natural</li>
          <li>• Jaga energy dan antusiasme, terutama di bagian Hook</li>
          <li>• Jangan terlalu cepat, kasih jeda di poin penting</li>
          <li>• Ekspresikan emosi yang sesuai dengan produk</li>
        </ul>
      </div>
    </div>
  );
};
