
function ProjectCard({ project, onSelect }) {
    const isVideo = project.type === "video";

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
                    autoPlay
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
