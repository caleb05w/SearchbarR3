import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import svgPaths from "@/imports/svg-k28mmf9ef";
import svgPathsSecond from "@/imports/svg-adve6869i9";

interface DropdownOption {
  label: string;
  value: string;
  hasSubmenu?: boolean;
  submenuItems?: { label: string; value: string }[];
}

const dropdownOptions: DropdownOption[] = [
  {
    label: "Subject",
    value: "subject",
    hasSubmenu: true,
    submenuItems: [
      { label: "All", value: "all" },
      { label: "Chemistry", value: "chemistry" },
      { label: "TOK", value: "tok" },
      { label: "English B", value: "english-b" },
      { label: "History", value: "history" },
      { label: "Math AA", value: "math-aa" },
      { label: "Physics", value: "physics" },
    ],
  },
  {
    label: "Jojo AI Chats",
    value: "jojo-ai",
    hasSubmenu: false,
  },
  {
    label: "Exemplars",
    value: "exemplars",
    hasSubmenu: false,
  },
];

interface FilterDropdownProps {
  selectedFilter: string;
  onFilterChange: (value: string) => void;
}

export default function FilterDropdown({
  selectedFilter,
  onFilterChange,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredOption, setHoveredOption] = useState<
    string | null
  >(null);
  const [submenuPosition, setSubmenuPosition] = useState({
    top: 0,
    left: 0,
  });
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mainDropdownRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<{
    [key: string]: HTMLDivElement | null;
  }>({});

  // Update submenu position when hoveredOption changes or on scroll/resize
  useEffect(() => {
    const updateSubmenuPosition = () => {
      if (hoveredOption && mainDropdownRef.current) {
        const mainDropdownRect =
          mainDropdownRef.current.getBoundingClientRect();
        setSubmenuPosition({
          top: mainDropdownRect.top,
          left: mainDropdownRect.right - 275,
        });
      }
    };

    updateSubmenuPosition();

    // Recalculate position on scroll or resize
    window.addEventListener(
      "scroll",
      updateSubmenuPosition,
      true,
    );
    window.addEventListener("resize", updateSubmenuPosition);

    return () => {
      window.removeEventListener(
        "scroll",
        updateSubmenuPosition,
        true,
      );
      window.removeEventListener(
        "resize",
        updateSubmenuPosition,
      );
    };
  }, [hoveredOption]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setHoveredOption(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
  }, []);

  const handleOptionHover = (optionValue: string) => {
    const option = dropdownOptions.find(
      (opt) => opt.value === optionValue,
    );
    if (option?.hasSubmenu) {
      const optionElement = optionRefs.current[optionValue];
      if (optionElement && mainDropdownRef.current) {
        const rect = optionElement.getBoundingClientRect();
        const mainDropdownRect =
          mainDropdownRef.current.getBoundingClientRect();
        setSubmenuPosition({
          top: mainDropdownRect.top,
          left: mainDropdownRect.right - 275, // Subtract pixels to move left (try different values)
        });
      }
      setHoveredOption(optionValue);
    } else {
      setHoveredOption(null);
    }
  };

  const handleOptionClick = (value: string) => {
    onFilterChange(value);
    setIsOpen(false);
    setHoveredOption(null);
  };

  const getDisplayLabel = (value: string): string => {
    // Check all options and submenu items
    for (const option of dropdownOptions) {
      if (option.value === value) {
        return option.label;
      }
      if (option.submenuItems) {
        const submenuItem = option.submenuItems.find(
          (item) => item.value === value,
        );
        if (submenuItem) {
          return submenuItem.label;
        }
      }
    }
    return value;
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Dropdown Button */}
      <div
        className="content-stretch flex gap-[3.045px] items-center justify-between relative shrink-0 cursor-pointer min-w-20"
        onClick={() => setIsOpen(!isOpen)}
      >
        <p className="css-ew64yg font-['Manrope:Bold',sans-serif] font-bold leading-[1.2] opacity-60 relative shrink-0 text-[#171c1d] text-[15.2265px] tracking-[-0.53295px]">
          {getDisplayLabel(selectedFilter)}
        </p>
        <div
          className="relative shrink-0 size-[18.273px] transition-transform duration-200 opacity-60"
          data-name="ChevronDown"
          style={{
            transform: isOpen
              ? "rotate(180deg)"
              : "rotate(0deg)",
          }}
        >
          <ChevronDown
            className="size-full text-[#171c1d]"
            strokeWidth={2.5}
          />
        </div>
      </div>

      {/* First Layer Dropdown */}
      {isOpen && (
        <div
          ref={mainDropdownRef}
          className=" absolute top-full left-0 bg-white rounded-lg shadow-lg z-50 border border-[#E5E7EB]"
          style={{
            minWidth: "120px",
            marginTop: "24px",
          }}
        >
          {dropdownOptions.map((option) => (
            <div
              key={option.value}
              ref={(el) =>
                (optionRefs.current[option.value] = el)
              }
              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-[#f7f7f9] transition-colors"
              onMouseEnter={() =>
                handleOptionHover(option.value)
              }
              onClick={() => {
                if (!option.hasSubmenu) {
                  handleOptionClick(option.value);
                }
              }}
            >
              <p className="css-ew64yg font-['Manrope:Bold',sans-serif] font-bold leading-[1.2] opacity-60 text-[#171c1d] text-[14px] tracking-[-0.49px]">
                {option.label}
              </p>
              {option.hasSubmenu && (
                <div
                  className="shrink-0 size-[14px]"
                  data-name="Vector"
                >
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="xMidYMid meet"
                    viewBox="0 0 16.5 27.4676"
                  >
                    <path
                      clipRule="evenodd"
                      d={svgPaths.p1f056c00}
                      fill="var(--fill-0, black)"
                      fillRule="evenodd"
                      id="Vector"
                      opacity="0.56"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Second Layer Dropdown (Submenu) */}
      {isOpen && hoveredOption && (
        <div
          className="top-[5rem] fixed bg-white rounded-lg shadow-lg overflow-hidden z-50 border border-[#E5E7EB]"
          style={{
            left: submenuPosition.left,
            minWidth: "180px",
          }}
          onMouseEnter={() => setHoveredOption(hoveredOption)}
          onMouseLeave={() => setHoveredOption(null)}
        >
          {dropdownOptions
            .find((opt) => opt.value === hoveredOption)
            ?.submenuItems?.map((item, index) => (
              <div
                key={item.value}
                className={`flex items-center justify-between px-5 py-2 cursor-pointer transition-colors ${
                  selectedFilter === item.value
                    ? "bg-[#f7f7f9]"
                    : "hover:bg-[#f7f7f9]"
                }`}
                onClick={() => handleOptionClick(item.value)}
              >
                <p
                  className={`css-ew64yg font-['Manrope:Bold',sans-serif] font-bold leading-[1.2] text-[14px] tracking-[-0.49px] ${
                    selectedFilter === item.value
                      ? "text-black"
                      : "text-[#171c1d] opacity-60"
                  }`}
                >
                  {item.label}
                </p>
                {selectedFilter === item.value && (
                  <div className="shrink-0 size-[20px]">
                    <svg
                      className="block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 48 48"
                    >
                      <path
                        d={svgPathsSecond.p3686a600}
                        fill="var(--fill-0, black)"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}