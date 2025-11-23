import { useState } from "react";

const TableSubItems = ({
  parantData = {},
  y = {},
  index = 0,
  setTableData = () => {},
}) => {
  const [count, setCount] = useState(0);

  const handleAllocation = () => {
    let val = (y.value * count) / 100 + y.value;
    let parentSumVal = (y.value * count) / 100 + parantData.value;
    let parentVal = parentSumVal - parantData.value;
    let data = {
      ...parantData,
      value: parentSumVal,
      variance: ((parentVal / parantData.value) * 100).toFixed(2),
      children: parantData.children.map((x) => ({
        ...x,
        value: x.id == y.id ? val : x.value,
        variance: x.id == y.id ? count : x.variance,
      })),
    };
    setTableData((prev) => {
      return prev.map((z) => {
        if (parantData.id == z.id) {
          return data;
        }
        return z;
      });
    });
    setCount(0);
  };

  const handleAllocationVal = () => {
    let val = ((count - y.value) / y.value) * 100;
    let parentVal = count - y.value;
    let parentSumVal = parantData.value + parentVal;

    let data = {
      ...parantData,
      value: parentSumVal,
      variance: (parentVal / parantData.value) * 100,
      children: parantData.children.map((x) => ({
        ...x,
        value: x.id == y.id ? count : x.value,
        variance: x.id == y.id ? val : x.variance,
      })),
    };
    setTableData((prev) => {
      return prev.map((z) => {
        if (parantData.id == z.id) {
          return data;
        }
        return z;
      });
    });
  };

  return (
    <tr key={`${y?.id}-${index + 1}`}>
      <th scope="row">~~{y?.label ?? "-"}</th>
      <td>{y?.value ?? "-"}</td>
      <td>
        <input
          type="number"
          class="form-control"
          value={count}
          onChange={(x) => setCount(x.target.value)}
        />
      </td>
      <td>
        <button className="btn btn-primary" onClick={handleAllocation}>
          button 1
        </button>
      </td>
      <td>
        <button className="btn btn-primary" onClick={handleAllocationVal}>
          button 2
        </button>
      </td>
      <td>{y?.variance}%</td>
    </tr>
  );
};

export default TableSubItems;
