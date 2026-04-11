import React, { memo } from "react";
import ProductCard from "../../smallComponents/ProductCard";
import { useNewCollection } from "../../../hooks/useNewCollection";

const NewCollection = () => {
  const { products, loading } = useNewCollection();

  return (
    <div className="min-h-screen max-w-7xl mx-auto pt-10 md:pt-20 relative">
      {/* HERO */}
      <div className="flex flex-col-reverse lg:flex-row gap-4 relative p-4 ">
        <img
          className="h-[70vh] w-full object-cover rounded-xl md:h-[85vh] md:w-fit"
          src="./newcollection.png"
          alt=""
          loading="lazy"
        />

        <div className="absolute px-4 md:px-5 bottom-13 md:bottom-20 text-white/70 font-light text-3xl md:text-[2.8rem] leading-none capitalize tracking-tighter">
          <h4>Premium fabrics, </h4>
          <h4>timeless silhouettes,</h4>
          <h4>effortless everyday elegance.</h4>
        </div>

        <div className="text-5xl text-neutral-900 tracking-tighter font-serif leading-none md:text-6xl relative w-full">
          <h3>NEW</h3>
          <h3>COLLECTION</h3>

          <img
            className="h-[45vh] hidden rounded-xl lg:block md:w-fit absolute bottom-0"
            src="./newcollection2.png"
            alt=""
            loading="lazy"
          />

          <div className="hidden lg:block font-light md:text-base tracking-normal absolute right-0 w-88 pt-22">
            <p>
              Our newest collection is an invitation to slow down and rediscover
              the beauty of well-crafted clothing…
            </p>
          </div>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-4 ">
        {loading
          ? [...Array(8)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-200/60 bg-white/60 shadow-sm p-3 space-y-4"
              >
                <div className="w-full h-64 rounded-xl skeleton shimmer" />
                <div className="space-y-2 px-1">
                  <div className="h-4 w-3/4 skeleton shimmer" />
                  <div className="h-4 w-1/2 skeleton shimmer" />
                </div>
                <div className="h-4 w-1/3 skeleton shimmer" />
              </div>
            ))
          : products.map((p) =>
              p?._id ? <ProductCard key={p._id} {...p} /> : null,
            )}
      </div>
    </div>
  );
};

export default memo(NewCollection);
