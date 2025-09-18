import { FaArrowRightLong } from "react-icons/fa6";

export default function Header(){
    return(
        <div className="w-full px-[20px] md:px-[50px] py-5 flex items-center justify-between">
            <a href="/">
                <h3 className="text-xl font-bold">Finora</h3>
            </a>
            <div className="flex items-center gap-10 text-sm text-red-500">
                <a href="#">Why Us</a>
                <a href="#">Cards</a>
                <a href="#">solutions</a>
            </div>
            <div className="h-[45px] w-fit flex items-center gap-2 hover:gap-4 duration-200 ease-out rounded-full bg-transparent border border-red-500 text-red-500 cursor-pointer px-5">
                <p>Try it Free</p>
                <FaArrowRightLong />
            </div>
        </div>
    )
}