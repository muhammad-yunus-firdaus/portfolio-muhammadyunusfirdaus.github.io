/** True on devices with a hovering pointer whose user did not ask for reduced motion. */
export default function allowsMouseMotion() {
    return Boolean(
        window.matchMedia?.('(hover: hover) and (prefers-reduced-motion: no-preference)')?.matches
    );
}
