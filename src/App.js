import logo from './logo.svg';
import './App.css';
import { useNavigate } from 'react-router-dom';
function App() {
  const navigate = useNavigate()
  return (
    <div>
      <p>
        Hii, click below to go to "next page"
      </p>
      <div>
        <button onClick={()=> navigate('/next')} className='border border-black rounded-2xl bg-[#FF0000] text-white py-4 px-4'>
          Click here now
        </button>
      </div>
    </div>
  );
}
function app(){
  
}

export default App;
