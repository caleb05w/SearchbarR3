import {
  VideosIllustration,
  QuestionBankIllustration,
  CheatsheetsIllustration,
  FlashcardsIllustration,
  DatabookIllustration,
  BootcampIllustration,
  GlossaryIllustration,
  VocabIllustration,
  LessonsIllustration,
  TextbookIllustration,
  ExamIllustration,
  PredictedPaperIllustration,
} from "./FeatureIllustrations";

const recentSearches = [
  "Force",
  "Chemistry Physics",
  "Aerodynamics",
  "Chemistry Force Applications",
  "Client Side Rendering",
];

const features = [
  {
    name: "Videos",
    component: VideosIllustration,
    description: "Watch demo lessons",
  },
  {
    name: "QuestionBank",
    component: QuestionBankIllustration,
    description: "50+ questions",
  },
  {
    name: "Cheatsheets",
    component: CheatsheetsIllustration,
    description: "Reference guides",
  },
  {
    name: "Flashcards",
    component: FlashcardsIllustration,
    description: "Test your memory",
  },
  {
    name: "Databook",
    component: DatabookIllustration,
    description: "Essential formulas",
  },
  {
    name: "Bootcamp",
    component: BootcampIllustration,
    description: "Intensive exam prep",
  },
  {
    name: "Glossary",
    component: GlossaryIllustration,
    description: "Term definitions",
  },
  {
    name: "Vocab",
    component: VocabIllustration,
    description: "Build your vocabulary",
  },
  {
    name: "Lessons",
    component: LessonsIllustration,
    description: "Structured learning",
  },
  {
    name: "Textbook",
    component: TextbookIllustration,
    description: "Comprehensive content",
  },
  {
    name: "Exam",
    component: ExamIllustration,
    description: "Past papers & mocks",
  },
  {
    name: "Predicted Paper",
    component: PredictedPaperIllustration,
    description: "Upcoming exam papers",
  },
];

interface InitialSearchScreenProps {
  showAllFeatures: boolean;
  setShowAllFeatures: (show: boolean) => void;
  onSearchHistoryClick: (searchTerm: string) => void;
}

