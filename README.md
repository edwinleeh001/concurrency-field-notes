# Go、Rust 和 Rattle 怎么选？

[在线阅读图文报告](https://edwinleeh001.github.io/concurrency-field-notes/)

先按项目选择语言，比较 Go、Rust 和 Rattle 的开发方式、并发模型、内存管理、正确性保障、工具生态和部署现状。实验部分先比较三门语言在同一台 Google Colab Linux 实例上的 HTTP/1.1 + JSON 实测，接着用调度计数器分析精简 Rust 与 Rattle 的吞吐波动，复测 Rust 共享缓冲区的内存与延迟。随后展示独立的 64 字节 TCP 回显测试。最后用 Go/Gin 与 Rust/Tokio/Axum 的本机实验分析内存、吞吐、尾延迟和调优。Rattle 的社区测试单独列出。

- [HTTP + JSON 线上结果](https://edwinleeh001.github.io/concurrency-field-notes/#http-json)
- [在 Colab 中复现 HTTP + JSON](https://colab.research.google.com/github/edwinleeh001/concurrency-field-notes/blob/main/downloads/http-json.ipynb)
- [HTTP + JSON 五组实现及原始采样](downloads/http-json.zip)
- [HTTP + JSON 每轮数据](data/http-json.csv)
- [精简 Rust 与 Rattle 的调度诊断、共享缓冲区优化和延长复测](https://edwinleeh001.github.io/concurrency-field-notes/#rust-epoll)
- [在 Colab 中复现 Rust 优化实验](https://colab.research.google.com/github/edwinleeh001/concurrency-field-notes/blob/main/downloads/rust-epoll.ipynb)
- [Rust 与 Rattle 的 53 次测量](data/rust-epoll.csv)
- [优化源码、原始计数器与复核脚本](downloads/rust-epoll.zip)
- [在 Colab 中复现 TCP 回显](https://colab.research.google.com/github/edwinleeh001/concurrency-field-notes/blob/main/downloads/colab.ipynb)
- [Linux TCP 逐轮记录](data/colab.csv)
- [Linux TCP 三语言源码、样本与校验脚本](downloads/colab.zip)
- [Mac 源码与复现说明](downloads/experiments.zip)
- [调优与诊断数据](data/retest.csv)
- [原始 HTTP 实验](data/http.csv)
- [等待任务和 TCP 回显](data/tasks.csv)

静态站点可以直接在浏览器中打开 index.html。没有外部脚本、字体或数据请求。两台机器上的实验均为短时闭环压测，未在生产环境或独立网络服务器上运行。
