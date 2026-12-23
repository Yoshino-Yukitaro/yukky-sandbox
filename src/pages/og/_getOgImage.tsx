import satori from "satori";
import { OgImage } from "./_OgImage";
import sharp from "sharp";

// Layout.astroのog:image:width / og:image:heightと揃えること
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;
// OgImageのレイアウトは横幅800px基準なので、出力時に拡大する
const SCALE = 1.5;
// sharpがSVGを等倍で描画するときのdensity
const SVG_BASE_DENSITY = 72;

export async function getOgImage(text: string): Promise<Buffer> {
  const notoSansJpUrl = `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@600`;
  const reggeaeOneUlr =
    "https://fonts.googleapis.com/css2?family=Reggae+One&display=swap&text=ゆっきーの砂場";
  const notoSansJpFontData = await getFontData(notoSansJpUrl);
  const reggeaeOneFontData = await getFontData(reggeaeOneUlr);
  const svg = await satori(<OgImage text={text} />, {
    width: OG_IMAGE_WIDTH / SCALE,
    height: OG_IMAGE_HEIGHT / SCALE,
    fonts: [
      {
        name: "Noto Sans JP",
        data: notoSansJpFontData,
        style: "normal",
      },
      {
        name: "Reggae One",
        data: reggeaeOneFontData,
        style: "normal",
      },
    ],
  });

  return await sharp(Buffer.from(svg), { density: SVG_BASE_DENSITY * SCALE })
    .resize(OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT)
    .png()
    .toBuffer();
}

const getFontData = async (url: string): Promise<ArrayBuffer> => {
  const css = await (
    await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
    })
  ).text();

  const resource = css.match(
    /src: url\((.+)\) format\('(opentype|truetype)'\)/
  );

  if (resource === null) {
    throw new Error("Font resource not found");
  }

  return await fetch(resource[1]).then(async (res) => await res.arrayBuffer());
};
