---
org: "lorong-ai"
title: "The One About Local and Production-Scale LLM Inference"
description: "What determines where and how LLM inference should run? From running models on personal devices to serving long-context agentic workloads across dedicated GPU…"
venue: "Lorong AI @ One-North"
venueAddress: "69 Ayer Rajah Cres., Singapore 139961"
startDate: "2026-12-09"
startTime: "15:00"
endDate: "2026-12-09"
endTime: "17:00"
heroImage: "b79dda64-61b1-40d5-a865-490604434a7b.jpg"
tags: ["AI"]
rsvpButtonUrl: "https://luma.com/o3kfon43"
rsvpButtonText: "Register on Luma"
---

**_What determines where and how LLM inference should run?_**

From running models on personal devices to serving long-context agentic workloads across dedicated GPU infrastructure, inference presents different engineering challenges depending on where and how it is deployed.

Running inference locally introduces constraints around memory, bandwidth and hardware. Serving models at production scale brings a different set of challenges around context management, resource utilisation, latency and reliability.

In this edition of AI Wednesdays, we'll explore the engineering decisions behind both approaches, from local and distributed inference across heterogeneous devices to serving demanding agentic workloads at production scale.

---

## More About The Sharings

**_Dan Weil_** will share on **_“Local, Cloud or Both? The Real Trade-offs of AI Inference.”_**

> What actually determines where an AI model should run?
> 
> Dan will unpack what happens during inference, from prefill and decode to KV caching, and why memory is often the bottleneck. He'll explore how these constraints shape the cost of running models and when local or hybrid inference starts to make sense.
> 
> Drawing from his experience deploying on-device AI and his current experiments with distributed LLM inference, he'll also look at techniques such as quantisation and splitting models across heterogeneous devices, alongside the practical limitations of running AI locally today.
> 
> Leave with a practical framework for thinking about where your AI should run, and the trade-offs between keeping inference local, using central infrastructure, or combining both approaches.

**_Siyu Liu (Inference Engineer, Inferact)_** will share on **_“Production-Scale Autonomous Inference with vLLM.”_**

> Coding agents repeatedly send long, growing contexts at every step while still expecting fast responses. How can inference systems handle these demands reliably at production scale?
> 
> Siyu will share how Qwen models are served using vLLM for production agentic coding workloads, exploring techniques for caching context across turns, disaggregating prefill and decode, protecting live sessions under overload, and testing failure scenarios before they affect users.

---

## More About The Speakers

![User Uploaded Image](https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,quality=75,width=800,height=750.6907545164718/uploads/xk/ac74fe98-d1cc-40ff-a332-fb7cc431094d.jpg)

**[Dan Weil](https://www.linkedin.com/in/dan-weil?utm_source=luma)** is an AI leader with more than five years of experience building production AI, from on-device deep learning to enterprise LLM agents. He previously led an algorithm team at Samsung R&D, deploying optimised models on mobile hardware, and now heads AI and data initiatives in the maritime industry. He holds a B.Sc. in Mathematics and Computer Science from the Hebrew University of Jerusalem.

![User Uploaded Image](https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,quality=75,width=800,height=800/uploads/zn/9db9d6dc-a43c-4142-a3b4-7c3b6fa6cb87.jpg)

**Siyu Liu** is an inference engineer at Inferact, the company founded by the creators of vLLM, with extensive experience running large-scale LLM inference in production.

---

## More About The Series

**AI Wednesdays** is Lorong AI’s _weekly gathering_, bringing together researchers, engineers, builders and technical teams for **_technical discussions_** on **_research insights, product development_** and **_engineering practices._**

**Stay Connected:** [Learn more about Lorong AI](https://lorong.ai/?utm_source=luma) | [Get Involved](https://go.gov.sg/lai-interestform?utm_source=luma) | [WhatsApp Community](https://go.gov.sg/aiweds-community?utm_source=luma) | [LinkedIn](https://go.gov.sg/lai-li?utm_source=luma) | [X](https://go.gov.sg/lai-x?utm_source=luma) | [Instagram](https://go.gov.sg/lai-ig?utm_source=luma)