// src/components/Dashboard.tsx
import React from 'react';
import { LendingTVLChart } from './LendingTVLChart';
import { DexVolumeChart } from './DexVolumeChart';
import { TokenHolderPieChart } from './TokenHolderPieChart';
import { TokenKlineChart } from './TokenKlineChart';

export const Dashboard: React.FC = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>区块链数据可视化</h1>
      <div style={{ marginBottom: '40px' }}><LendingTVLChart /></div>
      <div style={{ marginBottom: '40px' }}><DexVolumeChart /></div>
      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: 1 }}><TokenHolderPieChart /></div>
        <div style={{ flex: 1 }}><TokenKlineChart /></div>
      </div>
    </div>
  );
};