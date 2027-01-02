import type { MediaProject, Project } from "./types";
import styles from "./Projects.module.css";

type Props = {
    project: Project;
    onSelect: (project: MediaProject) => void;
};

function ProjectCard({ project, onSelect }: Props) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (project.type === "youtube") {
        return (
            <a className={styles.piece + " " + styles.video} href={project.href} target="_blank" rel="noopener noreferrer">
                <img src={project.thumbnail} alt={project.title} loading="lazy" decoding="async" />
                <span className={styles.cap}>{project.title}</span>
            </a>
        );
    }

    return (
        <button
            type="button"
            className={styles.piece}
            onClick={() => onSelect(project)}
            aria-label={`View ${project.title}`}
        >
            {project.type === "video" ? (
                <video
                    src={project.thumbnail}
                    muted
                    loop
                    playsInline
                    autoPlay={!reduceMotion}
                    preload="none"
                    aria-label={project.title}
                />
            ) : (
                <img src={project.thumbnail} alt={project.title} loading="lazy" decoding="async" />
            )}
            <span className={styles.cap}>{project.title}</span>
        </button>
    );
}

export default ProjectCard;
