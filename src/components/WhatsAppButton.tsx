import { SocialIcon } from "./Icon";

export default function WhatsAppButton({ whatsapp }: { whatsapp: string }) {
  if (!whatsapp) return null;
  return (
    <a
      href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I'd like to know more about your tour packages.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 [&_svg]:h-7 [&_svg]:w-7"
    >
      <SocialIcon name="whatsapp" />
    </a>
  );
}