export default function InitialSearchScreen({
  showAllFeatures,
  setShowAllFeatures,
  onSearchHistoryClick,
}: InitialSearchScreenProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative flex-1 w-full overflow-hidden">
      <style>{`
        @keyframes featureCardSlideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes featureCardSlideOut {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(-10px);
          }
        }
        
        .content-stretch::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Recent Searches - Animated collapse/expand */}
      <div
        className="w-full overflow-hidden"
        style={{
          maxHeight: showAllFeatures ? "0px" : "150px",
          opacity: showAllFeatures ? 0 : 1,
          transform: showAllFeatures
            ? "translateY(-20px)"
            : "translateY(0)",
          transition:
            "all 500ms cubic-bezier(0.4, 0.0, 0.2, 1)",
          pointerEvents: showAllFeatures ? "none" : "auto",
        }}
      >
        <div className="content-stretch flex flex-col gap-[16px] items-start px-[32px] py-[24px] relative shrink-0 w-full">
          <div
            className="content-stretch flex gap-[12px] items-start relative shrink-0 overflow-x-auto overflow-y-hidden w-full"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {recentSearches.map((search, index) => (
              <div
                key={index}
                className="bg-white border-[#D7D6E6] border-solid content-stretch flex items-center justify-center px-[20px] py-[12px] relative rounded-[999px] shrink-0 cursor-pointer hover:bg-[#f7f7f9] transition-colors whitespace-nowrap"
                style={{ borderWidth: "1.5px" }}
                onClick={() => onSearchHistoryClick(search)}
              >
                <p className="css-ew64yg font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.2] opacity-60 relative shrink-0 text-[#171c1d] text-[14px] tracking-[-0.49px]">
                  {search}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Features */}
      <div className="content-stretch flex flex-col items-start relative flex-1 w-full">
        {/* Header */}
        <div className="content-stretch flex items-center justify-between px-[32px] py-[24px] relative shrink-0 w-full">
          <p className="css-ew64yg font-['Manrope:Bold',sans-serif] font-bold leading-[1.2] opacity-60 relative shrink-0 text-[20px] text-black tracking-[-0.7px]">
            Popular Features
          </p>
          <button
            onClick={() => setShowAllFeatures(!showAllFeatures)}
            className="cursor-pointer"
          >
            <p className="css-ew64yg decoration-solid font-['Manrope:Bold',sans-serif] font-bold leading-[1.2] opacity-60 relative shrink-0 text-[#171c1d] text-[16px] tracking-[-0.56px] underline hover:opacity-80 transition-opacity">
              {showAllFeatures ? "Show Less" : "View All"}
            </p>
          </button>
        </div>

        {/* Features Grid */}
        <div
          className="content-stretch px-[32px] pb-[24px] relative shrink-0 w-full overflow-hidden"
          style={{
            maxHeight: showAllFeatures ? "650px" : "200px",
            transition:
              "max-height 500ms cubic-bezier(0.4, 0.0, 0.2, 1)",
          }}
        >
          <div
            className="grid gap-[16px] w-full"
            style={{
              gridTemplateColumns: "repeat(4, 1fr)",
            }}
          >
            {features.map((feature, index) => {
              // Calculate delay for staggered animation
              const isHiddenCard = index >= 4;
              const isVisible = showAllFeatures || index < 4;
              const delay = (index - 4) * 40;

              // Determine animation state
              const isAnimatingIn =
                isHiddenCard && showAllFeatures;
              const isAnimatingOut =
                isHiddenCard && !showAllFeatures;

              return (
                <div
                  key={feature.name}
                  className="content-stretch flex flex-col gap-[16px] items-center justify-center relative shrink-0 cursor-pointer hover:opacity-80"
                  style={{
                    animationName: isAnimatingIn
                      ? "featureCardSlideIn"
                      : isAnimatingOut
                        ? "featureCardSlideOut"
                        : "none",
                    animationDuration:
                      isAnimatingIn || isAnimatingOut
                        ? "400ms"
                        : "0ms",
                    animationTimingFunction:
                      isAnimatingIn || isAnimatingOut
                        ? "cubic-bezier(0.4, 0.0, 0.2, 1)"
                        : "ease",
                    animationDelay:
                      isAnimatingIn || isAnimatingOut
                        ? `${delay}ms`
                        : "0ms",
                    animationFillMode:
                      isAnimatingIn || isAnimatingOut
                        ? "both"
                        : "none",
                    pointerEvents: isVisible ? "auto" : "none",
                    width: "100%",
                  }}
                >
                  {/* Feature Card */}
                  <div className="bg-white h-[120px] relative rounded-[10px] shrink-0 w-full hover:bg-[#F7F7F9] transition-colors">
                    <div
                      aria-hidden="true"
                      className="absolute border-[#D7D6E6] border-b-[4px] border-l-[1.5px] border-r-[1.5px] border-solid border-t-[1.5px] inset-0 pointer-events-none rounded-[10px]"
                    />
                    <div className="flex flex-col items-center size-full overflow-hidden">
                      <div className="content-stretch flex flex-col items-center justify-center px-[8px] py-[16px] relative size-full">
                        <feature.component />
                      </div>
                    </div>
                  </div>

                  {/* Feature Name */}
                  <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-black">
                    <p className="css-ew64yg font-['Manrope:Bold',sans-serif] font-bold leading-[1.2] relative shrink-0 text-[11px] tracking-[-0.385px] text-center">
                      {feature.name}
                    </p>
                    <p className="css-ew64yg font-['Manrope:SemiBold',sans-serif] font-semibold leading-[1.2] opacity-60 relative shrink-0 text-[#171c1d] text-[12.1815px] tracking-[-0.42626px] text-center">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}