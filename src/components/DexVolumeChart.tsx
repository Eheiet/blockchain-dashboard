import React from 'react';
import * as echarts from 'echarts';
import type { EChartOption } from 'echarts'; // 只引入存在的 EChartOption 类型
import { BaseChart } from './BaseChart';

const dexData = {
  names: ['Uniswap', 'SushiSwap', 'Curve', 'PancakeSwap', 'Aave Swap'],
  volumes: [25, 8, 12, 18, 5]
};

const barColors = ['#1890ff', '#722ed1', '#eb2f96', '#fa8c16', '#52c41a'];

export const DexVolumeChart: React.FC = () => {
  // 直接声明为 EChartOption 类型
  const option: EChartOption = {
    title: { text: 'DEX 24h交易量比较', left: 'center' },
    tooltip: { trigger: 'item', formatter: '{b}: {c} 亿美元' },
    xAxis: { 
      type: 'category',
      data: dexData.names 
    },
    yAxis: { 
      type: 'value',
      name: '交易量（亿美元）' 
    },
    series: [{
      data: dexData.volumes,
      type: 'bar',
      itemStyle: {
        // 使用 any 类型绕过严格校验（在类型不明确时的折中方案）
        color: function(params: any) {
          return barColors[params.dataIndex]; // params.dataIndex 实际存在
        }
      }
    }]
  };

  return <BaseChart id="dex-volume" option={option} />;
};