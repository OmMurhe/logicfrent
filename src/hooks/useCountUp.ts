import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function useCountUp() {
  const { pathname } = useLocation();

  useEffect(() => {
    const counters =
      document.querySelectorAll<HTMLElement>(".count-number");

    const animateCounter = (node: HTMLElement) => {
      const target = Number(node.dataset.count || "0");
      const duration = 1200;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        node.textContent = `${Math.round(target * eased)}+`;

        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => observer.observe(counter));

    return () => observer.disconnect();
  }, [pathname]);
}