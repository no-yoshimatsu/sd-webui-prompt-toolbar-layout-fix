# Prompt Toolbar Layout Fix

**配布版 · Release**　`v0.1.0`

> 表示が不自然なときは、ブラウザーの翻訳メニューで「原文を表示」または元の言語を選んでください。
>
> If the text looks wrong, choose “Show original” or select the original language in your browser’s translation menu.

Stable Diffusion WebUIのプロンプト編集拡張、Prompt All-in-One／Prompt All-in-One Neo向けの無料レイアウト修正パッチです。
ウィンドウを狭めたりExtra Networks Drawerを開いたりしたときに、正・負のプロンプト欄でツールバーやカテゴリ欄が重なる、横にはみ出すといった表示崩れを直します。

A free layout patch for the Prompt All-in-One and Prompt All-in-One Neo editors in Stable Diffusion
WebUI. It fixes overlapping or overflowing toolbars and category controls in the positive and
negative prompt areas when you narrow the window or open Extra Networks Drawer.

************************************************

## 実演動画 · Video demos

狭い画面で、正・負のプロンプト欄を折りたたんだときの下段ボタンと、展開したときに右へ見切れるカテゴリを比較します。Extra Networks Drawerを開いた場面も収録しています。

The demo compares the lower toolbar and clipped category buttons in folded and expanded prompt fields, including with Extra Networks Drawer open.

