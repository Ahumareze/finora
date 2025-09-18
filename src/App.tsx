import Card3D from "./components/Card3D";
import Header from "./components/Header";
import { FaArrowRightLong } from "react-icons/fa6";

export default function App() {
  return (
    <div className="w-full overflow-x-hidden">
      <div className="h-screen w-full bg-blue-100 bg-cover bg-no-repeat bg-center" style={{backgroundImage: `url(images/backdrop.png)`}}>
        <Header />

        {/* hero */}
        <div>
          <div className="w-full mt-10 text-center px-[20px] md:px-[50px]">
            <h1 className="text-7xl">Every Swipe, <br /> <span>Pure Wellness</span></h1>
            <p className="max-w-[500px] mx-auto text-xl mt-3">Unlock the wellness perks and rewards you've been waiting for with the first-ever Finora Credit Card.</p>
          </div>
          
          <div className="mt-10 w-fit h-[45px] rounded-full text-white cursor-pointer flex items-center gap-2 hover:gap-4 duration-200 ease-out bg-red-500 px-7 mx-auto">
            <p>Unlock Early Access</p>
            <FaArrowRightLong />
          </div>
        </div>
        <div className="relative mt-10">
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Card3D />
          </div>
        </div>
      </div>
      <div className="h-screen w-full bg-red-500">

      </div>
    </div>
  );
}