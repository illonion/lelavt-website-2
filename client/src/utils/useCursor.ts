import { useEffect } from "react";
import { convertAniBinaryToCSS } from "ani-cursor";

const cursors: [file: string, selector: string][] = [
    ["normal", "body"],
    ["link", "a, a *, button, button *, [role='button'], [role='option'], [role='combobox']"],
    ["text", "input, textarea"],
    ["no", "button:disabled, button:disabled *, [aria-disabled='true']"],
];

export function useCursors() {
    useEffect(() => {
        const styles = cursors.map(([name, selector]) => {
            const style = document.createElement("style");
            document.head.appendChild(style);

            fetch(`/cursors/${name}.ani`)
                .then((res) => {
                    if (!res.ok) throw  new Error(`${res.status}`);
                    return res.arrayBuffer();
                })
                .then((data) => {
                    style.textContent = convertAniBinaryToCSS(`:is(${selector})`, new Uint8Array(data));
                })
                .catch((err) => console.warn(`Cursor "${name}" failed to load`, err));

            return style;
        });

        return () => styles.forEach((style) => style.remove());
    }, []);
}