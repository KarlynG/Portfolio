import { config } from '../config';

const Footer = () => (
  <footer className="footer">
    <div className="col footer-row">
      <span>
        © {new Date().getFullYear()} {config.fullName}
      </span>
      <span>{config.location}</span>
    </div>
  </footer>
);

export default Footer;
