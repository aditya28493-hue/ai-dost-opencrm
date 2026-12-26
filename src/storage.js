import {demo,sanitizeDatabase} from './model.js';
export const databaseKey='aidost-opencrm-v1';

export function loadWorkspace(storage,key=databaseKey){
  try{
    const raw=storage.getItem(key);
    if(raw===null) return {db:demo(),recovery:null};
    try{return {db:sanitizeDatabase(JSON.parse(raw)),recovery:null};}
    catch{return {db:demo(),recovery:{raw,reason:'corrupt'}};}
  }catch{return {db:demo(),recovery:{raw:null,reason:'unavailable'}};}
}
export function saveWorkspace(storage,next,{key=databaseKey,recovery=null,replace=false}={}){
  if(recovery&&!replace)throw Error('Recovery required before saving.');
  const safe=sanitizeDatabase(next);
  storage.setItem(key,JSON.stringify(safe));
  return safe;
}
