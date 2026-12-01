import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import { registerSW } from "virtual:pwa-register";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
let registration: ServiceWorkerRegistration | undefined;
const updateSW = registerSW({
  immediate: true,
  onRegisteredSW(_url, reg) { registration = reg; },
  onNeedRefresh() {
    if (document.getElementById("fds-update")) return;
    const panel = document.createElement("section");
    panel.id = "fds-update";
    panel.setAttribute("role", "status");
    panel.style.cssText = "position:fixed;bottom:calc(80px + env(safe-area-inset-bottom));left:12px;right:12px;max-width:420px;margin:auto;z-index:9999;background:#202033;color:#fff;padding:18px;border:1px solid #7954E9;border-radius:16px;box-shadow:0 8px 30px #0005;font-family:inherit";
    const title = document.createElement("strong");
    title.textContent = "Aggiornamento disponibile";
    const info = document.createElement("p");
    info.textContent = "Una nuova versione di FantaDS è pronta.";
    const apply = document.createElement("button");
    apply.textContent = "Aggiorna ora";
    apply.style.cssText = "background:#7954E9;color:white;padding:12px;border:0;border-radius:8px;cursor:pointer";
    apply.onclick = async () => { apply.disabled = true; try { await updateSW(true); } catch { apply.disabled = false; info.textContent = "Aggiornamento non riuscito. Riprova."; } };
    const later = document.createElement("button");
    later.textContent = "Più tardi";
    later.style.cssText = "background:transparent;color:white;padding:12px;border:0;cursor:pointer";
    later.onclick = () => { panel.hidden = true; };
    panel.append(title, info, apply, later);
    document.body.append(panel);
  }
});
function checkUpdate() {
  if (document.visibilityState !== "visible") return;
  void registration?.update().catch(() => {});
  const panel = document.getElementById("fds-update");
  if (panel) panel.hidden = false;
}
document.addEventListener("visibilitychange", checkUpdate);
window.addEventListener("online", checkUpdate);
