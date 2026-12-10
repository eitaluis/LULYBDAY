// Lully Bday — cole este arquivo em Extensões > Apps Script.
const SHEET_ID = '1lf4twpY83A4jMQ9hrEv_DDofVvbxGoMs1ysF5mMnSAA';
const TAB = 'Confirmados';
function sheet_(){return SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB);}
function output_(data){return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);}
function names_(){const s=sheet_(),n=s.getLastRow();return n<2?[]:s.getRange(2,3,n-1,1).getDisplayValues().flat().filter(Boolean);}
function doGet(){try{return output_({ok:true,guests:names_()});}catch(e){return output_({ok:false,error:'Lista indisponível'});}}
function doPost(e){
  const lock=LockService.getScriptLock();
  try {
    const n=String(e.parameter.guest_name||'').trim().replace(/\s+/g,' ');
    if(n.length<3||n.length>100||!/^\p{L}[\p{L}\p{M} .’'-]*\p{L}$/u.test(n)||!n.includes(' '))return output_({ok:false,error:'Nome inválido'});
    const parts=n.split(' '),display=parts[0]+' '+parts[parts.length-1][0].toUpperCase()+'.';
    lock.waitLock(10000);
    const s=sheet_(),last=s.getLastRow();
    const norm=x=>String(x).trim().replace(/\s+/g,' ').normalize('NFC').toLowerCase();
    const existing=last<2?[]:s.getRange(2,2,last-1,1).getDisplayValues().flat();
    if(!existing.some(x=>norm(x)===norm(n))){
      s.appendRow([new Date(),n,display]);
      SpreadsheetApp.flush();
    }
    return output_({ok:true,guests:names_()});
  }catch(err){return output_({ok:false,error:'Não foi possível confirmar'});}
  finally{if(lock.hasLock())lock.releaseLock();}
}
