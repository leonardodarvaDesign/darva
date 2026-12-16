// Prepara os SVGs da seção White Label para o site.
//
// Uso (sempre que trocar Login.svg ou App.svg em public/white-label/):
//   npm run white-label
//
// O que ele faz:
// 1. Troca as cores da marca (ex.: #59C6D3) por variáveis CSS, para o site
//    poder pintar as telas com a cor escolhida pelo visitante.
// 2. Tira as fotos que o Figma embute dentro do App.svg (deixavam o arquivo
//    com ~10 MB), reduz e salva como .webp separados.
// 3. Marca o logo da DARVA na tela de login, para ser trocado pelo logo enviado.
//
// Resultado em public/white-label/themed/ (é isso que o site usa).

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "public/white-label";
const OUT = "public/white-label/themed";

// Cor do Figma → variável usada no site (calculada em WhiteLabel.tsx)
const LOGIN_COLORS = {
  "59C6D3": "--wl-primary",
  D2FBF8: "--wl-login-bg",
};

const APP_COLORS = {
  "59C6D3": "--wl-primary",
  DFF9FD: "--wl-light",
  BBF4FB: "--wl-tint",
  EFFEFB: "--wl-text-tint",
  "0D3D43": "--wl-dark",
  "0D3E43": "--wl-dark",
  "15717D": "--wl-mid",
  "003333": "--wl-darkest",
};

// Grupo do logo DARVA dentro de Login.svg (exportado pelo Figma).
const LOGIN_LOGO_GROUP = '<g clip-path="url(#clip0_166_17873)">';

// Tamanho máximo (lado maior, em px) das fotos tiradas do App.svg.
const MAX_IMAGE_SIZE = 256;

function themeColors(svg, map) {
  const keys = Object.keys(map).join("|");
  const attrRe = new RegExp(`\\s(fill|stroke|stop-color)="#(${keys})"`, "gi");
  let count = 0;
  const result = svg.replace(/<[a-zA-Z][^<>]*>/g, (tag) => {
    const styles = [];
    const cleaned = tag.replace(attrRe, (_, attr, hex) => {
      styles.push(`${attr}:var(${map[hex.toUpperCase()]})`);
      count++;
      return "";
    });
    if (!styles.length) return tag;
    const end = cleaned.endsWith("/>") ? "/>" : ">";
    return `${cleaned.slice(0, -end.length)} style="${styles.join(";")}"${end}`;
  });
  return { svg: result, count };
}

async function extractImages(svg) {
  fs.mkdirSync(OUT, { recursive: true });
  let index = 0;
  const jobs = [];
  const result = svg.replace(
    /(xlink:)?href="data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)"/g,
    (_, xlink, _type, data) => {
      const name = `app-img-${index++}.webp`;
      jobs.push(
        sharp(Buffer.from(data, "base64"))
          .resize({
            width: MAX_IMAGE_SIZE,
            height: MAX_IMAGE_SIZE,
            fit: "inside",
            withoutEnlargement: true,
          })
          .webp({ quality: 82 })
          .toFile(path.join(OUT, name)),
      );
      return `${xlink ?? ""}href="/white-label/themed/${name}"`;
    },
  );
  await Promise.all(jobs);
  return { svg: result, count: index };
}

const kb = (s) => `${Math.round(Buffer.byteLength(s) / 1024)} KB`;

fs.mkdirSync(OUT, { recursive: true });

// --- Login ---
{
  const source = fs.readFileSync(path.join(SRC, "Login.svg"), "utf8");
  let { svg, count } = themeColors(source, LOGIN_COLORS);
  if (svg.includes(LOGIN_LOGO_GROUP)) {
    svg = svg.replace(
      LOGIN_LOGO_GROUP,
      LOGIN_LOGO_GROUP.replace("<g ", '<g class="wl-default-logo" '),
    );
  } else {
    console.warn("⚠ Logo da DARVA não encontrado em Login.svg (LOGIN_LOGO_GROUP).");
  }
  fs.writeFileSync(path.join(OUT, "login.svg"), svg);
  console.log(`Login.svg → themed/login.svg (${count} cores, ${kb(svg)})`);
}

// --- App ---
{
  const source = fs.readFileSync(path.join(SRC, "App.svg"), "utf8");
  const themed = themeColors(source, APP_COLORS);
  const { svg, count } = await extractImages(themed.svg);
  fs.writeFileSync(path.join(OUT, "app.svg"), svg);
  console.log(
    `App.svg → themed/app.svg (${themed.count} cores, ${count} fotos, ${kb(source)} → ${kb(svg)})`,
  );
}