| 日本語版 | English |
| --- | --- |
| [![日本語のデモ動画](https://i.ytimg.com/vi/_uR4zos01uE/hqdefault.jpg)](https://youtu.be/_uR4zos01uE) | [![English demo video](https://i.ytimg.com/vi/N2sreAaQAus/hqdefault.jpg)](https://youtu.be/N2sreAaQAus) |
| [YouTubeで実演を見る](https://youtu.be/_uR4zos01uE) | [Watch the demo on YouTube](https://youtu.be/N2sreAaQAus) |

************************************************

## 動作確認環境 · Tested environments

配布版 `v0.1.0` に収録した実行ファイルは、Windowsで次の4環境で動作を確認しています。

以下は2026年11月21日のWindows実機試験で使ったWebUIの構成です。
確認した操作と前提条件はツールごとに異なります。

The following WebUI configurations were used in the Windows tests on November 21, 2026.
Tested workflows and requirements vary by tool.

- **AUTOMATIC1111（A1111）**　`v1.10.1` ／ Gradio `3.41.2`  
  Git commit: `82a973c04367123ae98bd9abdf80d9eda9b910e2`
- **Stable Diffusion WebUI Forge**　`f2.0.1v1.10.1-previous-669-gdfdcbab6` ／ Gradio `4.40.0`  
  Git commit: `dfdcbab685e57677014f05a3309b48cc87383167`
- **Forge Neo**　`neo 2.28` ／ Python `3.13.15` ／ Gradio `4.40.0`  
  Git commit: `be88133c7d55234951d06e4636d72efe8d1c25c3`
- **EasyForgeNeo**　`neo 2.28` ／ Python `3.13.12` ／ Gradio `4.40.0`  
  Git commit: `fd64ddb9effa6b88fcb5123bcfba31926c61e3ff`

WebUI本体のコミット番号は、2026年12月10日に、11月21日の実機試験記録と各環境のGit履歴を照合して確認しました。
記載した確認環境以外での動作は保証していません。WebUIや依存拡張を更新した後も同様です。

The WebUI commits used in the November 21 tests were verified on December 10, 2026, against the test record and the local Git histories.
Operation outside the recorded test configurations is not guaranteed, including after WebUI or dependency updates.

パッチ導入前に、環境に合うプロンプト編集拡張を導入してください。

Install the matching prompt editor before applying the patch.

- **A1111 / Stable Diffusion WebUI Forge**  
  [Prompt All-in-One](https://github.com/Physton/sd-webui-prompt-all-in-one)

- **Forge Neo / EasyForgeNeo**  
  [Prompt All-in-One Neo](https://github.com/eduardoabreu81/sd-webui-prompt-all-in-one-neo)

### Forge Neo 2.34での追加確認 · Additional Forge Neo 2.34 testing

Windowsの公式Forge Neo 2.34とEasyForgeNeo（Forge Neo 2.34）で、配布版 `v0.1.0` の動作を確認しました。いずれも Prompt All-in-One Neo（コミット `2412df2960be2ddf01b1e97bceaeafcc9edb56b2`）を併用しています。

The existing `v0.1.0` release was tested on Windows with official Forge Neo 2.34 and EasyForgeNeo running Forge Neo 2.34. Both setups used Prompt All-in-One Neo at commit `2412df2960be2ddf01b1e97bceaeafcc9edb56b2`.

#### Prompt All-in-One Neo `acb891a6` の追加実機確認 · Additional testing with Prompt All-in-One Neo `acb891a6`

WindowsのEasyForgeNeo（Forge Neo 2.34）で、幅700 CSS pxの `img2img` にて、正・負のプロンプト欄を個別に開閉しました。ツールバーは画面内に収まり、カテゴリ欄を開いてもページ全体の横はみ出しはありませんでした。この組み合わせの公式Forge Neo単体や、他の画面幅での結果とは区別しています。

On Windows with EasyForgeNeo running Forge Neo 2.34, the positive and negative prompt panels were expanded and collapsed individually in `img2img` at 700 CSS px. The toolbars stayed within the viewport and the open category controls did not cause page-wide horizontal overflow. This check covers the stated host and viewport width.

### 確認した操作 · Tested workflows

4環境の狭い画面で `img2img` の正・負プロンプトのヘッダーを開閉し、横にはみ出さないことを確認しました。

The positive and negative prompt headers were expanded and collapsed in narrow `img2img` layouts on all four hosts. No horizontal overflow was observed in those checks.

************************************************

## 入手・導入 · Download and install

1. このリポジトリの **Releases** から `sd-webui-prompt-toolbar-layout-fix-v0.1.0.zip` を入手し、展開します。  
   Download `sd-webui-prompt-toolbar-layout-fix-v0.1.0.zip` from this repository’s **Releases** and extract it.
2. WebUIを完全に終了し、旧版の同じパッチを `extensions` の外へ退避します。  
   Fully stop the WebUI and move any older copy of this patch outside `extensions`.
3. 展開した `sd-webui-prompt-toolbar-layout-fix` フォルダーを `extensions` の直下に1つだけ置きます。`javascript` と `style.css` が直接入っているフォルダーを使います。  
   Place one copy of the `sd-webui-prompt-toolbar-layout-fix` folder directly under `extensions`. Use the folder containing `javascript` and `style.css`.
4. WebUIを起動してブラウザーで `Ctrl+F5` を押します。`img2img` の正・負のツールバーを狭い画面で開き、横にはみ出さないことを確認します。  
   Start the WebUI and press `Ctrl+F5` in the browser. In a narrow window, expand the positive and negative prompt toolbars in `img2img` and check for horizontal overflow.

************************************************

## 更新・取り外し · Update and remove

ZIP版の更新も同じ手順で行います。
取り外すときはWebUIを終了し、パッチのフォルダーを `extensions` の外に移します。
前の版に戻す場合は退避したパッチを1つ戻します。
WebUIを再起動してブラウザーを再読み込みします。

For a ZIP update, follow the same steps with the new ZIP. To uninstall, stop the WebUI and move the
patch folder outside `extensions`. To roll back, restore one backed-up copy. Restart and reload the
browser.

************************************************

## ライセンスとクレジット · License and credits

AGPL-3.0-only. Prompt All-in-One原版はPhyston、Neo版はEduardo Abreuと各プロジェクトの貢献者によるものです。  
AGPL-3.0-only. Thanks to Physton for Prompt All-in-One, Eduardo Abreu for Prompt All-in-One Neo,
and their contributors.

[LICENSE](LICENSE) · [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES.md)

************************************************

## サポート案内 · Support

サポートは、このREADMEとリリースノートでの案内です。
動作確認の範囲と導入手順は上の各項目をご覧ください。
導入後に表示が崩れた場合は、「更新・取り外し」の手順で拡張を外すか、退避した前の版に戻してください。

Support is provided through this README and the release notes. See the sections above for tested
configurations and installation steps. If you encounter display issues after installation, follow
“Update and remove” to remove the extension or restore a backed-up version.

************************************************

## 関連作品 · Related projects

**Extra Networks Drawer**は、LoRAやチェックポイントの一覧を画面右側の開閉式パネルに配置するWebUI拡張です。
[Drawer本体をBOOTHで見る（480円）](https://forge-app.booth.pm/items/9343795?utm_source=github&utm_medium=referral&utm_campaign=extra_networks_drawer)

**Extra Networks Drawer** puts the LoRA and checkpoint browser in a collapsible right-hand panel.
[See Extra Networks Drawer on BOOTH (¥480)](https://booth.pm/en/items/9343795?utm_source=github&utm_medium=referral&utm_campaign=extra_networks_drawer)

************************************************

## 開発を支援する · Support development

**Prompt Toolbar Layout Fix** は単体で無料配布しています。
役に立ったら、[Ko-fi](https://ko-fi.com/noyoshimatsu)でこのツールの開発を応援していただけるとうれしいです。
支援は任意です。

**Prompt Toolbar Layout Fix** is available as a free standalone download. If you find it useful,
you’re welcome to support its development on [Ko-fi](https://ko-fi.com/noyoshimatsu). Contributions are optional.
