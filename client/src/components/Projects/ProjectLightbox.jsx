
function ProjectLightbox({ project, onClose }) {
    if (!project) return null;

    const isVideo = project.type === "video";

    return (
        <div className="lightbox" onClick={onClose}>
            <div
                className="lightbox-content"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    className="lightbox-close"
                    onClick={onClose}
                    aria-label="Close preview"
                >
                    &times;
                </button>

                {isVideo ? (
                    <video
                        src={project.full}
                        controls
                        autoPlay
                        playsInline
                    />
                ) : (
                    <img src={project.full} alt={project.title} />
                )}

                <div className="lightbox-caption">
                    <h3>{project.title}</h3>

                    {project.href && (
                        <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View original portfolio
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProjectLightbox;
