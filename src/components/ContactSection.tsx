export default function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Contact Us
            </h2>
            <p className="text-gray-300 mb-8">
              Get in touch with us for more information about our programs, 
              membership, or how you can support academics at risk.
            </p>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <p className="text-gray-300">info@academicsatrisk.org</p>
                <p className="text-gray-300">academicsatrisk@protonmail.com</p>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Address</h3>
                <p className="text-gray-300">Rösrather straße 265, 51107 Köln / Deutschland</p>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Bank Account</h3>
                <p className="text-gray-300">VR Bank RheinAhrEifel eG</p>
                <p className="text-gray-300">IBAN: DE24 5776 1591 1757 2312 00</p>
                <p className="text-gray-300 text-sm">(Annual membership fee is minimum 30 Euros)</p>
              </div>
            </div>
          </div>
          
          <div>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 rounded bg-primary text-white border border-primary-light focus:outline-none focus:border-accent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 rounded bg-primary text-white border border-primary-light focus:outline-none focus:border-accent"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-2 rounded bg-primary text-white border border-primary-light focus:outline-none focus:border-accent"
                  placeholder="Your message..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 rounded transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
