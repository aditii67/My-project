// src/components/DailySummaryReport.jsx
import React, { useState } from 'react';
import { MaterialReactTable } from 'material-react-table';
import axios from 'axios';
import { Button, TextField } from '@mui/material';

const DailySummaryReport = () => {
  const [date, setDate] = useState('');
  const [data, setData] = useState([]);

  const handleSubmit = () => {
    axios.get(`/api/daily-summary?date=${date}`).then((res) => setData(res.data));
  };

  const columns = [
    { accessorKey: 'parameter', header: 'Parameter' },
    { accessorKey: 'ondate', header: 'On Date' },
    { accessorKey: 'uptodate', header: 'Upto Date' }
  ];

  return (
    <>
      <h2 style={{ textAlign: 'center' }}>Daily Summary Report</h2>
      <div style={{ padding: 20, backgroundColor: '#e0f7fa' }}>
        <TextField
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          sx={{ marginRight: 2 }}
        />
        <Button variant="contained" onClick={handleSubmit}>
          Submit
        </Button>
      </div>
      <MaterialReactTable columns={columns} data={data} />
    </>
  );
};

export default DailySummaryReport;
