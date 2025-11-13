import React from 'react';
import * as echarts from 'echarts';
import { BaseChart } from './BaseChart';

const tvlData = {
  dates: ['2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06'],
  values: [450, 480, 520, 490, 550, 600]
};

export const LendingTVLChart: React.FC = () => {
  const option = {
    title: { text: 'DeFi借贷业务TVL变化', left: 'center' },
    tooltip: {
      trigger: 'axis',
      formatter: '{b}: {c} 亿美元'
    },
    xAxis: { 
      type: 'category' as const, // 明确字面量类型
      data: tvlData.dates, 
      name: '月份' 
    },
    yAxis: { 
      type: 'value' as const, // 明确字面量类型
      name: 'TVL（亿美元）' 
    },
    series: [{
      data: tvlData.values,
      type: 'line' as const, // 明确字面量类型
      smooth: true,
      areaStyle: { color: 'rgba(128, 189, 255, 0.2)' }
    }]
  } as echarts.EChartOption; // 整体类型断言

  return <BaseChart id="lending-tvl" option={option} />;
};