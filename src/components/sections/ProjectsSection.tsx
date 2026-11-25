'use client';

import * as React from 'react';
import { ArrowUpRight, FolderOpen } from 'lucide-react';
import GlassFolder, {
  type ArtRecipe,
  type FolderFile,
  type FolderMenuItem,
} from '@/components/twentyfirst/GlassFolderCards';
import { ProjectDetailModal } from '@/components/sections/ProjectDetailModal';
import {
  projectFolders,
  projects,
  type ProjectFolderId,
  type ProjectItem,
} from '@/data/projects';

export interface ProjectsSectionProps {
  selectedProjectId?: string | null;
  onSelectProject?: (projectId: string | null) => void;
  className?: string;
}

const FOLDER_RECIPES: Record<ProjectFolderId, ArtRecipe> = {
  'ai-systems': {
    style: 'streak',
    colors: ['#05070D', '#0A1020', '#162B87', '#1E3CC8', '#5298EB', '#96D7FF', '#E8F6FF'],
    scale: 0.72,
    warp: 1.5,
    angle: -0.55,
    gloss: 0.34,
    veins: 0,
  },
  'full-stack': {
    style: 'marble',
    colors: ['#05070D', '#0B132B', '#173096', '#2852D6', '#69ADF0', '#96D7FF', '#F5F7FC'],
    scale: 0.66,
    warp: 3.1,
    angle: 0.45,
    gloss: 0.52,
    veins: 0.4,
  },
  'creative-tech': {
    style: 'streak',
    colors: ['#05070D', '#081226', '#142E8A', '#1E3CC8', '#4E8EFF', '#96D7FF', '#F5F7FC'],
    scale: 0.78,
    warp: 1.9,
    angle: 0.75,
    gloss: 0.4,
    veins: 0,
  },
  'research-hardware': {
    style: 'marble',
    colors: ['#05070D', '#071722', '#0D364F', '#1B6B8A', '#4BB6CF', '#96D7FF', '#E8FAFF'],
    scale: 0.68,
    warp: 3.3,
    angle: 1.85,
    gloss: 0.5,
    veins: 0.42,
  },
};

const PROJECT_SHEET_ART: Record<string, ArtRecipe | undefined> = {
  'kaizen-ai': {
    style: 'marble',
    colors: ['#05070D', '#0C1736', '#1E3CC8', '#4F8EF2', '#96D7FF'],
    scale: 0.7,
    warp: 2.8,
    angle: -0.4,
    gloss: 0.45,
    veins: 0.35,
  },
  'aura-by-nandini': {
    style: 'streak',
    colors: ['#05070D', '#0E1738', '#2245BD', '#74B8F7', '#F5F7FC'],
    scale: 0.74,
    warp: 1.6,
    angle: -0.65,
    gloss: 0.32,
    veins: 0,
  },
  hostelhub: {
    style: 'marble',
    colors: ['#05070D', '#0A142C', '#1A3594', '#4B82DE', '#96D7FF'],
    scale: 0.68,
    warp: 2.9,
    angle: 0.9,
    gloss: 0.4,
    veins: 0.35,
  },
  'hacktober-showcase': {
    style: 'streak',
    colors: ['#05070D', '#0A1330', '#1E3CC8', '#3F7CF5', '#96D7FF', '#E5F5FF'],
    scale: 0.68,
    warp: 1.7,
    angle: -0.8,
    gloss: 0.38,
    veins: 0,
  },
  'microbial-fuel-cell': {
    style: 'marble',
    colors: ['#05070D', '#071926', '#124663', '#2E8AA8', '#96D7FF'],
    scale: 0.66,
    warp: 3.2,
    angle: 1.4,
    gloss: 0.48,
    veins: 0.4,
  },
};

function computeFolderWidth(viewportWidth: number): number {
  if (viewportWidth < 400) return 244;
  if (viewportWidth < 480) return 268;
  if (viewportWidth < 640) return 296;
  return 328;
}

function toFolderFiles(folderProjects: ProjectItem[]): FolderFile[] {
  return folderProjects.map((project) => ({
    name: project.title,
    meta: project.badge ?? project.techStack.slice(0, 2).join(' · '),
    image: project.image,
    art: project.image ? undefined : PROJECT_SHEET_ART[project.id],
  }));
}

