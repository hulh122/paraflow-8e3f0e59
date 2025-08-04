import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import HomePage from './pages/HomePage';
import MysteryBox from './pages/MysteryBox';
import MysteryBoxList from './pages/MysteryBoxList';
import Profile from './pages/Profile';

// 获取基础路径，处理生产环境的子路径
// 在生成应用时，这个值会被替换为实际的仓库名
const basename = import.meta.env.PROD ? '/paraflow-8e3f0e59' : '';

function App() {
  return (
    <Router basename={basename}>
      <Layout>
        <Routes>
          <Route path="/" element={<MysteryBox />} />
          <Route path="/welcome" element={<Home />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/mystery-box-list" element={<MysteryBoxList />} />
          <Route path="/profile" element={<Profile />} />
          {/* 路由将基于提供的 HTML 文件自动生成 */}
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;