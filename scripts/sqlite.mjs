import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
export function database(path=':memory:'){
 const sqlite=new DatabaseSync(path);
 const tables=sqlite.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='favorites'").get();
 if(!tables)sqlite.exec(readFileSync(new URL('../drizzle/0000_initial.sql',import.meta.url),'utf8'));
 return {prepare(sql){return {bind(...values){return {async first(){return sqlite.prepare(sql).get(...values)||null;},async all(){return {results:sqlite.prepare(sql).all(...values)};},async run(){return sqlite.prepare(sql).run(...values);}};}};},close(){sqlite.close();}};
}
