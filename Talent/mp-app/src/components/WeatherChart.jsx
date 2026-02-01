import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const WeatherChart = ({ data, unit }) => {
  const chartData = data?.hour?.map(h => ({
    time: h.time.split(' ')[1],
    temp: unit === 'celsius' ? h.temp_c : h.temp_f
  })) || [];

  return (
    <div style={{ width: '100%', height: 160, marginTop: 20 }}>
      <p style={{fontSize: 10, textAlign: 'center', color: '#94a3b8', fontWeight: 800, marginBottom: 10}}>TEMPERATURE ANALYTICS (24H)</p>
      <ResponsiveContainer>
        <AreaChart data={chartData}>
          <XAxis dataKey="time" hide />
          <YAxis hide domain={['auto', 'auto']} />
          <Tooltip contentStyle={{borderRadius: 12, border:'none', boxShadow:'0 4px 12px rgba(0,0,0,0.1)'}} />
          <Area type="monotone" dataKey="temp" stroke="#2563eb" strokeWidth={3} fill="#dbeafe" fillOpacity={0.6} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
export default WeatherChart;