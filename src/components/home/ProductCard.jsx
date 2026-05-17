import { motion } from "framer-motion";

export default function ProductCard({ product, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-[0_32px_90px_rgba(0,0,0,0.16)] backdrop-blur-xl"
    >
      <div className="overflow-hidden rounded-[1.75rem] bg-slate-950/40">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-white/60">
            {product.category}
          </span>
          <span className="text-sm font-semibold text-white">
            {product.price}
          </span>
        </div>
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-white">{product.name}</h3>
          <p className="text-sm leading-7 text-white/70">
            {product.description}
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-base-100 transition duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-primary/50">
          Add to cart
        </button>
      </div>
    </motion.article>
  );
}
