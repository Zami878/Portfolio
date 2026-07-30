"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  href: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "Atomic-SRE",
    description:
      "A production-grade site reliability engineering framework built from scratch. Implements custom metrics pipelines, distributed tracing, automated incident runbooks, and chaos engineering hooks — giving ops teams observability with zero vendor lock-in. Designed to run on bare-metal Kubernetes clusters.",
    tags: ["Go", "Kubernetes", "Prometheus", "Grafana", "gRPC", "Docker"],
    href: "https://github.com/Zami878/Atomic-SRE",
    featured: true,
  },
  {
    title: "Voice Agent — Debt Recovery",
    description:
      "Compliant, state-machine-driven voice agent for insurance premium recovery. Pre-approved script templates, denylist enforcement, mandatory disclosure checks, and a full evaluation harness to prevent LLM improvisation on sensitive financial calls.",
    tags: ["Python", "FastAPI", "LLM", "State Machine", "Compliance"],
    href: "https://github.com/Zami878",
  },
  {
    title: "divinpro_crm",
    description:
      "Full-stack CRM platform for service businesses with RBAC, pipeline management, and real-time notifications.",
    tags: ["Node.js", "PostgreSQL", "React", "REST"],
    href: "https://github.com/Zami878/divinpro_crm",
  },
  {
    title: "3D Render Engine",
    description:
      "Software renderer written from scratch: rasterization pipeline, shading models, OBJ loading, and depth buffering — no OpenGL.",
    tags: ["C++", "Low-level", "Graphics", "Math"],
    href: "https://github.com/Zami878/3d-render-engine-from-scratch",
  },
  {
    title: "DevOps Lab",
    description:
      "End-to-end DevOps playground: CI/CD pipelines, Helm charts, monitoring stacks, and blue-green deployment strategies.",
    tags: ["Kubernetes", "Helm", "GitHub Actions", "Docker", "Terraform"],
    href: "https://github.com/Zami878/Devops_lab_project",
  },
];

const vp = { once: true, margin: "-60px" as const };
const ease = "easeOut" as const;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  if (project.featured) {
    return (
      <motion.a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={vp}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.5, delay: index * 0.08, ease }}
        className="group col-span-full block rounded border border-border bg-card p-8 md:p-10"
        style={{ boxShadow: "inset 3px 0 0 transparent" }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = "oklch(0.76 0.17 75)";
          el.style.boxShadow = "inset 3px 0 0 oklch(0.76 0.17 75)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = "";
          el.style.boxShadow = "inset 3px 0 0 transparent";
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="mb-3 block font-mono text-xs tracking-widest text-accent uppercase">
              Flagship Project
            </span>
            <h3
              className="font-sans font-bold tracking-tight text-foreground"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
            >
              {project.title}
            </h3>
          </div>
          <ArrowUpRight
            className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-accent"
            size={24}
          />
        </div>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {project.description}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Badge
              key={t}
              variant="outline"
              className="rounded border-border font-mono text-xs text-muted-foreground transition-colors group-hover:border-accent/40"
            >
              {t}
            </Badge>
          ))}
        </div>
      </motion.a>
    );
  }

  return (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={vp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease }}
      className="group flex flex-col rounded border border-border bg-card p-6"
      style={{ boxShadow: "inset 3px 0 0 transparent" }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "oklch(0.76 0.17 75)";
        el.style.boxShadow = "inset 3px 0 0 oklch(0.76 0.17 75)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "";
        el.style.boxShadow = "inset 3px 0 0 transparent";
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-sans text-lg font-semibold text-foreground">
          {project.title}
        </h3>
        <ArrowUpRight
          className="mt-0.5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent"
          size={18}
        />
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <Badge
            key={t}
            variant="outline"
            className="rounded border-border font-mono text-xs text-muted-foreground transition-colors group-hover:border-accent/40"
          >
            {t}
          </Badge>
        ))}
      </div>
    </motion.a>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-28 px-6 md:px-12">
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease }}
          className="mb-4 font-mono text-xs tracking-widest text-accent uppercase"
        >
          Projects
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05, ease }}
          className="mb-16 font-sans font-bold tracking-tight text-foreground"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
        >
          Selected work.
        </motion.h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
