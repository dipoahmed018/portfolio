import Link from 'next/link';

export default function ComponentsPage() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Back Link */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-hover transition-colors"
        >
          ← Back to Home
        </Link>

        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold gradient-text">
            Design System Reference
          </h1>
          <p className="text-xl text-text-muted">
            Your complete guide to theme components and effects
          </p>
        </div>

        {/* Colors Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Color Palette</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Primary Colors */}
            <div className="space-y-2">
              <div className="h-24 rounded-lg bg-accent-primary shadow-lg"></div>
              <p className="text-sm font-medium text-foreground">Primary Accent</p>
              <code className="text-xs text-text-muted">bg-accent-primary</code>
            </div>
            
            <div className="space-y-2">
              <div className="h-24 rounded-lg bg-accent-secondary shadow-lg"></div>
              <p className="text-sm font-medium text-foreground">Secondary Accent</p>
              <code className="text-xs text-text-muted">bg-accent-secondary</code>
            </div>
            
            <div className="space-y-2">
              <div className="h-24 rounded-lg bg-accent-tertiary shadow-lg"></div>
              <p className="text-sm font-medium text-foreground">Tertiary Accent</p>
              <code className="text-xs text-text-muted">bg-accent-tertiary</code>
            </div>
            
            <div className="space-y-2">
              <div className="h-24 rounded-lg bg-surface-elevated shadow-lg"></div>
              <p className="text-sm font-medium text-foreground">Surface Elevated</p>
              <code className="text-xs text-text-muted">bg-surface-elevated</code>
            </div>

            {/* Semantic Colors */}
            <div className="space-y-2">
              <div className="h-24 rounded-lg bg-success shadow-lg"></div>
              <p className="text-sm font-medium text-foreground">Success</p>
              <code className="text-xs text-text-muted">bg-success</code>
            </div>
            
            <div className="space-y-2">
              <div className="h-24 rounded-lg bg-warning shadow-lg"></div>
              <p className="text-sm font-medium text-foreground">Warning</p>
              <code className="text-xs text-text-muted">bg-warning</code>
            </div>
            
            <div className="space-y-2">
              <div className="h-24 rounded-lg bg-error shadow-lg"></div>
              <p className="text-sm font-medium text-foreground">Error</p>
              <code className="text-xs text-text-muted">bg-error</code>
            </div>
            
            <div className="space-y-2">
              <div className="h-24 rounded-lg bg-info shadow-lg"></div>
              <p className="text-sm font-medium text-foreground">Info</p>
              <code className="text-xs text-text-muted">bg-info</code>
            </div>
          </div>
        </section>

        {/* Typography Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Typography</h2>
          
          <div className="space-y-4 p-6 rounded-xl bg-surface-elevated">
            <h1 className="text-6xl font-bold text-foreground">Heading 1</h1>
            <h2 className="text-5xl font-bold text-foreground">Heading 2</h2>
            <h3 className="text-4xl font-semibold text-foreground">Heading 3</h3>
            <h4 className="text-3xl font-semibold text-foreground">Heading 4</h4>
            <p className="text-xl text-foreground">Large body text</p>
            <p className="text-base text-foreground">Regular body text</p>
            <p className="text-sm text-text-muted">Muted text</p>
            <p className="text-xs text-text-subtle">Subtle text</p>
          </div>
        </section>

        {/* Gradient Effects */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Gradient Effects</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Gradient Text */}
            <div className="p-6 rounded-xl bg-surface space-y-4">
              <h3 className="text-2xl font-bold gradient-text">
                Gradient Text
              </h3>
              <code className="text-xs text-text-muted block">className="gradient-text"</code>
              <p className="text-sm text-text-muted">
                Perfect for headlines and attention-grabbing text
              </p>
            </div>

            {/* Gradient Background */}
            <div className="gradient-bg p-6 rounded-xl space-y-4">
              <h3 className="text-2xl font-bold text-foreground">
                Gradient Background
              </h3>
              <code className="text-xs text-foreground-secondary block">className="gradient-bg"</code>
              <p className="text-sm text-foreground-secondary">
                Eye-catching background gradient effect
              </p>
            </div>

            {/* Gradient Border */}
            <div className="gradient-border p-6 rounded-xl bg-surface space-y-4">
              <h3 className="text-2xl font-bold text-foreground">
                Gradient Border
              </h3>
              <code className="text-xs text-text-muted block">className="gradient-border"</code>
              <p className="text-sm text-text-muted">
                Subtle gradient border outline
              </p>
            </div>
          </div>
        </section>

        {/* Glass Morphism Effects */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Glass Morphism</h2>
          
          <div className="gradient-bg p-8 rounded-2xl">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Regular Glass */}
              <div className="glass p-6 rounded-xl space-y-3">
                <h3 className="text-xl font-bold text-foreground">Regular Glass</h3>
                <code className="text-xs text-text-muted block">className="glass"</code>
                <p className="text-sm text-foreground-secondary">
                  Subtle glass effect with blur and transparency
                </p>
                <ul className="text-sm text-text-muted space-y-1">
                  <li>• 12px blur</li>
                  <li>• 180% saturation</li>
                  <li>• Light border</li>
                </ul>
              </div>

              {/* Strong Glass */}
              <div className="glass-strong p-6 rounded-xl space-y-3">
                <h3 className="text-xl font-bold text-foreground">Strong Glass</h3>
                <code className="text-xs text-text-muted block">className="glass-strong"</code>
                <p className="text-sm text-foreground-secondary">
                  Enhanced glass effect for more emphasis
                </p>
                <ul className="text-sm text-text-muted space-y-1">
                  <li>• 16px blur</li>
                  <li>• 200% saturation</li>
                  <li>• Stronger border</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Card Examples */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Card Styles</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Basic Card */}
            <div className="p-6 rounded-xl bg-surface border border-border space-y-3">
              <div className="w-12 h-12 rounded-full bg-accent-primary"></div>
              <h3 className="text-xl font-bold text-foreground">Basic Card</h3>
              <p className="text-sm text-text-muted">
                Simple card with surface background and border
              </p>
              <code className="text-xs text-text-subtle block">bg-surface border-border</code>
            </div>

            {/* Elevated Card */}
            <div className="p-6 rounded-xl bg-surface-elevated shadow-lg space-y-3">
              <div className="w-12 h-12 rounded-full bg-accent-secondary"></div>
              <h3 className="text-xl font-bold text-foreground">Elevated Card</h3>
              <p className="text-sm text-text-muted">
                Card with elevated surface and shadow
              </p>
              <code className="text-xs text-text-subtle block">bg-surface-elevated shadow-lg</code>
            </div>

            {/* Glass Card */}
            <div className="p-6 rounded-xl glass space-y-3">
              <div className="w-12 h-12 rounded-full bg-accent-tertiary"></div>
              <h3 className="text-xl font-bold text-foreground">Glass Card</h3>
              <p className="text-sm text-text-muted">
                Card with glass morphism effect
              </p>
              <code className="text-xs text-text-subtle block">glass</code>
            </div>
          </div>
        </section>

        {/* Interactive States */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Interactive Elements</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Hover Effects */}
            <div className="p-6 rounded-xl bg-surface-elevated space-y-4">
              <h3 className="text-xl font-bold text-foreground">Hover Effects</h3>
              <div className="space-y-3">
                <div className="p-4 rounded-lg bg-surface border border-border hover:border-border-hover hover:bg-surface-elevated transition-all cursor-pointer">
                  <p className="text-sm text-foreground">Hover for border color change</p>
                </div>
                <div className="p-4 rounded-lg glass hover:scale-105 transition-all cursor-pointer">
                  <p className="text-sm text-foreground">Hover for scale effect</p>
                </div>
                <div className="p-4 rounded-lg bg-accent-primary hover:bg-accent-hover transition-all cursor-pointer">
                  <p className="text-sm text-foreground">Hover for color change</p>
                </div>
              </div>
            </div>

            {/* Button Styles */}
            <div className="p-6 rounded-xl bg-surface-elevated space-y-4">
              <h3 className="text-xl font-bold text-foreground">Button Styles</h3>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 rounded-lg bg-accent-primary hover:bg-accent-hover active:bg-accent-active text-foreground font-medium transition-all">
                  Primary Button
                </button>
                <button className="w-full px-4 py-2 rounded-lg bg-accent-secondary hover:bg-accent-hover text-foreground font-medium transition-all">
                  Secondary Button
                </button>
                <button className="w-full px-4 py-2 rounded-lg border-2 border-border hover:border-accent-primary hover:bg-surface-elevated text-foreground font-medium transition-all">
                  Outline Button
                </button>
                <button className="w-full px-4 py-2 rounded-lg glass hover:glass-strong text-foreground font-medium transition-all">
                  Glass Button
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Semantic States */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Semantic Messages</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 rounded-lg border-l-4 border-success bg-surface-elevated">
              <h4 className="font-bold text-success mb-1">Success</h4>
              <p className="text-sm text-text-muted">Your changes have been saved successfully</p>
            </div>
            
            <div className="p-4 rounded-lg border-l-4 border-info bg-surface-elevated">
              <h4 className="font-bold text-info mb-1">Information</h4>
              <p className="text-sm text-text-muted">New updates are available for your theme</p>
            </div>
            
            <div className="p-4 rounded-lg border-l-4 border-warning bg-surface-elevated">
              <h4 className="font-bold text-warning mb-1">Warning</h4>
              <p className="text-sm text-text-muted">Please review your settings before continuing</p>
            </div>
            
            <div className="p-4 rounded-lg border-l-4 border-error bg-surface-elevated">
              <h4 className="font-bold text-error mb-1">Error</h4>
              <p className="text-sm text-text-muted">Something went wrong. Please try again</p>
            </div>
          </div>
        </section>

        {/* Complex Example */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Complex Example</h2>
          
          <div className="gradient-bg p-8 rounded-2xl">
            <div className="glass-strong p-8 rounded-xl space-y-6">
              <div className="text-center space-y-2">
                <h3 className="text-3xl font-bold gradient-text">
                  Featured Project
                </h3>
                <p className="text-foreground-secondary">
                  Combining multiple effects for stunning results
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-surface-elevated space-y-2">
                  <div className="w-10 h-10 rounded-full bg-accent-primary"></div>
                  <h4 className="font-bold text-foreground">Feature One</h4>
                  <p className="text-sm text-text-muted">Amazing capability</p>
                </div>
                
                <div className="p-4 rounded-lg bg-surface-elevated space-y-2">
                  <div className="w-10 h-10 rounded-full bg-accent-secondary"></div>
                  <h4 className="font-bold text-foreground">Feature Two</h4>
                  <p className="text-sm text-text-muted">Incredible power</p>
                </div>
                
                <div className="p-4 rounded-lg bg-surface-elevated space-y-2">
                  <div className="w-10 h-10 rounded-full bg-accent-tertiary"></div>
                  <h4 className="font-bold text-foreground">Feature Three</h4>
                  <p className="text-sm text-text-muted">Perfect design</p>
                </div>
              </div>
              
              <div className="flex gap-3 justify-center">
                <button className="px-6 py-2 rounded-lg bg-accent-primary hover:bg-accent-hover text-foreground font-medium transition-all">
                  Learn More
                </button>
                <button className="px-6 py-2 rounded-lg border-2 border-border hover:border-accent-primary text-foreground font-medium transition-all">
                  View Demo
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center p-8 rounded-xl gradient-border">
          <p className="text-lg gradient-text font-medium">
            ✨ Mix and match these components to create your perfect design
          </p>
        </div>
      </div>
    </div>
  );
}

