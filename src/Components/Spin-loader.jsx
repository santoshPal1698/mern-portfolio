import "./Spin-loader.css";
import { useLocation } from "react-router-dom";
import brandLogo from "../assests/images/logo.jpeg";
import spRealityLogo from "../assests/images/reality_sp_logo.jpeg";

const Spin_loader = ({ visible = true, fullScreen = true }) => {
  const { pathname } = useLocation();
  const isRealtyRoute = pathname.replace(/\/+$/, "").toLowerCase() === "/realty-sp";
  const logo = isRealtyRoute ? spRealityLogo : brandLogo;
  const brand = isRealtyRoute ? "REALTY WITH SP" : "SP.TECH.PVT.LTD";

  return (
    <div
      className={`sp-loader ${isRealtyRoute ? "sp-loader--realty" : "sp-loader--default"} ${fullScreen ? "sp-loader--fullscreen" : "sp-loader--inline"}`}
      style={{ display: visible ? "grid" : "none" }}
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
    >
      <div className="sp-loader__content">
        <div className="sp-loader__mark">
          <span className="sp-loader__orbit" aria-hidden="true" />
          <img className={`sp-loader__logo ${isRealtyRoute ? "sp-loader__logo--realty" : ""}`} src={logo} alt="" />
        </div>
        <strong className="sp-loader__brand">{brand}</strong>
        <span className="sp-loader__message">
          Loading your experience ...
          <span className="sp-loader__dots" aria-hidden="true">...</span>
        </span>
      </div>
    </div>
  );
};

export default Spin_loader;
