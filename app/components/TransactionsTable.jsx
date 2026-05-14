"use client";

export default function TransactionsTable({
  transactions,
}) {

  return (

    <div className="bg-zinc-900 rounded-2xl p-6 overflow-x-auto">

      <table className="w-full">

        <thead>

          <tr className="border-b border-white/10 text-cyan-400">

            <th className="p-4 text-left">
              Transaction ID
            </th>

            <th className="p-4 text-left">
              Fund ID
            </th>

            <th className="p-4 text-left">
              Amount
            </th>

            <th className="p-4 text-left">
              NAV
            </th>

            <th className="p-4 text-left">
              Units
            </th>

            <th className="p-4 text-left">
              Date
            </th>

          </tr>

        </thead>


        <tbody>

          {transactions.length > 0 ? (

            transactions.map((transaction) => (

              <tr
                key={transaction.transaction_id}

                className="border-b border-white/5"
              >

                <td className="p-4">
                  {transaction.transaction_id}
                </td>

                <td className="p-4">
                  {transaction.fund_id}
                </td>

                <td className="p-4 text-cyan-400">
                  ₹ {transaction.amount}
                </td>

                <td className="p-4">
                  ₹ {transaction.nav_at_purchase}
                </td>

                <td className="p-4 text-green-400">
                  {transaction.units_allocated}
                </td>

                <td className="p-4">
                  {transaction.transaction_date}
                </td>

              </tr>
            ))

          ) : (

            <tr>

              <td
                colSpan="6"
                className="text-center py-10 text-gray-400"
              >

                No transactions found

              </td>

            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}