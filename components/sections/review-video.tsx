'use client'

export default function ReviewVideo() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-background">
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12 lg:space-y-16">
        {/* Section Heading */}
        <div className="text-center space-y-2 sm:space-y-3 lg:space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black text-foreground leading-tight">
            What Participants Say
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Real transformations from real people
          </p>
        </div>

        {/* Video Container - Optimized for mobile */}
        <div className="relative w-full bg-gradient-to-br from-muted to-card border border-primary/20 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
          <div className="relative w-full pt-[56.25%]">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/UL3Hyo3l2e0?rel=0&modestbranding=1&controls=1"
              title="KD MAAN - Weight Loss Challenge Testimonials"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        {/* Supporting Text */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
            Join hundreds of satisfied participants who have transformed their lives. Real results, real people, real transformations.
          </p>
        </div>
      </div>
    </section>
  )
}
