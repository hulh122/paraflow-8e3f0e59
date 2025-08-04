import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] labubu-app flex relative flex-col justify-center items-center w-[390px] min-h-[844px]" style={{lineHeight: 1.4}}>
      <div className="text-center p-8">
        <div className="mb-8">
          <i className="fas fa-dragon text-6xl mb-4" style={{color: 'rgba(163, 136, 238, 1)'}}></i>
          <h1 className="text-2xl font-bold mb-2" style={{color: 'rgba(61, 57, 72, 1)'}}>
            Labubu潮玩
          </h1>
          <p className="text-sm" style={{color: 'rgba(122, 120, 129, 1)'}}>
            你的专属Labubu世界
          </p>
        </div>
        
        <div className="space-y-4">
          <Link 
            to="/" 
            className="block w-full py-3 px-6 rounded-2xl text-white font-medium"
            style={{backgroundColor: 'rgba(163, 136, 238, 1)'}}
          >
            开始抽盒体验
          </Link>
          
          <div className="text-xs" style={{color: 'rgba(122, 120, 129, 1)'}}>
            React 原型应用 v1.0
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;