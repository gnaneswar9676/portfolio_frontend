"use client";

export default function HoldingsTable({
  holdings,
}) {

  return (

    <div className="bg-zinc-900 rounded-2xl p-6 overflow-x-auto">

      <table className="w-full">

        <thead>

          <tr className="text-cyan-400 border-b border-white/10">

            <th className="p-4 text-left">
              Fund
            </th>

            <th className="p-4 text-left">
              AMC
            </th>

            <th className="p-4 text-left">
              Units
            </th>

            <th className="p-4 text-left">
              NAV
            </th>

            <th className="p-4 text-left">
              Value
            </th>

          </tr>

        </thead>


        <tbody>

          {holdings.map((holding, index) => (

            <tr
              key={index}

              className="border-b border-white/5"
            >

              <td className="p-4">
                {holding.fund_name}
              </td>

              <td className="p-4">
                {holding.amc_name}
              </td>

              <td className="p-4">
                {holding.total_units}
              </td>

              <td className="p-4 text-cyan-400">
                ₹ {holding.nav}
              </td>

              <td className="p-4 text-green-400 font-semibold">
                ₹ {holding.current_value}
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}