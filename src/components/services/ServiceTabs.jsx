import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Utensils,
  Truck,
  Users,
  Clock,
  MapPin,
  Phone,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: "dine-in",
    title: "Dine-In",
    icon: Utensils,
    description:
      "Experience our cozy atmosphere and freshly prepared burgers served right to your table.",
    features: [
      "Premium seating",
      "Free Wi-Fi",
      "Live sports screens",
      "Kids play area",
    ],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
    cta: "Reserve a Table",
  },
  {
    id: "delivery",
    title: "Delivery",
    icon: Truck,
    description:
      "Hot, fresh burgers delivered straight to your door in under 30 minutes.",
    features: [
      "30-min delivery",
      "Live tracking",
      "Contactless option",
      "Free delivery over $25",
    ],
    image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=600",
    cta: "Order Delivery",
  },
  {
    id: "catering",
    title: "Catering",
    icon: Users,
    description:
      "Perfect for events, parties, and corporate gatherings. We bring the feast to you.",
    features: [
      "Custom menus",
      "Event setup",
      "Professional staff",
      "Bulk discounts",
    ],
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600",
    cta: "Get a Quote",
  },
];

export default function ServiceTabs() {
  const [activeTab, setActiveTab] = useState("dine-in");
  const activeService = services.find((s) => s.id === activeTab);

  return (
    <div className="w-full">
      {/* Tab Buttons */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12">
        {services.map((service) => {
          const Icon = service.icon;
          const isActive = activeTab === service.id;
          return (
            <motion.button
              key={service.id}
              onClick={() => setActiveTab(service.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative px-5 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold text-sm sm:text-base transition-all duration-300 flex items-center gap-2 ${
                isActive
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xl shadow-amber-500/30"
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              {service.title}
            </motion.button>
          );
        })}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100"
        >
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="relative h-64 lg:h-auto">
              <img
                src={activeService.image}
                alt={activeService.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm">
                  <Clock className="w-4 h-4" />
                  Open Daily: 10am - 11pm
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 lg:p-12">
              <div className="flex items-center gap-3 mb-4">
                {React.createElement(activeService.icon, {
                  className: "w-8 h-8 text-amber-500",
                })}
                <h3 className="text-2xl sm:text-3xl font-black text-gray-900">
                  {activeService.title}
                </h3>
              </div>

              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {activeService.description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {activeService.features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 text-sm sm:text-base">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Contact Info */}
              <div className="flex flex-wrap gap-4 mb-8 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  123 Burger Street
                </span>
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  (555) 123-4567
                </span>
              </div>

              <Button
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-xl shadow-lg shadow-amber-500/30 text-base"
              >
                {activeService.cta}
              </Button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
