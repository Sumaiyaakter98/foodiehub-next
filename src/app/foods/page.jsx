// import FoodCard from "@/components/FoodCard";
import FoodCard from "@/components/FoodCard";
import React, { Suspense } from "react";

// Loading Skeleton UI
const FoodsSkeleton = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, idx) => (
        <div
          key={idx}
          className="rounded-3xl bg-white/80 border border-orange-100 p-4 space-y-4 animate-pulse"
        >
          <div className="h-48 w-full rounded-2xl bg-orange-100/70" />
          <div className="h-4 w-24 rounded-full bg-teal-100" />
          <div className="h-6 w-3/4 rounded-lg bg-slate-200" />
          <div className="flex justify-between pt-2">
            <div className="h-8 w-24 rounded-xl bg-amber-100" />
            <div className="h-8 w-24 rounded-xl bg-orange-200" />
          </div>
        </div>
      ))}
    </div>
  );
};

const FoodList = async () => {
  const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");

  if (!res.ok) {
    throw new Error("Failed to load foods");
  }

  const data = await res.json();
  const foods = data.data || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600">
          Showing{" "}
          <span className="font-bold text-orange-600">{foods.length}</span>{" "}
          delicious dishes
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {foods.map((food, index) => (
          <FoodCard food={food} key={food.id} isPriority={index < 3} />
        ))}
      </div>
    </div>
  );
};

const FoodsPage = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-amber-50/70 via-orange-50/40 to-emerald-50/50 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="rounded-3xl bg-white/85 backdrop-blur-sm border border-orange-200/70 p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-700 border border-orange-200">
              Explore Menu
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-slate-900 via-orange-900 to-amber-700 bg-clip-text text-transparent">
              Delicious Foods & Meals
            </h1>
            <p className="text-sm text-slate-600 max-w-xl">
              Discover freshly prepared dishes, check nutrition facts, and view
              step-by-step cooking guides.
            </p>
          </div>
        </div>

        {/* Foods Grid with Suspense Skeleton */}
        <Suspense fallback={<FoodsSkeleton />}>
          <FoodList />
        </Suspense>
      </div>
    </section>
  );
};

export default FoodsPage;