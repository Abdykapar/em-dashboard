import React from "react";

export default function RowInfo({
  data,
  KeyWrapper,
  ValueWrapper,
}: {
  data?: { value1: string; value2: string }[];
  KeyWrapper?: React.ElementType;
  ValueWrapper?: React.ElementType;
}) {
  return (
    <table>
      <tbody>
        {data?.map((item, index) => (
          <tr key={index}>
            <td>
              {KeyWrapper ? (
                <KeyWrapper>{item.value1}</KeyWrapper>
              ) : (
                item.value1
              )}
            </td>
            <td>
              {ValueWrapper ? (
                <ValueWrapper>{item.value2}</ValueWrapper>
              ) : (
                item.value2
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
