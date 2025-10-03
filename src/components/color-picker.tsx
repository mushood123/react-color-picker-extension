import { useState } from "react";

const ColorPicker = () => {
  const [hex, setHex] = useState("#FFFFFF");

  const pick = async () => {
    // @ts-ignore – EyeDropper is Chromium-only
    const eyeDropper = new window.EyeDropper();
    try {
      const { sRGBHex } = await eyeDropper.open();
      setHex(sRGBHex);
    } catch (_) {
      /* user cancelled */
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(hex);
    // optional: show toast, etc.
  };

  return (
    <div className="w-72 p-4 bg-white rounded shadow-lg space-y-4">
      <button
        onClick={pick}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Pick color from page
      </button>

      <div className="flex items-center justify-between">
        <div
          className="w-16 h-16 rounded border border-gray-300"
          style={{ backgroundColor: hex }}
        />
        <span className="font-mono text-gray-800">{hex}</span>
      </div>

      <button
        onClick={copy}
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
      >
        Copy HEX
      </button>
    </div>
  );
};

export default ColorPicker;
