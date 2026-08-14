import { execSync, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const PORT = 3000;
const PAGES = ["/", "/blog", "/projects", "/now", "/about"];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** 找出监听在 port 上的进程 PID（netstat 列: TCP 本地地址 远程地址 状态 PID） */
function listenersOnPort(port) {
  try {
    const out = execSync("netstat -ano -p tcp", { encoding: "utf8" });
    const pids = new Set();
    for (const line of out.split(/\r?\n/)) {
      const parts = line.trim().split(/\s+/);
      if (
        parts.length >= 5 &&
        parts[3] === "LISTENING" &&
        parts[1].endsWith(`:${port}`)
      ) {
        pids.add(parts[4]);
      }
    }
    return [...pids];
  } catch {
    return [];
  }
}

function killOldServer() {
  for (const pid of listenersOnPort(PORT)) {
    try {
      execSync(`taskkill /F /PID ${pid}`, { stdio: "ignore" });
      console.log(`publish: 已停止旧服务器 (PID ${pid})`);
    } catch {
      /* 进程可能已退出 */
    }
  }
}

async function waitPortFree(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (listenersOnPort(PORT).length === 0) return true;
    await sleep(500);
  }
  return false;
}

function build() {
  console.log("publish: 正在构建生产版本...");
  execSync("npm run build", { stdio: "inherit" });
}

function startServer() {
  const log = process.env.TEMP
    ? path.join(process.env.TEMP, "blog-server.log")
    : "blog-server.log";
  const out = fs.openSync(log, "w");
  const child = spawn("cmd.exe", ["/c", "npm run start"], {
    cwd: process.cwd(),
    detached: true,
    stdio: ["ignore", out, out],
    windowsHide: true,
  });
  child.unref();
  fs.closeSync(out);
  console.log(`publish: 生产服务器已启动（日志：${log}）`);
}

function check(url) {
  return new Promise((resolve) => {
    const req = http.get(
      url,
      { timeout: 5000 },
      (res) => {
        res.resume();
        resolve(res.statusCode);
      }
    );
    req.on("error", () => resolve(0));
    req.on("timeout", () => {
      req.destroy();
      resolve(0);
    });
  });
}

async function waitReady() {
  for (let i = 0; i < 60; i++) {
    await sleep(1000);
    if ((await check(`http://localhost:${PORT}/`)) === 200) return true;
  }
  return false;
}

async function main() {
  killOldServer();
  if (!(await waitPortFree())) {
    console.error(`publish: 端口 ${PORT} 仍被占用，无法继续（请手动结束占用进程）`);
    process.exit(1);
  }
  build();
  startServer();

  process.stdout.write("publish: 等待服务器就绪");
  if (!(await waitReady())) {
    console.log("\npublish: 服务器未在 60 秒内就绪，请查看日志排查");
    process.exit(1);
  }
  console.log(" ✓");

  for (const p of PAGES) {
    const code = await check(`http://localhost:${PORT}${p}`);
    console.log(`  ${p} -> ${code === 0 ? "无法访问" : code}`);
  }
  console.log("publish: 完成，http://localhost:3000 已是最新内容");
}

main();
