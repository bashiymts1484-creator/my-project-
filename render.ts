import path from "path";
import fs from "fs";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

// deals.jsonからデータを読み込む
const DEALS_PATH = path.join(__dirname, "data", "deals.json");
const OUTPUT_DIR = path.join(__dirname, "output");

type DealData = {
  id: string;
  brandName: string;
  productImageUrl: string;
  discountPercent: number;
  originalPrice: number;
  salePrice: number;
  dealTitle: string;
  ctaText: string;
  backgroundColor: string;
  accentColor: string;
  currency: string;
};

async function renderDeal(
  bundleLocation: string,
  deal: DealData,
  index: number,
  total: number
): Promise<void> {
  const outputPath = path.join(OUTPUT_DIR, `${deal.id}.mp4`);
  console.log(`\n[${index + 1}/${total}] レンダリング中: ${deal.id}`);
  console.log(`  → ${deal.brandName} | ${deal.discountPercent}% OFF`);

  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: "DealVideo",
    inputProps: deal,
  });

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: "h264",
    outputLocation: outputPath,
    inputProps: deal,
    onProgress: ({ progress }) => {
      process.stdout.write(`\r  進行: ${Math.round(progress * 100)}%`);
    },
  });

  console.log(`\n  完了: ${outputPath}`);
}

async function main() {
  // 出力ディレクトリを作成
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // deals.jsonを読み込む
  const deals: DealData[] = JSON.parse(fs.readFileSync(DEALS_PATH, "utf-8"));
  console.log(`\n=== Instagram ディール動画 量産ツール ===`);
  console.log(`${deals.length}件の動画をレンダリングします\n`);

  // Remotionのバンドルを作成（一度だけ）
  console.log("バンドルを作成中...");
  const bundleLocation = await bundle({
    entryPoint: path.join(__dirname, "src", "Root.tsx"),
    onProgress: (progress) => {
      process.stdout.write(`\rバンドル進行: ${progress}%`);
    },
  });
  console.log("\nバンドル完了\n");

  // 全ディールを順番にレンダリング
  const startTime = Date.now();

  for (let i = 0; i < deals.length; i++) {
    await renderDeal(bundleLocation, deals[i], i, deals.length);
  }

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`\n=== 全${deals.length}件のレンダリング完了 (${elapsed}秒) ===`);
  console.log(`出力先: ${OUTPUT_DIR}\n`);
}

// コマンドライン引数で単一ディールのレンダリングも可能
// 例: ts-node render.ts --id deal_001
const args = process.argv.slice(2);
const idFlag = args.indexOf("--id");
if (idFlag !== -1 && args[idFlag + 1]) {
  const targetId = args[idFlag + 1];
  const deals: DealData[] = JSON.parse(fs.readFileSync(DEALS_PATH, "utf-8"));
  const deal = deals.find((d) => d.id === targetId);
  if (!deal) {
    console.error(`エラー: ID "${targetId}" が見つかりません`);
    process.exit(1);
  }

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  console.log(`単一レンダリング: ${targetId}`);
  bundle({
    entryPoint: path.join(__dirname, "src", "Root.tsx"),
  }).then((bundleLocation) =>
    renderDeal(bundleLocation, deal, 0, 1)
  );
} else {
  main().catch(console.error);
}
