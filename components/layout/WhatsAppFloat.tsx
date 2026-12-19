"use client";

const WHATSAPP_NUMBER = "917069830117";
const WHATSAPP_TEXT = encodeURIComponent("Hi E-Summit'27 Team, I have a query regarding E-Summit'27.");
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`;

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with E-Summit'27 support on WhatsApp (+91 70698 30117)"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-[#25D366]/40 bg-[#071525]/92 p-1.5 text-white shadow-[0_10px_30px_rgba(0,0,0,0.45),0_0_20px_rgba(37,211,102,0.22)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/80 hover:shadow-[0_14px_34px_rgba(0,0,0,0.55),0_0_26px_rgba(37,211,102,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718] sm:bottom-6 sm:right-6 lg:pr-4"
    >
      <span className="flex size-[44px] shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#04140a] transition-transform duration-200 group-hover:scale-105 sm:size-[46px]">
        <svg viewBox="0 0 32 32" aria-hidden="true" className="size-[24px] fill-current sm:size-[26px]">
          <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.75 12.75 0 0 0 6.33 1.67h.01c7.06 0 12.79-5.73 12.79-12.79 0-3.42-1.33-6.63-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2Zm0 23.38h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.58 10.58 0 0 1-1.63-5.69c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.5 1.1 7.5 3.11a10.54 10.54 0 0 1 3.1 7.51c0 5.85-4.76 10.57-10.68 10.57Zm5.82-7.95c-.32-.16-1.88-.93-2.18-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.08 1.3 3.29c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </span>
      <span className="hidden flex-col leading-tight lg:flex">
        <span className="font-satoshi text-[13px] font-semibold text-white">WhatsApp Help</span>
        <span className="font-geist-mono text-[10.5px] text-white/60">70698 30117</span>
      </span>
    </a>
  );
}
