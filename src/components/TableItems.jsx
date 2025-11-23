import { useState } from "react";
import TableSubItems from "./TableSubItems";

const TableItems = ({ x = {}, i = 0, setTableData = () => {} }) => {
  const [count, setCount] = useState(0);

  const handleAllocationVal = () => {
    let val = ((count - x.value) / x.value) * 100;
    console.log("val", val);
    let data = {
      ...x,
      value: count,
      variance: val.toFixed(2),
      children: x.children.map((z) => {
        let subVar = (z.value / x.value) * 100;
        let val2 = count * (subVar / 100);
        let val3 = (val2 / count) * 100;

        console.log("subVar", subVar, val2, val3);
        return {
          ...z,
          value: val2,
          variance: val3 + subVar,
        };
      }),
    };
    console.log("data", data);

    setTableData((prev) => {
      return prev.map((z) => {
        if (x.id == z.id) {
          return data;
        }
        return z;
      });
    });
    setCount(0);
  };
  return (
    <>
      <tr key={`${x?.id}-${i + 1}`}>
        <th scope="row">{x?.label ?? "-"}</th>
        <td>{x?.value ?? "-"}</td>
        <td>
          <input
            type="number"
            class="form-control"
            value={count}
            onChange={(x) => setCount(x.target.value)}
          />
        </td>
        <td>
          <button className="btn btn-primary">button 1</button>
        </td>
        <td>
          <button className="btn btn-primary" onClick={handleAllocationVal}>
            button 2
          </button>
        </td>
        <td>{x?.variance}%</td>
      </tr>
      {x?.children && x?.children.length > 0
        ? x?.children.map((y, index = 0) => {
            return (
              <TableSubItems
                y={y}
                parantData={x}
                index={index}
                key={`${y?.id}-${index + 1}`}
                setTableData={setTableData}
              />
            );
          })
        : null}
    </>
  );
};

export default TableItems;
