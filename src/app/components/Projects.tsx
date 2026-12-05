import { motion, useInView } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { useRef } from 'react';

type Project = {
  title: string;
  role: string;
  description: string;
  technologies: string[];
  liveDemo?: string;
};

const projects: Project[] = [
  {
    title: 'Omnichannel Virtual Assistant — Layanan Puskesmas',
    role: 'Fullstack & AI Developer',
    description:
      'A 24/7 automated patient information and registration system across Web Chat, a Floating Popup Widget (1-line embed script), and a Telegram Bot (Patient & Admin Live Chat), with NIK validation and real-time queues in Google Sheets.',
    technologies: [
      'Node.js',
      'Express',
      'Groq AI',
      'Google Sheets API',
      'Telegram Bot API',
      'Embed Widget JS',
    ],
    liveDemo: 'https://puskesmas-bot.onrender.com',
  },
  {
    title: 'Ayo Clean Platform (ayoclean.id)',
    role: 'Fullstack Developer',
    description:
      'Developing a web-based product and company catalog and information system, utilizing a User-Centered Design (UCD) approach and a modern full-stack architecture.',
    technologies: ['Next.js', 'Node.js', 'Supabase', 'Figma'],
    liveDemo: 'https://www.ayoclean.id/',
  },
  {
    title: 'Repomee — Academic Repository Redesign',
    role: 'UI/UX Designer & Fullstack Developer',
    description:
      'showed significant improvements in website functionality and user satisfaction, achieving an average SUS score of 93.58, classified as “Excellent” (Grade A). The redesign process yielded a modern and minimalist interface that enables users to access features with ease, enhancing information retrieval and overall engagement.',
    technologies: ['Design Thinking', 'Figma', 'Web Development'],
    liveDemo: 'https://jsret.knpub.com/index.php/jrest/article/view/531',
  },
  {
    title: 'Rupiahku',
    role: 'UI/UX & Asset Designer',
    description:
      'Collaborated closely with the team to navigate local color and style challenges, crafting a design aligned with Indonesian cultural preferences.',
    technologies: ['Figma', 'Marker AR', '2D/3D Assets'],
    liveDemo: 'https://www.linkedin.com/pulse/bagaimana-kami-merancang-uiux-di-rupiahku-farhan-ramadhan-rjgxc/',
  },
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  return (
    <section
      id="projects"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 py-20 sm:py-32"
    >
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-7xl"
        >
          <div className="mb-12 text-center sm:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              className="font-mono text-sm text-purple-400 sm:text-base"
            >
              // Selected work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-2 text-3xl font-bold text-white sm:text-4xl md:text-5xl"
            >
              Projects &{' '}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Portfolio
              </span>
            </motion.h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 40 }
                }
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-6 shadow-lg shadow-slate-950/30 backdrop-blur-md transition-colors hover:border-purple-400/30 sm:p-8"
              >
                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-blue-500/10 blur-3xl transition-opacity group-hover:opacity-100" />
                <div className="relative flex h-full flex-col">
                  <p className="mb-2 text-sm font-medium text-pink-300">
                    {project.role}
                  </p>
                  <h3 className="mb-4 text-xl font-bold text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mb-6 flex-1 leading-relaxed text-gray-300">
                    {project.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300 sm:text-sm"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-shadow hover:shadow-lg hover:shadow-purple-500/30"
                    >
                      Open
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
