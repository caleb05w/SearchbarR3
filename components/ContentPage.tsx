import MacBookPro from "@/imports/MacBookPro1649";

interface ContentPageProps {
  onClose: () => void;
}

export default function ContentPage({ onClose }: ContentPageProps) {
  return (
    <div className="relative w-full h-full max-w-[1728px] max-h-[900px]">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-8 right-8 z-50 bg-black/70 hover:bg-black/90 text-white rounded-full p-3 transition-colors"
        aria-label="Close"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* Content */}
      <div className="w-full h-full overflow-auto rounded-lg shadow-2xl">
        <MacBookPro />
      </div>
    </div>
  );
}
