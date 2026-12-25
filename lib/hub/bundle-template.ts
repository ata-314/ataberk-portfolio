// Large media stay separate for streaming in the gallery. Only bundle them
// when the visitor explicitly requests the portable HTML download.
export async function bundleTemplate(file: string, live: string): Promise<Blob> {
  const marker = /<script id="portable-assets" type="application\/json">(\[[^<]*\])<\/script>/.exec(file);
  const type = "text/html;charset=utf-8";
  if (!marker) return new Blob([file], { type });
  const paths: string[] = JSON.parse(marker[1]);
  const base = new URL(".", new URL(live, window.location.href));
  const media: Blob[] = [];
  let next = 0;
  const worker = async () => {
    while (next < paths.length) {
      const i = next++;
      const path = paths[i];
      if (!/^[\w/-]+\.(webp|jpg|mp4|ttf|txt|glb)$/.test(path)) throw new Error("Invalid asset path");
      const res = await fetch(new URL(path, base));
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.blob();
      const url = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(reader.error);
        reader.onload = () => resolve(String(reader.result));
        reader.readAsDataURL(data);
      });
      media[i] = new Blob([i ? "," : "", JSON.stringify(path), ":", JSON.stringify(url)]);
    }
  };
  await Promise.all(Array.from({ length: 5 }, worker));
  const start = marker.index + marker[0].indexOf(marker[1]);
  return new Blob([file.slice(0, start), "{", ...media, "}", file.slice(start + marker[1].length)], { type });
}
