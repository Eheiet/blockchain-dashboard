import React from 'react';
import * as echarts from 'echarts';
import { BaseChart } from './BaseChart';

const klineData = [
  ['2024-06-01', 250, 260, 245, 255],
  ['2024-06-02', 255, 270, 250, 265],
  ['2024-06-03', 265, 280, 260, 275],
  ['2024-06-04', 275, 290, 270, 285],
  ['2024-06-05', 285, 300, 280, 295],
  ['2024-06-06', 295, 310, 290, 305],
  ['2024-06-07', 305, 320, 300, 315],
];

export const TokenKlineChart: React.FC = () => {
  const option = {
    title: { text: '代币价格K线图', left: 'center' },
    tooltip: {
      trigger: 'axis',
      axisPointer: { 
        type: 'cross' as const // 明确为 'cross' 字面量
      },
      formatter: (params: any) => {
        const data = params[0].data;
        return `
          <div>${data[0]}</div>
          <div>开盘: ${data[1]} $</div>
          <div>最高: ${data[2]} $</div>
          <div>最低: ${data[3]} $</div>
          <div>收盘: ${data[4]} $</div>
        `;
      }
    },
    xAxis: {
      type: 'category' as const, // 明确字面量类型
      data: klineData.map(item => item[0]),
      boundaryGap: false
    },
    yAxis: { 
      type: 'value' as const, // 明确字面量类型
      name: '价格（USD）', 
      scale: true 
    },
    series: [{
      type: 'candlestick' as const, // 明确字面量类型
      data: klineData.map(item => [item[1], item[2], item[3], item[4]]),
      itemStyle: {
        color: '#ef232a',
        color0: '#14b143',
        borderColor: '#ef232a',
        borderColor0: '#14b143'
      }
    }]
  } as echarts.EChartOption; // 整体类型断言

  return <BaseChart id="token-kline" option={option} />;
};