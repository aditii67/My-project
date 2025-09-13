// src/components/BilletInventoryReport.jsx
import React from 'react';
import { MaterialReactTable } from 'material-react-table';
import axios from 'axios';

const BilletInventoryReport = () => {
  const [data, setData] = React.useState([]);

  React.useEffect(() => {
    axios.get('/api/billet-inventory').then((res) => setData(res.data));
  }, []);

  const columns = [
    { accessorKey: 'wrmQualityCode', header: 'WRM Quality Code' },
    { accessorKey: 'noOfPieces', header: 'No. Of Pieces' },
    { accessorKey: 'billetWeight', header: 'Billet Weight' }
  ];

  return (
    <>
      <h2 style={{ textAlign: 'center' }}>Billet Inventory Report</h2>
      <MaterialReactTable columns={columns} data={data} />
    </>
  );
};

export default BilletInventoryReport;
