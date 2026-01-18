import { useState, useEffect } from "react";
import SearchableTopicsList from "@/components/SearchableTopicsList";
import ContentPage from "@/components/ContentPage";

export default function App() {
  const [showContentPage, setShowContentPage] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(true);

  const handleTopicClick = () => {
    setShowSearchBar(false);
    setTimeout(() => {
      setShowContentPage(true);
    }, 200);
  };

  const handleClose = () => {
    setShowContentPage(false);
    setTimeout(() => {
      setShowSearchBar(true);
    }, 200);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isTyping =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      // CMD/CTRL + P: Toggle search (works everywhere, even when typing)
      if (
        (e.metaKey || e.ctrlKey) &&
        (e.key === "p" || e.key === "P")
      ) {
        e.preventDefault();

        if (showContentPage) {
          setShowContentPage(false);
          setTimeout(() => {
            setShowSearchBar(!showSearchBar);
          }, 200);
        } else {
          setShowSearchBar(!showSearchBar);
        }
        return;
      }

      // CMD/CTRL + L: Toggle content (works everywhere, even when typing)
      if (
        (e.metaKey || e.ctrlKey) &&
        (e.key === "l" || e.key === "L")
      ) {
        e.preventDefault();

        if (showContentPage) {
          handleClose();
        } else {
          setShowSearchBar(false);
          setTimeout(() => {
            setShowContentPage(true);
          }, 200);
        }
        return;
      }

      // Escape: Blur input or close content
      if (e.key === "Escape") {
        e.preventDefault();

        if (isTyping) {
          // If typing, just blur the input
          (target as HTMLInputElement).blur();
        } else if (showContentPage) {
          // Close content page
          handleClose();
        } else if (!showSearchBar) {
          // Show search if nothing is visible
          setShowSearchBar(true);
        }
        return;
      }

      // Don't process other shortcuts while typing
      if (isTyping) {
        return;
      }

      // P: Toggle search bar (only when NOT typing)
      if (e.key === "p" || e.key === "P") {
        e.preventDefault();

        if (showContentPage) {
          setShowContentPage(false);
          setTimeout(() => {
            setShowSearchBar(!showSearchBar);
          }, 200);
        } else {
          setShowSearchBar(!showSearchBar);
        }
      }
      // L: Toggle content page (only when NOT typing)
      else if (e.key === "l" || e.key === "L") {
        e.preventDefault();

        if (showContentPage) {
          handleClose();
        } else {
          setShowSearchBar(false);
          setTimeout(() => {
            setShowContentPage(true);
          }, 200);
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () =>
      window.removeEventListener("keydown", handleKeyPress);
  }, [showContentPage, showSearchBar]);

  return (
    <div
      className="size-full flex items-center justify-center"
      style={{ backgroundColor: "#F8F8F8", minHeight: "100vh" }}
    >
      {/* Conditionally render SearchableTopicsList */}
      {showSearchBar && (
        <SearchableTopicsList
          onTopicClick={handleTopicClick}
          isVisible={true}
        />
      )}

      {/* Content Page Overlay */}
      <div
        className="fixed inset-0 flex items-center justify-center"
        style={{
          opacity: showContentPage ? 1 : 0,
          transform: showContentPage
            ? "scale(1)"
            : "scale(0.95)",
          transition:
            "opacity 450ms cubic-bezier(0.62, 0.61, 0.02, 1), transform 450ms cubic-bezier(0.62, 0.61, 0.02, 1)",
          pointerEvents: showContentPage ? "auto" : "none",
          zIndex: 100,
        }}
      >
        {showContentPage && (
          <ContentPage onClose={handleClose} />
        )}
      </div>
    </div>
  );
}