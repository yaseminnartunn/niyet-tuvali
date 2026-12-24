import {validate,interpret} from '../model.js';
export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'POST gerekli.'});
 const {prompt,previous}=req.body||{};
 if(typeof prompt!=='string'||!prompt.trim()||prompt.length>1500) return res.status(400).json({error:'Geçerli bir istek yaz.'});
 if(!process.env.GEMINI_API_KEY){try{return res.status(200).json({widget:interpret(prompt,previous||null),mode:'local'})}catch(e){return res.status(400).json({error:e.message})}}
 try{
 const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},signal:AbortSignal.timeout(12000),body:JSON.stringify({contents:[{parts:[{text:'Türkçe kişisel tuval için bir widget tanımı üret. Yalnızca JSON nesnesi: type (note,todo,countdown,link,clock,weather), title (kısa), items (string dizisi; note için notun tam metni, todo için her görev ayrı madde), target (string; countdown ISO tarih, link URL, weather şehir, diğerleri boş). Düzenleme varsa mevcut tanımı koruyarak isteği uygula. İstek: '+prompt+' Mevcut: '+JSON.stringify(previous||null)}]}],generationConfig:{temperature:0,responseMimeType:'application/json'}})});
 if(response.status===401||response.status===403) return res.status(503).json({error:'Gemini anahtarı doğrulanamadı. Yerel .env ayarını kontrol et.'}); if(response.status===429) return res.status(503).json({error:'Gemini istek sınırına ulaşıldı. Daha sonra tekrar dene.'}); if(!response.ok) throw Error('AI hizmeti yanıt vermedi.');
 const data=await response.json();const widget=validate(JSON.parse(data.candidates[0].content.parts[0].text)); if(widget.type==='note'&&!widget.items.length) widget.items=[prompt.split(':').slice(1).join(':').trim()||widget.title];
 return res.status(200).json({widget,mode:'gemini'});
 }catch(e){return res.status(503).json({error:'AI yanıtı alınamadı. Biraz sonra tekrar dene.'});}
}
