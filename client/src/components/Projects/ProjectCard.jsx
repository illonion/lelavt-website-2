
function ProjectCard({ project, onSelect }) {
    const isVideo = project.type === "video";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (project.type === "youtube") {
        return (
            <a
                className="piece video"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
            >
                <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                />
                <span className="cap">{project.title}</span>
            </a>
        );
    }

    return (
        <button
            type="button"
            className="piece"
            onClick={() => onSelect(project)}
            aria-label={`View ${project.title}`}
        >
            {isVideo ? (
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
                <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                />
            )}

            <span className="cap">{project.title}</span>
        </button>
    );
}

export default ProjectCard;
