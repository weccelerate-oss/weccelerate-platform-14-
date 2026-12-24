/**
 * Project Page Content
 *
 * Shows project details + service timeline from Pipedrive + notes.
 */

'use client';

import { motion } from 'framer-motion';
import { Target, Building2, Globe, Calendar, Users } from 'lucide-react';
import { ServiceTimeline } from '../dashboard/components/service-timeline';
import type { MatchedService } from '@/lib/service-matcher';
import type { Project, File, ProjectNote } from '@prisma/client';

interface ProjectWithRelations extends Project {
  files: File[];
  notes: ProjectNote[];
  user: { name: string; email: string; phone: string | null; company: string | null };
}

interface Props {
  project: ProjectWithRelations | null;
  matchedServices: MatchedService[];
  dealStatus?: string;
}

export function ProjectPageContent({ project, matchedServices, dealStatus }: Props) {
  if (!project) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-center">
          <Target className="w-12 h-12 text-fg/50 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-fg mb-2">אין פרויקט פעיל</h2>
          <p className="text-fg/75 text-sm mb-6">לא נמצא פרויקט פעיל עבורך.</p>
          <a href="/portal/dashboard" className="text-mark hover:underline text-sm">חזרה ללוח הבקרה</a>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header with hero */}
      <div className="relative border-b-[1.5px] border-ink bg-accent overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 relative z-10">
          <h1 className="text-2xl font-bold text-fg">הפרויקט שלי</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Project Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-fg/[0.03] backdrop-blur-md rounded-sm border border-fg/15 p-5 sm:p-6"
        >
          <div className="flex items-start gap-4 mb-5">
            <div className="w-12 h-12 rounded-sm bg-gradient-to-br from-accent to-accent flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-ink" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold text-fg">{project.name}</h2>
              {project.description && (
                <p className="text-sm text-fg/75 mt-1">{project.description}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {project.industry && (
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-fg/65" />
                <div>
                  <p className="text-[10px] text-fg/65">תעשייה</p>
                  <p className="text-sm text-fg/85">{project.industry}</p>
                </div>
              </div>
            )}
            {project.website && (
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-fg/65" />
                <div>
                  <p className="text-[10px] text-fg/65">אתר</p>
                  <a href={project.website} target="_blank" rel="noopener noreferrer" className="text-sm text-mark hover:underline truncate block">
                    {project.website.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </div>
            )}
            {project.foundingDate && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-fg/65" />
                <div>
                  <p className="text-[10px] text-fg/65">הקמה</p>
                  <p className="text-sm text-fg/85">{new Date(project.foundingDate).toLocaleDateString('he-IL')}</p>
                </div>
              </div>
            )}
            {project.teamSize && (
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-fg/65" />
                <div>
                  <p className="text-[10px] text-fg/65">גודל צוות</p>
                  <p className="text-sm text-fg/85">{project.teamSize} אנשים</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Service Timeline */}
        {matchedServices.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-fg/[0.03] backdrop-blur-md rounded-sm border border-fg/15 overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-fg/15">
              <h2 className="text-[15px] font-semibold text-fg">השירותים שלך ב-WeCcelerate</h2>
            </div>
            <div className="p-5">
              <ServiceTimeline
                services={matchedServices}
                projectId={project.id}
                files={project.files.map(f => ({ id: f.id, name: f.name, displayName: f.displayName, url: f.url, size: f.size, mimeType: f.mimeType }))}
              />
            </div>
          </motion.div>
        )}

        {/* Notes */}
        {project.notes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-fg/[0.03] backdrop-blur-md rounded-sm border border-fg/15 overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-fg/15">
              <h2 className="text-[15px] font-semibold text-fg">הערות פרויקט</h2>
            </div>
            <div className="p-5 space-y-3">
              {project.notes.map((note) => (
                <div key={note.id} className="p-4 bg-fg/[0.03] rounded-sm border border-fg/15">
                  <p className="text-sm text-fg/85 leading-relaxed">{note.content}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-fg/65">
                    {note.authorName && <span>{note.authorName}</span>}
                    <span>{new Date(note.createdAt).toLocaleDateString('he-IL')}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
}
