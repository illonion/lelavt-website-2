import { useEffect, useRef } from "react";

function ProjectLightbox({ project, onClose }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (project && !dialog.open) dialog.showModal();
    }, [project]);

    const close = () => dialogRef.current.close();
    const isVideo = project?.type === "video";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // If the full-size image fails to load, show the thumbnail instead.
    const useThumbnail = (e) => {
        e.currentTarget.onerror = null;
        if (e.currentTarget.getAttribute("src") !== project.thumbnail) {
            e.currentTarget.src = project.thumbnail;
        }
    };

    return (
        <dialog
            id="lb"
            ref={dialogRef}
            aria-label="Piece viewer"
            onClose={onClose}
            onClick={(e) => e.target === e.currentTarget && close()}
        >
            {project && (
                <div className="lb-body">
                    <button
                        type="button"
                        className="lb-close"
                        onClick={close}
                        aria-label="Close"
                    >
                        &times;
                    </button>

                    <div className="lb-media">
                        {isVideo ? (
                            <video
                                key={project.full}
                                src={project.full}
                                controls
                                loop
                                muted
                                playsInline
                                autoPlay={!reduceMotion}
                            />
                        ) : (
                            <img
                                key={project.full}
                                src={project.full}
                                alt={project.title}
                                onError={useThumbnail}
                            />
                        )}
                    </div>

                    <p className="lb-title">{project.title}</p>

                    <a
                        className="btn alt"
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        See it on VGen
                    </a>
                </div>
            )}
        </dialog>
    );
}

export default ProjectLightbox;
