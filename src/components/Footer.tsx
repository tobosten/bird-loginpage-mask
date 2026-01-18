import { useState } from "react";
import ArrowDown from "../assets/arrow-down.png";
import ArrowUp from "../assets/arrow-up.png";
import FooterBtnAnimation from "./FooterBtnAnimation";

export default function Footer() {
  const [showFooter, setShowFooter] = useState<boolean>(false); // Initial value false

  const handleShowFooterToggle = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    /*  if (!showFooter) {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    } */
    e.currentTarget.blur();
    setShowFooter(!showFooter);
  };

  return (
    <div className={`footer`}>
      {showFooter || (
        <>
          <div className="footer-toggle-eyecatcher eyecatcher1"></div>
          <div className="footer-toggle-eyecatcher eyecatcher2"></div>
          <div className="footer-toggle-eyecatcher eyecatcher3"></div>
        </>
      )}

      <button className="footer-toggle-btn" onClick={handleShowFooterToggle}>
        <img
          src={showFooter ? ArrowDown : ArrowUp}
          alt="Toggle Footer"
          className="footer-toggle-img"
        />
        <FooterBackground showFooter={showFooter} />
      </button>

      <div className={`footer-content ${showFooter ? "footerVisible" : ""}`}>
        <FooterBackground showFooter={showFooter} />

        {showFooter && (
          <>
            <div className={`${showFooter ? "footerVisible" : ""}`}>
              <button>About</button>
              <button>Contact</button>
              <button>FAQ</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function FooterBackground({ showFooter }: { showFooter: boolean }) {
  return (
    <div
      className={`footer-background-overlay ${
        showFooter ? "footerVisible" : ""
      }`}
    ></div>
  );
}
