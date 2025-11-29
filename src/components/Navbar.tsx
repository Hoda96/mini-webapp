import { usePins } from "@/store/usePinStore";
import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { EyeOffIcon } from "lucide-react";
import { EyeIcon } from "lucide-react";

export const Navbar: React.FC = () => {
  const { pinsVisible, togglePinsVisibility } = usePins();
  const { pathname } = useLocation();
  return (
    <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center border-b border-border pb-4">
      <h1 className="text-3xl font-bold drop-shadow-2xl">نقشه تهران</h1>
      <div className="flex gap-3">
        <Button asChild variant="secondary">
          <Link to="/details">جزئیات مکان‌ها</Link>
        </Button>
        {pathname !== "/details" && (
          <Button onClick={togglePinsVisibility} variant="secondary">
            {pinsVisible ? <EyeOffIcon className="ml-2" /> : <EyeIcon className="ml-2" size={16} />}
            {pinsVisible ? "مخفی کردن پین‌ها" : "نمایش پین‌ها"}
          </Button>
        )}
        {pathname !== "/" && (
          <Button asChild variant="outline">
            <Link to="/">برگشت به نقشه</Link>
          </Button>
        )}
      </div>
    </div>
  );
};
