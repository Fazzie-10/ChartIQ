export async function resizeImageToMaxEdge(file: File, maxEdge: number = 2048, quality: number = 0.95): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxEdge || height > maxEdge) {
          if (width > height) {
            height = Math.round((height * maxEdge) / width);
            width = maxEdge;
          } else {
            width = Math.round((width * maxEdge) / height);
            height = maxEdge;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }

        // Draw image with smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Export to Base64
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        
        // Return only the base64 part, stripping the data:image/jpeg;base64, prefix
        const base64Data = dataUrl.split(',')[1];
        resolve(base64Data);
      };
      
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}
