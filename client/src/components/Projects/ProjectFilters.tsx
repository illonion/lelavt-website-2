import type { Filter } from "./types";
import styles from "./Projects.module.css"

const filters: { label: string; value: Filter }[] = [
    { label: "All", value: "all" },
    { label: "Emotes", value: "emotes" },
    { label: "osu! graphics", value: "osu" },
    { label: "Art", value: "art" },
    { label: "Video edits", value: "video" },
];

type Props = {
    activeFilter: Filter;
    setActiveFilter: (filter: Filter) => void;
};

function ProjectFilters({ activeFilter, setActiveFilter }: Props) {
    return (
        <div className={styles.filters} role="group" aria-label="Filter my work">
            {filters.map((filter) => (
                <button
                    key={filter.value}
                    type="button"
                    data-filter={filter.value}
                    aria-pressed={activeFilter === filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}

export default ProjectFilters;