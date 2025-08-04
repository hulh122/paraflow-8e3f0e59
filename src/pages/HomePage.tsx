import { Link } from 'react-router-dom';

const HomePage = () => {
  // Mock data for new releases
  const newReleases = [
    {
      id: '1',
      name: '粉色限量Labubu',
      price: 299,
      status: '抢购中',
      statusColor: 'rgba(163, 136, 238, 1)',
      imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/e7c6142a-d9eb-4150-8706-3a0959a2977e.jpeg'
    },
    {
      id: '2', 
      name: '蓝水晶Labubu',
      price: 349,
      status: '预约',
      statusColor: 'rgba(255, 143, 171, 1)',
      imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/590c9e65-5640-4f62-a1a0-88c2a54d2a05.jpeg'
    },
    {
      id: '3',
      name: '夏日限定Labubu', 
      price: 399,
      status: '即将售罄',
      statusColor: 'rgba(123, 204, 248, 1)',
      imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/f2ee33ec-e04c-43b6-9f59-d0ae8936c5e6.jpeg'
    }
  ];

  // Mock data for hot series
  const hotSeries = [
    {
      id: '1',
      name: '太空探险系列',
      description: '限量发售1000个，跨界宇宙探索主题',
      price: 599,
      imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/4664fd00-424b-4ff8-80a8-90920af38429.jpeg'
    },
    {
      id: '2',
      name: '万圣节限定系列',
      description: '专为节日设计，糖果色幽灵主题',
      price: 499,
      imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/7b8de5f9-fdb2-4974-8332-4e30ba7c228d.jpeg'
    }
  ];

  return (
    <div className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] labubu-app flex relative flex-col justify-between w-[390px] min-h-[844px]" style={{lineHeight: 1.4}}>
      {/* Main Content */}
      <div>
        {/* Status Bar */}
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
            <div className="flex justify-center items-center w-8 h-8 mr-2">
              <i className="fas fa-dragon text-2xl" style={{color: 'rgba(163, 136, 238, 1)'}}></i>
            </div>
            <h1 className="text-[20px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
              Labubu潮玩
            </h1>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-search" style={{color: 'rgba(122, 120, 129, 1)'}}></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col pr-6 pl-6">
          {/* Banner */}
          <div className="overflow-x-hidden overflow-y-hidden relative w-full h-[180px] mt-4 mb-6 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
            <img 
              src="https://static-dev.paraflowcontent.com/public/resource/image/174aa162-5c06-47a7-b060-c68f4576bc82.jpeg"
              alt="Labubu最新限量版潮玩系列，色彩鲜艳的可爱怪物玩偶站在彩色背景前" 
              className="w-full h-full object-cover"
            />
            <div className="flex absolute bottom-4 justify-center w-full" style={{left: 0}}>
              <div className="flex gap-x-1">
                <div className="w-2 h-2 rounded-full" style={{backgroundColor: 'rgba(163, 136, 238, 1)'}}></div>
                <div className="w-2 h-2 rounded-full opacity-70" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}></div>
                <div className="w-2 h-2 rounded-full opacity-70" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}></div>
              </div>
            </div>
          </div>

          {/* New Releases Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                新品速递
              </h2>
              <a href="#" className="flex items-center text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </a>
            </div>
            
            <div className="overflow-x-auto flex gap-x-4 pb-2">
              {newReleases.map((item) => (
                <div key={item.id} className="overflow-hidden min-w-[140px] rounded-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
                  <div className="overflow-hidden w-[140px] h-[140px]">
                    <img 
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="pt-3 pr-3 pb-3 pl-3">
                    <h3 className="overflow-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                      {item.name}
                    </h3>
                    <div className="flex justify-between items-center">
                      <span className="text-[14px] font-medium" style={{color: 'rgba(163, 136, 238, 1)'}}>
                        ¥{item.price}
                      </span>
                      <div 
                        className="pr-2 pl-2 rounded-full text-[10px]" 
                        style={{backgroundColor: item.statusColor, paddingTop: '0.125rem', paddingBottom: '0.125rem', color: 'rgba(255, 255, 255, 1)'}}
                      >
                        {item.status}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hot Series Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                热门系列
              </h2>
              <a href="#" className="flex items-center text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </a>
            </div>
            
            {hotSeries.map((series) => (
              <div key={series.id} className="overflow-hidden mb-4 rounded-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
                <div className="overflow-hidden w-full h-[200px]">
                  <img 
                    src={series.imageUrl}
                    alt={series.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-4 pr-4 pb-4 pl-4">
                  <h3 className="mb-1 text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                    {series.name}
                  </h3>
                  <p className="mb-3 text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                    {series.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium" style={{color: 'rgba(163, 136, 238, 1)'}}>
                      ¥{series.price}起
                    </span>
                    <Link
                      to="/mystery-box-list"
                      className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[12px]"
                      style={{backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)'}}
                    >
                      立即查看
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <nav className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
          <Link to="/home" className="flex flex-col grow shrink items-center" style={{flexBasis: '0%'}}>
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-house" style={{color: 'rgba(163, 136, 238, 1)'}}></i>
            </div>
            <span className="mt-1 text-[12px] font-medium" style={{color: 'rgba(163, 136, 238, 1)'}}>
              首页
            </span>
          </Link>
          <Link to="/mystery-box-list" className="flex flex-col grow shrink items-center" style={{flexBasis: '0%'}}>
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-gift" style={{color: 'rgba(122, 120, 129, 1)'}}></i>
            </div>
            <span className="mt-1 text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
              抽盒
            </span>
          </Link>
          <Link to="/profile" className="flex flex-col grow shrink items-center" style={{flexBasis: '0%'}}>
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-user" style={{color: 'rgba(122, 120, 129, 1)'}}></i>
            </div>
            <span className="mt-1 text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
              我的
            </span>
          </Link>
        </nav>
        <div className="flex justify-center items-center h-[34px]" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
          <div className="w-[134px] h-[5px] bg-gray-300 rounded-[3px]"></div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;