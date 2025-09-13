// src/components/RollPassReport.jsx
import React from 'react';
import { MaterialReactTable } from 'material-react-table';
import axios from 'axios';

const RollPassReport = () => {
  const [data, setData] = React.useState([]);

  React.useEffect(() => {
    // Replace with actual API
    axios.get('/api/roll-pass').then((res) => setData(res.data));
  }, []);

  const columns = [
    { accessorKey: 'standNo', header: 'Stand No' },
    { accessorKey: 'dia', header: 'Dia' },
    { accessorKey: 'setNo', header: 'set No' },
    { accessorKey: 'maxPassLife', header: 'Max Pass Life' },
    { accessorKey: 'guideEnt', header: 'Guide Ent' },
    { accessorKey: 'guideDiv', header: 'Guide Div' },
    { accessorKey: 'activePass', header: 'Active Pass' },
    { accessorKey: 'passTonnage', header: 'Pass Tonnage' },
    { accessorKey: 'remTonnage', header: 'Rem Tonnage' },
  ];

  return (
    <>
      <h2 style={{ textAlign: 'center' }}>Roll Pass Report</h2>
      <MaterialReactTable columns={columns} data={data} />
    </>
  );
};

export default RollPassReport;
