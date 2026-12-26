
import { useState } from "react";

import projects from "./ProjectData";
import ProjectCard from "./ProjectCard";
import ProjectFilters from "./ProjectFilters";
import ProjectLightbox from "./ProjectLightbox";
import type { Filter, MediaProject } from "./types";

import "./Projects.css";

function Projects() {
    const [activeFilter, setActiveFilter] = useState<Filter>("all");
    const [selectedProject, setSelectedProject] = useState<MediaProject | null>(null);

    const filteredProjects =
        activeFilter === "all"
            ? projects
            : projects.filter(
                  (project) => project.category === activeFilter
              );

    return (
        <section id="work">
            <h2>Things I’ve made</h2>

            <p className="work-intro">
                Emotes, osu! graphics, a few studies and showcase videos.
                Tap a piece to see it bigger.
            </p>

            <ProjectFilters
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
            />

            <div className="gallery">
                {filteredProjects.map((project) => (
                    <ProjectCard
                        key={project.title}
                        project={project}
                        onSelect={setSelectedProject}
                    />
                ))}
            </div>

            <p className="more">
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
