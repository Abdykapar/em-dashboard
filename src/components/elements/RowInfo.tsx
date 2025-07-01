import React from "react";

export default function RowInfo({
  data,
}: {
  data?: { value1: string; value2: string }[];
}) {
  return (
    <table>
      <tbody>
        {data?.map((item, index) => (
          <tr key={index}>
            <td>{item.value1}</td>
            <td>{item.value2}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
