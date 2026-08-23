import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-top">
        <div className="footer-info">
           <Link href="/" className="footer-logo">
             GYM<span className="text-accent">FIT</span>
           </Link>
           <p className="footer-desc">
             Helping people get stronger, leaner, and more confident through personalized online coaching and sustainable fitness systems.
           </p>
           <div className="footer-socials">
             <a href="https://instagram.com" className="social-link" target="_blank" rel="noopener noreferrer">
               <span>Instagram</span>
             </a>
             <a href="https://wa.me/1234567890" className="social-link" target="_blank" rel="noopener noreferrer">
               <span>WhatsApp</span>
             </a>
             <a href="mailto:contact@example.com" className="social-link">
               <span>Email</span>
             </a>
           </div>
        </div>

        <div className="footer-navs">
          <div className="footer-nav-col">
            <h4 className="footer-nav-title">Navigation</h4>
            <Link href="#about" className="footer-link">About Me</Link>
            <Link href="#transformations" className="footer-link">Transformations</Link>
            <Link href="#coaching" className="footer-link">Coaching Program</Link>
            <Link href="#faq" className="footer-link">FAQ</Link>
          </div>
          <div className="footer-nav-col">
            <h4 className="footer-nav-title">Legal</h4>
            <Link href="#" className="footer-link">Privacy Policy</Link>
            <Link href="#" className="footer-link">Terms & Conditions</Link>
            <p className="footer-disclaimer">
              Fitness and nutrition information provided through this website is for general educational purposes and is not a substitute for professional medical advice.
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-massive-text">ANURAG YADHUVASHI</div>
        <div className="footer-meta">
          <p>&copy; {new Date().getFullYear()} Anurag Yadhuvashi Coaching. All rights reserved.</p>
          <p>Built for the dedicated.</p>
        </div>
      </div>
    </footer>
  );
}

