import {test} from 'node:test';import assert from 'node:assert/strict';
import {validateCatalog,previewProducts,releasedProducts,hasMacApps} from '../src/lib/catalog.mjs';
const preview=id=>({id,title:id,publication:'preview',kind:'audio-plugins'});
const release=()=>({id:'fixture',title:'Fixture',publication:'released',kind:'audio-plugins',price:0,localizations_reviewed:true,localizations:{en:{description:'Verified fixture',manual:'Install the fixture.'},ko:{description:'검증 제품',manual:'설치 안내.'}},version:'1.0',description:'Verified release fixture',platforms:[{os:'Verified OS',formats:['AU'],verified:true}],screenshots:[{src:'/images/fixture.webp',alt:'Fixture screenshot'}],download:{url:'https://github.com/example/fixture/releases/download/v1/fixture.zip',approved:true,visibility:'public',sha256:'a'.repeat(64)}});
test('current catalog has the three approved previews and the three verified public app releases',()=>{assert.deepEqual(previewProducts.map(p=>p.id),['common-ground','orange-lift','phase-check']);assert.deepEqual(releasedProducts.map(p=>p.id),['red-horse-rodeo','whats-going-on','an-q-xen']);assert.equal(hasMacApps,true)});
test('preview cap is enforced',()=>assert.throws(()=>validateCatalog(['a','b','c','d'].map(preview)),/At most three/));
test('preview cannot leak descriptions, UI, dates, progress or download',()=>{for(const key of ['description','features','dsp','screenshots','releaseDate','progress','download'])assert.throws(()=>validateCatalog([{...preview('a'),[key]:'secret'}]),/only name/)});
test('internal data cannot enter public catalog',()=>assert.throws(()=>validateCatalog([{...preview('internal'),publication:'internal'}]),/outside the public/));
test('duplicate release and preview identity fails',()=>assert.throws(()=>validateCatalog([release(),{...preview('fixture')}]),/duplicate/));
test('released products require free price and verified platforms',()=>{validateCatalog([release()]);for(const change of [{price:1},{platforms:[{os:'Unknown',formats:['VST3'],verified:false}]},{screenshots:[]},{download:null}])assert.throws(()=>validateCatalog([{...release(),...change}]))});
test('download must be approved, HTTPS and hashed',()=>{for(const change of [{approved:false},{url:'http://github.com/file'},{url:'https://untrusted.test/file'},{sha256:'invalid'}]){const p=release();Object.assign(p.download,change);assert.throws(()=>validateCatalog([p]))}});

test('released copy must be reviewed and bilingual',()=>{const p=release();p.localizations_reviewed=false;assert.throws(()=>validateCatalog([p]),/reviewed/);p.localizations_reviewed=true;delete p.localizations.ko.manual;assert.throws(()=>validateCatalog([p]),/Korean/)});

test('optional release notes and FAQs cannot be one language only',()=>{for(const field of ['release','faq']){const p=release();p.localizations.en[field]=field==='faq'?[{question:'Question',answer:'Answer'}]:'Notes';assert.throws(()=>validateCatalog([p]),/bilingual/)}});
