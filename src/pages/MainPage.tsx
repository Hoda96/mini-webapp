import { Navbar } from "@/components/Navbar";
import { pins } from "@/data/Pins";
import { usePins } from "@/store/usePinStore";
import { Modal } from "@/components/Modal";
import { AnimatePresence, motion } from "framer-motion";
import { PinIcon } from "lucide-react";
import { Footer } from "@/components/Footer";



export const MainPage: React.FC = () => {
  const { pinsVisible, setSelectedPin } = usePins();
  return (
    <>
      <div className="relative min-h-screen flex flex-col justify-between">
        <Navbar />
        <div className="relative w-full pt-20 grow">
          <img
            src={"/public/map.jpg"}
            alt="نقشه تهران"
            className="w-full h-full object-cover"
          />

          <AnimatePresence>
            {pinsVisible &&
              pins.map((pin) => (
                <motion.button
                  key={pin.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 hover:cursor-pointer"
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedPin(pin)}
                >
                  <PinIcon className="w-8 h-8 text-red-500 drop-shadow-2xl" fill="#f2f2f2" />
                </motion.button>
              ))}
          </AnimatePresence>
          <Modal />
        </div>
        <Footer />
      </div>
    </>

  );
};
