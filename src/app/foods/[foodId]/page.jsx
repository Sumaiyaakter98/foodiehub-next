// import React from 'react'

// const FoodDetails = async({params}) => {
//     const{foodId}=await params
//     const res= await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`)
//     const data=await res.json()
//      const{id,dish_name} =data.data
  
//     // console.log("food details",food)
//   return (
//     <div>
// <h2>Showing details of food:{foodId}</h2>
// <h3 className='text-3xl'>{dish_name}</h3>
//     </div>
//   )
// }

// export default FoodDetails


import Image from "next/image";
import Link from "next/link";
import React from "react";

const FoodDetails = async ({ params }) => {
  const { foodId } = await params;
  const res = await fetch(
    `https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`
  );
  const json = await res.json();
  const food = json?.data;

  if (!food) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 text-center bg-gradient-to-br from-amber-50 via-orange-50/40 to-rose-50/40">
        <h2 className="text-2xl font-bold text-slate-800">
          Food item not found
        </h2>
        <Link
          href="/foods"
          className="btn bg-gradient-to-r from-orange-500 to-amber-500 text-white border-none shadow-md hover:opacity-95"
        >
          ← Back to Foods
        </Link>
      </div>
    );
  }

  const {
    id,
    dish_name,
    category,
    alternative_names = [],
    main_ingredients = [],
    approximate_nutrition_per_serving = {},
    rating,
    price,
    possible_price_in_dhaka = {},
    cuisine,
    origin_and_popularity,
    cooking_steps = [],
    image_link,
  } = food;

  const nutritionItems = [
    {
      label: "Calories",
      value: approximate_nutrition_per_serving.calories,
      cardClass: "from-amber-50 to-orange-100/70 border-amber-200/80",
      textClass: "text-orange-700",
    },
    {
      label: "Protein",
      value: approximate_nutrition_per_serving.protein,
      cardClass: "from-emerald-50 to-teal-100/70 border-emerald-200/80",
      textClass: "text-emerald-700",
    },
    {
      label: "Carbs",
      value: approximate_nutrition_per_serving.carbohydrates,
      cardClass: "from-sky-50 to-indigo-100/70 border-sky-200/80",
      textClass: "text-sky-700",
    },
    {
      label: "Fat",
      value: approximate_nutrition_per_serving.fat,
      cardClass: "from-rose-50 to-pink-100/70 border-rose-200/80",
      textClass: "text-rose-700",
    },
    {
      label: "Fiber",
      value: approximate_nutrition_per_serving.fiber,
      cardClass: "from-violet-50 to-purple-100/70 border-violet-200/80",
      textClass: "text-violet-700",
    },
  ];

  const dhakaPrices = [
    {
      label: "Home Cooked",
      value: possible_price_in_dhaka.home_cooked,
      badge: "bg-emerald-500/15 text-emerald-700 border-emerald-200",
    },
    {
      label: "Street / Small Eatery",
      value: possible_price_in_dhaka.street_food_or_small_restaurant,
      badge: "bg-amber-500/15 text-amber-800 border-amber-200",
    },
    {
      label: "Cafe / Healthy Spot",
      value: possible_price_in_dhaka.cafe_or_healthy_eatery,
      badge: "bg-indigo-500/15 text-indigo-700 border-indigo-200",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-amber-50/70 via-orange-50/40 to-emerald-50/50 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Navigation & ID */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white/80 backdrop-blur-sm px-4 py-3 rounded-2xl border border-orange-200/70 shadow-xs">
          <Link
            href="/foods"
            className="btn btn-sm bg-gradient-to-r from-orange-500 to-amber-500 text-white border-none shadow-xs hover:brightness-105"
          >
            ← Back to Foods
          </Link>
          <span className="text-xs font-mono uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 text-amber-300 font-semibold shadow-2xs">
            ID: {id}
          </span>
        </div>

        {/* Hero Section: Image + Core Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-white/85 backdrop-blur-sm p-5 md:p-7 rounded-3xl border border-orange-200/60 shadow-lg">
          <div className="lg:col-span-5">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-tr from-orange-100 to-amber-50 shadow-md ring-4 ring-orange-200/60">
              <Image
                src={image_link}
                alt={dish_name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              {category && (
                <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-orange-100 text-orange-700 border border-orange-200">
                  {category}
                </span>
              )}
              {cuisine && (
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-teal-100 text-teal-800 border border-teal-200">
                  {cuisine}
                </span>
              )}
              {rating !== undefined && (
                <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-900 shadow-2xs">
                  ★ {rating} / 5
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-orange-950 to-amber-800 bg-clip-text text-transparent leading-tight">
              {dish_name}
            </h1>

            {/* Price Box */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-gradient-to-r from-orange-500/10 via-amber-400/15 to-emerald-500/10 border border-orange-300/60">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-700/80">
                  Listed Price
                </p>
                <p className="text-3xl font-black bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
                  BDT {price}
                </p>
              </div>
              {origin_and_popularity && (
                <p className="text-sm text-slate-700 flex-1 min-w-[220px] leading-relaxed">
                  {origin_and_popularity}
                </p>
              )}
            </div>

            {/* Alternative Names */}
            {alternative_names.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                  Also Known As
                </h2>
                <div className="flex flex-wrap gap-2">
                  {alternative_names.map((alt, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 text-sm font-medium rounded-xl bg-indigo-50/90 border border-indigo-200/80 text-indigo-900"
                    >
                      {alt}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Nutrition Per Serving */}
            <div className="space-y-2.5 pt-1">
              <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Approximate Nutrition (Per Serving)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {nutritionItems.map(
                  (item) =>
                    item.value && (
                      <div
                        key={item.label}
                        className={`p-3 rounded-2xl bg-gradient-to-br border text-center shadow-2xs ${item.cardClass}`}
                      >
                        <p className="text-xs font-medium text-slate-600">
                          {item.label}
                        </p>
                        <p
                          className={`text-sm font-extrabold mt-1 ${item.textClass}`}
                        >
                          {item.value}
                        </p>
                      </div>
                    )
                )}
              </div>
            </div>

            {/* Dhaka Price Estimate */}
            <div className="space-y-2.5 pt-1">
              <h2 className="text-xs font-bold uppercase tracking-wider text-amber-800">
                Estimated Price Range in Dhaka
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {dhakaPrices.map(
                  (spot) =>
                    spot.value && (
                      <div
                        key={spot.label}
                        className={`p-3.5 rounded-2xl border ${spot.badge}`}
                      >
                        <p className="text-xs font-semibold opacity-85">
                          {spot.label}
                        </p>
                        <p className="text-sm font-bold mt-1">{spot.value}</p>
                      </div>
                    )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Ingredients & Cooking Steps */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-1">
          {/* Main Ingredients */}
          <div className="md:col-span-5 bg-gradient-to-b from-white to-emerald-50/50 border border-emerald-200/80 rounded-3xl p-6 shadow-md h-fit">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                Main Ingredients
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                {main_ingredients.length} items
              </span>
            </h2>
            <ul className="space-y-2.5">
              {main_ingredients.map((ingredient, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700 bg-white/80 px-3 py-2 rounded-xl border border-emerald-100"
                >
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 shrink-0" />
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cooking Steps */}
          <div className="md:col-span-7 bg-gradient-to-b from-white to-orange-50/40 border border-orange-200/80 rounded-3xl p-6 shadow-md">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-orange-500" />
              How to Prepare
            </h2>
            <ol className="space-y-4">
              {cooking_steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 bg-white/85 p-3.5 rounded-2xl border border-orange-100 shadow-2xs"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-extrabold mt-0.5 shadow-xs">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoodDetails;