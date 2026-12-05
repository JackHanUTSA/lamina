import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
const moduleURL=new URL('../fitment-brief.mjs',import.meta.url);
test('fitment preparation produces a labeled unsent brief from rider details',async()=>{
 assert.ok(existsSync(moduleURL),'Fitment brief behavior is not implemented yet');
 const {buildFitmentBrief}=await import(moduleURL);
 const input={motorcycle:'Honda CBR600RR',year:'2020',part:'Tank cover',notes:'Please confirm compatibility.'};
 const result=buildFitmentBrief(input);
 assert.equal(result.filename,'lamina-fitment-brief.txt');
 for(const value of Object.values(input))assert.ok(result.text.includes(value));
 assert.match(result.text,/not submitted/i);
 assert.match(result.text,/fitment.*not confirmed/i);
 assert.equal(input.motorcycle,'Honda CBR600RR');
});
