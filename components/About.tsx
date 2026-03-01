export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="h-64 bg-green-600 rounded-xl" />
        <div>
          <h2 className="text-3xl text-black font-bold">
            Tentang <span className="text-red-600">One</span><span className="text-green-700">Toner</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Pengiriman cepat, garansi masa pakai, dan layanan service on-site
            untuk semua kebutuhan printer anda.
          </p>
        </div>
      </div>
    </section>
  );
}
