(() => {
"use strict";
const $ = id => document.getElementById(id);
const STORAGE_KEY = "geetanjali-converter-map-v1";
let mode = "toLegacy";
let map = loadMap();
function loadMap(){try{const v=JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch{return {}}}
function saveMap(){localStorage.setItem(STORAGE_KEY,JSON.stringify(map));renderMap()}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
function count(id,target){$(target).textContent=$(id).value.length+" characters"}
function updateCounts(){count("inputText","inputCount");count("outputText","outputCount")}
function sortedEntries(){return Object.entries(map).sort((a,b)=>b[0].length-a[0].length)}
function replaceText(text,entries){if(!entries.length)return text;const escaped=entries.map(([k])=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));const re=new RegExp(escaped.join("|"),"g");const dict=new Map(entries);return text.replace(re,m=>dict.get(m))}
function convert(){const input=$("inputText").value;const entries=sortedEntries();let output;if(mode==="toLegacy"){output=replaceText(input,entries.map(([u,l])=>[u,l]));}else{output=replaceText(input,entries.map(([u,l])=>[l,u]));} $("outputText").value=output;updateCounts();updatePreview();if(!entries.length)toast("Add or import a verified mapping first.");else toast("Conversion complete. Check the result against your source.");}
function updatePreview(){$("previewText").textContent=$("outputText").value||"আপোনাৰ ফলাফল ইয়াত দেখা যাব"}
function setMode(next){mode=next;document.querySelectorAll(".mode").forEach(b=>b.classList.toggle("active",b.dataset.mode===mode));$("inputLabel").textContent=mode==="toLegacy"?"Unicode input":"Geetanjali legacy input";$("outputLabel").textContent=mode==="toLegacy"?"Geetanjali output":"Unicode output";$("inputText").placeholder=mode==="toLegacy"?"ইয়াত অসমীয়া ইউনিক’ড লিখক বা পেষ্ট কৰক...":"Paste Geetanjali legacy-encoded text here...";$("outputText").placeholder=mode==="toLegacy"?"Legacy encoded output will appear here...":"Unicode output will appear here..."}
function renderMap(){const body=$("mappingRows");body.replaceChildren();const entries=Object.entries(map).sort((a,b)=>a[0].localeCompare(b[0]));if(!entries.length){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=3;td.className="empty";td.textContent="No verified mappings loaded.";tr.append(td);body.append(tr)}else entries.forEach(([u,l])=>{const tr=document.createElement("tr");for(const val of [u,l]){const td=document.createElement("td");td.textContent=val;tr.append(td)}const td=document.createElement("td"),btn=document.createElement("button");btn.className="remove";btn.textContent="Remove";btn.onclick=()=>{delete map[u];saveMap();toast("Mapping removed")};td.append(btn);tr.append(td);body.append(tr)});$("mappingCount").textContent=entries.length+" mappings"}
document.querySelectorAll(".mode").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.mode)));
$("convertBtn").addEventListener("click",convert);
$("swapBtn").addEventListener("click",()=>{setMode(mode==="toLegacy"?"toUnicode":"toLegacy");$("inputText").value=$("outputText").value;$("outputText").value="";updateCounts();updatePreview()});
$("inputText").addEventListener("input",()=>count("inputText","inputCount"));
$("outputText").addEventListener("input",()=>{count("outputText","outputCount");updatePreview()});
$("clearBtn").addEventListener("click",()=>{$("inputText").value="";$("outputText").value="";updateCounts();updatePreview()});
$("pasteBtn").addEventListener("click",async()=>{try{$("inputText").value=await navigator.clipboard.readText();updateCounts();toast("Text pasted")}catch{toast("Clipboard access blocked. Use Ctrl+V.")}});
$("copyBtn").addEventListener("click",async()=>{const value=$("outputText").value;if(!value){toast("Nothing to copy");return}try{await navigator.clipboard.writeText(value);toast("Output copied")}catch{ $("outputText").select();toast("Press Ctrl+C to copy")}});
$("downloadBtn").addEventListener("click",()=>{const blob=new Blob([$("outputText").value],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="geetanjali-converted.txt";a.click();URL.revokeObjectURL(url)});
$("applyFont").addEventListener("click",()=>{$("previewText").style.fontFamily='"'+$("fontName").value.replace(/[";]/g,"")+'",sans-serif';toast("Preview font applied")});
$("addMapping").addEventListener("click",()=>{const u=$("unicodeKey").value,l=$("legacyValue").value;if(!u||!l){toast("Enter both Unicode and legacy values");return}map[u]=l;$("unicodeKey").value="";$("legacyValue").value="";saveMap();toast("Mapping saved")});
$("exportMap").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(map,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="geetanjali-mapping.json";a.click();URL.revokeObjectURL(url)});
$("importMap").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const parsed=JSON.parse(await file.text());if(!parsed||typeof parsed!=="object"||Array.isArray(parsed)||Object.entries(parsed).some(([k,v])=>!k||typeof v!=="string"))throw Error("Invalid mapping object");map=parsed;saveMap();toast("Mapping imported")}catch(err){toast("Could not import JSON: "+err.message)}e.target.value=""});
$("resetMap").addEventListener("click",()=>{if(confirm("Remove all saved character mappings?")){map={};saveMap();toast("Mapping reset")}});
renderMap();updateCounts();updatePreview();setMode(mode);
})();