
"use client";

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";
import { BondingCurveData } from "../types";

interface BondingCurveChartProps {
  data: BondingCurveData;
  creatorId: string;
}

// Mock chart data for visualization
const generateChartData = (currentPrice: number) => {
  const data = [];
  const basePrice = currentPrice * 0.7;
  
  for (let i = 0; i < 20; i++) {
    data.push({
      supply: i * 100,
      price: basePrice * Math.pow(1.1, i) + (Math.random() - 0.5) * 0.005,
    });
  }
  
  return data;
};

export function BondingCurveChart({ data }: BondingCurveChartProps) {
  const chartData = generateChartData(data.price);
  const isPositive = data.change24h >= 0;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-lg">
        <h3 className="text-heading font-semibold">Token Metrics</h3>
        <div className={`flex items-center gap-1 text-caption ${isPositive ? 'text-accent' : 'text-red-400'}`}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {Math.abs(data.change24h).toFixed(1)}%
        </div>
      </div>

      <div className="grid grid-cols-3 gap-lg mb-lg">
        <div>
          <p className="text-caption text-text-secondary mb-1">Current Price</p>
          <p className="text-body font-semibold text-text-primary">{data.price.toFixed(4)} ETH</p>
        </div>
        <div>
          <p className="text-caption text-text-secondary mb-1">Supply</p>
          <p className="text-body font-semibold text-text-primary">{data.supply.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-caption text-text-secondary mb-1">Market Cap</p>
          <p className="text-body font-semibold text-text-primary">{data.marketCap.toFixed(2)} ETH</p>
        </div>
      </div>

      <div className="h-32 mb-lg">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(170, 100%, 50%)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(170, 100%, 50%)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="supply" hide />
            <YAxis hide />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="hsl(170, 100%, 50%)" 
              fillOpacity={1} 
              fill="url(#priceGradient)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p className="text-caption text-text-secondary text-center">
        Price increases with demand via bonding curve
      </p>
    </div>
  );
}
