import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList
} from 'recharts';

const RatingChart = ({ appDetails }) => {
  const ratings = appDetails?.ratings;
//   console.log(ratings);

 

  return (
    <div style={{ width: '100%', height: 300 }}>
        <h2 className='text-2xl font-semibold my-3'>Ratings</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={ratings}
          layout="vertical" 
          
        >
          <CartesianGrid strokeDasharray="0 3" />
          <XAxis type="number" height={30}/>
          <YAxis dataKey="name" type="category" width={80} reversed/>
          <Tooltip />
          <Bar dataKey="count" fill="#FF8811" radius={[0, 5, 5, 0]}>
            
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RatingChart;
