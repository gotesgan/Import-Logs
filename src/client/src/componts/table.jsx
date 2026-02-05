const Table = ({ tableHeader, tableRow }) => {
  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Import Logs</h1>
          <p className="mt-2 text-slate-600">Monitor your job scraper's feed ingestion history and status.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-200">
                  {tableHeader.map((header, index) => (
                    <th
                      key={index}
                      className="px-6 py-4 text-left font-semibold text-slate-700 uppercase tracking-wider"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {tableRow.length > 0 ? (
                  tableRow.map((row, rowIndex) => (
                    <tr
                      key={rowIndex}
                      className="hover:bg-blue-50/30 transition-colors duration-200 group"
                    >
                      {row.map((cell, cellIndex) => {
                        // Special handling for Status (Index 5)
                        if (cellIndex === 5) {
                          const isRunning = cell?.toLowerCase() === "running";
                          return (
                            <td key={cellIndex} className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                  isRunning
                                    ? "bg-amber-50 text-amber-700 border-amber-100"
                                    : "bg-emerald-50 text-emerald-700 border-emerald-100"
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                                    isRunning ? "bg-amber-400 animate-pulse" : "bg-emerald-400"
                                  }`}
                                ></span>
                                {cell}
                              </span>
                            </td>
                          );
                        }

                        // Special handling for Feed URL (Index 0) to truncate or style
                        if (cellIndex === 0) {
                          return (
                            <td
                              key={cellIndex}
                              className="px-6 py-4 font-medium text-slate-900 max-w-xs truncate"
                              title={cell}
                            >
                              {cell}
                            </td>
                          );
                        }

                        // Special handling for numbers (Index 1-4)
                        if (cellIndex >= 1 && cellIndex <= 4) {
                          const isFailed = cellIndex === 4 && cell > 0;
                          return (
                            <td
                              key={cellIndex}
                              className={`px-6 py-4 tabular-nums ${
                                isFailed ? "text-rose-600 font-semibold" : "text-slate-600"
                              }`}
                            >
                              {cell}
                            </td>
                          );
                        }

                        return (
                          <td key={cellIndex} className="px-6 py-4 text-slate-600 whitespace-nowrap">
                            {cell}
                          </td>
                        );
                      })}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={tableHeader.length}
                      className="px-6 py-12 text-center text-slate-400 italic"
                    >
                      No import logs found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Table;
