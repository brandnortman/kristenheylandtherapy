export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-stone-50 to-emerald-50 text-stone-800">

      <section className="max-w-5xl mx-auto px-6 py-24">
        <h1 className="text-5xl font-semibold mb-6">
          Therapy for Meaning, Direction, and Change
        </h1>

        <p className="text-lg text-stone-600 max-w-2xl">
          Supporting individuals navigating anxiety, uncertainty, life transitions, and a deeper search for meaning.
        </p>

        <div className="mt-8">
          <button className="bg-stone-900 text-white px-6 py-3 rounded-xl">
            Book a Consultation
          </button>
        </div>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">About</h2>
          <p className="text-stone-600">
            [This section will be filled in later with her background, credentials, and approach]
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Services</h2>
          <p className="text-stone-600">
            [Describe types of sessions, who she works with, and focus areas]
          </p>
        </div>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Approach</h2>
          <p className="text-stone-600">
            [Explain existential analysis in simple, relatable terms]
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Contact</h2>
          <p className="text-stone-600">
            Email: [placeholder] <br />
            Phone: [placeholder]
          </p>
        </div>
      </section>

    </main>
  );
}