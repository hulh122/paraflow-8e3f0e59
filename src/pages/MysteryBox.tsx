import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { MysteryBoxSeries, LabubuItem, BoxState } from '../types';

const MysteryBox = () => {
  const [boxState, setBoxState] = useState<BoxState>('ready');
  const [drawnItem, setDrawnItem] = useState<LabubuItem | null>(null);

  // Mock data based on the HTML content
  const series: MysteryBoxSeries = {
    id: 'space-adventure',
    name: '星际探险限定系列',
    subtitle: 'Labubu太空探险家',
    price: 69,
    boxImageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/5f07d079-b3e0-45ba-835a-97e26bad6639.jpeg',
    items: [
      {
        id: 'captain',
        name: '太空船长',
        rarity: 'rare',
        probability: 5,
        description: '全球限量发售，仅1000个',
        imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
        rarityColor: '#FF8FAB'
      },
      {
        id: 'explorer',
        name: '星际探险家',
        rarity: 'limited',
        probability: 15,
        description: '全球限量发售，仅1000个',
        imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
        rarityColor: '#7BCCF8'
      },
      {
        id: 'guardian',
        name: '星球守护者',
        rarity: 'common',
        probability: 30,
        description: '经典款式',
        imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
        rarityColor: '#82E0AA'
      },
      {
        id: 'traveler',
        name: '银河旅行者',
        rarity: 'common',
        probability: 50,
        description: '经典款式',
        imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg',
        rarityColor: '#FFD966'
      }
    ]
  };

  const getRarityLabel = (rarity: string) => {
    switch (rarity) {
      case 'rare':
        return '稀有';
      case 'limited':
        return '限定';
      default:
        return '普通';
    }
  };

  const drawMysteryBox = () => {
    if (boxState !== 'ready') return;

    setBoxState('opening');

    // Simulate drawing based on probability
    const random = Math.random() * 100;
    let cumulativeProbability = 0;
    let selectedItem = series.items[series.items.length - 1]; // Default to most common

    for (const item of series.items) {
      cumulativeProbability += item.probability;
      if (random <= cumulativeProbability) {
        selectedItem = item;
        break;
      }
    }

    // Simulate opening animation delay
    setTimeout(() => {
      setDrawnItem(selectedItem);
      setBoxState('revealed');
    }, 2000);
  };

  const resetBox = () => {
    setBoxState('ready');
    setDrawnItem(null);
  };

  return (
    <div className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] labubu-app flex relative flex-col justify-between w-[390px] min-h-[844px]" style={{lineHeight: 1.4}}>
      {/* Status Bar */}
      <div>
        <div className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
          <div className="time">9:41</div>
          <div className="text-xs flex" style={{rowGap: '0.375rem', columnGap: '0.375rem'}}>
            <i className="fas fa-signal-perfect"></i>
            <i className="fas fa-wifi-strong"></i>
            <i className="fas fa-battery-three-quarters"></i>
          </div>
        </div>

        {/* Header */}
        <header className="flex justify-between items-center h-14 pr-6 pl-6" style={{paddingTop: '0.375rem', paddingBottom: '0.375rem'}}>
          <div className="flex items-center">
            <Link to="/home" className="flex justify-center items-center w-8 h-8 mr-2">
              <i className="fas fa-chevron-left text-lg" style={{color: 'rgba(61, 57, 72, 1)'}}></i>
            </Link>
            <div>
              <h1 className="text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>{series.name}</h1>
              <p className="text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>{series.subtitle}</p>
            </div>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-history" style={{color: 'rgba(122, 120, 129, 1)'}}></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col pr-6 pl-6">
          {/* Probability Section */}
          <div className="mb-5 pt-4 pr-4 pb-4 pl-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
            <h2 className="mb-3 text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>抽盒概率</h2>
            
            {series.items.map((item) => (
              <div key={item.id} className="mb-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[14px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                    {item.name} ({getRarityLabel(item.rarity)})
                  </span>
                  <span className="text-[12px] font-medium" style={{color: item.rarityColor}}>
                    {item.probability}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full" style={{backgroundColor: 'rgba(241, 242, 246, 1)'}}>
                  <div 
                    className="h-2 rounded-full" 
                    style={{backgroundColor: item.rarityColor, width: `${item.probability}%`}}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Mystery Box or Result Display */}
          {boxState === 'ready' && (
            <div className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
              <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
                <img 
                  src={series.boxImageUrl}
                  alt="彩色神秘盒子，星际主题的Labubu潮玩盒子，带有星星和宇宙元素装饰" 
                  className="w-[240px] h-[240px] object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="mb-2 text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                  准备好开启你的太空探险了吗？
                </h3>
                <p className="text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                  点击下方按钮，揭晓你的专属Labubu
                </p>
              </div>
            </div>
          )}

          {boxState === 'opening' && (
            <div className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
              <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
                <div className="animate-bounce">
                  <img 
                    src={series.boxImageUrl}
                    alt="正在抽取中..." 
                    className="w-[240px] h-[240px] object-cover"
                  />
                </div>
              </div>
              <div className="text-center">
                <h3 className="mb-2 text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                  正在抽取中...
                </h3>
                <p className="text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                  激动人心的时刻即将到来！
                </p>
              </div>
            </div>
          )}

          {boxState === 'revealed' && drawnItem && (
            <div className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
              <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
                <img 
                  src={drawnItem.imageUrl}
                  alt={`限定版太空Labubu玩偶，穿着银色宇航服，大眼睛，蓝色皮肤，可爱表情`} 
                  className="w-[240px] h-[240px] object-cover"
                />
              </div>
              <div className="text-center mb-4">
                <div className="flex justify-center mb-1">
                  <span 
                    className="pr-2 pl-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full text-[10px]"
                    style={{backgroundColor: drawnItem.rarityColor, paddingTop: '0.125rem', paddingBottom: '0.125rem', color: 'rgba(255, 255, 255, 1)'}}
                  >
                    {getRarityLabel(drawnItem.rarity)}款
                  </span>
                </div>
                <h3 className="mb-1 text-[20px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                  恭喜！欧气爆发！
                </h3>
                <h4 className="mb-2 text-[16px] font-medium" style={{color: 'rgba(163, 136, 238, 1)'}}>
                  你获得了「{drawnItem.name}」
                </h4>
                <p className="text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                  {drawnItem.description}
                </p>
              </div>
              <div className="flex gap-x-3">
                <button 
                  onClick={resetBox}
                  className="pt-2 pr-4 pb-2 pl-4 border-t-solid border-r-solid border-b-solid border-l-solid border-t-[1px] border-r-[1px] border-b-[1px] border-l-[1px] rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[14px] font-medium"
                  style={{backgroundColor: 'rgba(255, 255, 255, 1)', color: 'rgba(163, 136, 238, 1)', borderColor: 'rgba(163, 136, 238, 1)'}}
                >
                  再抽一次
                </button>
                <button className="pt-2 pr-4 pb-2 pl-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[14px] font-medium" style={{backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)'}}>
                  立即寄出
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col mt-6">
        <div className="pr-6 pb-6 pl-6">
          <button 
            onClick={drawMysteryBox}
            disabled={boxState === 'opening'}
            className={`overflow-x-hidden overflow-y-hidden flex relative justify-center items-center w-full pt-4 pb-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[16px] font-medium ${boxState === 'opening' ? 'opacity-50 cursor-not-allowed' : ''}`}
            style={{backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)'}}
          >
            <span style={{zIndex: 10}}>
              {boxState === 'opening' ? '抽取中...' : `立即抽取 ¥${series.price}`}
            </span>
          </button>
        </div>
        <div className="flex justify-center items-center h-[34px]" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
          <div className="w-[134px] h-[5px] bg-gray-300 rounded-tl-[3px] rounded-tr-[3px] rounded-br-[3px] rounded-bl-[3px]"></div>
        </div>
      </div>
    </div>
  );
};

export default MysteryBox;