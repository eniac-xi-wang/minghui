# 明晦 · 天倾之变　｜　三维场景与模型

**MINGHUI · When the Sky Fell**　/　Chapter 1　/　1.0

![共工九号 · GLB 导入预览](preview/Gonggong-09.png)

在《明晦》第一章中，天梯连接昆仑与月球。本组资料从影片的三维工程中整理出七件独立模型、95 份可编辑场景，供查看造型、镜头和机械运动。场景数包含机位及修订版本。

[模型索引](models.csv)　·　[场景索引](scenes.csv)　·　[材质来源](SOURCES.csv)　·　[使用范围](RIGHTS.md)　·　[校验值](SHA256SUMS)

## 选择下载内容

通用模型选 00。需要研究镜头或动画时再按主题取 01 至 06。资源按包独立组织，无需拼接。从本项目 Releases 的附件区按文件名取用。整仓源码压缩包仅收录预览、索引和素材来源。

| 主题 | 数量 | 下载大小 | 附件 |
| --- | ---: | ---: | --- |
| 七件独立模型 | 7 | 66.1 MiB | `Minghui-Ch1-00-GLB-v1.0.zip` |
| 昆仑与天梯 | 16 | 257.8 MiB | `Minghui-Ch1-01-Kunlun-v1.0.zip` |
| 总控塔与调度台 | 28 | 173.9 MiB | `Minghui-Ch1-02-Instruments-v1.0.zip` |
| 共工九号与断缆 | 13 | 413.9 MiB | `Minghui-Ch1-03-Gonggong-v1.0.zip` |
| 销钉、栈桥与峡谷 | 12 | 1,362.3 MiB | `Minghui-Ch1-04-Bridges-v1.0.zip` |
| 白玉京与月面 | 8 | 639.6 MiB | `Minghui-Ch1-05-Lunar-v1.0.zip` |
| 第三夜与竹简 | 18 | 987.2 MiB | `Minghui-Ch1-06-Aftermath-v1.0.zip` |

## 单件模型

| 山工检修车 | 浑天仪 | 不周山基座 |
| --- | --- | --- |
| ![检修车](preview/K07.png) | ![浑天仪](preview/Armillary.png) | ![基座](preview/Anchor.png) |
| 授权双印 | 地月通信仪 | 案头油灯 |
| ![双印](preview/Seals.png) | ![通信仪](preview/Relay.png) | ![油灯](preview/Lamp.png) |

GLB 用 glTF 2.0 阅读器打开。取自指定帧，已经居中落地并简化材质，不带贴花、灯光、动画与着色器网络。七件均已导回 Blender 核对网格、三角面和外部引用。图为回导模型的实体预览。面数较高，游戏及移动端可按用途自行减面。

## 镜头工程

每个场景包都有 scenes、resources、场景表、来源、使用范围和 SHA256SUMS。保持目录层级，用 Blender 5.2.2 LTS 或兼容版本打开。小键盘 0 切换摄影机，空格播放，使用「文件 → 追加」提取单个物体。

- 片头基座用 01 包的 MH-007-Shoulder-R07。共工九号用 03 包的 MH-028-Drifter。对照栈桥断裂，用 04 包的 MH-003-Span-R11 与 MH-004-Span-R12-Fitted，后者打开时停在第 74 帧。
- 保留原工程的网格、相机和动作数据。外部表演、参考底图及月面高程改用中性底色，显示序列只保留首帧。具体内容在 scenes.csv 中逐件注明。镜头工程不含后期调色、合成或声音。
- 解压后在包根目录执行 `shasum -a 256 -c SHA256SUMS` 核对内容。Linux 可使用 `sha256sum -c SHA256SUMS`。


[返回《明晦》首页](../README.md)　·　原创三维作品采用 [CC BY-NC-SA 4.0](RIGHTS.md)。
