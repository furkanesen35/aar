import Link from 'next/link'

export default function ResearchSection() {
  const researchItems = [
    {
      title: 'Academic Freedom in Türkiye',
      description: 'The Status of Academic Freedom in Türkiye After the July 15, 2016, Coup Attempt',
    },
    {
      title: 'Human Rights Reports',
      description: 'Analysis of human rights violations affecting academics worldwide',
    },
    {
      title: 'Social Costs Analysis',
      description: 'Examining the social costs of the state of emergency',
    },
  ]

  return (
    <section id="research" className="py-16 md:py-24 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
              OUR RESEARCH
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl">
              We produce rigorous research and reports on academic freedom, human rights, 
              and the challenges faced by scholars at risk.
            </p>
          </div>
          <Link
            href="#"
            className="mt-6 md:mt-0 inline-block bg-accent hover:bg-accent-hover text-white font-semibold px-6 py-3 rounded transition-colors"
          >
            VIEW RESEARCH
          </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {researchItems.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold text-neutral-dark mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
              <Link href="#" className="text-accent hover:text-accent-hover mt-4 inline-block font-medium">
                Read More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
