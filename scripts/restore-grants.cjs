// Run from the new CareFlow project directory. No network requests.
const fs = require('node:fs')
const path = require('node:path')
const {parseEnv} = require('node:util')
const {createInterface} = require('node:readline/promises')
async function restore(){
 const cwd=process.cwd()
 if(!fs.existsSync('backend/ai/grants.js') || !fs.existsSync('package.json'))throw Error('Run inside your new careflow folder beside package.json.')
 if(fs.existsSync('.env.local'))throw Error('Existing .env.local left untouched. Run npm run check-grants.')
 const downloads=path.join(require('node:os').homedir(),'Downloads')
 const files=[]
 for(const root of new Set([downloads,path.resolve(cwd,'../..')])){
 if(!fs.existsSync(root))continue
 for(const folder of fs.readdirSync(root,{withFileTypes:true})){
 if(!folder.isDirectory()||!/^careflow/i.test(folder.name))continue
 for(const name of ['.env.local','.env.local.txt']){
 const candidate=path.join(root,folder.name,'careflow',name)
 if(fs.existsSync(candidate)&&!files.includes(candidate))files.push(candidate)
 }
 }
 }
 if(fs.existsSync('.env.local.txt'))files.unshift(path.resolve('.env.local.txt'))
 const rl=createInterface({input:process.stdin,output:process.stdout})
 try{
 files.forEach((file,i)=>console.log(i+1,file))
 const answer=process.argv[2]||await rl.question('Enter the number or full path of your previous .env.local file (never paste a key): ')
 const file=files[Number(answer)-1]||answer.trim().replace(/^["']|["']$/g,'')
 if(!/^\.env\.local(\.txt)?$/i.test(path.basename(file))||!fs.existsSync(file))throw Error('Settings file not found. Nothing changed.')
 const settings=parseEnv(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''))
 const values={OPENAI_API_KEY:settings.OPENAI_API_KEY,SMALLEST_API_KEY:settings.SMALLEST_API_KEY||settings.SMALLEST_AI_API_KEY,OPENAI_CHAT_MODEL:settings.OPENAI_CHAT_MODEL,SMALLEST_VOICE_ID:settings.SMALLEST_VOICE_ID,OPENAI_TRANSCRIBE_MODEL:settings.OPENAI_TRANSCRIBE_MODEL}
 if(!values.OPENAI_API_KEY?.trim()||!values.SMALLEST_API_KEY?.trim())throw Error('Both keys are required. Choose the file from your working version.')
 const lines=Object.entries(values).filter(([,v])=>v).map(([k,v])=>{
 if(!/^[a-zA-Z0-9_.:/+=-]+$/.test(v.trim()))throw Error('Unexpected setting format. Copy manually using VS Code.')
 return k+'='+v.trim()
 })
 fs.writeFileSync('.env.local',lines.join('\n')+'\n',{flag:'wx',mode:0o600})
 console.log('Grant settings restored locally. Run npm run check-grants, then npm start.')
 }finally{rl.close()}
}
restore().catch(e=>{console.error(e.code||e.name!=='Error'?'Unable to import settings. Check the file and permissions.':e.message);process.exitCode=1})
