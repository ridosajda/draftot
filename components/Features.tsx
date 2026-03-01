import {
  MapPin,
  Truck,
  ShieldCheck,
  Headset
} from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      title: "Layanan di Lokasi",
      desc: "Kami menyediakan service untuk meningkatkan produktivitas dan efisiensi operasional.",
      icon: MapPin,
    },
    {
      title: "Pengiriman Cepat",
      desc: "Layanan pengiriman ekspres ke seluruh Indonesia. Pesanan Anda akan tiba tepat waktu.",
      icon: Truck,
    },
    {
      title: "Kualitas Terjamin",
      desc: "Produk original dengan garansi resmi dan quality control ketat.",
      icon: ShieldCheck,
    },
    {
      title: "Dukungan Teknis",
      desc: "Tim support profesional siap membantu Anda 24/7.",
      icon: Headset,
    },
  ];

  return (
    <section className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[36px] border-4 border-green-800 px-6 py-8">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={index} className="relative text-center">

                  {/* ICON CIRCLE */}
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                    <div className="
                      w-10 h-10 
                      rounded-full 
                      bg-green-600 
                      border-4 border-green-800 
                      flex items-center justify-center
                    ">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* CARD */}
                  <div className="pt-7 px-4 pb-4 border-2 border-green-600 rounded-2xl h-full">
                    <h3 className="font-semibold text-green-800 text-sm mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-green-700 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
