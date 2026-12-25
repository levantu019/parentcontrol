/*! ParentControl © 2026 levantu019. Giữ mọi quyền, xem LICENSE. */
export function distance(r,n){const t=Math.PI/180;return Math.hypot((n.lng-r.lng)*t*Math.cos((r.lat+n.lat)/2*t),(n.lat-r.lat)*t)*6371e3}export function placesOf(r,n){let t=null;return n.map(a=>(t&&distance(t,a)<=t.radius+Math.max(50,a.accuracy)||a.accuracy<=300&&(t=r.find(c=>distance(c,a)<=c.radius)??null),t))}
