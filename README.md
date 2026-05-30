# Amazon Marketplace 平台经济论文展示页

这是一个可直接部署到 GitHub Pages 的静态网页项目，由课程论文 Word 文档转换生成。

## 文件说明

- `index.html`：网页主文件，GitHub Pages 会优先识别它作为首页。
- `assets/style.css`：页面样式。
- `assets/main.js`：阅读进度条脚本。
- `.nojekyll`：让 GitHub Pages 按普通静态文件发布，避免 Jekyll 处理导致异常。

## 上传到 GitHub 的步骤

1. 在 GitHub 新建一个仓库，例如：`platform-economy-amazon-paper`。
2. 点击仓库里的 **Add file → Upload files**。
3. 把本压缩包解压后的全部文件上传到仓库根目录。
4. 点击 **Commit changes** 保存。
5. 进入 **Settings → Pages**。
6. 在 **Build and deployment** 中选择：
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
7. 保存后等待部署完成。

部署完成后，访问链接通常是：

```text
https://你的GitHub用户名.github.io/仓库名/
```

## 发布前建议

论文中包含学生姓名、学号等个人信息。如果不希望公开，可以先在 `index.html` 中删除对应字段再上传。
