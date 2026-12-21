(function(root){'use strict';
const SCHEMA=1, KEY='lamp-lab-fictional-v1', DB='lamp-lab-fictional-db-v1';
function marker(id,createdAt,chapter=1,note='A fictional observation'){const v={id,createdAt,chapter,note};if(!valid(v))throw Error('Invalid diagnostic record');return v;}
function valid(v){return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')==='chapter,createdAt,id,note'&&typeof v.id==='string'&&/^[a-zA-Z0-9-]{8,80}$/.test(v.id)&&typeof v.createdAt==='string'&&Number.isFinite(Date.parse(v.createdAt))&&Number.isInteger(v.chapter)&&v.chapter>=1&&v.chapter<=999&&typeof v.note==='string'&&v.note.length<=2000;}
function backup(local,db){if(!valid(local)||!valid(db)||local.id!==db.id)throw Error('Both test records must exist and share an ID');return {format:'lamp-lab-fictional-backup',schema:SCHEMA,local,db};}
function parseBackup(raw){if(typeof raw!=='string'||raw.length>30000)throw Error('Backup exceeds test size');const b=JSON.parse(raw);if(!b||b.format!=='lamp-lab-fictional-backup'||b.schema!==SCHEMA||!valid(b.local)||!valid(b.db)||b.local.id!==b.db.id||Object.keys(b).sort().join(',')!=='db,format,local,schema')throw Error('Invalid diagnostic backup');return b;}
function pair(a,b){if(a.error||b.error)return 'Storage error — investigate independently';if(!a.value&&!b.value)return 'No records found';if(!a.value||!b.value)return 'One record missing';if(a.value.id!==b.value.id)return 'Marker mismatch';if(JSON.stringify(a.value)!==JSON.stringify(b.value))return 'Same ID; record contents differ';return 'Both records match';}
const api={SCHEMA,KEY,DB,marker,valid,backup,parseBackup,pair}; if(typeof module!=='undefined')module.exports=api;else root.Lab=api;
})(globalThis);
