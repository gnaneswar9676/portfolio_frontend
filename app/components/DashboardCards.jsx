"use client";

export default function DashboardCards({

  title,
  value,

}) {

  return (

    <div className="bg-zinc-900 p-6 rounded-2xl shadow-lg">

      <p className="text-gray-400 text-sm">

        {title}

      </p>

      <h1 className="text-3xl font-bold text-cyan-400 mt-2">

        {value}

      </h1>

    </div>
  );
}