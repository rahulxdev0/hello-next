"use client";
import { useState } from "react";

const Location = () => {
  const [address, setAddress] = useState<string | null>(null);
  const [isDetecting, setIsDetecting] = useState<boolean>(false);

  function getCurrentLocation() {
    if (navigator.geolocation) {
      setIsDetecting(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();
            setAddress(data?.display_name);
            setIsDetecting(false);
          } catch (error) {}
        },
        (error) => {
          console.error("Error getting location:", error);
          setIsDetecting(false);
        }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
    }
  }

  return (
    <>
      <div className="w-full flex flex-1 items-center justify-center h-full min-h-[100vh] flex-col">
        <h1 className="text-3xl font-bold underline">Geolocation Example</h1>
        <button
          onClick={getCurrentLocation}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
        >
          {isDetecting ? "Detecting..." : "Get Current Location"}
        </button>
        {address && <p className="mt-4">Address: {address}</p>}
      </div>
    </>
  );
};

export default Location;
