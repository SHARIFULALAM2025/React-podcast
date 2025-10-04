import React from 'react';

const Table = ({ data }) => {
    console.log(data);

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>product</th>
            <th>price</th>
            <th>description</th>
          </tr>
        </thead>
        <tbody>
          {data.map(({ name, price, des }, index) => (
            <tr key={index}>
              <td>{(index +1)}</td>
              <td>{name}</td>
              <td>{price}</td>
              <td>{des}</td>
            </tr>
          ))}
        </tbody>
        <tfoot></tfoot>
      </table>
    </div>
  )
}

export default Table;