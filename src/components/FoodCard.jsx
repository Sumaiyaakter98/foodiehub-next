// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// const FoodCard = ({ food }) => {
//   const { dish_name, image_link,category,price,id } = food;
//   return (
//     <div>
//       <div className="card bg-base-100 shadow-sm">
//         <figure>
//           <Image
//             src={image_link}
//             alt={dish_name}
//             width={300}
//             height={300}
//           ></Image>
//         </figure>
//         <div className="card-body">
//           <h2 className="card-title">
//             {dish_name}
//             <div className="badge badge-secondary">NEW</div>
//           </h2>
//           <p><small>Category:{category}</small></p>
//           <p>Price:${price}</p>
//           <p>
//             A card component has a figure, a body part, and inside body there
//             are title and actions parts
//           </p>
//           <div className="card-actions justify-end">
       
//             <button className="badge badge-outline">Add to Card</button>
     
//             <Link href={`/foods/${id}`}>
//             <button className="badge badge-outline">Show details</button>
//             </Link>
           
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FoodCard;
import Image from "next/image";
import Link from "next/link";
import React from "react";

const FoodCard = ({ food, isPriority = false }) => {
  const { dish_name, image_link, category, price, id, rating, cuisine } = food;

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-white/90 border border-orange-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Image Section */}
      <div>
        <div className="relative h-56 w-full overflow-hidden bg-gradient-to-tr from-orange-100 to-amber-50">
          <Image
            src={image_link}
            alt={dish_name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    className="object-contain group-hover:scale-105 transition-transform duration-500"
    loading={isPriority ? "eager" : "lazy"}
          />

          {/* Top Badges over Image */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {category && (
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-white/90 backdrop-blur-xs text-orange-700 shadow-2xs">
                {category}
              </span>
            )}
          </div>

          {rating !== undefined && (
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-900 shadow-xs">
              ★ {rating}
            </span>
          )}
        </div>

        {/* Content Section */}
        <div className="p-5 space-y-2.5">
          {cuisine && (
            <p className="text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200/70 px-2.5 py-0.5 rounded-full w-fit">
              {cuisine}
            </p>
          )}

          <h2 className="text-lg font-bold text-slate-900 line-clamp-2 group-hover:text-orange-600 transition-colors">
            {dish_name}
          </h2>
        </div>
      </div>

      {/* Price & Action Buttons */}
      <div className="px-5 pb-5 pt-2 space-y-4">
        <div className="flex items-center justify-between border-t border-orange-100 pt-3">
          <div>
            <span className="text-xs text-slate-500 block">Price</span>
            <span className="text-xl font-black bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
              BDT {price}
            </span>
          </div>

          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Freshly Made
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            className="btn btn-sm rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-semibold"
          >
            Add to Cart
          </button>

          <Link
            href={`/foods/${id}`}
            className="btn btn-sm rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:brightness-105 text-white border-none font-semibold shadow-xs"
          >
            Show Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;