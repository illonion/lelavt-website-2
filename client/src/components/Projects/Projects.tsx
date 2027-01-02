import { useEffect, useState } from "react";

import ProjectCard from "./ProjectCard";
import ProjectFilters from "./ProjectFilters";
import ProjectLightbox from "./ProjectLightbox";
import type { Filter, MediaProject, Project } from "./types";

import styles from "./Projects.module.css";

function Projects() {
    const [activeFilter, setActiveFilter] = useState<Filter>("all");
    const [selectedProject, setSelectedProject] = useState<MediaProject | null>(null);
    const [projects, setProjects] = useState<Project[]>([]);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetch("/api/projects")
            .then((res) => {
                if (!res.ok) throw new Error(`${res.status}`);
                return res.json();
            })
            .then(setProjects)
            .catch(() => setError(true));
    }, []);

    const filteredProjects =
        activeFilter === "all"
            ? projects
            : projects.filter(
                  (project) => project.category === activeFilter
              );

    return (
        <section id="work">
            <h2>Things I’ve made</h2>

            <p className={styles.workIntro}>
                Emotes, osu! graphics, a few studies and showcase videos.
                Tap a piece to see it bigger.
            </p>

            <ProjectFilters
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
            />

            {error && <p>Couldn't load the gallery. Please try again later.</p>}

            <div className={styles.gallery}>
                {filteredProjects.map((project) => (
                    <ProjectCard
                        key={project.title}
                        project={project}
                        onSelect={setSelectedProject}
                    />
                ))}
            </div>

            <p className={styles.more}>
                <a
                    href="https://vgen.co/lela/portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    See the full portfolio on VGen
                </a>
            </p>

            <ProjectLightbox
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}

export default Projects;
