export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">PERSONA</h1>
        <p className="text-xl">Welcome to Persona Fashion Platform</p>
        <div className="mt-8 space-x-4">
          <a href="/shop" className="inline-block bg-white text-black px-8 py-3 font-semibold hover:bg-gray-100">
            SHOP NOW
          </a>
          <a href="/creator-profile" className="inline-block border border-white px-8 py-3 font-semibold hover:bg-white hover:text-black">
            EXPLORE CREATORS
          </a>
        </div>
      </div>
    </div>
  );
}
