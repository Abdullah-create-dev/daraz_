import logo from '../assets/logo.jfif';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

const Navbar = () => {
  return (
    <>
    <nav className="bg-red-600 p-4 text-white flex h-30 relative">
        <ul className='flex absolute gap-8 top-0.5 right-40 text-[14px]'>
            <li>Save More on App</li>
            <li>Sell On Daraz</li>
            <li>Help & Support</li>
            <button>Login</button>
            <button>SIGN UP</button>
            <li>زبان تبدیل کریں</li>
        </ul>
        <div className='flex'>
        <div className='flex top-8 left-44 absolute gap-20'>
        <img src={logo} alt="Logo" className='h-15 w-30'/>
        <input type="text" className="ml-4 p-5 h-11 w-160 text-black border border-white bg-white mt-3" placeholder='Search in Daraz' />
        </div>
                  <button className="bg-gray-200 px-5 py-3 ml-00 mt-3 h-11 absolute left-255 top-8">
            <SearchIcon sx={{ color: '#dc2626', fontSize: 18 }} />
          </button>
          <button>
            <ShoppingCartOutlinedIcon sx={{ color: 'white', fontSize: 30 }} className='absolute right-110 top-13'/>
          </button>
       </div>
    </nav>
    </>
  );
}
export default Navbar; 