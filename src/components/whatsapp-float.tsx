import { hospital, whatsappLink, defaultWhatsappMessage } from "@/lib/hospital";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function WhatsappFloat() {
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:bottom-6">
      <a
        href={whatsappLink(defaultWhatsappMessage)}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-[#0e6e63]"
      >
        <WhatsAppIcon className="size-5" />
        {hospital.whatsappDisplay}
      </a>
      <a
        href={whatsappLink(defaultWhatsappMessage, "alt")}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-[#0e6e63]"
      >
        <WhatsAppIcon className="size-5" />
        {hospital.whatsappAltDisplay}
      </a>
    </div>
  );
}
