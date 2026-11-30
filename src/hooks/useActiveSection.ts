import { useEffect, useState } from "react";

/** Returns the id of the section currently in view for nav highlighting. */
export function useActiveSection(ids: string[]) {
    const [active, setActive] = useState(ids[0]);

    useEffect(() => {
        // The active section is the last one whose top has passed 40% of the
        // way down the screen.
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
