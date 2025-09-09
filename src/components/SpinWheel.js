import React, { useState, useEffect } from 'react';
import { gameAPI } from '../services/api';

const SpinWheel = ({ user }) => {
  const [prizes, setPrizes] = useState([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [wins, setWins] = useState([]);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    fetchPrizes();
    fetchWins();
  }, []);

  const fetchPrizes = async () => {
    try {
      const response = await gameAPI.getPrizes();
      setPrizes(response.data);
    } catch (error) {
      console.error('Error fetching prizes:', error);
    }
  };

  const fetchWins = async () => {
    try {
      const response = await gameAPI.getWins();
      setWins(response.data);
    } catch (error) {
      console.error('Error fetching wins:', error);
    }
  };

  const spinWheel = async () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setResult(null);

    try {
      const response = await gameAPI.spin();
      const selectedPrize = response.data;

      const prizeIndex = prizes.findIndex(p => p.id === selectedPrize.id);
      const segmentAngle = 360 / prizes.length;
      const targetAngle = (prizeIndex * segmentAngle) + (segmentAngle / 2);
      const finalRotation = rotation + 1800 + (360 - targetAngle);

      setRotation(finalRotation);

      setTimeout(() => {
        setResult(selectedPrize);
        setIsSpinning(false);
        fetchWins();
      }, 3000);

    } catch (error) {
      console.error('Error spinning wheel:', error);
      setIsSpinning(false);
    }
  };

  const renderWheel = () => {
    if (prizes.length === 0) return null;

    const segmentAngle = 360 / prizes.length;
    const radius = 150;
    const centerX = 160;
    const centerY = 160;

    return (
      <div className="relative">
        <svg width="320" height="320" className="drop-shadow-lg">
          {prizes.map((prize, index) => {
            const startAngle = index * segmentAngle;
            const endAngle = (index + 1) * segmentAngle;
            
            const x1 = centerX + radius * Math.cos((startAngle * Math.PI) / 180);
            const y1 = centerY + radius * Math.sin((startAngle * Math.PI) / 180);
            const x2 = centerX + radius * Math.cos((endAngle * Math.PI) / 180);
            const y2 = centerY + radius * Math.sin((endAngle * Math.PI) / 180);
            
            const largeArcFlag = segmentAngle > 180 ? 1 : 0;
            
            const pathData = [
              `M ${centerX} ${centerY}`,
              `L ${x1} ${y1}`,
              `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
              'Z'
            ].join(' ');

            const textAngle = startAngle + segmentAngle / 2;
            const textRadius = radius * 0.7;
            const textX = centerX + textRadius * Math.cos((textAngle * Math.PI) / 180);
            const textY = centerY + textRadius * Math.sin((textAngle * Math.PI) / 180);

            return (
              <g key={prize.id}>
                <path
                  d={pathData}
                  fill={prize.color}
                  stroke="#fff"
                  strokeWidth="2"
                />
                <text
                  x={textX}
                  y={textY}
                  fill="white"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={`rotate(${textAngle}, ${textX}, ${textY})`}
                >
                  {prize.name}
                </text>
              </g>
            );
          })}
          
          <circle
            cx={centerX}
            cy={centerY}
            r="20"
            fill="#1B365D"
            stroke="#fff"
            strokeWidth="3"
          />
        </svg>
        
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-red-600"></div>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-al-ansari-primary mb-2">
          Spin & Win Prizes!
        </h1>
        <p className="text-gray-600">
          Welcome {user.username}! Spin the wheel to win amazing prizes from Al Ansari Wallet
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
        <div className="flex flex-col items-center">
          <div 
            className={`transition-transform duration-3000 ease-out ${isSpinning ? 'spin-animation' : ''}`}
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {renderWheel()}
          </div>
          
          <button
            onClick={spinWheel}
            disabled={isSpinning}
            className="mt-8 bg-al-ansari-secondary hover:bg-yellow-500 disabled:bg-gray-400 text-al-ansari-primary font-bold py-4 px-8 rounded-full text-xl transition-colors shadow-lg"
          >
            {isSpinning ? 'Spinning...' : 'SPIN NOW!'}
          </button>

          {result && (
            <div className="mt-6 p-6 bg-white rounded-lg shadow-lg border-2 border-al-ansari-secondary">
              <h3 className="text-2xl font-bold text-al-ansari-primary mb-2">
                Congratulations! 🎉
              </h3>
              <p className="text-lg">
                You won: <span className="font-bold" style={{ color: result.color }}>
                  {result.name}
                </span>
              </p>
            </div>
          )}
        </div>

        <div className="w-full lg:w-96">
          <h2 className="text-2xl font-bold text-al-ansari-primary mb-4">Your Recent Wins</h2>
          <div className="bg-white rounded-lg shadow-lg p-4 max-h-96 overflow-y-auto">
            {wins.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No wins yet. Spin the wheel to get started!
              </p>
            ) : (
              <div className="space-y-3">
                {wins.slice(0, 10).map((win, index) => (
                  <div key={win.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: win.color }}
                      ></div>
                      <span className="font-medium">{win.prize_name}</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(win.won_at).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpinWheel;