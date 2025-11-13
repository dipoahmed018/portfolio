import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold gradient-text">
            Portfolio Themes
          </h1>
          <p className="text-xl text-text-muted">
            Toggle between Neon Waters & Sunset Waves in the top-right
          </p>
          <Link 
            href="/theme"
            className="inline-block px-6 py-3 rounded-lg bg-accent-primary hover:bg-accent-hover text-foreground font-medium transition-all"
          >
            View Component Reference →
          </Link>
        </div>
        
        {/* Gradient Background Showcase */}
        <div className="gradient-bg p-8 rounded-3xl text-center relative overflow-hidden">
          <div className="glass-strong p-6 rounded-2xl relative z-10">
            <h2 className="text-3xl font-bold mb-2 text-foreground">
              ✨ Gradient Background + Glass Morphism
            </h2>
            <p className="text-lg text-foreground-secondary">
              Beautiful layered effects that adapt to your theme
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl glass transition-all hover:scale-105">
            <div 
              className="w-12 h-12 rounded-full mb-4 shadow-lg bg-accent-primary"
            />
            <h3 className="text-xl font-semibold mb-2 text-foreground">
              Primary Accent
            </h3>
            <p className="text-text-muted">
              Neon Waters: Vibrant indigo | Sunset: Hot pink
            </p>
          </div>

          <div className="p-6 rounded-2xl glass transition-all hover:scale-105">
            <div 
              className="w-12 h-12 rounded-full mb-4 shadow-lg bg-accent-secondary"
            />
            <h3 className="text-xl font-semibold mb-2 text-foreground">
              Secondary Accent
            </h3>
            <p className="text-text-muted">
              Cosmic purple blends across both themes
            </p>
          </div>

          <div className="p-6 rounded-2xl glass transition-all hover:scale-105">
            <div 
              className="w-12 h-12 rounded-full mb-4 shadow-lg bg-accent-tertiary"
            />
            <h3 className="text-xl font-semibold mb-2 text-foreground">
              Tertiary Accent
            </h3>
            <p className="text-text-muted">
              Neon Waters: Pink | Sunset: Deep purple
            </p>
          </div>
        </div>

        <div className="p-8 rounded-2xl gradient-border text-center">
          <p className="text-2xl font-medium gradient-text">
            ✨ Glass morphism effects that adapt to each theme
          </p>
          <p className="text-lg mt-3 text-text-muted">
            Switch themes to see how all elements beautifully transform
          </p>
        </div>
      </div>
    </div>
  );
}
