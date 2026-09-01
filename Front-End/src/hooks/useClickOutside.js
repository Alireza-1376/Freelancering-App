import { useEffect, useRef } from "react";

export default function useClickOutside(close) {
    const ref = useRef();
    useEffect(() => {
        function handleClick(e) {

            if (!ref.current) return;

            const clickedInsideModal = ref.current.contains(e.target);
            console.log(clickedInsideModal)
            const clickedInsideCalendar =e.target.closest(".rmdp-wrapper");
            if (!clickedInsideModal && !clickedInsideCalendar) {
                close();
            }
        }
        document.addEventListener("click", handleClick)
        return () => {
            document.removeEventListener("click", handleClick)
        }
    }, [])

    return { ref }
}