import { useEffect, useRef, type SyntheticEvent } from "react";
import type { MediaProject } from "./types";
import stylesA from "./Projects.module.css";
import stylesB from "../../index.module.css";

type Props = {
    project: MediaProject | null;
    onClose: () => void;
};

function ProjectLightbox({ project, onClose }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (project && dialog && !dialog.open) dialog.showModal();
    }, [project]);

    const close = () => dialogRef.current?.close();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // If the full-size image fails to load, show the thumbnail instead.
    const showThumbnail = (e: SyntheticEvent<HTMLImageElement>) => {
        const img = e.currentTarget;
        if (project && img.getAttribute("src") !== project.thumbnail) {
            img.src = project.thumbnail;
        }
    };

    return (
        <dialog
            className={stylesA.lb}
            ref={dialogRef}
            aria-label="Piece viewer"
            onClose={onClose}
            onClick={(e) => e.target === e.currentTarget && close()}
        >
            {project && (
                <div className={stylesA.lbBody}>
                    <button type="button" className={stylesA.lbClose} onClick={close} aria-label="Close">
                        &times;
                    </button>

                    <div className={stylesA.lbMedia}>
                        {project.type === "video" ? (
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
                                onError={showThumbnail}
                            />
                        )}
                    </div>

                    <p className={stylesA.lbTitle}>{project.title}</p>
                    <a className={stylesB.btn + " " + stylesB.alt} href={project.href} target="_blank" rel="noopener noreferrer">
                        See it on VGen
                    </a>
                </div>
            )}
        </dialog>
    );
}

export default ProjectLightbox;