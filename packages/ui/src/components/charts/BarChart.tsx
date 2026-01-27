import React from 'react';
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

export interface BarChartProps {
  data: any[];
  bars: {
    dataKey: string;
    fill: string;
  }[];
  xAxisDataKey: string;
  title?: string;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  bars,
  xAxisDataKey,
  title,
}) => {
  return (
    <Paper sx={{ p: 2 }}>
      {title && <Typography variant="h6">{title}</Typography>}
      <ResponsiveContainer width="100%" height={300}>
        <RechartsBarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xAxisDataKey} />
          <YAxis />
          <Tooltip />
          <Legend />
          {bars.map((bar, index) => (
            <Bar key={index} {...bar} />
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </Paper>
  );
};
