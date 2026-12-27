// Отдельный поток: раскодировать раскладку и отдать кадры по одному, чтобы страница не замирала
importScripts('flow.js');
onmessage = async ({data: {id, blob, n, c, w, h, flow}}) => {
  try {
    if (flow) {
      const b = await createImageBitmap(blob, {colorSpaceConversion: 'none', premultiplyAlpha: 'none'}), v = new OffscreenCanvas(b.width, b.height), x = v.getContext('2d', {willReadFrequently: true});
      x.drawImage(b, 0, 0); b.close();
      const d = readFlow(x.getImageData(0, 0, v.width, v.height).data);
      return postMessage({id, out: {d, w: v.width, h: v.height}}, [d.buffer]);
    }
    const all = await createImageBitmap(blob), out = [];
    for (let k = 0; k < n; k++) out.push(await createImageBitmap(all, k % c * w, (k / c | 0) * h, w, h));
    all.close();
    postMessage({id, out}, out);
  } catch (e) { postMessage({id, bad: String(e)}); }
};
