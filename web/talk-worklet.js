/*! ParentControl © 2026 levantu019. Giữ mọi quyền, xem LICENSE. */
const FRAME=1280;registerProcessor("talk",class extends AudioWorkletProcessor{buffer=new Float32Array(1280);used=0;process([[s]]){for(const e of s??[])this.buffer[this.used++]=e,!(this.used<1280)&&(this.port.postMessage(this.buffer),this.buffer=new Float32Array(1280),this.used=0);return!0}});
