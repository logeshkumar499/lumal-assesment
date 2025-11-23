import { useEffect, useState } from "react";
import "./App.css";
import { TableData } from "./constant";
import TableItems from "./components/TableItems";

function App() {
  const [tableData, setTableData] = useState(TableData);

  useEffect(() => {
    if (TableData && TableData.length > 0) {
      let values = TableData.map((z) => {
        return {
          ...z,
          variance: 0,
          children: z?.children.map((x) => ({ ...x, variance: 0 })),
        };
      });
      setTableData(values);
    }
  }, [TableData]);

  return (
    <div className="container-fluid">
      <h1>Lumal Assesment</h1>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Label</th>
              <th scope="col">Value</th>
              <th scope="col">Input</th>
              <th scope="col">Allocation %</th>
              <th scope="col">Allocation Val</th>
              <th scope="col">Variance %</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((x, i) => {
              return (
                <TableItems
                  key={`${x?.id}-${i + 1}`}
                  x={x}
                  i={i}
                  setTableData={setTableData}
                />
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
