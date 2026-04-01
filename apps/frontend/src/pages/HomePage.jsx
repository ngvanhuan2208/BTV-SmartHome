import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold">SmartHome Store</motion.h1>
      <p className="mt-2 text-slate-600">E-commerce platform base is ready for feature implementation.</p>
    </main>
  );
}
