export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold gradient-text">
            Portfolio Themes
          </h1>
          <p className="text-xl" style={{ color: 'var(--text-muted)' }}>
            Toggle between Neon Waters & Sunset Waves in the top-right
          </p>
        </div>
        
        {/* Gradient Background Showcase */}
        <div className="gradient-bg p-8 rounded-3xl text-center relative overflow-hidden">
          <div className="glass-strong p-6 rounded-2xl relative z-10">
            <h2 className="text-3xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>
              ✨ Gradient Background + Glass Morphism
            </h2>
            <p className="text-lg" style={{ color: 'var(--foreground-secondary)' }}>
              Beautiful layered effects that adapt to your theme
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl glass transition-all hover:scale-105">
            <div 
              className="w-12 h-12 rounded-full mb-4 shadow-lg"
              style={{ background: 'var(--accent-primary)' }}
            />
            <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--foreground)' }}>
              Primary Accent
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>
              Neon Waters: Green glow | Sunset: Hot pink
            </p>
          </div>

          <div className="p-6 rounded-2xl glass transition-all hover:scale-105">
            <div 
              className="w-12 h-12 rounded-full mb-4 shadow-lg"
              style={{ background: 'var(--accent-secondary)' }}
            />
            <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--foreground)' }}>
              Secondary Accent
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>
              Cosmic purple blends across both themes
            </p>
          </div>

          <div className="p-6 rounded-2xl glass transition-all hover:scale-105">
            <div 
              className="w-12 h-12 rounded-full mb-4 shadow-lg"
              style={{ background: 'var(--accent-tertiary)' }}
            />
            <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--foreground)' }}>
              Tertiary Accent
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>
              Neon Waters: Pink | Sunset: Deep purple
            </p>
          </div>
        </div>

        <div className="p-8 rounded-2xl gradient-border text-center">
          <p className="text-2xl font-medium gradient-text">
            ✨ Glass morphism effects that adapt to each theme
          </p>
          <p className="text-lg mt-3" style={{ color: 'var(--text-muted)' }}>
            Switch themes to see how all elements beautifully transform
          </p>
        </div>
      </div>
    </div>
  );
}
