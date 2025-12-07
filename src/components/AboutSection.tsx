export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-6">
          ABOUT US
        </h2>
        <p className="text-gray-600 text-lg max-w-3xl">
          Academics at Risk e.V. is a non-profit organization dedicated to supporting scholars 
          who face threats to their lives, liberty, or careers due to their academic work or 
          identity. We connect at-risk academics with resources, opportunities, and a global 
          community committed to academic freedom.
        </p>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="p-6 border-t-4 border-accent bg-neutral-light rounded-b">
            <h3 className="text-xl font-semibold text-neutral-dark mb-3">Mission</h3>
            <p className="text-gray-600">
              To protect and support academics at risk, ensuring they can continue their 
              vital work in safety.
            </p>
          </div>
          <div className="p-6 border-t-4 border-accent bg-neutral-light rounded-b">
            <h3 className="text-xl font-semibold text-neutral-dark mb-3">Philosophy</h3>
            <p className="text-gray-600">
              We believe in the fundamental right to academic freedom and the pursuit of 
              knowledge without persecution.
            </p>
          </div>
          <div className="p-6 border-t-4 border-accent bg-neutral-light rounded-b">
            <h3 className="text-xl font-semibold text-neutral-dark mb-3">Community</h3>
            <p className="text-gray-600">
              Building a network of scholars, institutions, and advocates working together 
              for academic freedom.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
