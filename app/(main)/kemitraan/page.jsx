"use client";

import BenefitItem from "@/components/kemitraan/BenefitItem";
import PartnershipForm from "@/components/kemitraan/PartnershipForm";
import ModernBackground from "@/components/ModernBackground";
import { motion } from "framer-motion";

export default function KemitraanPage() {
  return (
    <section className="relative bg-[#FAFCF8] min-h-screen overflow-hidden py-16 md:py-24">

      <ModernBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 space-y-8"
        >
          <h1 className="text-4xl md:text-6xl font-black leading-[1.1] text-gray-900 tracking-tight">
            Jalin <span className="text-[#76BA1B]">Kemitraan</span><br />
            bersama Kami
          </h1>

          <p className="text-[#365E0D] font-bold text-lg md:text-xl max-w-lg leading-relaxed">
            Bergabunglah dengan jaringan kemitraan kami dan dapatkan
            akses eksklusif ke harga distributor, serta dukungan teknis prioritas
          </p>

          <div className="mt-8 space-y-4">
            <BenefitItem text="Harga Grosir Kompetitif" index={1} />
            <BenefitItem text="Update Produk Tercepat" index={2} />
            <BenefitItem text="Training Produk & Penjualan" index={3} />
            <BenefitItem text="Bonus & Reward Penjualan" index={4} />
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end">
          <PartnershipForm />
        </div>

      </div>
    </section>
  );
}
