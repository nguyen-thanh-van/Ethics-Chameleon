export const $ = (id) => document.getElementById(id);

export function show(id, visible, display = "block") {
  $(id).style.display = visible ? display : "none";
}

export function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
}
