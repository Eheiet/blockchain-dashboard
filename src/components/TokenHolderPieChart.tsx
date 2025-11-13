import React from 'react';
import * as echarts from 'echarts';
import { BaseChart } from './BaseChart';

const holderData = {
  addresses: [
    '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D',
    '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    '0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc4',
    '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    '0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0',
    '0x5FbDB2315678afecb367f032d93F642f64180aa3',
    '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512',
    '0x2279B7A0a67DB372996a5FaB50D91eAA73d2eBe6'
  ],
  shares: [35, 15, 10, 8, 7, 6, 5, 4, 3, 2]
};

export const TokenHolderPieChart: React.FC = () => {
  const formattedData = holderData.addresses.map((addr, i) => ({
    name: `${addr.slice(0, 6)}...${addr.slice(-4)}`,
    value: holderData.shares[i]
  }));

  const option = {
    title: { text: 'ERC20前10持仓地址份额', left: 'center' },
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    legend: { 
      orient: 'vertical' as const, // 明确为 'vertical' 字面量
      left: 10 
    },
    series: [{
      type: 'pie' as const, // 明确字面量类型
      radius: ['40%', '70%'],
      data: formattedData
    }]
  } as echarts.EChartOption; // 整体类型断言

  return <BaseChart id="token-holders" option={option} />;
};