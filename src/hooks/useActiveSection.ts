import { useEffect, useState } from "react";

/** Returns the id of the section currently in view for nav highlighting. */
export function useActiveSection(ids: string[]) {
    const [active, setActive] = useState(ids[0]);

    useEffect(() => {
        // Scroll-based detection works even though sections are lazy-loaded
        // and may not exist in the DOM when the observer would attach.
        const update = () => {
            const marker = window.scrollY + window.innerHeight * 0.4;
            let current = ids[0];
            for (const id of ids) {
                const el = document.getElementById(id);
                if (el && el.offsetTop <= marker) current = id;
            }
            setActive(current);
        };

        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [ids]);

    return active;
}
