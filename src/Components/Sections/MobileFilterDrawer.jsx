import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PRICE_RANGES } from "../../utils/productListing";

const MobileFilterDrawer = ({
  isOpen,
  onClose,
  categories,
  selectedCategories,
  handleCategory,
  selectedPrice,
  setSelectedPrice,
  setLoading,
}) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999]"
          onClick={onClose}
        />
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 bg-white z-[1000] rounded-t-[3rem] p-10 shadow-2xl overflow-y-auto max-h-[85vh]"
        >
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl uppercase tracking-widest font-light">
              Filters
            </h3>
            <X className="cursor-pointer" onClick={onClose} />
          </div>
          <div className="space-y-12 pb-10">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-neutral-400 mb-6 font-bold">
                Category
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => handleCategory(c)}
                    className={`px-5 py-2 rounded-full text-[10px] uppercase tracking-widest border transition-all cursor-pointer ${
                      selectedCategories.includes(c.toLowerCase())
                        ? "bg-black text-white border-black"
                        : "border-neutral-200 text-neutral-400"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-neutral-400 mb-6 font-bold">
                Price
              </p>
              <div className="flex flex-wrap gap-2">
                {PRICE_RANGES.map((range) => (
                  <button
                    key={range.label}
                    onClick={() => {
                      setLoading(true);
                      setSelectedPrice(
                        selectedPrice?.label === range.label ? null : range,
                      );
                    }}
                    className={`px-5 py-2 rounded-full text-[10px] uppercase tracking-widest border transition-all cursor-pointer ${
                      selectedPrice?.label === range.label
                        ? "bg-black text-white border-black"
                        : "border-neutral-200 text-neutral-400"
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-full py-5 bg-black text-white text-[10px] uppercase tracking-widest rounded-full font-bold"
          >
            Show Results
          </button>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

export default MobileFilterDrawer;
