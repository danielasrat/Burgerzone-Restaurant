import React from "react";
import { motion } from "framer-motion";
import { Award, Users, Clock, Leaf } from "lucide-react";

const stats = [
  { value: "10+", label: "Years of Excellence", icon: Clock },
  { value: "50K+", label: "Happy Customers", icon: Users },
  { value: "25", label: "Award Winning Recipes", icon: Award },
  { value: "100%", label: "Fresh Ingredients", icon: Leaf },
];

const team = [
  {
    name: "Chef Marcus Chen",
    role: "Head Chef & Founder",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400",
  },
  {
    name: "Sarah Johnson",
    role: "Operations Manager",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
  },
  {
    name: "Mike Williams",
    role: "Grill Master",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  },
];

export default function About() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <div className="relative bg-gray-900 py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1555992336-fb0d29498b13?w=1600"
            alt="About background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-gray-900" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6"
          >
            Our <span className="text-amber-500">Story</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            From a small food truck to the city's favorite burger destination,
            our journey has been fueled by passion, quality, and an unwavering
            commitment to the perfect burger.
          </motion.p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-500">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6">
                Born from a <span className="text-amber-500">Passion</span> for
                Great Food
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  It all started in 2015 when Chef Marcus Chen decided to turn
                  his grandmother's secret burger recipe into something the
                  whole city could enjoy. Armed with nothing but a vintage food
                  truck and an unwavering dedication to quality, BurgerZone was
                  born.
                </p>
                <p>
                  Today, we've grown into a beloved local institution, but our
                  core values remain the same: premium ingredients, handcrafted
                  recipes, and burgers made with love. Every patty is ground
                  fresh daily, every bun is baked in-house, and every ingredient
                  is sourced from local farmers who share our commitment to
                  quality.
                </p>
                <p>
                  We're not just making burgers—we're creating experiences,
                  building community, and proving that fast food can be done
                  right.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800"
                alt="Our kitchen"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl p-6 shadow-xl">
                <p className="text-3xl font-black">Since 2015</p>
                <p className="text-amber-100">Serving happiness</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Meet Our <span className="text-amber-500">Team</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The passionate people behind every delicious burger
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-3xl mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <div className="text-white">
                      <p className="font-bold text-lg">{member.name}</p>
                      <p className="text-amber-400">{member.role}</p>
                    </div>
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 text-lg">
                  {member.name}
                </h3>
                <p className="text-gray-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
