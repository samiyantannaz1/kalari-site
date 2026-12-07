// import { site } from "@/lib/site";

// export default function WhatsAppButton() {
//   return (
//     <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer"
//        className="fixed bottom-5 end-5 z-50 rounded-full bg-glow px-5 py-3 text-sm font-semibold text-[#06112b]">WhatsApp</a>
//   );
// }



import { site } from "@/lib/site";

export default function WhatsAppButton() {
  if (!site.whatsapp) return null;

  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 end-5 z-50 rounded-full bg-glow px-5 py-3 text-sm font-semibold text-[#06112b]"
    >
      WhatsApp
    </a>
  );
}
