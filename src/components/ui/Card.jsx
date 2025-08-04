import { motion } from "framer-motion";

export default function Card({ title, description, icon: Icon }) {
  return (
    <motion.div
      whileHover={{ y: -10, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
      className="bg-white rounded-xl p-6 shadow-md flex flex-col items-center text-center border border-gray-200"
    >
      {Icon && <Icon className="w-12 h-12 mb-4 text-primary" />}
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}