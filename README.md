# 并发实验室

[在线阅读图文报告](https://edwinleeh001.github.io/concurrency-field-notes/)

从等待任务、TCP 回显到 HTTP 服务，比较 Rust/Tokio/Axum 与 Go/Gin 的吞吐、内存和尾延迟。对 5,000 条活跃连接进行批量调度、客户端采样与 Unix 域套接字对照，另附 Rattle 研究现状和技术选型资料。

- [源码与复现说明](downloads/experiments.zip)
- [调优与诊断数据](data/retest.csv)
- [原始 HTTP 实验](data/http.csv)
- [等待任务和 TCP 回显](data/tasks.csv)

静态站点可以直接在浏览器中打开 index.html。没有外部脚本、字体或数据请求。所有本机实验均为短时闭环压测，未在生产环境或独立网络服务器上运行。
