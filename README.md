# 《爱的新生之日》全套 Aurora 原画资源包（284 张全部就绪）

## 目录结构（直接将本文件夹内的 5 个子目录推送到你的 GitHub 仓库 https://github.com/yatexy 下的公开仓库即可）

- `heroes/`（6 张）：女主绯涅立绘、双冠/古夫英雄牌立绘、寻常/精锐/首领敌方英雄立绘（男主/玩家头像由前端自动直连酒馆当前 `{{user}}` 头像）。
- `cardbacks/`（8 张）：第 1 篇至第 8 篇专属地域卡背（`ch1.png` ~ `ch8.png`）。
- `skills/`（10 张）：1~5 阶同命誓火技能图、古夫/红莲女王英雄牌技能图、寻常/精锐/首领敌方技能图。
- `archetypes/`（128 张）：8 大篇章 × 16 大种族/职业/法术/遗器通用卡面（供普通卡以及 AI 现场生成的所有 `special_cards` 自动匹配，零裂图、绝不单调）。
- `cards/`（132 张）：全部传说卡、12 张英雄牌、全部武器牌、10 张专属衍生牌（雏龙/爆炎机器人/火球/地狱火/血怒巨爪/水元素/4张梦境牌）以及所有有名有姓角色多阶段立绘。

## 2 步接入 GitHub 图床

1. 将上述 `heroes/`、`cardbacks/`、`skills/`、`archetypes/`、`cards/` 推送到你的公开 GitHub 仓库（例如 `https://github.com/yatexy/<仓库名>` 的 `main` 分支根目录）。
2. 在 SillyTavern 中导入最新版角色卡，打开状态栏【誓约牌库】顶部输入框填入 jsDelivr 加速前缀并点击【保存图床】：
   `https://testingcf.jsdelivr.net/gh/yatexy/<仓库名>@main/`
