"use client";

import { useEffect, useState } from "react";
import { Button } from "@heroui/button";
import { motion, AnimatePresence } from "framer-motion";

export const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");

    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-default-100 border-t border-default-200 shadow-lg"
          exit={{ opacity: 0, y: 20 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-default-500 text-sm text-center sm:text-left">
              Biz cookie fayllaridan foydalanamiz. Saytimizdan foydalanishda
              davom etish orqali siz cookie fayllaridan foydalanishga
              rozilik bildirasiz.
            </p>
            <div className="flex gap-2 shrink-0">
              <Button
                size="sm"
                variant="flat"
                onPress={handleDecline}
              >
                Rad etish
              </Button>
              <Button
                color="primary"
                size="sm"
                onPress={handleAccept}
              >
                Qabul qilish
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
