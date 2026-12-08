import { useEffect, useRef } from "react";

// -1 unknown = light blue-grey, 0 free = white, 100 occupied = black, values in between = grey
function cellColor(value) {
  if (value < 0) {
    return [207, 216, 220];
  }
  const shade = 255 - Math.round(value * 2.55);
  return [shade, shade, shade];
}

export default function MapCanvas({ map }) {
  const canvasRef = useRef(null);

  // runs every time another map is selected
  useEffect(() => {
    const canvas = canvasRef.current;
    canvas.width = map.width; // one canvas pixel per cell, CSS makes it bigger
    canvas.height = map.height;
    const context = canvas.getContext("2d");
    const image = context.createImageData(map.width, map.height);

    for (let i = 0; i < map.data.length; i++) {
      const x = i % map.width;
      const y = map.height - 1 - Math.floor(i / map.width); // row 0 is the BOTTOM row in ROS, so flip it
      const [r, g, b] = cellColor(map.data[i]);
      const p = (y * map.width + x) * 4; // 4 values per pixel: red, green, blue, alpha
      image.data[p] = r;
      image.data[p + 1] = g;
      image.data[p + 2] = b;
      image.data[p + 3] = 255;
    }
    context.putImageData(image, 0, 0);
  }, [map]);

  return <canvas ref={canvasRef} className="map-canvas" />;
}
