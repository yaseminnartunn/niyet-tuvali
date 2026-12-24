export const types=['note','todo','countdown','link','clock','weather'];
export function validate(x){
 if(!x||!types.includes(x.type)||typeof x.title!=='string'||!x.title.trim()||x.title.length>80) throw Error('Kutu tanımı geçersiz.');
 if(!Array.isArray(x.items)||x.items.length>20||x.items.some(v=>typeof v!=='string'||v.length>300)) throw Error('İçerik geçersiz.');
 if(typeof x.target!=='string'||x.target.length>300) throw Error('Hedef geçersiz.');
 if(x.type==='countdown'&&!Number.isFinite(Date.parse(x.target))) throw Error('Geçerli bir tarih belirt.');
 if(x.type==='link'&&!/^https?:\/\//i.test(x.target)) throw Error('Geçerli bir bağlantı belirt.');
 if(x.type==='weather'&&!x.target.trim()) throw Error('Bir şehir belirt.');
 return {type:x.type,title:x.title.trim(),items:x.items,target:x.target};
}
export function interpret(s,old=null){
 const t=s.toLocaleLowerCase('tr-TR');
 const type=old?.type||(/geri say|countdown|sınav|kalan süre/.test(t)?'countdown':/yapılacak|todo|görev|liste/.test(t)?'todo':/saat|clock/.test(t)?'clock':/hava|weather/.test(t)?'weather':/link|bağlantı/.test(t)?'link':/not|note|fikir/.test(t)?'note':null);
 if(!type) throw Error('Not, görev, geri sayım, saat, hava veya bağlantı isteyebilirsin.');
 const date=s.match(/\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2})?/),url=s.match(/https?:\/\/[^\s]+/);
 let target=date?.[0]||old?.target||'';
 if(type==='link')target=url?.[0]||target;
 if(type==='weather')target=(s.match(/(?:^|\s)([\p{L}]+)\s+hava/iu)?.[1]||old?.target||'');
 const clean=s.replace(/\s+(koy|oluştur|ekle)$/i,'').trim();
 let items=old?.items?.slice()||[];
 if(type==='todo'){let part=s.split(':').slice(1).join(':').trim();if(part){let list=part.split(/[,;]/).map(v=>v.trim()).filter(Boolean);items=old?[...items,...list]:list;}else if(old){items.push(clean)}else items=['İlk görevini ekle'];}
 if(type==='note')items=[s.split(':').slice(1).join(':').trim()||clean];
 if(type==='countdown'&&/ilerleme|progress/.test(t))items=['progress'];
 return validate({type,title:old?.title||clean.slice(0,80),items,target});
}
