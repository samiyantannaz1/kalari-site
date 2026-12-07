// import type { Dict } from "@/lib/i18n";
// import MotionToggle from "./MotionToggle";

// export default function Footer({ d }: { d: Dict }) {
//   return (
//     <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-[5vw] pb-24 pt-6 text-sm text-mut">
//       <span>{d.footer}</span>
//       <MotionToggle pause={d.motion.pause} play={d.motion.play} />
//     </footer>
//   );
// }



import type { Dict } from "@/lib/i18n";
import MotionToggle from "./MotionToggle";

export default function Footer({ d }: { d: Dict }) {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-[5vw] pb-24 pt-6 text-sm text-mut">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <span>{d.footer}</span>

        <span>
          {d.brand === "Hossein Kalari" ? "Website designed & developed by" : "طراحی و توسعه وب‌سایت توسط"}{" "}
          <a
            href="https://tannazsamiyan.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6f95ff] transition-colors hover:text-white"
          >
            Tannaz Samiyan
          </a>
        </span>
      </div>

      <MotionToggle pause={d.motion.pause} play={d.motion.play} />
    </footer>
  );
}
