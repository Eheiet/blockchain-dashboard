// src/components/BaseChart.tsx
import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { ECharts } from 'echarts';

interface BaseChartProps {
  id: string;
  style?: React.CSSProperties;
  option: echarts.EChartOption; // ECharts配置项
}

export const BaseChart: React.FC<BaseChartProps> = ({ id, style = { width: '100%', height: '400px' }, option }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<ECharts | null>(null);

  // 初始化图表
  useEffect(() => {
    if (chartRef.current) {
      // 销毁已有实例，避免重复创建
      if (chartInstance.current) {
        chartInstance.current.dispose();
      }
      // 初始化图表
      chartInstance.current = echarts.init(chartRef.current);
      // 设置配置项
      chartInstance.current.setOption(option);

      // 响应窗口大小变化
      const handleResize = () => chartInstance.current?.resize();
      window.addEventListener('resize', handleResize);

      // 组件卸载时清理
      return () => {
        window.removeEventListener('resize', handleResize);
        chartInstance.current?.dispose();
      };
    }
  }, [option]); // 配置项变化时重新渲染

  return <div id={id} ref={chartRef} style={style} />;
};