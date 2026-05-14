"use client";

import {

  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,

} from "recharts";

export default function PortfolioChart({
  holdings,
}) {

  // CHART DATA
  const data =
  holdings.map((holding) => ({

    name:
    holding.fund_name,

    value:
    Number(
      holding.current_value
    ),
  }));


  // MULTIPLE COLORS
  const COLORS = [

    "#22D3EE", // cyan
    "#A855F7", // purple
    "#10B981", // emerald
    "#F59E0B", // amber
    "#EF4444", // red
    "#3B82F6", // blue
    "#EC4899", // pink
    "#14B8A6", // teal
  ];


  return (

    <div className="bg-zinc-900 rounded-2xl p-6 h-[450px] shadow-lg">

      {/* TITLE */}
      <div className="mb-6">

        <h1 className="text-2xl font-bold text-cyan-400">

          Portfolio Distribution

        </h1>

        <p className="text-gray-400 mt-1">

          Fund allocation based on current value

        </p>

      </div>


      {/* CHART */}
      <ResponsiveContainer
        width="100%"
        height="85%"
      >

        <PieChart>

          <Pie

            data={data}

            dataKey="value"

            nameKey="name"

            cx="50%"

            cy="50%"

            outerRadius={130}

            innerRadius={70}

            paddingAngle={3}

            label
          >

            {data.map((entry, index) => (

              <Cell

                key={`cell-${index}`}

                fill={
                  COLORS[
                    index %
                    COLORS.length
                  ]
                }
              />

            ))}

          </Pie>


          {/* TOOLTIP */}
          <Tooltip />


          {/* LEGEND */}
          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}