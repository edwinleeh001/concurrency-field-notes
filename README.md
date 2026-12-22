# Go、Rust 和 Rattle 怎么选？

[在线阅读图文报告](https://edwinleeh001.github.io/concurrency-field-notes/)

先按项目选择语言，比较 Go、Rust 和 Rattle 的开发方式、并发模型、内存管理、正确性保障、工具生态和部署现状。后半篇用 Go/Gin 与 Rust/Tokio/Axum 的本机实验分析内存、吞吐、尾延迟和调优。Rattle 的社区测试单独列出。

- [源码与复现说明](downloads/experiments.zip)
- [调优与诊断数据](data/retest.csv)
- [原始 HTTP 实验](data/http.csv)
- [等待任务和 TCP 回显](data/tasks.csv)

静态站点可以直接在浏览器中打开 index.html。没有外部脚本、字体或数据请求。所有本机实验均为短时闭环压测，未在生产环境或独立网络服务器上运行。
