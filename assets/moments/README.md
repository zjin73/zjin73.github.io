# Moments 图片维护

- **时间线动态维护（推荐）**：在 `_data/moments.yml` 顶部新增条目（写明 `date`、`display_date`、`title`、`summary` 与 `photos`），系统按时间倒序自动生成时间线与配图画廊。
- **直接传图模式**：也可把优化压缩后的 `.webp`（或 `.jpg` / `.png`）直接放入本目录（建议 `YYYY-MM-DD_Event_name.webp`，宽度控制在 `1200px` 以内以保持秒开加载）；未被 `_data/moments.yml` 引用的新图会自动按文件名倒序补入时间线。
- 研究仿真动图建议统一转换为轻量动态 `.webp` 后在 `pages/moments.html` 维护。
