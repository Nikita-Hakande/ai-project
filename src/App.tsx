function App() {
  return (
    <div className="app">
      <header className="hero">
        <nav className="nav">
          <div className="logo">MyReactSite</div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
        <main className="hero-content">
          <h1>Welcome to your new React homepage</h1>
          <p>
            A clean, modern starting point for your next project. Edit
            <code> src/App.tsx</code> to make it your own.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#get-started">
              Get Started
            </a>
            <a className="btn secondary" href="#learn-more">
              Learn More
            </a>
          </div>
        </main>
      </header>

      <section id="features" className="section">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="card">
            <h3>Fast setup</h3>
            <p>Powered by Vite and React for instant reloads.</p>
          </div>
          <div className="card">
            <h3>TypeScript ready</h3>
            <p>Type-safe out of the box for better DX.</p>
          </div>
          <div className="card">
            <h3>Modern design</h3>
            <p>Simple, responsive layout you can customize.</p>
          </div>
        </div>
      </section>

      <section id="about" className="section muted">
        <h2>About this app</h2>
        <p>
          This is a minimal example of a React single-page app with a homepage.
          Use it as a template to build dashboards, landing pages, or anything
          else you need.
        </p>
      </section>

      <section id="contact" className="section" aria-label="Contact section">
        <h2>Stay in touch</h2>
        <p>
          Replace this section with your own contact form, links, or call to
          action.
        </p>
      </section>

      <footer className="footer">
        <small>&copy; {new Date().getFullYear()} MyReactSite. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;

