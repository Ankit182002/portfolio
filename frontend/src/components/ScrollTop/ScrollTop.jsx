import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisible = () => {
            setVisible(window.scrollY > 300);
        };

        window.addEventListener(
            "scroll",
            toggleVisible
        );

        return () =>
            window.removeEventListener(
                "scroll",
                toggleVisible
            );
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <>
            {visible && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-cyan-500 text-white shadow-lg hover:scale-110 transition"
                >
                    <FaArrowUp />
                </button>
            )}
        </>
    );
};

export default ScrollTop;