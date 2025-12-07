export default function EventsSection() {
  const events = [
    {
      date: '8 Feb 2025',
      title: 'Scientific Pathways to Startup Excellence',
      description: 'Understanding the EU Start-Up Ecosystem by Dr. Özdemir Çetin',
    },
    {
      date: '14 Dec 2024',
      title: 'Human Rights Violations in Türkiye',
      description: 'On the occasion of Human Rights Day, celebrating the Universal Declaration anniversary.',
    },
    {
      date: '3 Nov 2024',
      title: 'Principles of Scientific Article Writing',
      description: 'Workshop for academics on scientific article writing best practices.',
    },
    {
      date: '29 Sep 2024',
      title: 'Professional LinkedIn and Xing Usage',
      description: 'A seminar to enhance your professional networking presence.',
    },
  ]

  return (
    <section id="events" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-12">
          Upcoming Events
        </h2>
        
        <div className="space-y-6">
          {events.map((event, index) => (
            <div 
              key={index} 
              className="flex flex-col md:flex-row md:items-center p-6 bg-neutral-light rounded hover:shadow-md transition-shadow"
            >
              <div className="md:w-32 mb-4 md:mb-0">
                <span className="text-accent font-semibold">{event.date}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-neutral-dark mb-2">{event.title}</h3>
                <p className="text-gray-600">{event.description}</p>
              </div>
              <div className="mt-4 md:mt-0 md:ml-6">
                <button className="text-accent hover:text-accent-hover font-medium">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
