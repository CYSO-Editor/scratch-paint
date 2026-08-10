# CYSO Editor Paint

CYSO Editor 的造型编辑器（Paint Editor），基于 [TurboWarp/scratch-paint](https://github.com/TurboWarp/scratch-paint)（Scratch 3.0 官方造型编辑器）定制。

## 主要改动

- **圆角矩形工具**：新增矢量/位图圆角矩形绘制（`rect-tool` / `bit-rect-mode` / `rect-mode`），并新增 `rect-radius` reducer 管理圆角状态。
- **位图工具链调整**：适配位图模式下的矩形绘制逻辑。

## 开发

```bash
npm ci
npm start
```

## 相关仓库

- [CYSO-Editor/gui](https://github.com/CYSO-Editor/gui)：图形化用户界面

## License

[GPL-3.0](./LICENSE)
