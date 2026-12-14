const MESSAGES = [
  "Free delivery on orders over 1000 MAD",
  "Cash on delivery across Morocco",
  "Premium squat-proof fabric",
  "New — the Love Set in Blush Pink",
];

function Set() {
  return (
    <span className="flex items-center">
      {MESSAGES.map((m, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6 text-[0.62rem] uppercase tracking-[0.28em]">
            {m}
          </span>
          <span aria-hidden className="text-pink/70">
            ◆
          </span>
        </span>
      ))}
    </span>
  );
}

export default function AnnouncementBar() {
  return (
    <div className="marquee bg-burgundy text-cream/95 overflow-hidden">
      <div className="marquee-track py-2.5">
        <Set />
        <Set />
      </div>
    </div>
  );
}
