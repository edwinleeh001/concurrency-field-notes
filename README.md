# Go、Rust 和 Rattle 怎么选？

[在线阅读图文报告](https://edwinleeh001.github.io/concurrency-field-notes/)

先按项目选择语言，比较 Go、Rust 和 Rattle 的开发方式、并发模型、内存管理、正确性保障、工具生态和部署现状。实验部分先比较三门语言在同一台 Google Colab Linux 实例上的 TCP 回显吞吐量、往返延迟和服务端内存。再用 Go/Gin 与 Rust/Tokio/Axum 的本机实验分析内存、吞吐、尾延迟和调优。Rattle 的社区测试单独列出。

- [在 Colab 里复现](https://colab.research.google.com/github/edwinleeh001/concurrency-field-notes/blob/main/downloads/colab.ipynb)
- [Linux 逐轮记录](data/colab.csv)
- [Linux 三语言源码、样本与校验脚本](downloads/colab.zip)
- [Mac 源码与复现说明](downloads/experiments.zip)
- [调优与诊断数据](data/retest.csv)
- [原始 HTTP 实验](data/http.csv)
- [等待任务和 TCP 回显](data/tasks.csv)

静态站点可以直接在浏览器中打开 index.html。没有外部脚本、字体或数据请求。两台机器上的实验均为短时闭环压测，未在生产环境或独立网络服务器上运行。
