const { contextBridge } = require("electron");
contextBridge.exposeInMainWorld("omni", { platform: process.platform });