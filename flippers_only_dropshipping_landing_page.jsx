export default function FlippersOnlyLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* HERO SECTION */}
      <section className="px-6 py-20 text-center bg-gradient-to-b from-black to-zinc-900">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          💰 FLIPPERS ONLY
        </h1>
        <p className="text-2xl md:text-3xl font-semibold text-green-400 mb-4">
          DROPSHIPPING PROGRAM 📈
        </p>
        <p className="max-w-3xl mx-auto text-lg text-zinc-300 leading-relaxed">
          Start making money online without buying inventory or spending startup money.
          All you need is a phone, social media, consistency, and hustle.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-2xl text-lg transition">
            Join Now
          </button>
          <button className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-2xl text-lg transition">
            Learn More
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          WHY JOIN?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "✅ No upfront investment",
            "✅ No inventory required",
            "✅ Beginner friendly",
            "✅ Work from your phone",
            "✅ Local & shipping sales",
            "✅ Get paid after successful sales",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 p-6 rounded-3xl shadow-lg border border-zinc-800"
            >
              <p className="text-lg font-medium">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-zinc-950 px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            HOW IT WORKS
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
              <h3 className="text-2xl font-bold mb-4 text-green-400">
                📍 Local Sales
              </h3>
              <ul className="space-y-4 text-zinc-300">
                <li>1️⃣ Create a fresh account or use your personal page.</li>
                <li>2️⃣ Send your payment method for payouts.</li>
                <li>3️⃣ Repost inventory photos/videos from Telegram.</li>
                <li>4️⃣ Post eye-catching listings with product details.</li>
                <li>5️⃣ Once you get a buyer, we handle meetup/drop-off.</li>
              </ul>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
              <h3 className="text-2xl font-bold mb-4 text-blue-400">
                🌍 Shipping Sales
              </h3>
              <ul className="space-y-4 text-zinc-300">
                <li>1️⃣ Create a fresh account or use your personal page.</li>
                <li>2️⃣ Send your payout method.</li>
                <li>3️⃣ Repost inventory content provided to you.</li>
                <li>4️⃣ Use strong captions to attract buyers.</li>
                <li>5️⃣ We handle shipping, tracking, and fulfillment.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-6 py-20 text-center">
        <h2 className="text-5xl font-extrabold mb-6">
          READY TO START?
        </h2>

        <p className="max-w-2xl mx-auto text-zinc-300 text-lg mb-10">
          The more consistent you are, the more money you can make.
          Treat it like a business and stay active daily.
        </p>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-xl mx-auto shadow-xl">
          <p className="text-xl font-semibold mb-4">
            📲 SERIOUS INQUIRIES ONLY
          </p>

          <p className="text-zinc-400 mb-6">
            Contact us directly to get started.
          </p>

          <button className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-4 rounded-2xl text-lg transition">
            Contact Now
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 text-center py-8 text-zinc-500 text-sm">
        © 2026 FLIPPERS ONLY — All Rights Reserved
      </footer>
    </div>
  );
}