export function ProjectsSection({
  selectedProjectId,
  onSelectProject,
  className = '',
}: ProjectsSectionProps) {
  const [internalSelectedId, setInternalSelectedId] = React.useState<string | null>(null);
  const [openFolderMap, setOpenFolderMap] = React.useState<Record<ProjectFolderId, boolean>>({
    'ai-systems': false,
    'full-stack': false,
    'creative-tech': false,
    'research-hardware': false,
  });
  const [folderWidth, setFolderWidth] = React.useState<number>(256);

  const isControlled = selectedProjectId !== undefined;
  const activeProjectId = isControlled ? selectedProjectId : internalSelectedId;

  const activeProject = React.useMemo(
    () => (activeProjectId ? projects.find((item) => item.id === activeProjectId) ?? null : null),
    [activeProjectId],
  );

  const handleSelectProject = React.useCallback(
    (projectId: string | null) => {
      if (!isControlled) {
        setInternalSelectedId(projectId);
      }
      onSelectProject?.(projectId);
    },
    [isControlled, onSelectProject],
  );

  React.useEffect(() => {
    const syncWidth = () => {
      setFolderWidth(computeFolderWidth(window.innerWidth));
    };
    syncWidth();
    window.addEventListener('resize', syncWidth, { passive: true });
    return () => window.removeEventListener('resize', syncWidth);
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={`relative py-24 sm:py-32 ${className}`}
    >
      {/* Subtle atmospheric radial glow behind project showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 mx-auto h-[480px] max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(30,60,200,0.14)_0%,rgba(150,215,255,0.04)_45%,transparent_75%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-[#96D7FF] uppercase">
              03 // Project Archive
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F7FC] sm:text-4xl lg:text-5xl"
            >
              Systems Organized by Craft.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9BA7BB] sm:text-base">
              Ten builds organized across four engineering folders — from deterministic expert
              systems and full-stack platforms to WebGL shaders and IoT telemetry prototypes.
            </p>
          </div>

          <p className="font-mono text-[11px] tracking-[0.14em] text-[#9BA7BB] uppercase">
            Click or tap folder to fan · Select any build to inspect
          </p>
        </div>

        {/* 4-Folder Balanced Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8">
          {projectFolders.map((folder, index) => {
            const isOpen = openFolderMap[folder.id];
            const folderFiles = toFolderFiles(folder.projects);
            const menuItems: FolderMenuItem[] = folder.projects.map((project) => ({
              label: `Inspect ${project.title}`,
              onSelect: () => handleSelectProject(project.id),
            }));

            return (
              <article
                key={folder.id}
                aria-label={`${folder.title} folder`}
                className="relative flex flex-col justify-between rounded-3xl border border-white/14 bg-[#0A1020]/58 p-4 shadow-[0_24px_64px_-24px_rgba(5,7,13,0.9),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl sm:p-7"
              >
                {/* Folder Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#96D7FF]">
                        {folder.index}
                      </span>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-[#F5F7FC] sm:text-xl">
                        {folder.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#9BA7BB] sm:text-sm">
                      {folder.description}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/14 bg-white/6 px-2.5 py-1 font-mono text-[11px] text-[#D7DFEE]">
                    <FolderOpen className="h-3 w-3 text-[#96D7FF]" aria-hidden="true" />
                    <span>
                      {folder.projects.length}{' '}
                      {folder.projects.length === 1 ? 'build' : 'builds'}
                    </span>
                  </span>
                </div>

                {/* Interactive Glassmorphism Folder Stage (generous headroom for fanned stack) */}
                <div className="mt-4 flex justify-center pt-14 pb-3 sm:pt-16">
                  <GlassFolder
                    label={folder.shortTitle}
                    meta={`${folder.projects.length} ${
                      folder.projects.length === 1 ? 'project' : 'projects'
                    }`}
                    tone="dark"
                    art={FOLDER_RECIPES[folder.id]}
                    seed={index * 7 + 3}
                    files={folderFiles}
                    action="more"
                    menu={menuItems}
                    labelPlacement="bottom-left"
                    open={isOpen}
                    onOpenChange={(nextOpen) =>
                      setOpenFolderMap((prev) => ({ ...prev, [folder.id]: nextOpen }))
                    }
                    onFileSelect={(_file, fileIndex) => {
                      const target = folder.projects[fileIndex];
                      if (target) {
                        handleSelectProject(target.id);
                      }
                    }}
                    width={folderWidth}
                    appear
                    appearDelay={index * 90}
                  />
                </div>

                {/* Accessible Direct Project Index Pills */}
                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="mb-2.5 font-mono text-[10px] tracking-[0.16em] text-[#9BA7BB] uppercase">
                    Direct Index
                  </p>
                  <ul className="flex flex-wrap gap-2" aria-label={`${folder.title} projects`}>
                    {folder.projects.map((project) => {
                      const isSelected = activeProjectId === project.id;
                      return (
                        <li key={project.id} className="max-w-full">
                          <button
                            type="button"
                            onClick={() => handleSelectProject(project.id)}
                            aria-pressed={isSelected}
                            className={`group inline-flex max-w-full items-center gap-2 rounded-full border px-3.5 py-2 text-left text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96D7FF] ${
                              isSelected
                                ? 'border-[#96D7FF]/60 bg-[#1E3CC8]/35 text-[#F5F7FC] shadow-[0_0_20px_rgba(150,215,255,0.2)]'
                                : 'border-white/14 bg-white/5 text-[#E3EAF7] hover:border-[#96D7FF]/45 hover:bg-[#1E3CC8]/20 hover:text-[#F5F7FC]'
                            }`}
                          >
                            <span className="truncate">{project.title}</span>
                            {project.badge ? (
                              <span className="hidden rounded-full bg-white/8 px-2 py-0.5 font-mono text-[10px] text-[#96D7FF] sm:inline-block">
                                {project.badge}
                              </span>
                            ) : null}
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0 text-[#9BA7BB] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#96D7FF]"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Liquid-Glass Project Detail Modal */}
      <ProjectDetailModal
        project={activeProject}
        onClose={() => handleSelectProject(null)}
      />
    </section>
  );
}

export default ProjectsSection;
