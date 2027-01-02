import {House} from "lucide-react";
const Header = () => {
    const menu = [{
        id:1, 

    }]
return(<div>
    
      <nav className="flex h-18.75 items-center justify-between bg-[#101d35] px-6 text-white md:px-[8%]">
        <a href="/#">
        <div className="flex items-center gap-3 text-2xl font-bold">
          
          <House size={26} />

          <span>
            Estate<span className="text-emerald-400">IQ</span>
          </span>
          
        </div>
        </a>
         <div><a href="/predict">Prediction</a></div>
         <div><a href="/predictions">PredictionHistory</a></div>
         <div><a href="/login">Login</a></div>
         <div><a href="/register">Register</a></div>
        <div>
            
        </div>


        <span className="hidden text-sm text-slate-300 sm:block">
          AI Powered Valuation
        </span>

      </nav>
</div>)
}

export default Header