import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Check, MapPin, Clock, QrCode, Car, ArrowRight, Navigation, Sparkles } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { cn } from "@/lib/utils";

interface BookingConfirmationProps {
  slotId: string;
  location: string;
  onReset: () => void;
}

export const BookingConfirmation = ({ slotId, location, onReset }: BookingConfirmationProps) => {
  const bookingTime = new Date().toLocaleTimeString();
  const locationName = location.charAt(0).toUpperCase() + location.slice(1);
  
  // Parse slot details for visual map
  const slotParts = slotId.split("-");
  const level = slotParts[1]?.replace("L", "") || "1";
  const section = slotParts[2]?.charAt(0) || "A";
  const slotNum = slotParts[2]?.substring(1) || "01";
  
  // Generate visual parking layout
  const sections = ["A", "B", "C"];
  const slotsPerSection = 12;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-8"
    >
      {/* Booking Details Card */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <Card className="glassmorphism border border-white/20 shadow-premium h-full">
          <CardHeader className="text-center pb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5, type: "spring", stiffness: 200 }}
              className="mx-auto mb-6 h-20 w-20 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg"
            >
              <Check className="h-10 w-10 text-white" />
            </motion.div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
              Booking Confirmed!
            </CardTitle>
            <CardDescription className="text-lg">Your parking spot has been reserved</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="glassmorphism rounded-2xl p-6 space-y-6 border border-indigo-200/30"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 shadow-lg">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-foreground">Location</span>
                </div>
                <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-bold text-sm shadow-lg">
                  {locationName}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg">
                    <QrCode className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-foreground">Slot ID</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {slotId}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-foreground">Booked At</span>
                </div>
                <span className="text-sm font-medium text-muted-foreground">{bookingTime}</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="glassmorphism border-2 border-indigo-200/50 rounded-2xl p-8 text-center"
            >
              <p className="text-sm text-muted-foreground mb-6 font-medium">
                Show this QR code at the entrance
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex justify-center p-4 bg-white rounded-xl shadow-lg"
              >
                <QRCodeSVG value={`${slotId}-${Date.now().toString(36)}`} size={180} />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="glassmorphism rounded-2xl p-6 border border-amber-200/50"
            >
              <p className="font-bold mb-4 text-foreground flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-500" />
                Important Instructions:
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-white">1</span>
                  </div>
                  Show this QR code at the parking entrance
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-white">2</span>
                  </div>
                  Your slot is reserved for 15 minutes
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-white">3</span>
                  </div>
                  Scan QR code again at exit for payment
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-white">4</span>
                  </div>
                  Parking rate: ₹20/hour
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                onClick={onReset}
                className="w-full h-14 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Book Another Spot
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Visual Navigation Map Card */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <Card className="glassmorphism border border-white/20 shadow-premium h-full">
          <CardHeader className="pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 shadow-lg">
                <Navigation className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-foreground">Navigate to Your Spot</CardTitle>
                <CardDescription className="text-base">Follow the path to reach your parking spot</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="glassmorphism rounded-2xl p-8 border border-indigo-200/30"
            >
              <div className="text-center mb-6">
                <p className="text-lg font-bold text-foreground">Level {level} - Section {section}</p>
                <p className="text-sm text-muted-foreground mt-2">Slot {slotNum}</p>
              </div>

              {/* Parking Layout Visualization */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="relative glassmorphism rounded-2xl p-6 border-2 border-indigo-200/50 shadow-inner"
              >
                {/* Entrance Marker */}
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                  className="absolute left-1/2 -translate-x-1/2 -top-3 z-10"
                >
                  <div className="bg-gradient-to-r from-emerald-400 to-teal-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg">
                    <ArrowRight className="h-4 w-4 rotate-90" />
                    ENTRANCE
                  </div>
                </motion.div>

                {/* Path Arrow */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 1.1, duration: 0.6 }}
                  className="absolute left-1/2 top-12 -translate-x-1/2 z-0 origin-top"
                >
                  <div className="h-24 w-1 bg-gradient-to-b from-emerald-400 to-indigo-500 rounded-full shadow-lg" />
                </motion.div>

                {/* Parking Sections */}
                <div className="grid grid-cols-3 gap-6 mt-16">
                  {sections.map((sec, secIndex) => (
                    <motion.div
                      key={sec}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.3 + secIndex * 0.1, duration: 0.5 }}
                      className="space-y-3"
                    >
                      <div className="text-center">
                        <span className="text-sm font-bold glassmorphism px-3 py-2 rounded-xl text-foreground shadow-sm">
                          Section {sec}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {Array.from({ length: slotsPerSection }).map((_, idx) => {
                          const slotNumber = (idx + 1).toString().padStart(2, "0");
                          const isYourSpot = sec === section && slotNumber === slotNum;

                          return (
                            <motion.div
                              key={idx}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 1.5 + secIndex * 0.1 + idx * 0.02, duration: 0.3 }}
                              className={cn(
                                "aspect-square rounded-xl flex items-center justify-center text-[10px] font-bold transition-all duration-300 shadow-sm",
                                isYourSpot
                                  ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-premium border-2 border-indigo-300 relative animate-pulse"
                                  : "glassmorphism border border-gray-200/50 text-muted-foreground hover:border-gray-300"
                              )}
                            >
                              {isYourSpot && (
                                <>
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 2, duration: 0.4, type: "spring" }}
                                    className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl animate-ping opacity-30"
                                  />
                                  <Car className="h-4 w-4 relative z-10" />
                                </>
                              )}
                              {!isYourSpot && slotNumber}
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Legend */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.2, duration: 0.6 }}
                  className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-indigo-200/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-4 w-4 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-lg animate-pulse shadow-lg" />
                    <span className="text-sm font-semibold text-foreground">Your Spot</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-4 w-4 glassmorphism border border-gray-200/50 rounded-lg shadow-sm" />
                    <span className="text-sm font-semibold text-muted-foreground">Other Slots</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Direction Instructions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.4, duration: 0.6 }}
                className="mt-8 space-y-4"
              >
                <div className="flex items-start gap-4 text-sm">
                  <div className="h-8 w-8 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-sm font-bold text-white">1</span>
                  </div>
                  <p className="text-muted-foreground font-medium leading-relaxed">Enter from main entrance</p>
                </div>
                <div className="flex items-start gap-4 text-sm">
                  <div className="h-8 w-8 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-sm font-bold text-white">2</span>
                  </div>
                  <p className="text-muted-foreground font-medium leading-relaxed">Go to Level {level}</p>
                </div>
                <div className="flex items-start gap-4 text-sm">
                  <div className="h-8 w-8 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-sm font-bold text-white">3</span>
                  </div>
                  <p className="text-muted-foreground font-medium leading-relaxed">Navigate to Section {section}</p>
                </div>
                <div className="flex items-start gap-4 text-sm">
                  <div className="h-8 w-8 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Car className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-foreground font-bold leading-relaxed">Park at Slot {slotNum}</p>
                </div>
              </motion.div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};
