export const PRICE_RANGES = [
  {
    label: "Under ₹1000",
    min: 0,
    max: 1000,
  },
  {
    label: "₹1000 - ₹3000",
    min: 1000,
    max: 3000,
  },
  {
    label: "₹3000 - ₹5000",
    min: 3000,
    max: 5000,
  },
  {
    label: "Above ₹5000",
    min: 5000,
    max: Infinity,
  },
];

export const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

export const cardVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};
