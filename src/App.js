import React, { useState, useEffect } from 'react';
import { Play, Search, Star, Clock, Eye, Menu, X, Home, Film, TrendingUp, Bookmark, Heart, User, LogOut, Settings } from 'lucide-react';


function App() {
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [username, setUsername] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [currentEpisode, setCurrentEpisode] = useState(1);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const categories = ['Tất cả', 'Hành động', 'Huyền huyễn', 'Tu tiên', 'Võ thuật', 'Đô thị', 'Lịch sử', 'Ngôn tình', 'Hài hước'];

  const animeList = [
    {
     id: 1,
      title: 'Tiên Nghịch',
      image: 'https://i.ibb.co/6RYh32Tw/1.jpg[/img]',
      banner: 'https://i.ibb.co/6RYh32Tw/1.jpg[/img]',
      rating: 9.0,
      episodes: 72,
      views: '13M',
      category: 'Huyền huyễn',
      description: 'Vương Lâm nghịch thiên cải mệnh, vượt qua mọi thử thách để trở thành tiên nhân.',
      year: 2024,
      status: 'Đang phát',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 2,
    title: 'Đấu Phá Thương Khung',
    image: 'https://i.ibb.co/CKGc6rvN/images.jpg',
    banner: 'https://i.ibb.co/CKGc6rvN/images.jpg',
    rating: 9.2,
    episodes: 52,
    views: '15M',
    category: 'Huyền huyễn',
    description: 'Thiếu niên Tiêu Viêm từ thiên tài trở thành phế vật, nhưng nhờ nhẫn giả mà vươn lên đỉnh cao tu luyện.',
    year: 2023,
    status: 'Đang phát',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 3,
      title: 'Thế Giới Hoàn Mỹ',
      image: 'https://i.ibb.co/3YyfMDNC/download-2.jpg]',
      banner: 'https://i.ibb.co/3YyfMDNC/download-2.jpg',
      rating: 9.3,
      episodes: 78,
      views: '18M',
      category: 'Huyền huyễn',
      description: 'Thạch Hạo vào thế giới hoang dã đầy nguy hiểm, chiến đấu để tìm kiếm đỉnh cao tu luyện.',
      year: 2024,
      status: 'Đang phát',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 4,
      title: 'Thôn Phệ Tinh Không',
      image: 'https://i.ibb.co/35bMJTkW/images-1.jpg',
      banner: 'https://i.ibb.co/35bMJTkW/images-1.jpg',
      rating: 8.9,
      episodes: 65,
      views: '10M',
      category: 'Tu tiên',
      description: 'Hành trình tu luyện kỳ ảo, vượt qua vô số thử thách trong vũ trụ bao la.',
      year: 2023,
      status: 'Hoàn thành',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 5,
      title: 'Bạch Mộng Vô Cương',
      image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=600&fit=crop',
      banner: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=1200&h=600&fit=crop',
      rating: 9.1,
      episodes: 96,
      views: '14M',
      category: 'Hành động',
      description: 'Bạch Tiểu Thuần với ước mơ trường sinh bất lão trên con đường tu tiên đầy nguy hiểm.',
      year: 2024,
      status: 'Đang phát',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 6,
      title: 'Nhất Niệm Vĩnh Hằng',
      image: 'https://i.ibb.co/67XmQ6Mz/image3.jpg',
      banner: 'https://i.ibb.co/67XmQ6Mz/image3.jpg',
      rating: 8.8,
      episodes: 88,
      views: '11M',
      category: 'Tu tiên',
      description: 'Từ phàm nhân tới đỉnh cao tu tiên giới, khám phá những bí mật của vũ trụ.',
      year: 2023,
      status: 'Hoàn thành',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 7,
      title: 'Vũ Canh Kỷ',
      image: 'https://i.ibb.co/DHS6WWKC/download-1.jpg]',
      banner: 'https://i.ibb.co/DHS6WWKC/download-1.jpg',
      rating: 9.0,
      episodes: 104,
      views: '12M',
      category: 'Tu tiên',
      description: 'Kỷ Ninh bước vào thế giới tu tiên, đối mặt với vô số thử thách và kẻ thù hùng mạnh.',
      year: 2023,
      status: 'Hoàn thành',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 8,
      title: 'Thần Ấn Vương Tọa',
      image: 'https://i.ibb.co/rf6F99kp/4.jpg',
      banner: 'https://i.ibb.co/rf6F99kp/4.jpg',
      rating: 8.7,
      episodes: 60,
      views: '9M',
      category: 'Võ thuật',
      description: 'Long Hạo Thần đấu tranh chống lại ma tộc, bảo vệ nhân loại với sức mạnh thần ấn.',
      year: 2023,
      status: 'Hoàn thành',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 9,
      title: 'Vũ Động Càn Khôn',
      image: 'https://i.ibb.co/MxJ0fc3Q/3.jpg',
      banner: 'https://i.ibb.co/MxJ0fc3Q/3.jpg',
      rating: 9.2,
      episodes: 84,
      views: '16M',
      category: 'Hành động',
      description: 'Lâm Động tu luyện võ học, vượt qua vô số thử thách để trở thành bậc thầy võ thuật.',
      year: 2024,
      status: 'Đang phát',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 10,
      title: 'Nguyên Long',
      image: 'https://i.ibb.co/7tJxJhB1/5.jpg',
      banner: 'https://i.ibb.co/7tJxJhB1/5.jpg',
      rating: 8.9,
      episodes: 55,
      views: '10M',
      category: 'Huyền huyễn',
      description: 'Khám phá nguồn gốc của rồng thần và sức mạnh tối thượng trong thế giới huyền ảo.',
      year: 2023,
      status: 'Hoàn thành',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 11,
      title: 'Đấu La Đại Lục',
      image: 'https://i.ibb.co/HfVPTrgC/a-u-la.jpg',
      banner: 'https://i.ibb.co/HfVPTrgC/a-u-la.jpg',
      rating: 9.4,
      episodes: 120,
      views: '20M',
      category: 'Hành động',
      description: 'Đường Tam tu luyện hồn sư, chiến đấu trong thế giới đầy nguy hiểm của Đấu La Đại Lục.',
      year: 2024,
      status: 'Đang phát',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 12,
      title: 'Thần Mộ',
      image: 'https://i.ibb.co/0pHZBCVm/than-mo-cover.jpg',
      banner: 'https://i.ibb.co/0pHZBCVm/than-mo-cover.jpg',
      rating: 8.6,
      episodes: 68,
      views: '11M',
      category: 'Lịch sử',
      description: 'Khám phá những bí ẩn trong thần mộ cổ đại và cuộc chiến giữa thần ma.',
      year: 2023,
      status: 'Hoàn thành',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    }
  ];

  const featuredAnime = animeList.slice(0, 5);

  useEffect(() => {
    const savedUser = localStorage.getItem('donghua_user');
    const savedFavorites = localStorage.getItem('donghua_favorites');
    if (savedUser) {
      setIsLoggedIn(true);
      setUsername(savedUser);
    }
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % featuredAnime.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredAnime.length]);

  const filteredAnime = animeList.filter(anime => {
  const matchesSearch = anime.title.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesCategory = selectedCategory === 'Tất cả' || anime.category === selectedCategory;
  return matchesSearch && matchesCategory;
});

// Pagination logic
const totalPages = Math.ceil(filteredAnime.length / itemsPerPage);
const startIndex = (currentPage - 1) * itemsPerPage;
const endIndex = startIndex + itemsPerPage;
const currentAnime = filteredAnime.slice(startIndex, endIndex);

// Reset to page 1 when search or category changes
useEffect(() => {
  setCurrentPage(1);
}, [searchTerm, selectedCategory]);

  const handleLogin = (e) => {
    e.preventDefault();
    const user = e.target.username.value;
    if (user) {
      setIsLoggedIn(true);
      setUsername(user);
      localStorage.setItem('donghua_user', user);
      setShowLoginModal(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    localStorage.removeItem('donghua_user');
    setShowUserMenu(false);
  };

  const toggleFavorite = (animeId) => {
    let newFavorites;
    if (favorites.includes(animeId)) {
      newFavorites = favorites.filter(id => id !== animeId);
    } else {
      newFavorites = [...favorites, animeId];
    }
    setFavorites(newFavorites);
    localStorage.setItem('donghua_favorites', JSON.stringify(newFavorites));
  };

  const handleWatchClick = (anime) => {
    setSelectedAnime(anime);
    setCurrentEpisode(1);
  };

  const closePlayer = () => {
    setSelectedAnime(null);
  };

  const currentBanner = featuredAnime[bannerIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-md sticky top-0 z-50 border-b border-purple-500/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Film className="w-8 h-8 text-purple-500" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                HHTQ-KING
              </h1>
            </div>

            <button 
              className="md:hidden text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="flex items-center space-x-1 hover:text-purple-400 transition">
                <Home className="w-4 h-4" />
                <span>Trang chủ</span>
              </a>
              <a href="#" className="flex items-center space-x-1 hover:text-purple-400 transition">
                <TrendingUp className="w-4 h-4" />
                <span>Thịnh hành</span>
              </a>
              <a href="#" className="flex items-center space-x-1 hover:text-purple-400 transition">
                <Bookmark className="w-4 h-4" />
                <span>Yêu thích</span>
              </a>
              
              {isLoggedIn ? (
                <div className="relative">
                  <button 
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-full transition"
                  >
                    <User className="w-4 h-4" />
                    <span>{username}</span>
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-xl py-2">
                      <button className="w-full px-4 py-2 text-left hover:bg-gray-700 flex items-center space-x-2">
                        <Settings className="w-4 h-4" />
                        <span>Cài đặt</span>
                      </button>
                      <button 
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-left hover:bg-gray-700 flex items-center space-x-2 text-red-400"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Đăng xuất</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={() => setShowLoginModal(true)}
                  className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-full transition flex items-center space-x-2"
                >
                  <User className="w-4 h-4" />
                  <span>Đăng nhập</span>
                </button>
              )}
            </nav>
          </div>

          {menuOpen && (
            <nav className="md:hidden mt-4 space-y-2">
              <a href="#" className="block py-2 hover:text-purple-400">Trang chủ</a>
              <a href="#" className="block py-2 hover:text-purple-400">Thịnh hành</a>
              <a href="#" className="block py-2 hover:text-purple-400">Yêu thích</a>
              {!isLoggedIn && (
                <button 
                  onClick={() => setShowLoginModal(true)}
                  className="w-full bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-full transition"
                >
                  Đăng nhập
                </button>
              )}
            </nav>
          )}
        </div>
      </header>

      {/* Hero Banner with Carousel */}
      <div className="relative h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 via-purple-900/50 to-transparent z-10"></div>
        <img 
          src={currentBanner.banner} 
          alt={currentBanner.title}
          className="w-full h-full object-cover transition-opacity duration-1000"
        />
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="container mx-auto px-4">
            <h2 className="text-5xl font-bold mb-4">{currentBanner.title}</h2>
            <p className="text-lg mb-2 max-w-xl">{currentBanner.description}</p>
            <div className="flex items-center space-x-4 mb-6">
              <span className="flex items-center space-x-1">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="font-semibold">{currentBanner.rating}</span>
              </span>
              <span className="text-gray-300">{currentBanner.year}</span>
              <span className="px-3 py-1 bg-purple-600 rounded-full text-sm">{currentBanner.status}</span>
            </div>
            <button 
              onClick={() => handleWatchClick(currentBanner)}
              className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-full font-semibold flex items-center space-x-2 transition"
            >
              <Play className="w-5 h-5" />
              <span>Xem ngay</span>
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
          {featuredAnime.map((_, index) => (
            <button
              key={index}
              onClick={() => setBannerIndex(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === bannerIndex ? 'bg-purple-500' : 'bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm hoạt hình..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-full focus:outline-none focus:border-purple-500 transition text-white"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8 flex flex-wrap gap-3 justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full transition ${
                selectedCategory === cat 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Anime Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {currentAnime.map(anime => (
            <div 
              key={anime.id}
              className="group cursor-pointer transform hover:scale-105 transition duration-300"
            >
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                <img 
                  src={anime.image} 
                  alt={anime.title}
                  className="w-full h-72 object-cover"
                  onClick={() => handleWatchClick(anime)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <div className="flex items-center justify-center mb-2">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                  </div>
                </div>
                <div className="absolute top-2 right-2 bg-purple-600 px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                  <Star className="w-3 h-3 fill-current" />
                  <span>{anime.rating}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isLoggedIn) {
                      toggleFavorite(anime.id);
                    } else {
                      setShowLoginModal(true);
                    }
                  }}
                  className={`absolute top-2 left-2 p-2 rounded-full transition ${
                    favorites.includes(anime.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-black/50 text-white hover:bg-red-500'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${favorites.includes(anime.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
              <div className="mt-3">
                <h3 className="font-semibold text-sm mb-1 line-clamp-2">{anime.title}</h3>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>Tập {anime.episodes}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{anime.views}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg transition flex items-center space-x-1 ${
                  currentPage === 1
                    ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                    : 'bg-purple-600 hover:bg-purple-700 text-white'
                }`}
              >
                <span>←</span>
                <span className="hidden md:inline">Trước</span>
              </button>

              <div className="flex space-x-2">
                {[...Array(totalPages)].map((_, index) => {
                  const pageNumber = index + 1;
                  if (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => setCurrentPage(pageNumber)}
                        className={`w-10 h-10 rounded-lg transition font-semibold ${
                          currentPage === pageNumber
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                        }`}
                      >
                        {pageNumber}
                      </button>
                    );
                  } else if (
                    pageNumber === currentPage - 2 ||
                    pageNumber === currentPage + 2
                  ) {
                    return <span key={pageNumber} className="px-2 text-gray-500 flex items-center">...</span>;
                  }
                  return null;
                })}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg transition flex items-center space-x-1 ${
                  currentPage === totalPages
                    ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                    : 'bg-purple-600 hover:bg-purple-700 text-white'
                }`}
              >
                <span className="hidden md:inline">Sau</span>
                <span>➡</span>
              </button>
            </div>

            <div className="text-center text-gray-400 text-sm">
              Hiển thị {startIndex + 1}-{Math.min(endIndex, filteredAnime.length)} trong tổng số {filteredAnime.length} phim
            </div>
          </div>
        )}
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-lg p-8 max-w-md w-full border border-purple-500/30">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Đăng nhập</h2>
              <button onClick={() => setShowLoginModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label className="block mb-2">Tên người dùng</label>
                <input
                  type="text"
                  name="username"
                  required
                  className="w-full px-4 py-2 bg-gray-800 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 text-white"
                  placeholder="Nhập tên của bạn"
                />
              </div>
              <div className="mb-6">
                <label className="block mb-2">Mật khẩu</label>
                <input
                  type="password"
                  className="w-full px-4 py-2 bg-gray-800 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 text-white"
                  placeholder="Nhập mật khẩu"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg font-semibold transition"
              >
                Đăng nhập
              </button>
              <p className="text-center mt-4 text-sm text-gray-400">
                Chưa có tài khoản? <span className="text-purple-400 cursor-pointer hover:underline">Đăng ký ngay</span>
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {selectedAnime && (
        <div className="fixed inset-0 bg-black/95 z-50 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-6xl">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold flex items-center space-x-2">
                  <span>{selectedAnime.title}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isLoggedIn) {
                        toggleFavorite(selectedAnime.id);
                      } else {
                        setShowLoginModal(true);
                      }
                    }}
                    className={`p-2 rounded-full transition ${
                      favorites.includes(selectedAnime.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-800 text-white hover:bg-red-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${favorites.includes(selectedAnime.id) ? 'fill-current' : ''}`} />
                  </button>
                </h2>
                <button 
                  onClick={closePlayer}
                  className="text-white hover:text-purple-400 transition"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>
              
              <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4">
                <iframe
                  src={selectedAnime.videoUrl}
                  className="w-full h-full"
                  allowFullScreen
                  title={selectedAnime.title}
                ></iframe>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-purple-600 px-3 py-1 rounded-full text-sm">{selectedAnime.category}</span>
                  <span className="flex items-center space-x-1 text-sm">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span>{selectedAnime.rating}</span>
                  </span>
                  <span className="text-sm text-gray-400">{selectedAnime.year}</span>
                  <span className="text-sm text-gray-400">{selectedAnime.status}</span>
                </div>
                <p className="text-gray-300 mb-6">{selectedAnime.description}</p>
                
                <div className="mb-4">
                  <h3 className="font-semibold mb-3 flex items-center space-x-2">
                    <span>Tập hiện tại: {currentEpisode}</span>
                  </h3>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Danh sách tập phim</h3>
                  <div className="grid grid-cols-6 md:grid-cols-10 gap-2 max-h-60 overflow-y-auto">
                    {[...Array(selectedAnime.episodes)].map((_, i) => (
                      <button 
                        key={i}
                        onClick={() => setCurrentEpisode(i + 1)}
                        className={`py-2 rounded transition text-sm ${
                          currentEpisode === i + 1
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-700 hover:bg-purple-600 text-gray-300'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-black/50 mt-16 py-8 border-t border-purple-500/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Film className="w-6 h-6 text-purple-500" />
                <h3 className="text-xl font-bold">HHTQ</h3>
              </div>
              <p className="text-gray-400 text-sm">
                Tinh hoa hoạt hình Trung Quốc, trải nghiệm đỉnh cao cùng HHTQ. 
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Thể loại</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-purple-400">Hành động</a></li>
                <li><a href="#" className="hover:text-purple-400">Tu tiên</a></li>
                <li><a href="#" className="hover:text-purple-400">Huyền huyễn</a></li>
                <li><a href="#" className="hover:text-purple-400">Võ thuật</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Hỗ trợ</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-purple-400">Trung tâm trợ giúp</a></li>
                <li><a href="#" className="hover:text-purple-400">Liên hệ</a></li>
                <li><a href="#" className="hover:text-purple-400">Điều khoản sử dụng</a></li>
                <li><a href="#" className="hover:text-purple-400">Chính sách bảo mật</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Theo dõi chúng tôi</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-purple-400">Facebook: https://www.facebook.com/mtienn.202 </a></li>
                <li><a href="#" className="hover:text-purple-400">YouTube: HHTQ</a></li>
                <li><a href="#" className="hover:text-purple-400">Contact for work : mtiendz202@gmail.com</a></li>
              </ul>
            </div>
          </div>
          
          <div className="text-center text-gray-400 pt-8 border-t border-gray-800">
            <p className="mb-2">© 2025 HHTQ - Nền tảng xem hoạt hình Trung Quốc hàng đầu</p>
            
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;