import { motion } from "framer-motion";

export default function Button({ children, onClick, variant = "primary" }) {
  const baseStyles = "px-6 py-3 rounded-lg font-semibold transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-primary text-white hover:bg-green-700 focus:ring-green-600",
    secondary: "border border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </motion.button>
  );
}