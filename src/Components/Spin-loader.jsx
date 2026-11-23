import "./Spin-loader.css";
import brandLogo from "../assests/images/logo.jpeg";

const Spin_loader = ({ visible = true, fullScreen = true }) => (
  <div
    className={`sp-loader ${fullScreen ? "sp-loader--fullscreen" : "sp-loader--inline"}`}
    style={{ display: visible ? "grid" : "none" }}
    role="status"
    aria-live="polite"
    aria-hidden={!visible}
  >
    <div className="sp-loader__content">
      <div className="sp-loader__mark">
        <span className="sp-loader__orbit" aria-hidden="true" />
        <img className="sp-loader__logo" src={brandLogo} alt="" />
      </div>
      <strong className="sp-loader__brand">SP.TECH.PVT.LTD</strong>
      <span className="sp-loader__message">
        Loading your experience ...
        <span className="sp-loader__dots" aria-hidden="true">...</span>
      </span>
    </div>
  </div>
);

export default Spin_loader;
