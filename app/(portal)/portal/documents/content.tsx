/**
 * Documents Page Content
 *
 * Full-page file vault with upload capability.
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FolderOpen, Plus, X } from 'lucide-react';
import { FileVault } from '../dashboard/components/file-vault';
import { cn } from '@/lib/utils';
import type { File as FileType } from '@prisma/client';

interface Props {
  files: FileType[];
  projectId?: string;
  projectName?: string;
}

export function DocumentsPageContent({ files, projectId, projectName }: Props) {
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadMessage(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      if (projectId) formData.append('projectId', projectId);

      const response = await fetch('/api/portal/upload', { method: 'POST', body: formData });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Upload failed');

      setUploadMessage({ type: 'success', text: `הקובץ "${file.name}" הועלה בהצלחה!` });
      setTimeout(() => {
        setShowUploadDialog(false);
        setUploadMessage(null);
        window.location.reload();
      }, 1500);
    } catch (err) {
      setUploadMessage({ type: 'error', text: err instanceof Error ? err.message : 'העלאה נכשלה' });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      {/* Header */}
      <div className="relative border-b-[1.5px] border-ink bg-accent overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 relative z-10">
          <a
            href="/portal/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-fg/75 hover:text-fg/85 mb-4 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            חזרה ללוח הבקרה
          </a>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-fg">מסמכים</h1>
              {projectName && (
                <p className="text-sm text-fg/75 mt-1">{files.length} קבצים | {projectName}</p>
              )}
            </div>
            <button
              onClick={() => setShowUploadDialog(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-accent to-accent hover:from-accent hover:to-accent text-ink text-sm font-bold rounded-sm transition-all shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">העלאת קובץ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Files */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {files.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-fg/[0.03] backdrop-blur-md rounded-sm border border-fg/15 p-12 text-center"
          >
            <FolderOpen className="w-12 h-12 text-fg/50 mx-auto mb-4" />
            <h2 className="text-lg font-semibold text-fg mb-2">אין מסמכים עדיין</h2>
            <p className="text-fg/75 text-sm mb-6">העלה קבצים לפרויקט שלך כדי לראות אותם כאן.</p>
            <button
              onClick={() => setShowUploadDialog(true)}
              className="px-4 py-2 bg-accent text-ink font-semibold rounded-sm text-sm hover:bg-accent transition-colors"
            >
              העלאת קובץ ראשון
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-fg/[0.03] backdrop-blur-md rounded-sm border border-fg/15 overflow-hidden"
          >
            <div className="p-5">
              <FileVault files={files} />
            </div>
          </motion.div>
        )}
      </div>

      {/* Upload Dialog */}
      {showUploadDialog && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => !isUploading && setShowUploadDialog(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-sm shadow-2xl w-full max-w-md p-6" dir="rtl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-slate-900">העלאת קובץ</h3>
                <button
                  onClick={() => !isUploading && setShowUploadDialog(false)}
                  className="p-1.5 rounded-sm hover:bg-slate-100 text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {uploadMessage && (
                <div className={cn(
                  'p-3 rounded-sm text-sm mb-4',
                  uploadMessage.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                )}>
                  {uploadMessage.text}
                </div>
              )}

              <label className={cn(
                'flex flex-col items-center gap-3 p-8 border-2 border-dashed rounded-sm cursor-pointer transition-colors',
                isUploading ? 'border-slate-200 bg-slate-50' : 'border-slate-300 hover:border-mark hover:bg-accent/12'
              )}>
                {isUploading ? (
                  <>
                    <div className="w-10 h-10 border-3 border-mark border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm text-slate-500">מעלה...</span>
                  </>
                ) : (
                  <>
                    <FolderOpen className="w-10 h-10 text-slate-400" />
                    <span className="text-sm font-medium text-slate-700">לחץ לבחירת קובץ</span>
                    <span className="text-xs text-slate-400">PDF, Word, Excel, PowerPoint, תמונה (עד 25MB)</span>
                  </>
                )}
                <input
                  type="file"
                  className="hidden"
                  disabled={isUploading}
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.webp,.txt,.csv"
                  onChange={handleFileUpload}
                />
              </label>
            </div>
          </motion.div>
        </>
      )}
    </>
  );
}
