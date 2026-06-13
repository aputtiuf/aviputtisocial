
function downloadVCF(){
const v=`BEGIN:VCARD
VERSION:3.0
FN:Avi Putti
ORG:University of Florida
TITLE:Business Management
TEL:+17329661263
URL:https://www.instagram.com/whos.avi07?utm_source=qr
END:VCARD`;
const b=new Blob([v],{type:'text/vcard'});
const a=document.createElement('a');
a.href=URL.createObjectURL(b);a.download='Avi-Putti.vcf';a.click();
}
