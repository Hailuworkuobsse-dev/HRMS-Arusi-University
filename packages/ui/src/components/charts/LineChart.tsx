import React from 'react';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

export interface LineChartProps {
  data: any[];
  lines: {
    dataKey: string;
    stroke: string;
  }[];
  xAxisDataKey: string;
  title?: string;
}

export const LineChart: React.FC<LineChartProps> = ({
  data,
  lines,
  xAxisDataKey,
  title,
}) => {
  return (
    <Paper sx={{ p: 2 }}>
      {title && <Typography variant="h6">{title}</Typography>}
      <ResponsiveContainer width="100%" height={300}>
        <RechartsLineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xAxisDataKey} />
          <YAxis />
          <Tooltip />
          <Legend />
          {lines.map((line, index) => (
            <Line key={index} type="monotone" {...line} />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </Paper>
  );
};
