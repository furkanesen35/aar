import Link from 'next/link'

export default function Hero() {
  return (
    <section className="bg-primary-dark text-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-heading italic">
          ADVANCING<br />KNOWLEDGE
        </h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Supporting academics at risk worldwide. We provide resources, networking opportunities, 
          and advocacy for scholars facing persecution.
        </p>
        <Link
          href="#about"
          className="inline-block bg-accent hover:bg-accent-hover text-white font-semibold px-8 py-3 rounded transition-colors"
        >
          LEARN MORE
        </Link>
      </div>
    </section>
  )
}
