/**
 * Image Processing Utilities
 * Canvas-based image manipulation for visualization
 */

export function drawCircleOnImage(
  imageDataUrl: string,
  x: number,
  y: number,
  radius: number,
  color: string = "red"
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Failed to get canvas context"));
        return;
      }

      // Draw original image
      ctx.drawImage(img, 0, 0);

      // Draw circle
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.stroke();

      resolve(canvas.toDataURL());
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = imageDataUrl;
  });
}

export function createHeatmapOverlay(
  imageDataUrl: string,
  heatmapDataUrl: string,
  opacity: number = 0.5
): Promise<string> {
  return new Promise((resolve, reject) => {
    const baseImg = new Image();
    const heatmapImg = new Image();
    let loadedCount = 0;

    const onLoad = () => {
      loadedCount++;
      if (loadedCount === 2) {
        const canvas = document.createElement("canvas");
        canvas.width = baseImg.width;
        canvas.height = baseImg.height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Failed to get canvas context"));
          return;
        }

        // Draw base image
        ctx.drawImage(baseImg, 0, 0);

        // Draw heatmap with opacity
        ctx.globalAlpha = opacity;
        ctx.drawImage(heatmapImg, 0, 0);

        resolve(canvas.toDataURL());
      }
    };

    baseImg.onload = onLoad;
    heatmapImg.onload = onLoad;
    baseImg.onerror = () => reject(new Error("Failed to load base image"));
    heatmapImg.onerror = () => reject(new Error("Failed to load heatmap"));

    baseImg.src = imageDataUrl;
    heatmapImg.src = heatmapDataUrl;
  });
}

export function resizeImage(
  imageDataUrl: string,
  width: number,
  height: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Failed to get canvas context"));
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL());
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = imageDataUrl;
  });
}

export function getImageDimensions(imageDataUrl: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = imageDataUrl;
  });
}
