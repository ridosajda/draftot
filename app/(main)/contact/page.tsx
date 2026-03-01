"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { MessageCircle, Instagram, Send, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import ModernBackground from "@/components/ModernBackground";

// Custom TikTok Icon
const TikTokIcon = ({ size = 24 }: { size?: number }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
);

const BRAND_COLOR = "#76BA1B";

export default function ContactPage() {
    const contactMethods = [
        {
            name: "WhatsApp",
            icon: <MessageCircle className="w-8 h-8" />,
            label: "Chat Admin OneToner",
            description: "Konsultasi teknis & pemesanan cepat langsung dengan tim kami.",
            link: "https://wa.me/628123456789", // Placeholder
            color: "bg-[#25D366]",
            hoverColor: "group-hover:text-[#25D366]",
        },
        {
            name: "Instagram",
            icon: <Instagram className="w-8 h-8" />,
            label: "@onetoner.id",
            description: "Lihat galeri hasil cetak, testimoni, dan promo menarik setiap hari.",
            link: "https://instagram.com/onetoner.id", // Placeholder
            color: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
            hoverColor: "group-hover:text-[#ee2a7b]",
        },
        {
            name: "TikTok",
            icon: <TikTokIcon size={32} />,
            label: "@onetoner.official",
            description: "Kumpulan video edukasi dan tips perawatan printer agar tetap awet.",
            link: "https://tiktok.com/@onetoner.official", // Placeholder
            color: "bg-[#000000]",
            hoverColor: "group-hover:text-black",
        },
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    };

    return (
        <section className="relative bg-[#FAFCF8] min-h-screen overflow-hidden py-24 md:py-32">
            <ModernBackground />

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* HERO TITLE - Centered for better focus */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-4"
                    >
                        <span className="inline-block px-4 py-2 rounded-full bg-[#E2F5D5] text-[#4F8A10] font-black text-xs tracking-widest uppercase mb-2">
                            Hubungi Kami
                        </span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 tracking-tight leading-tight">
                            Terhubung dengan <span className="text-[#76BA1B]">Tim Kami</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-gray-600 font-bold text-lg md:text-xl leading-relaxed">
                            Kami siap melayani kebutuhan printer dan toner Anda dengan solusi terbaik dan layanan yang ramah.
                        </p>
                    </motion.div>
                </div>

                {/* SOCIAL CARDS GRID - 3 Columns, more prominent */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
                >
                    {contactMethods.map((method) => (
                        <motion.a
                            key={method.name}
                            href={method.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="flex flex-col items-center text-center p-10 bg-white rounded-[40px] border-2 border-gray-50 shadow-sm hover:border-[#76BA1B]/40 hover:shadow-2xl hover:shadow-[#76BA1B]/10 transition-all group group"
                        >
                            <div className={`w-20 h-20 rounded-[24px] ${method.color} text-white flex items-center justify-center mb-8 shadow-xl shadow-gray-200 group-hover:scale-110 transition-transform duration-500`}>
                                {method.icon}
                            </div>
                            <h3 className={`text-2xl font-black text-gray-900 mb-3 transition-colors ${method.hoverColor}`}>{method.name}</h3>
                            <p className="text-gray-500 font-bold mb-6 text-sm flex-grow">{method.description}</p>
                            <div className="w-full pt-6 border-t border-gray-50 flex items-center justify-center gap-2 text-[#76BA1B] font-black">
                                {method.label}
                                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                            </div>
                        </motion.a>
                    ))}
                </motion.div>

                <div className="flex justify-center">
                    {/* Contact Form Column - Optimized Size */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full max-w-3xl bg-white p-8 md:p-12 rounded-[50px] border-2 border-gray-50 shadow-2xl relative overflow-hidden"
                    >
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-1.5 h-8 bg-[#76BA1B] rounded-full"></div>
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Kirim Pesan</h2>
                                    <p className="text-gray-500 font-bold text-sm">Target respon: kurang dari 24 jam.</p>
                                </div>
                            </div>

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Nama</label>
                                        <input
                                            type="text"
                                            id="name"
                                            placeholder="Nama Lengkap"
                                            className="w-full px-6 py-4 rounded-[20px] border-2 border-gray-50 focus:border-[#76BA1B] outline-none transition-all bg-[#FAFCF8] font-bold text-gray-700 placeholder:text-gray-200"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            placeholder="email@anda.com"
                                            className="w-full px-6 py-4 rounded-[20px] border-2 border-gray-50 focus:border-[#76BA1B] outline-none transition-all bg-[#FAFCF8] font-bold text-gray-700 placeholder:text-gray-200"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Subjek</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        placeholder="Tujuan pesan"
                                        className="w-full px-6 py-4 rounded-[20px] border-2 border-gray-50 focus:border-[#76BA1B] outline-none transition-all bg-[#FAFCF8] font-bold text-gray-700 placeholder:text-gray-200"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Pesan</label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        placeholder="Tuliskan pesan Anda..."
                                        className="w-full px-6 py-4 rounded-[24px] border-2 border-gray-50 focus:border-[#76BA1B] outline-none transition-all bg-[#FAFCF8] font-bold text-gray-700 placeholder:text-gray-200 resize-none"
                                    ></textarea>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full md:w-auto px-12 py-5 bg-[#76BA1B] text-white font-black text-lg rounded-[20px] shadow-2xl shadow-[#76BA1B]/30 hover:bg-[#65a017] transition-all flex items-center justify-center gap-4 group"
                                >
                                    KIRIM SEKARANG
                                    <Send size={22} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </motion.button>
                            </form>
                        </div>

                        {/* Subtle Design Elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#76BA1B]/5 rounded-full -mr-32 -mt-32 blur-[100px]"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#76BA1B]/5 rounded-full -ml-32 -mb-32 blur-[100px]"></div>
                    </motion.div>
                </div>

                {/* Info Bar - Moved below form for cleaner look */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-20 pt-10 border-t border-gray-100 flex flex-wrap justify-center gap-10 md:gap-20"
                >
                    <div className="flex items-center gap-3">
                        <MapPin className="text-[#76BA1B]" size={20} />
                        <span className="text-sm font-bold text-gray-500">Jakarta Utara, Indonesia</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Phone className="text-[#76BA1B]" size={20} />
                        <span className="text-sm font-bold text-gray-500">(021) 1234-5678</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Mail className="text-[#76BA1B]" size={20} />
                        <span className="text-sm font-bold text-gray-500">sales@onetoner.id</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
