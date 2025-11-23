import { Headset } from "lucide-react";
import { useNavigate } from "react-router-dom";
const Header = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full h-40 bg-[#F2EDE7] flex-column gap-y-4 items-end">
        <div className="flex justify-between px-16 py-5">
          <div>print("positivity")</div>
          <div className="flex flex-row"><div>helpline</div> <Headset /></div>
        </div>
        <div className="flex gap-5 border-y-2">
          <div className="border-x-2 m-4 cursor-pointer" onClick={() => navigate('/login')}>Login</div>
          <div className="border-x-2 m-4 cursor-pointer" onClick={() => navigate('/')}>Register</div>
          <div className="border-x-2 m-4 cursor-pointer" onClick={() => navigate('/faqs')}>FAQs</div>
        </div>
    </div>
  )
}

export default Header