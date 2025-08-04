import { Link } from 'react-router-dom';

const Profile = () => {
  // Mock user data
  const user = {
    name: '小迷糊',
    uid: '890345',
    labubuCount: 12,
    avatar: 'https://static-dev.paraflowcontent.com/public/resource/image/ca986930-0cfc-47d5-a855-d97a2409ba4f.jpeg'
  };

  // Mock collection data
  const collection = [
    {
      id: '1',
      name: '粉色限量Labubu',
      date: '2023/03/12',
      imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/742d0a9d-1d4d-4f3f-abbb-4693f5b7a2b6.jpeg'
    },
    {
      id: '2',
      name: '蓝水晶Labubu',
      date: '2023/05/20',
      imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/93b0cfc2-0b40-43c4-9128-565360d2936e.jpeg'
    },
    {
      id: '3',
      name: '南瓜Labubu',
      date: '2023/10/31',
      imageUrl: 'https://static-dev.paraflowcontent.com/public/resource/image/cc7b983e-9def-4cdd-a152-0cd135935f28.jpeg'
    }
  ];

  const menuItems = [
    { icon: 'fas fa-box', text: '订单管理', color: 'rgba(163, 136, 238, 1)' },
    { icon: 'fas fa-map-marker-alt', text: '收货地址', color: 'rgba(255, 143, 171, 1)' },
    { icon: 'fas fa-ticket', text: '我的优惠券', color: 'rgba(255, 217, 102, 1)', badge: '2张未使用' },
    { icon: 'fas fa-headset', text: '客服与帮助', color: 'rgba(123, 204, 248, 1)' }
  ];

  const settingsItems = [
    { icon: 'fas fa-sliders-h', text: '设置', color: 'rgba(122, 120, 129, 1)' },
    { icon: 'fas fa-shield-blank', text: '隐私政策', color: 'rgba(122, 120, 129, 1)' }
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

        {/* Profile Section */}
        <div className="pt-4 pr-6 pb-4 pl-6 rounded-br-3xl rounded-bl-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
          <div className="flex items-center gap-x-4">
            <div className="overflow-hidden w-16 h-16 rounded-full">
              <img 
                src={user.avatar}
                alt="微笑的年轻亚洲女孩，戴着紫色发箍，卡通风格" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grow shrink" style={{flexBasis: '0%'}}>
              <div className="flex items-center gap-x-2">
                <h1 className="text-[20px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
                  {user.name}
                </h1>
                <div 
                  className="pr-2 pl-2 rounded-full text-[12px]" 
                  style={{backgroundColor: 'rgba(241, 242, 246, 1)', paddingTop: '0.125rem', paddingBottom: '0.125rem', color: 'rgba(122, 120, 129, 1)'}}
                >
                  UID: {user.uid}
                </div>
              </div>
              <p className="mt-1 text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                收藏了 {user.labubuCount} 个 Labubu
              </p>
            </div>
            <button className="flex justify-center items-center w-8 h-8">
              <i className="fas fa-gear text-xl" style={{color: 'rgba(122, 120, 129, 1)'}}></i>
            </button>
          </div>
          <button 
            className="flex justify-center items-center gap-x-2 w-full mt-4 pt-3 pb-3 rounded-2xl text-[14px] font-medium"
            style={{backgroundColor: 'rgba(241, 242, 246, 1)', color: 'rgba(61, 57, 72, 1)'}}
          >
            <i className="fas fa-pen-to-square" style={{color: 'rgba(122, 120, 129, 1)'}}></i>
            <span>编辑个人资料</span>
          </button>
        </div>

        {/* My Collection Section */}
        <div className="mt-6 pr-6 pl-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[16px] font-medium" style={{color: 'rgba(61, 57, 72, 1)'}}>
              我的 Labubu 收藏
            </h2>
            <a href="#" className="flex items-center text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
              <span>全部</span>
              <i className="fas fa-chevron-right text-xs ml-1"></i>
            </a>
          </div>
          
          <div className="overflow-x-auto flex gap-x-4 pb-2">
            {collection.map((item) => (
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
                    <div className="text-[10px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
                      {item.date} 获得
                    </div>
                    <button className="flex justify-center items-center w-6 h-6">
                      <i className="fas fa-share-nodes" style={{color: 'rgba(163, 136, 238, 1)'}}></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Section */}
        <div className="mt-6 pr-6 pl-6">
          <div className="overflow-hidden rounded-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
            {menuItems.map((item, index) => (
              <a 
                key={index}
                href="#" 
                className={`flex justify-between items-center pt-4 pr-4 pb-4 pl-4 ${index < menuItems.length - 1 ? 'border-b-solid border-b-[1px]' : ''}`}
                style={{borderColor: 'rgba(241, 242, 246, 1)'}}
              >
                <div className="flex items-center">
                  <div 
                    className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl"
                    style={{backgroundColor: 'rgba(247, 245, 252, 1)'}}
                  >
                    <i className={`${item.icon} text-lg`} style={{color: item.color}}></i>
                  </div>
                  <span className="text-[14px]" style={{color: 'rgba(61, 57, 72, 1)'}}>
                    {item.text}
                  </span>
                </div>
                {item.badge ? (
                  <div className="flex items-center">
                    <span className="mr-2 text-[12px]" style={{color: 'rgba(163, 136, 238, 1)'}}>
                      {item.badge}
                    </span>
                    <i className="fas fa-chevron-right" style={{color: 'rgba(182, 181, 186, 1)'}}></i>
                  </div>
                ) : (
                  <i className="fas fa-chevron-right" style={{color: 'rgba(182, 181, 186, 1)'}}></i>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Community Section */}
        <div className="mt-6 pr-6 pl-6">
          <div 
            className="overflow-hidden relative pt-4 pr-4 pb-4 pl-4 rounded-3xl"
            style={{backgroundColor: 'rgba(163, 136, 238, 1)'}}
          >
            <div className="relative" style={{zIndex: 10}}>
              <h3 className="mb-1 text-[16px] font-medium" style={{color: 'rgba(255, 255, 255, 1)'}}>
                加入Labubu社区
              </h3>
              <p className="mb-3 text-[12px] opacity-80" style={{color: 'rgba(255, 255, 255, 1)'}}>
                分享你的收藏，认识更多爱好者
              </p>
              <button 
                className="pt-2 pr-4 pb-2 pl-4 rounded-2xl text-[12px] font-medium"
                style={{backgroundColor: 'rgba(255, 255, 255, 1)', color: 'rgba(163, 136, 238, 1)'}}
              >
                立即加入
              </button>
            </div>
            <div className="absolute right-0 bottom-0">
              <img 
                src="https://static-dev.paraflowcontent.com/public/resource/image/174c7472-5252-4a66-8264-d5268fe26258.jpeg"
                alt="一群可爱的Labubu玩偶聚在一起，社区互动场景"
                className="opacity-60"
              />
            </div>
          </div>
        </div>

        {/* Settings Section */}
        <div className="mt-6 mb-6 pr-6 pl-6">
          <div className="overflow-hidden rounded-3xl" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
            {settingsItems.map((item, index) => (
              <a 
                key={index}
                href="#" 
                className={`flex justify-between items-center pt-4 pr-4 pb-4 pl-4 ${index < settingsItems.length - 1 ? 'border-b-solid border-b-[1px]' : ''}`}
                style={{borderColor: 'rgba(241, 242, 246, 1)'}}
              >
                <div className="flex items-center">
                  <div 
                    className="flex justify-center items-center w-10 h-10 mr-4 rounded-2xl"
                    style={{backgroundColor: 'rgba(247, 245, 252, 1)'}}
                  >
                    <i className={`${item.icon} text-lg`} style={{color: item.color}}></i>
                  </div>
                  <span className="text-[14px]" style={{color: 'rgba(61, 57, 72, 1)'}}>
                    {item.text}
                  </span>
                </div>
                <i className="fas fa-chevron-right" style={{color: 'rgba(182, 181, 186, 1)'}}></i>
              </a>
            ))}
            <a href="#" className="flex justify-center items-center pt-4 pr-4 pb-4 pl-4">
              <span className="text-[14px]" style={{color: 'rgba(231, 76, 60, 1)'}}>
                退出登录
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <nav className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6" style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}>
          <Link to="/home" className="flex flex-col grow shrink items-center" style={{flexBasis: '0%'}}>
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-house" style={{color: 'rgba(122, 120, 129, 1)'}}></i>
            </div>
            <span className="mt-1 text-[12px]" style={{color: 'rgba(122, 120, 129, 1)'}}>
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
              <i className="fas fa-user" style={{color: 'rgba(163, 136, 238, 1)'}}></i>
            </div>
            <span className="mt-1 text-[12px] font-medium" style={{color: 'rgba(163, 136, 238, 1)'}}>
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

export default Profile;