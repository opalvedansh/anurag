import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import * as motion from "motion/react-client";
import RapidLayersEntrance from "@/components/RapidLayersEntrance";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* ENTRANCE + HERO SECTION */}
        <RapidLayersEntrance />

        {/* STATS SECTION (Marquee-style Break) */}
        <section className="bg-foreground text-background py-10 border-y border-foreground overflow-hidden flex whitespace-nowrap">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }} 
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            className="flex gap-16 md:gap-32 px-8 items-center"
          >
            {[1, 2].map((i) => (
              <div key={i} className="flex gap-16 md:gap-32 items-center">
                <div className="flex gap-4 items-center">
                  <span className="text-5xl font-bold">10K+</span>
                  <span className="text-sm tracking-widest uppercase opacity-70">Followers</span>
                </div>
                <div className="flex gap-4 items-center">
                  <span className="text-5xl font-bold">150+</span>
                  <span className="text-sm tracking-widest uppercase opacity-70">Clients</span>
                </div>
                <div className="flex gap-4 items-center">
                  <span className="text-5xl font-bold">08</span>
                  <span className="text-sm tracking-widest uppercase opacity-70">Years</span>
                </div>
                <div className="flex gap-4 items-center">
                  <span className="text-5xl font-bold">100%</span>
                  <span className="text-sm tracking-widest uppercase opacity-70">Custom</span>
                </div>
              </div>
            ))}
          </motion.div>
        </section>
        
        {/* ABOUT ME SECTION — Editorial Custom Layout */}
        <section id="about" className="about-section">
          {/* Giant background section number */}
          <div className="about-bg-number" aria-hidden="true">02</div>

          <div className="about-container">
            {/* LEFT: Image block with overlapping frame */}
            <div className="about-image-block">
              <div className="about-image-wrapper">
                <Image 
                  src="/images/layers/10.png" 
                  alt="About the Coach" 
                  fill 
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Overlapping accent frame */}
              <div className="about-image-frame" aria-hidden="true" />
              {/* Floating label */}
              <span className="about-image-label">EST. 2017</span>
            </div>

            {/* RIGHT: Content */}
            <div className="about-content">
              {/* Eyebrow */}
              <div className="about-eyebrow">
                <span className="about-eyebrow-line" />
                <span className="about-eyebrow-text">About Me</span>
              </div>

              {/* Headline with mixed weight */}
              <h2 className="about-headline">
                More Than<br />
                <span className="about-headline-italic">Just</span> Fitness
              </h2>

              {/* Story paragraphs */}
              <div className="about-story">
                <p>
                  My journey started where most do: frustrated, lacking confidence, and unsure of how to change. For years, I spun my wheels trying every generic routine.
                </p>
                <p>
                  It wasn&apos;t until I mastered the fundamentals of biomechanics and nutrition science that everything shifted. Now, my mission is to remove the guesswork for you.
                </p>
              </div>

              {/* Pull quote — editorial accent */}
              <blockquote className="about-pullquote">
                <span className="about-pullquote-mark" aria-hidden="true">&ldquo;</span>
                I don&apos;t give you a PDF. I give you a sustainable system built for your absolute strongest self.
              </blockquote>

              {/* Credential badges */}
              <div className="about-credentials">
                <div className="about-credential">
                  <span className="about-credential-value">08</span>
                  <span className="about-credential-label">Years<br />Experience</span>
                </div>
                <div className="about-credential-divider" />
                <div className="about-credential">
                  <span className="about-credential-value">150+</span>
                  <span className="about-credential-label">Clients<br />Coached</span>
                </div>
                <div className="about-credential-divider" />
                <div className="about-credential">
                  <span className="about-credential-value">100%</span>
                  <span className="about-credential-label">Custom<br />Programs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom edge tagline */}
          <div className="about-tagline" aria-hidden="true">
            <div className="about-tagline-track">
              <span>DISCIPLINE · CONSISTENCY · RESULTS · DISCIPLINE · CONSISTENCY · RESULTS · DISCIPLINE · CONSISTENCY · RESULTS ·&nbsp;</span>
              <span>DISCIPLINE · CONSISTENCY · RESULTS · DISCIPLINE · CONSISTENCY · RESULTS · DISCIPLINE · CONSISTENCY · RESULTS ·&nbsp;</span>
            </div>
          </div>
        </section>

        {/* JOURNEY / TIMELINE */}
        <section className="journey-section">
          <div className="journey-container">
            <h2 className="journey-heading">The Journey</h2>
            
            <div className="journey-track">
              <div className="journey-stop">
                <div className="journey-stop-num">01</div>
                <div className="journey-stop-content">
                  <h3 className="journey-title">The Struggle</h3>
                  <p className="journey-text">Underweight, zero confidence, and tired of being overlooked. The decision to change was made.</p>
                </div>
              </div>

              <div className="journey-stop">
                <div className="journey-stop-num">02</div>
                <div className="journey-stop-content">
                  <h3 className="journey-title">The Education</h3>
                  <p className="journey-text">Spent years mastering biomechanics, nutrition science, and the psychology of discipline.</p>
                </div>
              </div>

              <div className="journey-stop">
                <div className="journey-stop-num">03</div>
                <div className="journey-stop-content">
                  <h3 className="journey-title">The Result</h3>
                  <p className="journey-text">Achieved a 40lb natural muscle transformation. Stepped on stage and competed.</p>
                </div>
              </div>

              <div className="journey-stop">
                <div className="journey-stop-num text-accent">04</div>
                <div className="journey-stop-content">
                  <h3 className="journey-title">The Mission</h3>
                  <p className="journey-text">Dedicated my life to helping others achieve what I did, but faster and without the mistakes.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRANSFORMATIONS SECTION */}
        <section id="transformations" className="results-section">
          <div className="results-container">
            <h2 className="results-heading">Real Results</h2>
            
            <div className="results-grid">
              
              {/* Card 1 */}
              <div className="result-card">
                <div className="result-images">
                  <div className="result-img-wrapper">
                    <span className="result-img-label">Before</span>
                    <Image src="/images/layers/5.png" alt="Before" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 16vw" />
                  </div>
                  <div className="result-img-wrapper">
                    <span className="result-img-label">After</span>
                    <Image src="/images/layers/6.png" alt="After" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 16vw" />
                  </div>
                </div>
                <div className="result-info">
                  <div className="result-header">
                    <h3 className="result-name">Michael</h3>
                    <span className="result-time">24 WEEKS</span>
                  </div>
                  <p className="result-quote">&ldquo;Put on 15lbs of lean mass. The customized training completely changed my physique.&rdquo;</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="result-card">
                <div className="result-images">
                  <div className="result-img-wrapper">
                    <span className="result-img-label">Before</span>
                    <Image src="/images/layers/7.png" alt="Before" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 16vw" />
                  </div>
                  <div className="result-img-wrapper">
                    <span className="result-img-label">After</span>
                    <Image src="/images/layers/8.png" alt="After" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 16vw" />
                  </div>
                </div>
                <div className="result-info">
                  <div className="result-header">
                    <h3 className="result-name">Rahul</h3>
                    <span className="result-time">12 WKS</span>
                  </div>
                  <p className="result-quote">&ldquo;The plan was simple to follow and the weekly check-ins kept me accountable. Best decision I made.&rdquo;</p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="result-card">
                <div className="result-images">
                  <div className="result-img-wrapper">
                    <span className="result-img-label">Before</span>
                    <Image src="/images/layers/9.png" alt="Before" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 16vw" />
                  </div>
                  <div className="result-img-wrapper">
                    <span className="result-img-label">After</span>
                    <Image src="/images/layers/10.png" alt="After" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 16vw" />
                  </div>
                </div>
                <div className="result-info">
                  <div className="result-header">
                    <h3 className="result-name">Sarah</h3>
                    <span className="result-time">16 WKS</span>
                  </div>
                  <p className="result-quote">&ldquo;I finally learned how to eat foods I love while dropping body fat. The coaching is unmatched.&rdquo;</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* COACHING / BENEFITS */}
        <section id="coaching" className="system-section">
          <div className="system-container">
            <div className="system-left">
              <h2 className="system-heading">The System</h2>
              <p className="system-subheading">A meticulous approach to transforming your physique. No templates. Just data-driven protocols.</p>
            </div>
            <div className="system-right">
              <div className="system-item">
                <span className="system-item-num text-accent">01</span>
                <div className="system-item-content">
                  <h3 className="system-item-title">Personalized Training</h3>
                  <p className="system-item-desc">No cookie-cutter programs. Every workout is designed for your specific goals, experience level, and available equipment.</p>
                </div>
              </div>
              <div className="system-item">
                <span className="system-item-num text-accent">02</span>
                <div className="system-item-content">
                  <h3 className="system-item-title">Custom Nutrition</h3>
                  <p className="system-item-desc">Diet guidance built around your lifestyle. Learn to eat for your goals without giving up the foods you love.</p>
                </div>
              </div>
              <div className="system-item">
                <span className="system-item-num text-accent">03</span>
                <div className="system-item-content">
                  <h3 className="system-item-title">Weekly Check-ins</h3>
                  <p className="system-item-desc">We review your progress every week, making precise adjustments to ensure you never hit a plateau.</p>
                </div>
              </div>
              <div className="system-item">
                <span className="system-item-num text-accent">04</span>
                <div className="system-item-content">
                  <h3 className="system-item-title">Form Correction</h3>
                  <p className="system-item-desc">Submit videos of your sets and get detailed feedback on your biomechanics to maximize muscle growth.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="steps-section">
          <div className="steps-header-wrapper">
            <h2 className="steps-main-heading">How It Works</h2>
            <p className="steps-subheading">A proven four-step framework to guarantee results.</p>
          </div>

          <div className="steps-accordion">
            <div className="step-panel" style={{ backgroundImage: "url('/images/layers/5.png')" }}>
              <div className="step-panel-overlay"></div>
              <div className="step-panel-content">
                <div className="step-panel-text">
                  <h3 className="step-panel-title">Apply</h3>
                  <p className="step-panel-desc">Fill out the online application so I can understand your baseline and ensure we're a good fit.</p>
                </div>
              </div>
            </div>
            
            <div className="step-panel" style={{ backgroundImage: "url('/images/layers/6.png')" }}>
              <div className="step-panel-overlay"></div>
              <div className="step-panel-content">
                <div className="step-panel-text">
                  <h3 className="step-panel-title">Consult</h3>
                  <p className="step-panel-desc">We discuss your goals, lifestyle, and expectations to build a realistic roadmap.</p>
                </div>
              </div>
            </div>

            <div className="step-panel" style={{ backgroundImage: "url('/images/layers/7.png')" }}>
              <div className="step-panel-overlay"></div>
              <div className="step-panel-content">
                <div className="step-panel-text">
                  <h3 className="step-panel-title">Plan</h3>
                  <p className="step-panel-desc">Get your completely personalized workout and nutrition strategy delivered.</p>
                </div>
              </div>
            </div>

            <div className="step-panel" style={{ backgroundImage: "url('/images/layers/8.png')" }}>
              <div className="step-panel-overlay"></div>
              <div className="step-panel-content">
                <div className="step-panel-text">
                  <h3 className="step-panel-title">Execute</h3>
                  <p className="step-panel-desc">Put in the work. Track progress, receive feedback, and consistently improve week over week.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FREE FITNESS ASSESSMENT / FORM */}
        <section id="apply" className="apply-section">
          <div className="apply-container">
            <div className="apply-header">
              <h2 className="apply-heading">
                Take The <br />
                <span className="apply-heading-accent">First Step</span>
              </h2>
              <p className="apply-subheading">Take this free assessment to receive a personalized starting recommendation.</p>
            </div>
            
            <div className="apply-form-wrapper">
              <form className="apply-form">
                <div className="form-group">
                  <input type="text" id="name" className="form-input" placeholder=" " required />
                  <label htmlFor="name" className="form-label">Full Name</label>
                </div>
                
                <div className="form-group">
                  <input type="email" id="email" className="form-input" placeholder=" " required />
                  <label htmlFor="email" className="form-label">Email Address</label>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <input type="number" id="age" className="form-input" placeholder=" " required />
                    <label htmlFor="age" className="form-label">Age</label>
                  </div>
                  <div className="form-group">
                    <select id="goal" className="form-select" required defaultValue="">
                      <option value="" disabled hidden></option>
                      <option value="fat-loss">FAT LOSS</option>
                      <option value="muscle-gain">MUSCLE GAIN</option>
                      <option value="recomp">RECOMP</option>
                      <option value="strength">STRENGTH</option>
                    </select>
                    <label htmlFor="goal" className="form-label">Primary Goal</label>
                  </div>
                </div>

                <button type="submit" className="apply-submit">
                  <span>Submit Assessment</span>
                  <div className="apply-submit-arrow">→</div>
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ SECTION (Premium) */}
        <section id="faq" className="faq-section">
          <div className="faq-container">
            <div className="faq-header">
              <span className="faq-subtitle">Information</span>
              <h2 className="faq-heading">Frequently<br/>Asked<br/>Questions</h2>
              <div className="faq-contact">
                <p>Still have questions?</p>
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="faq-link">
                  Ask me on WhatsApp <span className="arrow">↗</span>
                </a>
              </div>
            </div>
            
            <div className="faq-list">
              {[
                {q: "Is coaching for beginners?", a: "Yes. The program is adapted to your current fitness level, teaching you proper form and building a strong foundation."},
                {q: "Do I need a gym?", a: "Not necessarily. Training can be completely adapted for home workouts with minimal equipment if that is your preference."},
                {q: "Will I get a diet plan?", a: "Clients receive customized nutrition guidance based on their goals, food preferences, and lifestyle to ensure sustainability."},
                {q: "How long to see results?", a: "Results vary based on your starting point, consistency, and adherence. Most clients see significant visual changes within the first 8-12 weeks."}
              ].map((faq, i) => (
                <details key={i} className="faq-item group">
                  <summary className="faq-question">
                    <span className="faq-number">0{i+1}</span>
                    <span className="faq-text">{faq.q}</span>
                    <span className="faq-icon">
                      <span className="faq-icon-line horizontal"></span>
                      <span className="faq-icon-line vertical"></span>
                    </span>
                  </summary>
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
