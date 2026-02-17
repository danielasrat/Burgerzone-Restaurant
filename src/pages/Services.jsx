import React from "react";
import { motion } from "framer-motion";
import ServiceTabs from "@/components/services/ServiceTabs";
import { Truck, Clock, Shield, Heart } from "lucide-react";

const benefits = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Hot food at your door in 30 minutes or less",
  },
  {
    icon: Clock,
    title: "Extended Hours",
    description: "Open late for your midnight burger cravings",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "100% satisfaction or your money back",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every burger crafted with passion and care",
  },
];

export default function Services() {
  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="relative bg-gray-900 py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1600"
            alt="Services background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-gray-900" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4"
          >
            Our <span className="text-amber-500">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-300 text-lg max-w-2xl mx-auto"
          >
            Multiple ways to enjoy the best burgers in town
          </motion.p>
        </div>
      </div>

      {/* Benefits */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-500 text-sm">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Service Tabs */}
        <ServiceTabs />
      </div>
    </div>
  );
}
